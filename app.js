/* Robot Academy — app logic */
const START = new Date(2026, 11, 14); // 14 Dec 2026 = Day 1 date
const KEY = 'robot-academy-v1';
const $ = s => document.querySelector(s);
const app = $('#app');

function load(){ try{ return JSON.parse(localStorage.getItem(KEY)) || {}; }catch(e){ return {}; } }
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }
const S = Object.assign({done:{}, stars:0, streak:0, last:null, unlockAll:false}, load());

const dayKey = d => d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
const today = () => { const t=new Date(); t.setHours(0,0,0,0); return t; };
function dateOpen(n){ // lesson n opens on START + (n-1) days; Day 1 is open from install
  if(n===1 || S.unlockAll) return true;
  const d=new Date(START); d.setDate(d.getDate()+n-1); return today()>=d;
}
function status(n){
  if(S.done[n]) return 'done';
  const prevDone = n===1 || S.done[n-1];
  if(prevDone && dateOpen(n) && LESSONS[n].steps) return 'today';
  return 'locked';
}
function lockReason(n){
  if(!(n===1 || S.done[n-1])) return 'Finish Day '+(n-1)+' first!';
  if(!dateOpen(n)){ const d=new Date(START); d.setDate(d.getDate()+n-1);
    return 'Opens on '+d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'short'})+' 🔒'; }
  return 'Coming soon 🔧';
}
function toast(t){ const e=document.createElement('div'); e.className='locked-msg'; e.textContent=t; document.body.appendChild(e); setTimeout(()=>e.remove(),2200); }

/* ---------- voice: read every screen aloud ---------- */
if(S.voice===undefined) S.voice=true;
let VOICE=null;
function pickVoice(){ const vs=speechSynthesis.getVoices(); VOICE = vs.find(v=>/en-GB/i.test(v.lang)&&/female|google/i.test(v.name)) || vs.find(v=>/^en/i.test(v.lang)) || null; }
if('speechSynthesis' in window){ pickVoice(); speechSynthesis.onvoiceschanged=pickVoice; }
function clean(html){
  const d=document.createElement('div'); d.innerHTML=(html||'').replace(/</g,' <'); d.querySelectorAll('svg,img').forEach(e=>e.remove()); d.querySelectorAll('.chip,.blk').forEach(e=>e.append(', '));
  return d.textContent.replace(/micro:bit/gi,'micro bit').replace(/→/g,' to ').replace(/·/g,', ').replace(/[▾⬇⬆✕●⇄…➜]/g,' ')
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu,'').replace(/\s+/g,' ')
    .replace(/\s+,/g,',').replace(/(,\s*)+/g,', ').replace(/,\s*([.!?])/g,'$1').replace(/^[,\s]+|[,\s]+$/g,'').trim();
}
function say(text){
  if(!('speechSynthesis' in window) || !S.voice || !text) return;
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(text); u.rate=0.88; u.pitch=1.05; if(VOICE){u.voice=VOICE; u.lang=VOICE.lang;} else u.lang='en-GB';
  speechSynthesis.speak(u);
}
function stepSpeech(st){
  if(st.type==='quiz'){
    const opts=st.opts.map(clean); const allText=opts.every(o=>o.length);
    return clean(st.q).replace(/[.?]*$/,'?')+' '+(allText? 'Is it: '+opts.join(', or, ')+'?' : 'Tap the right picture.');
  }
  if(st.type==='draw') return clean(st.title)+'. '+clean(st.text);
  if(st.badge && !st.title && !st.text) return 'Copy the picture. Then press next.';
  const h=clean(st.html);
  return [st.adult?'Grown-up step':'', clean(st.title), h.length<160?h:'', clean(st.text)].filter(Boolean)
    .map(p=>/[.!?]$/.test(p)?p:p+'.').join(' ');
}

/* ---------- path screen ---------- */
let taps=0, tapT;
function home(){
  const offs=[0,-70,-110,-70,0,70,110,70];
  let h=`<div class="top"><div class="brand">🤖 Robot Academy</div><div class="stats"><span id="streak">🔥 ${S.streak}</span><span>⭐ ${S.stars}</span></div></div><div class="path" id="path">`;
  let i=0;
  for(const st of STAGES){
    h+=`<div class="stage" style="background:${st.color}">${st.name}<small>${st.sub}</small></div><div class="nodes">`;
    for(const n of st.days){
      const s=status(n), L=LESSONS[n];
      h+=`<button class="node ${s}" data-n="${n}" style="background:${st.color};box-shadow:0 8px 0 ${st.shadow};left:${offs[i%8]}px">${s==='done'?'✓':s==='locked'?'🔒':L.icon}<span class="lbl">Day ${n}<br>${L.title}</span></button>`;
      i++;
    }
    h+='</div>';
  }
  h+='</div>';
  app.innerHTML=h;
  app.querySelectorAll('.node').forEach(b=>b.onclick=()=>{
    const n=+b.dataset.n, s=status(n);
    if(s==='locked') return toast(lockReason(n));
    play(n);
  });
  // parent unlock: tap the streak 5 times quickly
  $('#streak').onclick=()=>{ taps++; clearTimeout(tapT); tapT=setTimeout(()=>taps=0,1500);
    if(taps>=5){ taps=0; if(confirm('Grown-up: unlock all days that are ready?')){ S.unlockAll=true; save(); home(); } } };
  const t=app.querySelector('.node.today'); if(t) t.scrollIntoView({block:'center'});
}

