-- =====================================================================
-- Nestopia homework → Science Quest  (run in the spelling-bee project)
-- Needs Maths Quest's nest-homework.sql first (it adds mq_norm_ref,
-- mq_nest_school and the used-ticket list).
-- A teacher sets a Story or a Science Practice objective from Nestlings;
-- children open it from Nestlings with a one-time ticket.
-- =====================================================================
create extension if not exists pgcrypto with schema extensions;

create table if not exists public.sq_tasks (
  id          uuid primary key default gen_random_uuid(),
  school_id   uuid not null,
  grade       text not null,
  student_ids uuid[] not null default '{}',
  kind        text not null check (kind in ('story', 'practice')),
  item        text not null,
  title       text,
  note        text,
  due         date,
  created_by  text,
  created_at  timestamptz not null default now()
);
alter table public.sq_tasks enable row level security;

-- Science Quest children who belong to a school (through their teacher)
create or replace function public.sq_school_kids(p_school uuid) returns setof sq_students
language sql stable security definer set search_path to 'public' as $$
  select s.* from sq_students s
   where exists (select 1 from auth.users u join teachers t on lower(t.email) = lower(u.email)
                  where u.id = s.teacher_id and t.school_id = p_school)
$$;
revoke execute on function public.sq_school_kids(uuid) from public, anon, authenticated;

-- 1) Which Science Quest grades the children of a Nestopia class are in
create or replace function public.nest_sq_kids(p_token text, p_refs text[])
returns jsonb language plpgsql stable security definer set search_path to 'public' as $$
declare v uuid := mq_nest_school(p_token);
begin
  if v is null then return jsonb_build_object('error', 'key'); end if;
  return jsonb_build_object('total', coalesce(cardinality(p_refs), 0),
    'grades', coalesce((select jsonb_agg(s.grade) from sq_school_kids(v) s
       where mq_norm_ref(s.ext_ref) <> '' and mq_norm_ref(s.ext_ref) in (select mq_norm_ref(r) from unnest(p_refs) r)), '[]'::jsonb));
end $$;

-- 2) Create or update the Science Quest task behind a Nestlings homework
create or replace function public.nest_sq_task_save(p_token text, p_task uuid, p_refs text[], p_grade text,
  p_kind text, p_item text, p_title text, p_note text, p_due date, p_by text)
returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare v uuid := mq_nest_school(p_token); ids uuid[]; tid uuid;
begin
  if v is null then return jsonb_build_object('error', 'key'); end if;
  if coalesce(p_grade, '') !~ '^(kg2|g[0-9])$' or coalesce(p_kind, '') not in ('story', 'practice')
     or coalesce(p_item, '') !~ '^[a-z0-9-]{2,40}$' then return jsonb_build_object('error', 'bad'); end if;
  select array_agg(s.id) into ids from sq_school_kids(v) s
   where s.grade = p_grade and mq_norm_ref(s.ext_ref) <> ''
     and mq_norm_ref(s.ext_ref) in (select mq_norm_ref(r) from unnest(p_refs) r);
  if ids is null then return jsonb_build_object('error', 'nokids'); end if;
  if p_task is not null then
    update sq_tasks set grade = p_grade, student_ids = ids, kind = p_kind, item = p_item, title = left(p_title, 200),
           note = left(coalesce(p_note, ''), 300), due = p_due
     where id = p_task and school_id = v returning id into tid;
  end if;
  if tid is null then
    insert into sq_tasks (school_id, grade, student_ids, kind, item, title, note, due, created_by)
    values (v, p_grade, ids, p_kind, p_item, left(p_title, 200), left(coalesce(p_note, ''), 300), p_due, left(coalesce(p_by, 'Nestopia'), 200))
    returning id into tid;
  end if;
  return jsonb_build_object('id', tid, 'matched', cardinality(ids));
end $$;

