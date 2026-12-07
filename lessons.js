/* ---------- drawing helpers ---------- */
const PAT = {
  heart:['.#.#.','#####','#####','.###.','..#..'],
  small:['.....','.#.#.','.###.','..#..','.....'],
  happy:['.....','.#.#.','.....','#...#','.###.'],
  sad:['.....','.#.#.','.....','.###.','#...#'],
  surprised:['.#.#.','.....','..#..','.#.#.','..#..'],
  asleep:['.....','##.##','.....','.###.','.....'],
  note:['..###','..#.#','..#.#','###.#','###..'],
  off:['.....','.....','.....','.....','.....'],
  n0:['.##..','#..#.','#..#.','#..#.','.##..'],
  n1:['..#..','.##..','..#..','..#..','.###.'],
  n2:['###..','...#.','.##..','#....','####.'],
  n3:['###..','...#.','.##..','...#.','###..'],
  n4:['..##.','.#.#.','#..#.','####.','...#.'],
  n5:['####.','#....','###..','...#.','###..'],
  n6:['..#..','.#...','###..','#..#.','.##..']
};
const COL = {basic:'#1e90ff',input:'#d400d4',music:'#e63022',math:'#9400d3',loops:'#00aa00',logic:'#00a4a6',vars:'#dc143c',led:'#5c2d91'};
let _gid=0;
function board(p='off', s=1, btn){
  const g=PAT[p]; let leds=''; const id='gl'+(_gid++);
  for(let r=0;r<5;r++)for(let c=0;c<5;c++){const on=g[r][c]==='#';
    leds+=`<rect x="${104+c*20}" y="${62+r*20}" width="10" height="14" rx="2" fill="${on?'#ff2a2a':'#5a1c1c'}" ${on?`filter="url(#${id})"`:''}/>`;}
  const ring=b=>btn===b?'stroke="#ffc800" stroke-width="7"':'';
  return `<svg width="${300*s}" height="${240*s}" viewBox="0 0 300 240"><defs><filter id="${id}"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
  <rect x="10" y="10" width="280" height="220" rx="22" fill="#1a1a1a"/><rect x="10" y="190" width="280" height="40" fill="#c8a24a"/>
  ${[30,90,150,210,270].map(x=>`<circle cx="${x}" cy="210" r="11" fill="#1a1a1a"/>`).join('')}
  <rect x="130" y="22" width="40" height="14" rx="3" fill="#888"/>
  <circle cx="45" cy="110" r="22" fill="#333" ${ring('A')}/><circle cx="45" cy="110" r="13" fill="#111"/><text x="45" y="155" fill="#fff" font-size="22" font-weight="900" text-anchor="middle" font-family="Nunito,Arial">A</text>
  <circle cx="255" cy="110" r="22" fill="#333" ${ring('B')}/><circle cx="255" cy="110" r="13" fill="#111"/><text x="255" y="155" fill="#fff" font-size="22" font-weight="900" text-anchor="middle" font-family="Nunito,Arial">B</text>
  ${leds}</svg>`;
}
function ico(p,sz=7){const g=PAT[p];let s=`<svg width="${5*sz+4}" height="${5*sz+4}">`;
  for(let r=0;r<5;r++)for(let c=0;c<5;c++)s+=`<rect x="${c*(sz+1)}" y="${r*(sz+1)}" width="${sz}" height="${sz}" rx="1" fill="${g[r][c]==='#'?'#ff2a2a':'#ccc'}"/>`;
  return `<span class="dd">${s}</svg></span>`;}
