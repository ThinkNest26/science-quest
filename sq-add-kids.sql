-- Science Quest: teachers add children with student ID, first name and last name
-- (run in the spelling-bee project)
alter table public.sq_students add column if not exists last_name text;

create or replace function public.sq_add_kids(p_class uuid, p_kids jsonb) returns setof public.sq_students
language plpgsql security definer set search_path = public as $$
declare c public.sq_classes; k jsonb; fn text; ln text; ref text;
begin
  select * into c from public.sq_classes where id = p_class and teacher_id = auth.uid();
  if c.id is null then raise exception 'not your class'; end if;
  for k in select * from jsonb_array_elements(coalesce(p_kids, '[]'::jsonb)) loop
    fn := left(trim(coalesce(k ->> 'first_name', '')), 40);
    ln := nullif(left(trim(coalesce(k ->> 'last_name', '')), 60), '');
    ref := nullif(left(trim(coalesce(k ->> 'ext_ref', '')), 40), '');
    if fn <> '' then
      return query insert into public.sq_students(class_id, teacher_id, first_name, last_name, grade, code, ext_ref)
        values (c.id, auth.uid(), fn, ln, c.grade, public.sq_new_code(), ref) returning *;
    end if;
  end loop;
end $$;
revoke execute on function public.sq_add_kids(uuid, jsonb) from public, anon;
grant execute on function public.sq_add_kids(uuid, jsonb) to authenticated;