-- 3) Remove it when the homework is deleted in Nestlings
create or replace function public.nest_sq_task_delete(p_token text, p_task uuid)
returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare v uuid := mq_nest_school(p_token);
begin
  if v is null then return jsonb_build_object('error', 'key'); end if;
  delete from sq_tasks where id = p_task and school_id = v;
  return jsonb_build_object('ok', true);
end $$;

-- 4) Who has finished it since it was set
--    story: read (or badge collected) on or after the day it was set
--    practice: practised that objective on or after the day it was set
create or replace function public.nest_sq_task_status(p_token text, p_task uuid)
returns jsonb language plpgsql stable security definer set search_path to 'public' as $$
declare v uuid := mq_nest_school(p_token); t sq_tasks; d0 text;
begin
  if v is null then return jsonb_build_object('error', 'key'); end if;
  select * into t from sq_tasks where id = p_task and school_id = v;
  if not found then return jsonb_build_object('error', 'gone'); end if;
  d0 := to_char(t.created_at at time zone 'UTC', 'YYYY-MM-DD');
  return jsonb_build_object('kinds', '["x"]'::jsonb, 'students', coalesce((
    select jsonb_agg(jsonb_build_object('ref', s.ext_ref, 'n',
             case when t.kind = 'story' then
                    (coalesce(p.reading -> t.item ->> 'd', '') >= d0 or coalesce(p.badges ->> t.item, '') >= d0)::int
                  else (coalesce(p.skills -> t.item ->> 'd', '') >= d0)::int end))
      from sq_students s left join sq_progress p on p.student_id = s.id
     where s.id = any(t.student_ids)), '[]'::jsonb));
end $$;

-- 5) The child arrives from Nestlings with a one-time ticket
--    ticket = keyid.refhex.task.expiry.nonce.signature  (same as Maths Quest)
create or replace function public.nest_sq_ticket(p_ticket text)
returns json language plpgsql security definer set search_path to 'public' as $$
declare parts text[] := string_to_array(coalesce(p_ticket, ''), '.'); sch record; k sq_students; t sq_tasks;
        payload text; ref text; exp bigint; now_s bigint := extract(epoch from now())::bigint;
begin
  if cardinality(parts) <> 6 or parts[1] !~ '^[0-9a-f]{16}$' or parts[2] !~ '^([0-9a-f]{2})+$'
     or parts[3] !~ '^[0-9a-f-]{36}$' or parts[4] !~ '^[0-9]{9,11}$' or parts[5] !~ '^[0-9a-f]{32}$'
     or parts[6] !~ '^[0-9a-f]{64}$' then
    return json_build_object('error', 'bad');
  end if;
  exp := parts[4]::bigint;
  if exp < now_s or exp > now_s + 600 then return json_build_object('error', 'old'); end if;
  select id, nest_token into sch from schools
   where whole_nest and coalesce(nest_token, '') <> ''
     and left(encode(extensions.digest(nest_token, 'sha256'), 'hex'), 16) = parts[1] limit 1;
  if not found then return json_build_object('error', 'bad'); end if;
  payload := array_to_string(parts[1:5], '.');
  if encode(extensions.hmac(payload, sch.nest_token, 'sha256'), 'hex') <> parts[6] then
    return json_build_object('error', 'bad');
  end if;
  select * into t from sq_tasks where id = parts[3]::uuid and school_id = sch.id;
  if not found then return json_build_object('error', 'gone'); end if;
  begin
    insert into mq_nest_tickets (nonce) values (parts[5]);
  exception when unique_violation then
    return json_build_object('error', 'used');
  end;
  delete from mq_nest_tickets where used_at < now() - interval '1 day';
  ref := convert_from(decode(parts[2], 'hex'), 'UTF8');
  select * into k from sq_school_kids(sch.id) s
   where mq_norm_ref(ref) <> '' and mq_norm_ref(s.ext_ref) = mq_norm_ref(ref) and s.id = any(t.student_ids) limit 1;
  if not found then return json_build_object('error', 'nokid'); end if;
  return json_build_object('code', k.code, 'kind', t.kind, 'item', t.item);
end $$;
