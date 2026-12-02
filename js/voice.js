/* Science Quest: read-aloud voice (the same natural lady's voice and expressive reading as the stories) */
(function(){
  function store(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }
  function load(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }

  /* ---------- optional read-aloud (UK English, Kate when available) ---------- */
  var RATES = {normal:.95, slow:.8, vslow:.65}, LABEL = {normal:'Normal', slow:'Slow', vslow:'Very slow'};
  var speed = load('sq-speed') || 'normal', speaking = false;
  var canSpeak = 'speechSynthesis' in window;
  /* Pick the most natural-sounding lady's voice the device has. Novelty and robotic voices are never used. */
  var BAD = /albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|ralph|kathy|grandma|grandpa|eddy|flo\b|reed|rocko|sandy|shelley|daniel|arthur|oliver|george|ryan|thomas|alfie|elliot|noah|guy|male\b|aaron|gordon|lee\b|rishi|nathan|tom\b|evan|alex\b|eloquence/i;
  var PREF = [/libby.*natural/i,/maisie.*natural/i,/sonia.*natural/i,/mia.*natural/i,/aria.*natural/i,/jenny.*natural/i,/serena.*(premium|enhanced)/i,/stephanie.*(premium|enhanced)/i,/martha.*(premium|enhanced)/i,/kate.*(premium|enhanced)/i,/google uk english female/i,/serena/i,/stephanie/i,/martha/i,/hazel/i,/susan/i,/libby/i,/sonia/i,/kate/i,/samantha.*(premium|enhanced)/i,/ava.*(premium|enhanced)/i,/samantha/i,/karen/i,/moira/i,/tessa/i,/google us english/i];
  function goodVoices(){
    var v = canSpeak ? speechSynthesis.getVoices() : [];
    return v.filter(function(x){ return /^en/i.test(x.lang) && !BAD.test(x.name); });
  }
  function voice(){
    var v = goodVoices(), mine = load('sq-voice');
    if (mine) { var m = v.filter(function(x){return x.name===mine;})[0]; if (m) return m; }
    for (var i=0;i<PREF.length;i++){ var f = v.filter(function(x){return PREF[i].test(x.name);})[0]; if (f) return f; }
    return v.filter(function(x){return x.lang==='en-GB';})[0] || v[0] || null;
  }
  if (canSpeak) speechSynthesis.onvoiceschanged = function(){};
  /* Expressive reading: the text is split into sentences and phrases, each spoken separately,
     with real pauses after full stops and commas, a brighter voice for speech in quotation marks,
     a lift for questions and extra energy for exclamations. */
  var talkId = 0, timer = null;
  function stopTalk(){ talkId++; clearTimeout(timer); if (canSpeak) speechSynthesis.cancel(); speaking = false; document.querySelectorAll('.w.hl').forEach(function(w){w.classList.remove('hl');}); var b=document.getElementById('listen'); if(b) b.setAttribute('aria-pressed','false'); }
  function chunks(text){
    var out = [], re = /[^.!?,;:…“”"]+[.!?,;:…]*["”]?\s*|["“”]\s*/g, m, inQ = false;
    while ((m = re.exec(text))) {
      var seg = m[0], start = m.index;
      if (/^["“”]\s*$/.test(seg)) { inQ = !inQ; continue; }
      var t = seg.replace(/["“”]/g,'').trim(); if (!/[A-Za-z0-9]/.test(t)) continue;
      var endQ = /["”]\s*$/.test(seg);
      var lead = seg.search(/\S/); if (lead < 0) lead = 0;
      var p = /[.!?…]["”]?\s*$/.test(seg) ? 'full' : /[,;:]["”]?\s*$/.test(seg) ? 'comma' : 'none';
      out.push({t:t, at:start+lead, q:inQ, end:p, ex:/!/.test(seg), ask:/\?/.test(seg)});
      if (endQ) inQ = false;
    }
    return out.length ? out : [{t:text, at:0, q:false, end:'full'}];
  }
  /* Sound words are spoken as sounds, not spelt out letter by letter. Add more here as stories need them. */
  var SOUNDS = [
    [/\bb+z{2,}\b/gi, 'buzzzz'], [/\bz{3,}\b/gi, 'snore, snore'], [/\bh+m{2,}\b/gi, 'hmmm'], [/\bsh{2,}\b/gi, 'shhhh'],
    [/\bgr{2,}\b/gi, 'grrrrr'], [/\bbr{2,}\b/gi, 'brrrrr'], [/\bm{3,}\b/gi, 'mmmm'], [/\bpsst\b/gi, 'pssst'],
    [/\bt+h?w+a+n+g+\b/gi, 'twang'], [/\bthw+i+p+\b/gi, 'thwip'], [/\bb+o+n+g+\b/gi, 'bong'], [/\bt+i+n+g+\b/gi, 'ting'],
    [/\bw+h+o+o+s+h+\b/gi, 'whoosh'], [/\bt+s{3,}\b/gi, 'tssss'], [/\bf+i+z{3,}\b/gi, 'fizzz'], [/\b([a-z])\1{3,}\b/gi, function(w){ return w.charAt(0) + w.charAt(0) + w.charAt(0); }]
  ];
  function speakable(t){
    SOUNDS.forEach(function(p){ t = t.replace(p[0], p[1]); });
    return t.replace(/\b[A-Z]{3,}\b/g, function(w){ return /^(BONG|BOOM|BANG)/.test(w) ? w.toLowerCase() : w.charAt(0) + w.slice(1).toLowerCase(); });
  }
  function say(text, onWord, onEnd){
    if (!canSpeak) return;
    stopTalk();
    var my = ++talkId, list = chunks(text), i = 0, v = voice(), base = RATES[speed];
    var gap = {full: speed==='normal'?420:speed==='slow'?560:700, comma: speed==='normal'?170:speed==='slow'?240:320, none: 60};
    speaking = true;
    (function next(){
      if (my !== talkId) return;
      if (i >= list.length) { speaking = false; if (onEnd) onEnd(); return; }
      var c = list[i++], u = new SpeechSynthesisUtterance(speakable(c.t));
      if (v) u.voice = v; u.lang = v ? v.lang : 'en-GB';
      var pitch = 1.08, rate = base;
      if (c.q) { pitch += 0.12; rate += 0.03; }          // a character speaking
      if (c.ask) { pitch += 0.08; }                       // a question lifts
      if (c.ex) { pitch += 0.1; rate += 0.05; }           // excitement
      if (/^(then|suddenly|just then|at last|but)\b/i.test(c.t)) rate -= 0.05; // build a little suspense
      u.pitch = Math.min(pitch, 1.5); u.rate = rate;
      if (onWord) { onWord(c.at); u.onboundary = function(e){ if (e.name==='word' || e.name===undefined) onWord(c.at + e.charIndex); }; }
      u.onend = function(){ if (my !== talkId) return; var g = gap[c.end]; if (c.q && list[i] && !list[i].q && /^[a-z]/.test(list[i].t)) g = gap.comma; timer = setTimeout(next, g); };
      u.onerror = u.onend;
      speechSynthesis.speak(u);
    })();
  }


  window.SQ_VOICE = {
    can: canSpeak,
    say: say, stop: stopTalk,
    speaking: function(){ return speaking; },
    speed: function(){ return LABEL[speed]; },
    nextSpeed: function(){ speed = speed==='normal'?'slow':speed==='slow'?'vslow':'normal'; store('sq-speed',speed); return LABEL[speed]; }
  };
})();
