const $=id=>document.getElementById(id);

/* background shapes */
(()=>{const kinds=['c','d','','c f','d f'];for(let i=0;i<14;i++){const s=document.createElement('div'),z=40+Math.random()*130;
 s.className='shape '+kinds[i%5];Object.assign(s.style,{width:z+'px',height:z+'px',left:Math.random()*100+'%',top:Math.random()*100+'%'});
 s.style.setProperty('--d',(20+Math.random()*20)+'s');s.style.setProperty('--s',(-Math.random()*20)+'s');
 s.style.setProperty('--x',(Math.random()*80-40)+'px');s.style.setProperty('--y',(Math.random()*80-40)+'px');$('bg').appendChild(s);}})();

/* lottie logo */
const e1={i:{x:[.4],y:[1]},o:{x:[.6],y:[0]}},e3={i:{x:[.4,.4,.4],y:[1,1,1]},o:{x:[.6,.6,.6],y:[0,0,0]}};
const anim={v:"5.7.0",fr:60,ip:0,op:120,w:200,h:200,nm:"diamond",ddd:0,assets:[],layers:[{ddd:0,ind:1,ty:4,nm:"d",sr:1,ip:0,op:120,st:0,
 ks:{o:{a:0,k:100},r:{a:0,k:45},p:{a:0,k:[100,100,0]},a:{a:0,k:[0,0,0]},s:{a:1,k:[{t:0,s:[78,78,100],...e3},{t:100,s:[100,100,100]}]}},
 shapes:[{ty:"gr",nm:"g",it:[{ty:"rc",d:1,nm:"r",s:{a:0,k:[78,78]},p:{a:0,k:[0,0]},r:{a:0,k:8}},
 {ty:"tm",nm:"t",s:{a:0,k:0},e:{a:1,k:[{t:0,s:[0],...e1},{t:85,s:[100]}]},o:{a:0,k:0},m:1},
 {ty:"st",nm:"s",c:{a:0,k:[1,1,1,1]},o:{a:0,k:100},w:{a:0,k:4},lc:2,lj:2},
 {ty:"tr",p:{a:0,k:[0,0]},a:{a:0,k:[0,0]},s:{a:0,k:[100,100]},r:{a:0,k:0},o:{a:0,k:100},sk:{a:0,k:0},sa:{a:0,k:0}}]}]}]};
if(window.lottie&&typeof window.lottie.loadAnimation==='function')lottie.loadAnimation({container:$('lottie'),renderer:'svg',loop:false,autoplay:true,animationData:anim});
else{$('lottie').style.display='none';$('fallback').style.display='block';}

/* footers */
document.querySelectorAll('.view').forEach(v=>{const f=document.createElement('footer');
 f.innerHTML='<span class="cpy">&copy;</span> 2026 MiniDiamond. All Rights Reserved.<br><a href="#/copyright">Copyright</a>&middot;<a href="#/terms">Terms of Service</a>&middot;<a href="#/privacy">Privacy Policy</a>&middot;<a href="#/news">News</a>&middot;<a href="#/credits">Credits</a><br><span style="opacity:.6">v1.27.0.1</span>';
 (v.querySelector('.doc')||v.querySelector('.inner')).appendChild(f);});

/* router */
const routes=['home','copyright','terms','privacy','credits','news'],titles={news:'News · MiniDiamond',credits:'Credits · MiniDiamond',home:'MiniDiamond',copyright:'Copyright · MiniDiamond',terms:'Terms of Service · MiniDiamond',privacy:'Privacy Policy · MiniDiamond'};
let cur='home';
function route(){let r=location.hash.replace(/^#\/?/,'')||'home';if(!routes.includes(r))r='home';cur=r;document.body.dataset.r=r;closeFind();sfx('route');tune();hidePops();
 document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v.id==='v-'+r));
 document.querySelectorAll('.dock a').forEach(a=>a.classList.toggle('on',a.dataset.r===r));
 document.title=titles[r];document.querySelector('.view.active').scrollTop=0;}
addEventListener('hashchange',route);route();

/* intro sequence */
setTimeout(()=>$('splashText').classList.add('in'),1500);
setTimeout(()=>$('splash').classList.add('out'),3600);
setTimeout(()=>verify(),4200);
$('bnClose').onclick=()=>$('banner').classList.add('gone');

/* clock */
const tick=()=>$('clock').textContent=new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});tick();setInterval(tick,15000);

/* toast */
let tt;function toast(m){$('toast').textContent=m;$('toast').classList.add('on');clearTimeout(tt);tt=setTimeout(()=>$('toast').classList.remove('on'),2400);}