const B=(cat,h)=>`<div class="blk" style="background:${COL[cat]}">${h}</div>`;
const H=(cat,h,inner)=>`<div class="blk hat" style="background:${COL[cat]}">${h}</div><div class="cw" style="border-color:${COL[cat]}">${inner.join('')}</div>`;
const C=(cat,h,inner)=>`<div class="blk" style="background:${COL[cat]}">${h}</div><div class="cw" style="border-color:${COL[cat]};margin-left:0">${inner.join('')}</div>`;
const STACK=(...parts)=>`<div class="blocks">${parts.join('<div class="gap"></div>')}</div>`;
const TAB=(cat,name)=>`<span class="blk" style="display:inline-flex;background:${COL[cat]};font-size:20px;padding:6px 14px">● ${name}</span>`;
const tablet=(inner)=>`<svg width="230" height="170" viewBox="0 0 200 150"><rect x="5" y="5" width="190" height="140" rx="14" fill="#333"/><rect x="15" y="15" width="170" height="120" rx="4" fill="#f4f4f4"/>${inner}</svg>`;
const SEND=tablet('<rect x="30" y="35" width="70" height="16" rx="4" fill="#1e90ff"/><rect x="38" y="55" width="80" height="16" rx="4" fill="#1e90ff"/><rect x="104" y="98" width="70" height="24" rx="12" fill="#6a4cff"/><text x="139" y="115" fill="#fff" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="13">Send</text>');
const bat=(x,y)=>`<g transform="translate(${x},${y})"><rect width="40" height="110" rx="6" fill="#ff8c00"/><rect width="40" height="28" rx="6" fill="#222"/><rect x="13" y="-7" width="14" height="9" rx="2" fill="#bbb"/><text x="20" y="72" fill="#fff" font-size="22" font-weight="900" text-anchor="middle" font-family="Nunito">+</text></g>`;
const box=`<svg width="200" height="220" viewBox="0 0 200 220"><rect x="20" width="130" height="150" rx="10" fill="#222"/><rect x="32" y="12" width="48" height="126" rx="4" fill="#444"/><rect x="90" y="12" width="48" height="126" rx="4" fill="#444"/><path d="M85 150 C 85 200, 150 190, 170 200" stroke="#ddd" stroke-width="6" fill="none"/><rect x="165" y="190" width="26" height="18" rx="3" fill="#fff" stroke="#999" stroke-width="2"/></svg>`;
const A='<span class="arrow">➜</span>';
const SENDSTEP={type:'step',title:'Press Send',html:`<div class="pic">${SEND}</div>`,text:'Then look at your micro:bit.'};

/* ---------- lessons ----------
 step: {type:'step', title, html, text, adult?}
 quiz: {type:'quiz', q, opts:[html...], ok:index}
 draw: {type:'draw', title, text}
*/
const STAGES=[
 {name:'Coding',sub:'Teach the board',color:'#1e90ff',shadow:'#1670c9',days:[1,2,3,4,5,6]},
 {name:'Circuits',sub:'Lights & sensors',color:'#58cc02',shadow:'#46a302',days:[7,8,9,10,11]},
 {name:'Moving parts',sub:'Motors!',color:'#ff9600',shadow:'#cc7800',days:[12,13,14,15,16]},
 {name:'Robots',sub:'Build a robot car',color:'#ce82ff',shadow:'#a568cc',days:[17,18,19,20,21]}
];