/* ---------- lesson player ---------- */
function play(n){
  const L=LESSONS[n]; let i=0, earned=0;
  // preload every picture in this lesson so each step shows instantly (and gets cached for offline)
  window._pre = L.steps.flatMap(st=>[...((st.html||'').matchAll(/src="([^"]+)"/g))].map(m=>{const im=new Image(); im.src=m[1]; return im;}));
  const wrap=document.createElement('div'); wrap.className='lesson'; document.body.appendChild(wrap);
  function render(){
    const st=L.steps[i], pct=Math.round(i/L.steps.length*100);
    let body='', canGo=true;
    if(st.type==='step'){
      body=`${st.adult?'<div class="adult">👤 Grown-up step</div>':`<div class="badge-step">${st.badge||'Step '+(i+1)}</div>`}${st.title?`<h1>${st.title}</h1>`:''}${st.html}<p>${st.text||''}</p>`;
    } else if(st.type==='quiz'){
      canGo=false;
      body=`<div class="badge-step">Quick check</div><h1>${st.q}</h1><div class="opts">${st.opts.map((o,k)=>`<div class="opt" data-k="${k}">${o}</div>`).join('')}</div><div class="fb" id="fb"></div>`;
    } else if(st.type==='draw'){
      body=`<div class="badge-step">Your turn</div><h1>${st.title}</h1><div class="drawgrid">${'<div></div>'.repeat(25)}</div><p>${st.text}</p>`;
    }
    wrap.innerHTML=`<div class="lbar"><button class="x">✕</button><div class="prog"><div style="width:${pct}%"></div></div><button class="spk" id="spk" title="Hear it again">🔊</button><button class="spk mute" id="mute" title="Voice on/off">${S.voice?'🗣️':'🔇'}</button></div><div class="card">${body}</div><div class="bottom"><button class="go ${canGo?'':'off'}" id="go">${st.type==='quiz'?'CHECK':'NEXT'}</button></div>`;
    wrap.querySelector('.x').onclick=()=>{ speechSynthesis?.cancel(); wrap.remove(); home(); };
    const spoken=stepSpeech(st);
    wrap.querySelector('#spk').onclick=()=>{ const v=S.voice; S.voice=true; say(spoken); S.voice=v; };
    wrap.querySelector('#mute').onclick=()=>{ S.voice=!S.voice; save(); if(!S.voice) speechSynthesis.cancel(); else say(spoken); wrap.querySelector('#mute').textContent=S.voice?'🗣️':'🔇'; };
    say(spoken);
    const go=wrap.querySelector('#go');
    if(st.type==='quiz'){
      let pick=null, checked=false;
      wrap.querySelectorAll('.opt').forEach(o=>o.onclick=()=>{ if(checked)return;
        wrap.querySelectorAll('.opt').forEach(x=>x.classList.remove('sel')); o.classList.add('sel'); pick=+o.dataset.k; go.classList.remove('off'); });
      go.onclick=()=>{
        if(pick===null) return;
        if(!checked){
          checked=true; const right=pick===st.ok;
          wrap.querySelector(`.opt[data-k="${pick}"]`).classList.add(right?'ok':'bad');
          if(!right) wrap.querySelector(`.opt[data-k="${st.ok}"]`).classList.add('ok');
          $('#fb').innerHTML = right ? '<span style="color:#58a700">Yes! ⭐</span>' : '<span style="color:#ea2b2b">Not quite — the green one is right.</span>';
          if(right) earned++;
          say(right ? 'Yes! Well done!' : 'Not quite. The green one is right.');
          go.textContent='NEXT';
        } else next();
      };
    } else {
      if(st.type==='draw') wrap.querySelectorAll('.drawgrid div').forEach(c=>c.onclick=()=>c.classList.toggle('on'));
      go.onclick=next;
    }
  }
  function next(){ i++; if(i>=L.steps.length) finish(); else render(); }
  function finish(){
    const first=!S.done[n];
    const gained = first ? 3 + earned : 0;
    if(first){
      S.done[n]=true; S.stars+=gained;
      const t=today(), y=new Date(t); y.setDate(y.getDate()-1);
      if(S.last!==dayKey(t)) S.streak = (S.last===dayKey(y)) ? S.streak+1 : 1;
      S.last=dayKey(t); save();
    }
    const stageDone = STAGES.find(s=>s.days[s.days.length-1]===n);
    wrap.remove();
    const c=document.createElement('div'); c.className='cele';
    c.innerHTML=`<div class="big">${stageDone?'🏅':'⭐'}</div><h1>Day ${n} done!</h1>
      ${stageDone?`<div style="font-size:28px;font-weight:900;margin-top:8px">${stageDone.name} badge!</div>`:''}
      <div class="row"><span>⭐ +${gained}</span><span>🔥 ${S.streak} day${S.streak===1?'':'s'}</span></div>
      <button class="go" style="max-width:420px;background:#1e90ff;box-shadow:0 6px 0 #1670c9">CONTINUE</button>`;
    document.body.appendChild(c);
    say(`Day ${n} done!`+(gained?` You got ${gained} stars.`:'')+(stageDone?` You earned the ${stageDone.name} badge!`:''));
    c.querySelector('button').onclick=()=>{ c.remove(); home(); };
  }
  render();
}
home();