/* custom confirm */
let mRes=null;
function ask(t,p,yes='Continue',img=false){sfx('open');$('mQR').style.display=img?'block':'none';if(img)$('mQR').src=document.querySelector('#qrCard img').src;$('mT').textContent=t;$('mP').textContent=p;$('mYes').textContent=yes;$('modal').classList.add('open');
 return new Promise(r=>mRes=r);}
function mClose(v){sfx('close');$('modal').classList.remove('open');if(mRes){mRes(v);mRes=null;}}
$('mYes').onclick=()=>mClose(true);$('mNo').onclick=()=>mClose(false);
$('modal').addEventListener('click',e=>{if(e.target===$('modal'))mClose(false);});

/* social links */
document.querySelectorAll('.ext').forEach(a=>a.addEventListener('click',async()=>{
 const h=a.dataset.href,n=a.dataset.name;
 if(!h){toast(n+' link coming soon');return;}
 if(await ask('Leave MiniDiamond?','You are about to open '+n+' in a new tab.','Open'))window.open(h,'_blank','noopener,noreferrer');}));

/* custom find */
let marks=[],idx=0;
function clearMarks(){document.querySelectorAll('mark.hit').forEach(m=>m.replaceWith(document.createTextNode(m.textContent)));
 document.querySelectorAll('.view').forEach(v=>v.normalize());marks=[];idx=0;$('fc').textContent='0/0';}
function doFind(){clearMarks();const q=$('fq').value.trim().toLowerCase();if(!q)return;
 const root=document.querySelector('.view.active'),w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];
 while(w.nextNode())if(w.currentNode.nodeValue.toLowerCase().includes(q))nodes.push(w.currentNode);
 nodes.forEach(n=>{const t=n.nodeValue,l=t.toLowerCase(),f=document.createDocumentFragment();let p=0,i;
  while((i=l.indexOf(q,p))>-1){f.append(t.slice(p,i));const m=document.createElement('mark');m.className='hit';m.textContent=t.slice(i,i+q.length);f.append(m);marks.push(m);p=i+q.length;}
  f.append(t.slice(p));n.replaceWith(f);});
 idx=0;show();}
function show(){marks.forEach(m=>m.classList.remove('cur'));if(!marks.length){$('fc').textContent='0/0';return;}
 marks[idx].classList.add('cur');marks[idx].scrollIntoView({block:'center',behavior:'smooth'});$('fc').textContent=(idx+1)+'/'+marks.length;}
function step(d){if(!marks.length)return;idx=(idx+d+marks.length)%marks.length;show();}
function openFind(){sfx('open');$('find').classList.add('open');$('fq').focus();$('fq').select();}
function closeFind(){if(!$('find').classList.contains('open'))return;$('find').classList.remove('open');clearMarks();$('fq').value='';$('fq').blur();}
$('fq').addEventListener('input',doFind);
$('fq').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();step(e.shiftKey?-1:1);}});
$('fNext').onclick=()=>step(1);$('fPrev').onclick=()=>step(-1);$('fX').onclick=closeFind;
$('bFind').onclick=()=>$('find').classList.contains('open')?closeFind():openFind();
$('bFull').onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();};

/* keybinds: keep Escape, F11, F5/refresh, zoom, Tab; block a few browser shortcuts */
addEventListener('keydown',e=>{
 const k=e.key,l=k.length===1?k.toLowerCase():k,c=e.ctrlKey||e.metaKey,inp=e.target.tagName==='INPUT';
 if(k==='Escape'){if($('modal').classList.contains('open'))mClose(false);else if($('find').classList.contains('open'))closeFind();else if(cur!=='home')location.hash='#/';return;}
 if(k==='F11'||k==='F5')return;
 if((c&&l==='f')||k==='F3'||(c&&l==='g')){e.preventDefault();openFind();return;}
 if(k==='F12'||(c&&e.shiftKey&&'ijc'.includes(l))||(c&&'uspo'.includes(l)&&l.length===1)||(c&&l==='a'&&!inp))e.preventDefault();
});
/* no context menu, drag, or copy outside the find box */
['contextmenu','dragstart','selectstart'].forEach(t=>addEventListener(t,e=>{if(!(e.target.tagName==='INPUT'))e.preventDefault();}));
['copy','cut'].forEach(t=>addEventListener(t,e=>{if(e.target.tagName!=='INPUT')e.preventDefault();}));

/* QR, collector, sparkles, vibe, session timer */
function showQR(){ask('Scan to pay','$MiniDiamond1 on CashApp','Open CashApp',true).then(ok=>{if(ok)window.open('https://cash.app/$MiniDiamond1','_blank','noopener,noreferrer');});}
$('bQR').onclick=showQR;$('qrCard').onclick=showQR;
function burst(x,y){for(let i=0;i<7;i++){const d=document.createElement('div'),a=Math.random()*6.28,r=30+Math.random()*40;d.className='spark';
 d.style.cssText=`left:${x}px;top:${y}px;--dx:${Math.cos(a)*r}px;--dy:${Math.sin(a)*r}px`;document.body.appendChild(d);setTimeout(()=>d.remove(),900);}}