const LESSONS={
1:{title:'Wake up your micro:bit',icon:'❤️',steps:[
 {type:'step',title:'Day 1!',html:`<div class="pic">${board('heart',1.4)}</div>`,text:'Today you make your micro:bit show pictures.'},
 {type:'step',title:'You need',html:`<div class="pic">${board('off',.6)}${box}<svg width="140" height="150" viewBox="0 0 140 150">${bat(20,25)}${bat(80,25)}</svg></div>`,text:'Board, battery box, 2 batteries.'},
 {type:'step',title:'Put 2 batteries in the box',html:`<div class="pic"><svg width="140" height="150" viewBox="0 0 140 150">${bat(20,25)}${bat(80,25)}</svg>${A}${box}</div>`,text:'Flat end goes on the spring.'},
 {type:'step',title:'Plug the box into the board',html:`<div class="pic">${box}${A}${board('heart',.9)}</div>`,text:'The board wakes up. Do what it says!'},
 {type:'step',adult:true,title:'Connect the tablet',html:`<div class="pic">${board('off',.8)}<span class="arrow">⇄</span>${tablet('<text x="100" y="70" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="22">micro:bit</text><text x="100" y="105" text-anchor="middle" font-size="28">🔗</text>')}</div>`,text:'Open the micro:bit app. A grown-up connects the board.'},
 {type:'step',title:'Find the blue blocks',html:`<div class="pic">${TAB('basic','Basic')}${A}${STACK(H('basic','on start',[B('basic','show icon '+ico('heart')+' ▾')]))}</div>`,text:'Drag show icon inside on start. It clicks in.'},
 SENDSTEP,
 {type:'step',title:'You did it! 🎉',html:`<div class="pic">${board('heart',1.3)}</div>`,text:'That is your first program.'},
 {type:'quiz',q:'Which block runs first, when the board starts?',opts:[STACK(H('basic','on start',[B('basic','show icon '+ico('heart'))])),STACK(H('input','on button <span class="pill">A</span> pressed',[B('basic','show icon '+ico('heart'))]))],ok:0},
 {type:'step',title:'A = happy. B = sad.',html:`<div class="pic">${STACK(H('input','on button <span class="pill">A ▾</span> pressed',[B('basic','show icon '+ico('happy'))]),H('input','on button <span class="pill">B ▾</span> pressed',[B('basic','show icon '+ico('sad'))]))}${A}${board('happy',.6,'A')}${board('sad',.6,'B')}</div>`,text:'Pink blocks live in '+TAB('input','Input')+'. Then press Send.'},
 {type:'step',title:'Shake it!',html:`<div class="pic">${STACK(H('input','on <span class="pill">shake ▾</span>',[B('basic','show icon '+ico('surprised'))]))}${A}<div style="transform:rotate(-12deg)">${board('surprised',.9)}</div></div>`,text:'Send, then shake the board.'},
 {type:'quiz',q:'You press B. What shows?',opts:[board('happy',.5),board('sad',.5)],ok:1},
 {type:'draw',title:'Your turn: draw a picture',text:'Tap the lights. Then make it on the board with '+TAB('basic','show leds')+'.'}
]},
2:{title:'Make music',icon:'🎵',steps:[
 {type:'step',title:'Day 2: music!',html:`<div class="pic">${board('note',1.3)}</div>`,text:'Your micro:bit has a speaker. Let us make it sing.'},
 {type:'step',title:'Find the red blocks',html:`<div class="pic">${TAB('music','Music')}${A}${STACK(H('input','on button <span class="pill">A ▾</span> pressed',[B('music','play tone <span class="num">Middle C</span> for <span class="num">1 beat</span>')]))}</div>`,text:'Put play tone inside on button A.'},
 SENDSTEP,
 {type:'step',title:'Press A. Hear it?',html:`<div class="pic">${board('note',1,'A')}<span style="font-size:80px">🔊</span></div>`,text:'Beep! That is the note C.'},
 {type:'step',title:'Make a tune: 3 notes',html:`<div class="pic">${STACK(H('input','on button <span class="pill">A ▾</span> pressed',[B('music','play tone <span class="num">Middle C</span> for <span class="num">1 beat</span>'),B('music','play tone <span class="num">Middle D</span> for <span class="num">1 beat</span>'),B('music','play tone <span class="num">Middle E</span> for <span class="num">1 beat</span>')]))}</div>`,text:'Blocks go top to bottom. The board plays them in order.'},
 {type:'quiz',q:'Which note plays FIRST?',opts:['<b>C</b>','<b>D</b>','<b>E</b>'],ok:0},
 {type:'step',title:'Button B: a doorbell',html:`<div class="pic">${STACK(H('input','on button <span class="pill">B ▾</span> pressed',[B('music','play tone <span class="num">High C</span> for <span class="num">½ beat</span>'),B('music','play tone <span class="num">Middle G</span> for <span class="num">1 beat</span>')]))}${A}${board('note',.7,'B')}</div>`,text:'Ding-dong! Send and press B.'},
 {type:'step',title:'Add a picture',html:`<div class="pic">${STACK(H('input','on button <span class="pill">B ▾</span> pressed',[B('basic','show icon '+ico('note')),B('music','play tone <span class="num">High C</span> for <span class="num">½ beat</span>'),B('music','play tone <span class="num">Middle G</span> for <span class="num">1 beat</span>')]))}</div>`,text:'Now it shows a note while it rings.'},
 {type:'quiz',q:'Blocks run in which order?',opts:['Top to bottom ⬇','Bottom to top ⬆'],ok:0},
 {type:'step',title:'⭐ Challenge',html:`<div class="pic" style="font-size:70px">⭐ 🎶</div>`,text:'Play Twinkle Twinkle: C C G G A A G.'}
]},
3:{title:'Dice',icon:'🎲',steps:[
 {type:'step',title:'Day 3: make a dice',html:`<div class="pic">${board('n4',1.2)}<span style="font-size:90px">🎲</span></div>`,text:'Shake the board, get a number.'},
 {type:'step',title:'Purple blocks are maths',html:`<div class="pic">${TAB('math','Math')}${A}${B('math','pick random <span class="num">1</span> to <span class="num">6</span>')}</div>`,text:'Pick random means: the board chooses a surprise number.'},
 {type:'step',title:'Build the dice',html:`<div class="pic">${STACK(H('input','on <span class="pill">shake ▾</span>',[B('basic','show number '+`<span class="blk" style="background:${COL.math};font-size:18px;padding:4px 10px">pick random <span class="num">1</span> to <span class="num">6</span></span>`)]))}</div>`,text:'Put pick random inside show number.'},
 SENDSTEP,
 {type:'step',title:'Shake! Shake! Shake!',html:`<div class="pic">${board('n3',.7)}${board('n6',.7)}${board('n1',.7)}</div>`,text:'A new number every time.'},
 {type:'quiz',q:'Can this dice show 7?',opts:['Yes','No'],ok:1},
 {type:'step',title:'Make it a game',html:`<div class="pic" style="font-size:70px">👦 🆚 👨</div>`,text:'Play with a grown-up. Highest number wins!'},
 {type:'step',title:'⭐ Challenge',html:`<div class="pic">${B('math','pick random <span class="num">1</span> to <span class="num">?</span>')}</div>`,text:'Make a dice that goes to 10. Change 6 to 10.'}
]},
4:{title:'Loops: a beating heart',icon:'💓',steps:[
 {type:'step',title:'Day 4: forever!',html:`<div class="pic">${board('heart',1)}${A}${board('small',1)}</div>`,text:'Make a heart that beats and never stops.'},
 {type:'step',title:'The forever block',html:`<div class="pic">${TAB('basic','Basic')}${A}${STACK(H('basic','forever',[B('basic','…')]))}</div>`,text:'Forever repeats the blocks inside, again and again.'},
 {type:'step',title:'Build the heartbeat',html:`<div class="pic">${STACK(H('basic','forever',[B('basic','show icon '+ico('heart')),B('basic','pause <span class="num">500</span> ms'),B('basic','show icon '+ico('small')),B('basic','pause <span class="num">500</span> ms')]))}</div>`,text:'Pause means wait a little. 500 is half a second.'},
 SENDSTEP,
 {type:'step',title:'It beats! 💓',html:`<div class="pic">${board('heart',.8)}${board('small',.8)}${board('heart',.8)}</div>`,text:'It goes round and round. That is a LOOP.'},
 {type:'quiz',q:'Make the heart beat FASTER. Pause should be:',opts:['<b>200</b>','<b>2000</b>'],ok:0},
 {type:'step',title:'Add a beat sound',html:`<div class="pic">${STACK(H('basic','forever',[B('basic','show icon '+ico('heart')),B('music','play tone <span class="num">Low C</span> for <span class="num">¼ beat</span>'),B('basic','show icon '+ico('small')),B('basic','pause <span class="num">500</span> ms')]))}</div>`,text:'Boom… boom… boom…'},
 {type:'quiz',q:'When does forever stop?',opts:['After 1 time','Never'],ok:1},
 {type:'step',title:'⭐ Challenge',html:`<div class="pic">${board('happy',.6)}${board('surprised',.6)}${board('asleep',.6)}</div>`,text:'Make a face that changes forever: happy, surprised, asleep.'}
]},
5:{title:'Counting clicker',icon:'🔢',steps:[
 {type:'step',title:'Day 5: count!',html:`<div class="pic">${board('n0',.8)}${A}${board('n1',.8)}${A}${board('n2',.8)}</div>`,text:'Every press of A adds 1.'},
 {type:'step',title:'A variable is a box',html:`<div class="pic" style="font-size:90px">📦<span style="font-size:60px;font-weight:900">= 3</span></div>`,text:'A variable is a box that keeps a number.'},
 {type:'step',title:'Make a variable',html:`<div class="pic">${TAB('vars','Variables')}${A}<span class="blk" style="background:#fff;color:#333;border:3px solid #ccc">Make a Variable… → <b>&nbsp;count</b></span></div>`,text:'Name it count.'},
 {type:'step',title:'Start at 0',html:`<div class="pic">${STACK(H('basic','on start',[B('vars','set <span class="pill">count</span> to <span class="num">0</span>')]))}</div>`,text:'The box starts empty: 0.'},
 {type:'step',title:'A adds 1',html:`<div class="pic">${STACK(H('input','on button <span class="pill">A ▾</span> pressed',[B('vars','change <span class="pill">count</span> by <span class="num">1</span>'),B('basic','show number <span class="pill">count</span>')]))}</div>`,text:'Change by 1 means: add 1 to the box.'},
 SENDSTEP,
 {type:'quiz',q:'count is 0. You press A three times. count is now:',opts:['<b>1</b>','<b>3</b>','<b>0</b>'],ok:1},
 {type:'step',title:'B goes back to 0',html:`<div class="pic">${STACK(H('input','on button <span class="pill">B ▾</span> pressed',[B('vars','set <span class="pill">count</span> to <span class="num">0</span>'),B('basic','show number <span class="pill">count</span>')]))}</div>`,text:'Now B is a reset button.'},
 {type:'step',title:'⭐ Challenge',html:`<div class="pic" style="font-size:70px">🏃‍♂️ 👟</div>`,text:'Change on button A to on shake. Now it counts your jumps!'}
]},
6:{title:'Night light',icon:'🌙',steps:[
 {type:'step',title:'Day 6: it can see light!',html:`<div class="pic">${board('happy',.8)}<span class="arrow">☀️</span><span class="arrow">🌙</span>${board('asleep',.8)}</div>`,text:'The LEDs can also feel how bright it is.'},
 {type:'step',title:'If … else',html:`<div class="pic">${TAB('logic','Logic')}${A}${STACK(C('logic','if <span class="pill">…</span> then',[B('basic','…')]),C('logic','else',[B('basic','…')]))}</div>`,text:'If means: only when something is true.'},
 {type:'step',title:'Build it',html:`<div class="pic">${STACK(H('basic','forever',[C('logic','if <span class="pill">light level  &lt;  50</span> then',[B('basic','show icon '+ico('asleep'))]),C('logic','else',[B('basic','show icon '+ico('happy'))])]))}</div>`,text:'Light level is in '+TAB('input','Input')+'. Less than 50 = dark.'},
 SENDSTEP,
 {type:'step',title:'Cover it with your hand',html:`<div class="pic"><span style="font-size:90px">✋</span>${A}${board('asleep',.8)}</div>`,text:'Dark → it falls asleep. Take your hand away → happy!'},
 {type:'quiz',q:'The room is dark. What shows?',opts:[board('asleep',.5),board('happy',.5)],ok:0},
 {type:'step',title:'Make it a real night light',html:`<div class="pic">${STACK(C('logic','if <span class="pill">light level  &lt;  50</span> then',[B('basic','show leds  ✨ (tap all 25)')]))}</div>`,text:'Show all the lights when it is dark. Try it at bedtime!'},
 {type:'quiz',q:'"If" checks if something is…',opts:['True','Purple'],ok:0},
 {type:'step',title:'🏅 Coding stage complete!',html:`<div class="pic" style="font-size:100px">🏅</div>`,text:'Tomorrow: real lights and sensors from the big kit!'}
]}
};
/* ---------- Days 7–21: built from the official ELECFREAKS Nezha cases ---------- */
const IMG=f=>`<img class="shot" src="${IMGBASE}${f}" alt="">`;
const CHIPS=a=>`<div class="chips">${a.map(x=>`<span class="chip">${x}</span>`).join('')}</div>`;
function makeCase(c, o){
  const K=CASES[c], s=[];
  s.push({type:'step',title:o.title+' '+o.icon,html:`<div class="pic">${IMG(K.intro[0])}</div>`,text:o.hello});
  s.push({type:'step',title:'You need',html:CHIPS(o.need),text:'Find these in the box first.'});
  K.build.forEach((f,i)=>s.push({type:'step',badge:'Build 🧱',title:i===0?'Let’s build!':'',html:`<div class="pic">${IMG(f)}</div>`,text:i===0?'Find the parts in the blue box. Then copy the picture.':''}));
  s.push({type:'step',title:'Plug in the wires',html:`<div class="pic">${IMG(K.conn[0])}</div>`,text:o.wire});
  s.push({type:'step',adult:!!o.adultExt,title:'Add the extensions',html:`<div class="pic">${K.ext.map(f=>`<img class="shot small" src="${IMGBASE}${f}" alt="">`).join('')}</div>`,text:'New project → Extensions → search '+o.ext.map(x=>`<b>${x}</b>`).join(' and ')+'.'});
  s.push({type:'step',title:'Make this code',html:`<div class="pic">${IMG(K.code[0])}</div>`,text:o.codeTip||'Copy the blocks. Same colours, same order.'});
  s.push(SENDSTEP);
  s.push({type:'step',title:'Does it work? 🎉',html:`<div class="pic">${IMG(K.result[0])}</div>`,text:o.result});
  if(o.quiz) s.push(Object.assign({type:'quiz'},o.quiz));
  s.push({type:'step',title:'⭐ Challenge',html:`<div class="pic" style="font-size:80px">⭐</div>`,text:o.challenge});
  return {title:o.short,icon:o.icon,steps:s};
}
const W=(...p)=>p.join(' · ');
Object.assign(LESSONS,{
 7:makeCase('07',{short:'Smart lamp',title:'A smart lamp',icon:'💡',adultExt:true,ext:['PlanetX'],
   hello:'A lamp that turns on by itself when it gets dark.',need:['micro:bit','Nezha board','yellow LED','1 wire','bricks'],
   wire:'Yellow LED → port J1.',result:'Cover it with your hand. The lamp turns on!',
   quiz:{q:'The room gets dark. The LED goes…',opts:['ON 💡','OFF'],ok:0},challenge:'Make the micro:bit show a moon when the lamp is on.'}),
 8:makeCase('04',{short:'Lamp with a switch',title:'Lamp with a switch',icon:'🔘',ext:['PlanetX'],
   hello:'Press the switch, the lamp turns on. Press again, it turns off.',need:['micro:bit','Nezha board','crash sensor','yellow LED','2 wires','bricks'],
   wire:W('Switch (crash sensor) → J1','Yellow LED → J2'),result:'Click the switch. On! Click again. Off!',
   quiz:{q:'The crash sensor is a kind of…',opts:['Switch 🔘','Motor ⚙️'],ok:0},challenge:'Make it beep every time you press the switch.'}),
 9:makeCase('37',{short:'Traffic lights',title:'Traffic lights',icon:'🚦',ext:['PlanetX'],
   hello:'Red, yellow, green — like a real street!',need:['micro:bit','Nezha board','red LED','yellow LED','green LED','3 wires','bricks'],
   wire:W('Red → J1','Yellow → J2','Green → J3'),result:'Red… yellow… green… and again, forever.',
   codeTip:'Pause 5000 = 5 seconds. Pause 2000 = 2 seconds.',
   quiz:{q:'Pause 2000 waits for…',opts:['2 seconds','20 seconds'],ok:0},challenge:'Make the green light last longer: 8 seconds.'}),
 10:makeCase('02',{short:'Plant alarm',title:'Plant watering alarm',icon:'🪴',ext:['PlanetX'],
   hello:'It tells you when your plant is thirsty.',need:['micro:bit','Nezha board','soil sensor','red LED','green LED','3 wires','bricks'],
   wire:W('Soil sensor → J2','Red → J3','Green → J4'),result:'Dry soil → red light. Wet soil → green light. Try a cup of water!',
   quiz:{q:'The red light is on. The plant needs…',opts:['Water 💧','Sleep 😴'],ok:0},challenge:'Make it play a sound when the soil is dry.'}),
 11:makeCase('09',{short:'Intruder alarm',title:'Intruder alarm',icon:'🚨',ext:['PlanetX'],
   hello:'The sonar has eyes. It sees when someone comes close!',need:['micro:bit','Nezha board','sonar:bit','red LED','green LED','3 wires','bricks'],
   wire:W('Sonar → J1','Red → J2','Green → J3'),result:'Walk up to it. Red light and alarm! Walk away. Green.',
   quiz:{q:'The sonar measures…',opts:['How far things are 📏','How hot it is 🌡️'],ok:0},challenge:'Guard your room door with it tonight!'}),
 12:makeCase('03',{short:'Automatic gate',title:'Automatic gate',icon:'🚧',adultExt:true,ext:['PlanetX','nezha'],
   hello:'Today things MOVE. A gate that opens when a car comes.',need:['micro:bit','Nezha board','servo (grey)','sonar:bit','1 wire','bricks'],
   wire:W('Servo → S1','Sonar → J1'),result:'Put your hand near. The gate opens by itself!',
   quiz:{q:'Which part moves the gate?',opts:['Servo ⚙️','LED 💡'],ok:0},challenge:'Make the gate wait longer before it closes.'}),
 13:makeCase('08',{short:'Speed-dial fan',title:'Speed-dial fan',icon:'🌀',ext:['PlanetX','nezha'],
   hello:'Turn the knob. The fan goes slow… or FAST!',need:['micro:bit','Nezha board','motor (red)','knob (trimpot)','1 wire','bricks'],
   wire:W('Knob → J1','Motor → M1'),result:'Turn the knob. Faster! Slower!',
   quiz:{q:'The red motor plugs into a port that starts with…',opts:['M','J'],ok:0},challenge:'Show the speed as a number on the micro:bit.'}),
 14:makeCase('21',{short:'Turning fan',title:'Turning fan',icon:'🌬️',ext:['nezha'],
   hello:'A fan that blows AND turns side to side.',need:['micro:bit','Nezha board','motor (red)','servo (grey)','bricks'],
   wire:W('Servo → S1','Motor → M1'),result:'Press A: fan on. Press B: fan off.',
   quiz:{q:'This fan uses how many moving parts?',opts:['2','5'],ok:0},challenge:'Make the fan turn on with a shake.'}),
 15:makeCase('47',{short:'Car wipers',title:'Car wipers',icon:'🌧️',ext:['nezha'],
   hello:'Swish, swish! Wipers like on a car window.',need:['micro:bit','Nezha board','motor (red)','bricks'],
   wire:'Motor → M1.',result:'Press A: faster. Press B: slower.',
   codeTip:'This code has a variable called i. It is the speed box!',
   quiz:{q:'Press A two times. The wiper is…',opts:['Faster','Slower'],ok:0},challenge:'Show a rain cloud on the screen while it wipes.'}),
 16:makeCase('48',{short:'Walking robot',title:'Walking robot',icon:'🤖',ext:['nezha'],
   hello:'Big build day! A robot that walks with legs.',need:['micro:bit','Nezha board','motor (red)','lots of bricks'],
   wire:'Motor → M1.',result:'Press A: it walks! Press B: it stops.',
   quiz:{q:'To stop the robot, press…',opts:['B','A'],ok:0},challenge:'Make it walk backwards. Try speed -100.'}),
 17:makeCase('10',{short:'Speed-dial car',title:'Your first car!',icon:'🏎️',ext:['PlanetX','nezha'],
   hello:'Robots stage! Build a car with two motors.',need:['micro:bit','Nezha board','2 motors','knob (trimpot)','1 wire','2 wheels','bricks'],
   wire:W('Knob → J1','Motors → M1 and M4'),result:'Turn the knob. Zoom!',
   quiz:{q:'A car turns left when…',opts:['One wheel is slower','Both wheels stop'],ok:0},challenge:'Make the car spin in a circle.'}),
 18:makeCase('11',{short:'Line-following car',title:'Line-following car',icon:'〰️',ext:['PlanetX','nezha'],
   hello:'The car follows a black line all by itself!',need:['micro:bit','Nezha board','2 motors','line sensor','1 wire','the map','bricks'],
   wire:W('Line sensor → J1','Motors → M1 and M4'),result:'Put it on the map. It follows the line!',
   quiz:{q:'The line sensor looks at…',opts:['The floor ⬇','The sky ⬆'],ok:0},challenge:'Make your own track with black tape.'}),
 19:makeCase('12',{short:'Wall-avoiding car',title:'Wall-avoiding car',icon:'🧱',ext:['PlanetX','nezha'],
   hello:'The car sees walls and turns away. Clever!',need:['micro:bit','Nezha board','2 motors','sonar:bit','1 wire','bricks'],
   wire:W('Sonar → J1','Motors → M1 and M4'),result:'Let it drive. It turns before it hits the wall!',
   quiz:{q:'Which part are the car’s eyes?',opts:['Sonar 👀','Motor'],ok:0},challenge:'Make it stop instead of turn. Then beep!'}),
 20:makeCase('01',{short:'Mechanical shrimp',title:'Mechanical shrimp',icon:'🦐',ext:['PlanetX','nezha'],
   hello:'The biggest build! A shrimp that walks and waves its claws.',need:['micro:bit','Nezha board','2 motors','servo','sonar:bit','lots of bricks'],
   wire:W('Sonar → J1','Servo → S1','Motors → M1 and M4'),result:'It walks, waves, and turns away from things!',
   quiz:{q:'The shrimp uses motors, a servo AND…',opts:['a sonar','a soil sensor'],ok:0},challenge:'Give your shrimp a name. Show it on the screen!'}),
 21:{title:'Your own invention',icon:'🏆',steps:[
   {type:'step',title:'Last day: YOU are the inventor 🏆',html:`<div class="pic" style="font-size:100px">💡🤖</div>`,text:'Today there are no instructions. You make something new.'},
   {type:'step',title:'1. Pick an idea',html:CHIPS(['🚗 a car that dances','🔔 a door bell','🐊 a snapping crocodile','🎮 a game','🌙 a bedtime light','✨ your own idea']),text:'Or think of your own!'},
   {type:'step',title:'2. Draw it on paper',html:`<div class="pic" style="font-size:100px">✏️📄</div>`,text:'Draw what it looks like. What moves? What lights up?'},
   {type:'step',title:'3. Pick your parts',html:CHIPS(['motor','servo','sonar','LED','knob','switch','line sensor','soil sensor']),text:'Which ones does your idea need?'},
   {type:'step',title:'4. Build it',html:`<div class="pic" style="font-size:100px">🧱</div>`,text:'Use the bricks. Look back at old days for help.'},
   {type:'step',title:'5. Code it',html:`<div class="pic">${STACK(H('input','on button <span class="pill">A ▾</span> pressed',[B('basic','…your idea…')]))}</div>`,text:'Start with one button. Add more when it works.'},
   {type:'step',title:'6. Show your family!',html:`<div class="pic" style="font-size:100px">👨‍👩‍👦 👏</div>`,text:'Tell them what it does and how you made it.'},
   {type:'step',title:'🏆 You finished Robot Academy!',html:`<div class="pic" style="font-size:120px">🏆</div>`,text:'21 days. Coding, circuits, motors and robots. Amazing!'}
 ]}
});