addEventListener('pointerdown',e=>burst(e.clientX,e.clientY));

const t0=Date.now();setInterval(()=>{const t=Math.floor((Date.now()-t0)/1000);$('sess').textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0');},1000);
const vibes=['Stay shiny','Diamonds > everything','Built with love and pixels','Crafting cool things','Thanks for stopping by'];let vi=0;
setInterval(()=>{const v=$('vibe');v.style.opacity=0;setTimeout(()=>{vi=(vi+1)%vibes.length;v.textContent=vibes[vi];v.style.opacity=1;},400);},4500);

/* ===== game layer: autosave, collectibles, easter eggs ===== */
const EGGS={konami:'Konami Code',typed:'Magic Word',spin:'Spin Cycle',copy:'Copyright Clicker',hidden:'Hidden Diamond',patient:'Patience',credits:'Roll Credits'};
let S={g:0,e:[],m:false,th:'system'};
try{const r=JSON.parse(localStorage.getItem('md_save')||'null');if(r&&Number.isFinite(r.g))S={g:Math.max(0,r.g|0),e:(Array.isArray(r.e)?r.e:[]).filter(x=>EGGS[x]),m:!!r.m,th:['system','light','dark'].includes(r.th)?r.th:'system'};}catch(_){}
function save(stamp){try{localStorage.setItem('md_save',JSON.stringify(S));if(stamp)$('saved').textContent='Saved '+new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit',second:'2-digit'});}catch(_){$('saved').textContent='Autosave unavailable';}}
function render(){$('gemN').textContent=S.g;$('dgN').textContent=S.g;$('eggN').textContent=S.e.length+'/'+Object.keys(EGGS).length;
 $('eggL').textContent=S.e.length?S.e.map(k=>EGGS[k]).join(', '):'Hunt for hidden things';document.body.classList.toggle('gold',S.g>=50);}
function jump(el,c='jump'){el.classList.remove(c);void el.getBoundingClientRect();el.classList.add(c);el.addEventListener('animationend',()=>el.classList.remove(c),{once:true});}
function add(n){const old=S.g;S.g+=n;render();save();jump($('dockGems'));
 for(const m of [10,25,50,100,250,500])if(old<m&&S.g>=m)toast(m===50?'50 diamonds: golden mode unlocked!':m+' diamonds collected!');}
function egg(id){if(S.e.includes(id))return;S.e.push(id);add(10);sfx('egg');toast('Easter egg: '+EGGS[id]+' (+10)');render();save(true);burst(innerWidth/2,innerHeight/2);}
function plus(x,y,t){const d=document.createElement('div');d.className='plus';d.textContent=t;d.style.cssText=`left:${x}px;top:${y}px`;document.body.appendChild(d);setTimeout(()=>d.remove(),900);}
function spawnGem(mode){if(document.querySelectorAll('.cgem').length>14)return;
 const g=Math.random()<.12,d=document.createElement('button');d.className='cgem '+mode+(g?' gold':'');d.setAttribute('aria-label','collect diamond');
 d.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 2l10 10-10 10L2 12z"/></svg>';
 d.style.setProperty('--y',(12+Math.random()*68)+'vh');d.style.setProperty('--x',(3+Math.random()*92)+'vw');
 d.style.setProperty('--t',(mode==='fall'?3+Math.random()*2.5:13+Math.random()*8)+'s');
 d.addEventListener('pointerdown',e=>e.stopPropagation());
 d.addEventListener('click',e=>{const r=d.getBoundingClientRect(),v=g?5:1;add(v);sfx(g?'gold':'collect');plus(r.left+8,r.top,'+'+v);burst(r.left+18,r.top+18);d.remove();});
 d.addEventListener('animationend',e=>{if(e.target===d)d.remove();});document.body.appendChild(d);}
function rain(n){for(let i=0;i<n;i++)setTimeout(()=>spawnGem('fall'),i*120);}
const ready=()=>document.body.classList.contains('ready')&&document.visibilityState==='visible';

/* wiring */
$('resetBtn').onclick=()=>ask('Reset progress?','This clears your diamonds and easter eggs on this device.','Reset').then(ok=>{if(ok){S={g:0,e:[],m:S.m,th:S.th};render();save(true);toast('Progress reset');}});
let bc=0;$('brandGem').addEventListener('click',()=>{sfx('jump');jump($('brandGem'));if(++bc===7){egg('spin');jump($('brandGem'),'spin');}});
let cc=0;document.addEventListener('click',e=>{if(e.target.closest('.cpy')&&++cc===5)egg('copy');});
$('hgem').onclick=()=>egg('hidden');
let kb=[],lb='';const KON='arrowup,arrowup,arrowdown,arrowdown,arrowleft,arrowright,arrowleft,arrowright,b,a';
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key.toLowerCase();
 kb=[...kb,k].slice(-10);lb=(lb+(k.length===1?k:'')).slice(-7);
 if(kb.join()===KON){egg('konami');rain(30);}
 if(lb==='diamond'){egg('typed');rain(15);}});

/* background processes */
render();
setInterval(()=>save(true),10000);
addEventListener('pagehide',()=>save());document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')save();});
setInterval(()=>{if(ready()&&Math.random()<.75)spawnGem('drift');},5000);
setInterval(()=>{if(ready())jump($('brandGem'));},5500);
setInterval(()=>{if(!ready())return;const a=document.querySelectorAll('.shape'),s=a[Math.floor(Math.random()*a.length)];
 s.classList.add('hopping');setTimeout(()=>s.classList.remove('hopping'),950);},1800);
setTimeout(()=>egg('patient'),60000);
setTimeout(()=>{if(S.g>0||S.e.length)toast('Welcome back! '+S.g+' diamonds saved');},5200);

/* ===== audio: synthesized SFX + blended white-noise ambience (no files) ===== */
var AC=null,MG=null,SF=null,AM=null,LP=null,lastHov=0;
function noiseBuf(sec){const b=AC.createBuffer(1,AC.sampleRate*sec,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b;}
function initAudio(){
 if(AC)return;const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
 AC=new C();MG=AC.createGain();MG.gain.value=S.m?0:1;MG.connect(AC.destination);
 SF=AC.createGain();SF.gain.value=.5;SF.connect(MG);
 AM=AC.createGain();AM.gain.value=0;AM.connect(MG);
 /* white noise -> two filtered layers: low rumble + faint high air, blended with a soft drone */
 const n=AC.createBufferSource();n.buffer=noiseBuf(4);n.loop=true;
 LP=AC.createBiquadFilter();LP.type='lowpass';LP.frequency.value=900;LP.Q.value=.4;
 const g1=AC.createGain();g1.gain.value=.16;n.connect(LP);LP.connect(g1);g1.connect(AM);
 const hp=AC.createBiquadFilter();hp.type='highpass';hp.frequency.value=4000;
 const g2=AC.createGain();g2.gain.value=.02;n.connect(hp);hp.connect(g2);g2.connect(AM);n.start();
 [55,82.41,110.5].forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain(),l=AC.createOscillator(),lg=AC.createGain();
  o.frequency.value=f;g.gain.value=.035/(i+1);o.connect(g);g.connect(AM);o.start();
  l.frequency.value=.05+i*.03;lg.gain.value=.02/(i+1);l.connect(lg);lg.connect(g.gain);l.start();});
 const l2=AC.createOscillator(),lg2=AC.createGain();l2.frequency.value=.07;lg2.gain.value=350;l2.connect(lg2);lg2.connect(LP.frequency);l2.start();
 AM.gain.setTargetAtTime(.5,AC.currentTime,2.5);tune();
}
function tune(){if(!AC||!LP)return;LP.frequency.setTargetAtTime(cur==='home'?900:520,AC.currentTime,.8);}
function tone(f,t0,d,type='sine',v=.25,f2){if(!AC)return;const t=AC.currentTime+t0,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);
 if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 o.connect(g);g.connect(SF);o.start(t);o.stop(t+d+.05);}
function swoosh(d=.35,f1=300,f2=2500,v=.25){if(!AC)return;const t=AC.currentTime,n=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();
 n.buffer=noiseBuf(1);b.type='bandpass';b.Q.value=1.2;b.frequency.setValueAtTime(f1,t);b.frequency.exponentialRampToValueAtTime(f2,t+d);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d*.3);g.gain.linearRampToValueAtTime(0,t+d);n.connect(b);b.connect(g);g.connect(SF);n.start(t);n.stop(t+d+.05);}
const SFX={
 hover:()=>tone(880,0,.08,'sine',.05),
 click:()=>tone(300,0,.09,'triangle',.18,120),
 collect:()=>{tone(784,0,.15,'sine',.2);tone(1175,.07,.2,'sine',.18);},
 gold:()=>[784,988,1319,1568].forEach((f,i)=>tone(f,i*.07,.25,'sine',.2)),
 egg:()=>{[523,659,784,1047,1319].forEach((f,i)=>tone(f,i*.09,.35,'triangle',.2));swoosh(.6,400,4000,.12);},
 jump:()=>tone(220,0,.28,'sine',.28,640),
 open:()=>swoosh(.3,300,1800,.18),
 close:()=>swoosh(.25,1800,300,.15),
 route:()=>swoosh(.45,200,3000,.2),
 toggle:()=>tone(520,0,.1,'triangle',.15)};
function sfx(n){try{if(AC&&AC.state==='running'&&!S.m)SFX[n]();}catch(_){}}
function unlock(){try{initAudio();if(AC&&AC.state==='suspended'&&!S.m)AC.resume();}catch(_){}}
function sndIcon(){$('bSnd').innerHTML='<svg class="i" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/>'+(S.m?'<path d="M17 9l5 6M22 9l-5 6"/>':'<path d="M16.500 8.500a5 5 0 0 1 0 7M19 6a8.500 8.500 0 0 1 0 12"/>')+'</svg>';}
function setMute(m){S.m=m;if(AC)MG.gain.setTargetAtTime(m?0:1,AC.currentTime,.1);sndIcon();save();toast(m?'Sound off':'Sound on');
 if(!m){unlock();setTimeout(()=>sfx('toggle'),200);}}
$('bSnd').onclick=()=>setMute(!S.m);sndIcon();
['pointerdown','keydown','touchstart'].forEach(t=>addEventListener(t,unlock,{capture:true}));
addEventListener('pointerdown',()=>sfx('click'));
document.addEventListener('mouseover',e=>{const el=e.target.closest&&e.target.closest('.pill,.dock a,.dock button,.card,.cgem,.sbtn,.tile,.ncard,.chipf');
 if(el&&performance.now()-lastHov>90&&!el.contains(e.relatedTarget)){lastHov=performance.now();sfx('hover');}});
document.addEventListener('visibilitychange',()=>{if(!AC)return;if(document.visibilityState==='hidden')AC.suspend();else if(!S.m)AC.resume();});

/* ===== corner pop-up badges (hover a link pill) ===== */
const G=(id,a,b)=>`<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>`;
const POPS=[
 {n:'GitHub',k:'github',pos:'tl',c:'#a371f7',g:'rgba(163,113,247,.38)',t:'Code',svg:G('pa','#c9b0ff','#6e40c9')+'<rect x="4" y="4" width="40" height="40" rx="12" fill="url(#pa)"/><path d="M19 17l-7 7 7 7M29 17l7 7-7 7M26 14l-4 20" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'},
 {n:'YouTube',k:'youtube',pos:'tr',c:'#ff4d5a',g:'rgba(255,77,90,.38)',t:'Videos',svg:G('pb','#ff8a8a','#e11d2e')+'<circle cx="24" cy="24" r="20" fill="url(#pb)"/><path d="M20 15l14 9-14 9z" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>'},
 {n:'Discord Server',k:'discord',pos:'bl',c:'#7c8cff',g:'rgba(124,140,255,.38)',t:'Chat',svg:G('pc','#a9b4ff','#5865f2')+'<path d="M10 6h28a5 5 0 0 1 5 5v18a5 5 0 0 1-5 5H25l-9 8v-8h-6a5 5 0 0 1-5-5V11a5 5 0 0 1 5-5z" fill="url(#pc)"/><circle cx="16" cy="20" r="2.8" fill="#fff"/><circle cx="24" cy="20" r="2.8" fill="#fff"/><circle cx="32" cy="20" r="2.8" fill="#fff"/>'},
 {n:'Modrinth',k:'modrinth',pos:'br',c:'#1bd96a',g:'rgba(27,217,106,.38)',t:'Mods',svg:G('pd','#7dffb0','#0fae55')+'<path d="M24 3l18 10.500v21L24 45 6 34.500v-21z" fill="url(#pd)"/><path d="M24 24L6.500 13.500M24 24l17.500-10.500M24 24v20.500" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2.6" stroke-linejoin="round"/>'},
 {n:'Roblox',k:'roblox',pos:'bl s2',c:'#ff7a59',g:'rgba(255,122,89,.38)',t:'Games',svg:'<rect x="5" y="5" width="17" height="17" rx="4.500" fill="#ff7a59"/><rect x="26" y="5" width="17" height="17" rx="4.500" fill="#ffb347"/><rect x="5" y="26" width="17" height="17" rx="4.500" fill="#ff4f7b"/><rect x="26" y="26" width="17" height="17" rx="4.500" fill="#ff7a59" transform="rotate(12 34.500 34.500)"/>'},
 {n:'TikTok',k:'tiktok',pos:'tr s2',c:'#25f4ee',g:'rgba(37,244,238,.34)',t:'Clips',svg:'<rect x="7" y="21" width="35" height="22" rx="4.500" fill="#fe2c55"/><path d="M6 13l32-7 2 9-32 7z" fill="#25f4ee"/><path d="M14 11.500l5 8M23.500 9.500l5 8M33 7.500l5 8" stroke="#06121a" stroke-width="3.200" stroke-linecap="round"/><circle cx="24.500" cy="32" r="5" fill="#fff"/>'}];
POPS.push({n:'CashApp',k:'cashapp',pos:'br s2',c:'#3ddc84',g:'rgba(61,220,132,.38)',s:'support me',t:'Donate',svg:G('pe','#8dffbf','#12b858')+'<circle cx="24" cy="24" r="20" fill="url(#pe)"/><path d="M24 35s-11-6.500-11-15a6.500 6.500 0 0 1 11-4.500A6.500 6.500 0 0 1 35 20c0 8.500-11 15-11 15z" fill="#fff"/>'});
var pops={};
POPS.forEach(d=>{const el=document.createElement('div');el.className='popup '+d.pos;el.style.cssText=`--c:${d.c};--g:${d.g}`;
 el.innerHTML=`<div class="ico"><svg viewBox="0 0 48 48">${d.svg}</svg></div><small>${d.s||'find me for'}</small><b>${d.t}</b>`;document.body.appendChild(el);pops[d.n]=el;
 /* optional: official logo files live in assets/logos/<name>.svg and they replace these badges automatically */
 const im=new Image();im.onload=()=>{el.querySelector('.ico').replaceChildren(im);};im.src='assets/logos/'+d.k+'.svg';});
function popShow(n){const el=pops[n];if(!el||el.classList.contains('in'))return;el.classList.remove('out');el.classList.add('in');sfx('pop');}
function popHide(n){const el=pops[n];if(!el||!el.classList.contains('in'))return;el.classList.remove('in');el.classList.add('out');sfx('unpop');
 el.addEventListener('animationend',()=>el.classList.remove('out'),{once:true});}
function hidePops(){Object.values(pops||{}).forEach(e=>e.classList.remove('in','out'));}
SFX.pop=()=>tone(330,0,.2,'sine',.2,860);SFX.unpop=()=>tone(720,0,.16,'sine',.14,240);
document.querySelectorAll('.ext').forEach(a=>{const n=a.dataset.name;
 a.addEventListener('mouseenter',()=>popShow(n));a.addEventListener('mouseleave',()=>popHide(n));
 a.addEventListener('focus',()=>popShow(n));a.addEventListener('blur',()=>popHide(n));
 a.addEventListener('touchstart',()=>{popShow(n);setTimeout(()=>popHide(n),1700);},{passive:true});});

/* ===== theme (system / light / dark) ===== */
const mq=matchMedia('(prefers-color-scheme: light)');
const TI={system:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M5 19l1.500-1.500M17.500 6.500L19 5"/>',dark:'<path d="M20 14.500A8 8 0 1 1 9.500 4a6.500 6.500 0 0 0 10.500 10.500z"/>'};
function applyTheme(){document.documentElement.dataset.theme=S.th==='system'?(mq.matches?'light':'dark'):S.th;
 $('bTheme').innerHTML='<svg class="i" viewBox="0 0 24 24">'+TI[S.th]+'</svg>';$('bTheme').title='Theme: '+S.th;}
if(mq.addEventListener)mq.addEventListener('change',()=>{if(S.th==='system')applyTheme();});
$('bTheme').onclick=()=>{S.th={system:'light',light:'dark',dark:'system'}[S.th];applyTheme();save();sfx('toggle');
 toast('Theme: '+(S.th==='system'?'System ('+document.documentElement.dataset.theme+')':S.th==='light'?'Light':'Dark'));};
applyTheme();

/* ===== human check: risk score + local device ID; only challenges when suspicious ===== */
const VK='md_vid',LK='md_lock';
const lsGet=k=>{try{return JSON.parse(localStorage.getItem(k));}catch(_){return null;}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(_){}};
function cyrb(str){let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<str.length;i++){const c=str.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677);}
 a=Math.imul(a^(a>>>16),2246822507)^Math.imul(b^(b>>>13),3266489909);b=Math.imul(b^(b>>>16),2246822507)^Math.imul(a^(a>>>13),3266489909);return(4294967296*(2097151&b)+(a>>>0)).toString(16).padStart(14,'0');}
async function visitorId(){
 let gl='',cv='';
 try{const c=document.createElement('canvas').getContext('webgl'),x=c&&c.getExtension('WEBGL_debug_renderer_info');gl=x?String(c.getParameter(x.UNMASKED_RENDERER_WEBGL)):'';}catch(_){}
 try{const c=document.createElement('canvas');c.width=120;c.height=30;const x=c.getContext('2d');x.font='14px Arial';x.fillText('MiniDiamond 2026',4,18);cv=c.toDataURL().slice(-60);}catch(_){}
 const raw=[navigator.userAgent,navigator.language,(navigator.languages||[]).join(),navigator.platform,navigator.hardwareConcurrency,navigator.deviceMemory,screen.width+'x'+screen.height+'x'+screen.colorDepth,devicePixelRatio,Intl.DateTimeFormat().resolvedOptions().timeZone,navigator.maxTouchPoints,gl,cv].join('|');
 let id;try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(raw));id=[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('').slice(0,16);}catch(_){id=cyrb(raw);}
 return{id,gl};}
function assess(gl,known){const r=[],ua=navigator.userAgent;let sc=0;const add=(n,c)=>{sc+=n;r.push(c);};
 if(navigator.webdriver)add(3,'WD');
 if(/HeadlessChrome|PhantomJS|Selenium|Puppeteer|Playwright|\bbot\b|crawl|spider|curl|python/i.test(ua))add(3,'UA');
 if(!navigator.languages||!navigator.languages.length)add(2,'LG');
 if(!screen.width||!screen.height||!innerWidth||!innerHeight)add(2,'SZ');
 if(/Chrome\//.test(ua)&&!/Mobile|Android/i.test(ua)&&!window.chrome)add(1,'CH');
 if(/swiftshader|llvmpipe|software/i.test(gl))add(2,'GL');
 if(!Intl.DateTimeFormat().resolvedOptions().timeZone)add(1,'TZ');
 if(known===false)add(2,'ID');
 return{sc,r};}

const ICO={
 spin:'<svg viewBox="0 0 48 48" class="vspin"><path d="M24 5l19 19-19 19L5 24z" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>',
 ask:'<svg viewBox="0 0 48 48"><path d="M24 5l16 6v12c0 10-7 17-16 20-9-3-16-10-16-20V11z" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M17 24l5 5 9-10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/></svg>',
 ok:'<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="none" stroke="#4ade80" stroke-width="3"/><path d="M14 25l7 7 14-15" fill="none" stroke="#4ade80" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round" class="vdraw"/></svg>',
 err:'<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="none" stroke="#ff5a6a" stroke-width="3"/><path d="M16 16l16 16M32 16 16 32" fill="none" stroke="#ff5a6a" stroke-width="3.500" stroke-linecap="round"/></svg>'};
const SH={circle:'<circle cx="16" cy="16" r="11"/>',square:'<rect x="5" y="5" width="22" height="22" rx="3"/>',diamond:'<path d="M16 3l13 13-13 13L3 16z"/>',triangle:'<path d="M16 4l13 23H3z"/>'};
function vSet(ico,t,p,o={}){$('vIco').innerHTML=ico;$('vIco').classList.toggle('col',!!o.col);$('vT').textContent=t;$('vP').textContent=p;
 $('vBarW').hidden=!o.bar;$('vGrid').hidden=!o.grid;$('vRetry').hidden=!o.retry;$('vCode').hidden=!o.code;if(o.code)$('vCode').textContent='Error code: '+o.code;}
let vDone=false,vTries=0,vLockT=null;
function proceed(note){if(vDone)return;vDone=true;$('verify').classList.remove('show');
 document.body.classList.add('ready');$('dock').classList.add('show');$('banner').classList.add('show');if(note)setTimeout(()=>toast(note),900);}
function pass(id,shown){lsSet(VK,{id,t:Date.now()});vTries=0;
 if(!shown){proceed('Verified. Welcome back');return;}
 vSet(ICO.ok,'Verified','Welcome in.',{col:true});sfx('collect');setTimeout(()=>proceed(),1000);}
function vLock(until){$('verify').classList.add('show');vSet(ICO.err,'Too many tries','Please wait a moment before trying again.',{retry:true,col:true,code:'E-VERIFY-LOCK'});
 $('vRetry').disabled=true;clearInterval(vLockT);
 const t=()=>{const left=Math.ceil((until-Date.now())/1000);if(left<=0){clearInterval(vLockT);$('vRetry').disabled=false;$('vRetry').textContent='Retry';}else $('vRetry').textContent='Retry in '+left+'s';};t();vLockT=setInterval(t,500);}
function fail(code){sfx('fail');vTries++;
 if(vTries>=3){const u=Date.now()+30000;lsSet(LK,u);vTries=0;vLock(u);return;}
 vSet(ICO.err,'Verification failed',"We couldn't confirm you're human. Please try again.",{retry:true,col:true,code:'E-VERIFY-'+code});$('vRetry').textContent='Retry';}
function challenge(id,reasons){
 const keys=Object.keys(SH),target=keys[Math.floor(Math.random()*4)],t0=performance.now();
 vSet(ICO.ask,'Quick check','Tap the '+target+' to continue.',{grid:true});
 const g=$('vGrid');g.innerHTML='';
 keys.map(k=>[Math.random(),k]).sort((a,b)=>a[0]-b[0]).forEach(([,k])=>{const b=document.createElement('button');b.className='vopt';b.setAttribute('aria-label',k);
  b.innerHTML='<svg viewBox="0 0 32 32">'+SH[k]+'</svg>';
  b.onclick=e=>{const dt=performance.now()-t0;
   if(!e.isTrusted)return fail('SYNTH');if(k!==target)return fail('WRONG');if(dt<350)return fail('FAST');pass(id,true);};g.appendChild(b);});}
async function verify(){
 const lock=lsGet(LK)||0;if(lock>Date.now()){vLock(lock);return;}
 const v=await visitorId(),rec=lsGet(VK),known=rec&&rec.id?rec.id===v.id:null,{sc,r}=assess(v.gl,known);
 $('vId').textContent='ID '+v.id.slice(0,8);
 const fresh=!!rec&&known===true&&Date.now()-rec.t<6048e5;
 if(sc<=1&&fresh){pass(v.id,false);return;}              /* safe + recently verified: skip the screen */
 $('verify').classList.add('show');
 vSet(ICO.spin,'Checking your browser','This only takes a moment.',{bar:true});
 $('vBar').style.width='0';requestAnimationFrame(()=>requestAnimationFrame(()=>$('vBar').style.width='100%'));
 await new Promise(res=>setTimeout(res,1400));
 if(sc<=1)pass(v.id,true);else challenge(v.id,r);       /* suspicious: ask */
}
$('vRetry').onclick=()=>{vDone=false;verify();};
SFX.fail=()=>tone(220,0,.3,'sawtooth',.12,110);

/* ===== credits roll + donate popup + version ===== */
window.MD_VERSION='1.27.0.1';
console.log('%cMiniDiamond v1.27.0.1','font:600 13px system-ui;color:#fff;background:#000;padding:6px 12px;border-radius:99px;border:1px solid #fff');
(()=>{const r=$('roll');for(let i=0;i<30;i++){const sp=document.createElement('span'),z=8+Math.random()*12;sp.className='sp';
 sp.innerHTML='<svg viewBox="0 0 24 24" width="'+z+'" height="'+z+'"><path d="M12 0l2.500 9.500L24 12l-9.500 2.500L12 24l-2.500-9.500L0 12l9.500-2.500z" fill="currentColor"/></svg>';
 sp.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;animation-delay:'+(-Math.random()*3.4)+'s;animation-duration:'+(2.6+Math.random()*2.4)+'s';r.appendChild(sp);}})();
let rollPause=false,rollHold=0,rollPos=0,rollEnd=0,rollPrev='',lastT=0;
const RM=matchMedia('(prefers-reduced-motion: reduce)');
function rollLoop(t){requestAnimationFrame(rollLoop);const dt=Math.min(64,t-lastT)/1000;lastT=t;
 if(cur!==rollPrev){rollPrev=cur;if(cur==='credits'){rollPos=0;rollEnd=0;rollHold=t+2000;}}
 if(cur!=='credits'||rollPause||RM.matches||t<rollHold)return;
 const v=$('v-credits'),max=v.scrollHeight-v.clientHeight;
 if(Math.abs(v.scrollTop-rollPos)>2)rollPos=v.scrollTop;
 if(max>0&&rollPos>=max-1){if(!rollEnd){rollEnd=t;egg('credits');}
  if(t-rollEnd>2800){v.scrollTop=0;rollPos=0;rollEnd=0;rollHold=t+1800;}return;}
 rollPos+=dt*44;v.scrollTop=rollPos;}
requestAnimationFrame(rollLoop);
['wheel','touchstart','pointerdown','keydown'].forEach(e=>addEventListener(e,()=>{rollHold=performance.now()+3500;},{passive:true}));
$('rollCtl').onclick=()=>{rollPause=!rollPause;$('rollCtl').textContent=rollPause?'Play':'Pause';sfx('toggle');};


$('qrCard').addEventListener('mouseenter',()=>popShow('CashApp'));$('qrCard').addEventListener('mouseleave',()=>popHide('CashApp'));
/* frame-busting: stop other sites embedding this page (clickjacking) */
if(window.top!==window.self){try{window.top.location=window.self.location.href;}catch(_){document.documentElement.style.display='none';}}
