/* ===== announcements slider + news page ===== */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl=u=>/^https:\/\/[^\s"'<>]+$/.test(u)?u:'#';
const IMG={"fb": "assets/img/factora-banner.jpg", "fa": "assets/img/factora-avatar.jpg", "ma": "assets/img/minidiamond-avatar.jpg"};
const YT_MD='https://www.youtube.com/@MiniDiamond1',TT_MD='https://www.tiktok.com/@minidiamond1_',YT_FX='https://www.youtube.com/@factoraexplains101';
const DIA='<svg viewBox="0 0 320 100" preserveAspectRatio="xMidYMid slice"><rect width="320" height="100" fill="#000"/><path d="M160 14l36 36-36 36-36-36z" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/></svg>';
const go=(t,u,n)=>{u=esc(safeUrl(u));return `<a class="sbtn" href="${u}" target="_blank" rel="noopener noreferrer" data-go="${u}" data-nm="${esc(n)}">${esc(t)}</a>`;};
const DIAW='<svg viewBox="0 0 620 100" preserveAspectRatio="xMidYMid slice"><rect width="620" height="100" fill="#000"/><path d="M310 14l36 36-36 36-36-36z" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/></svg>';
const tile=(plat,name,handle,url)=>`<a class="tile keep" href="${url}" target="_blank" rel="noopener noreferrer" data-go="${url}" data-nm="${plat}"><div class="tb">${DIA}</div><div class="tmeta"><img class="av" src="${IMG.ma}" alt="" draggable="false"><div><b>${name}</b><small>${handle}</small></div><span class="chip2">${plat}</span></div></a>`;

/* ---- edit these to post new announcements (only MiniDiamond + factora explains) ---- */
const SLIDES=[
 `<div class="stag">Announcement</div><h3>MiniDiamond Official Social Media</h3><p>Developer content and AI experiments. Find the official channels here:</p><div class="tiles">${tile('YouTube','MiniDiamond','@MiniDiamond1',YT_MD)}${tile('TikTok','MiniDiamond','@minidiamond1_',TT_MD)}</div>`,
 `<div class="stag">New videos</div><div class="mdb keep">${DIAW}</div><h3>Every Sunday and Thursday</h3><p>Which AI model builds the best game? Tests, experiments and code battles on YouTube.</p>${go('Watch on YouTube',YT_MD,'YouTube')}`,
 `<div class="stag">Now on YouTube</div><img class="fxb keep" src="${IMG.fb}" alt="" draggable="false"><div class="fxrow"><img class="av2 keep" src="${IMG.fa}" alt="" draggable="false"><div><h3 class="fxh">factora explains</h3><p class="fxt">See how the world works.</p></div></div>${go('Watch on YouTube',YT_FX,'Factora Explains')}`];
const CH={
 'MiniDiamond':{cls:'',name:'MiniDiamond',handle:'@MiniDiamond1',desc:'Developer content and AI experiments: testing which models build the best games. New videos on Sundays and Thursdays.',banner:DIAW,avatar:IMG.ma,btns:[['YouTube',YT_MD,'YouTube'],['TikTok',TT_MD,'TikTok']]},
 'Factora Explains':{cls:'fx',name:'factora explains',handle:'@factoraexplains101',desc:'Technology, science and interesting facts through 3D simulations, visual explanations and educational videos.',banner:`<img src="${IMG.fb}" alt="" draggable="false">`,avatar:IMG.fa,btns:[['YouTube',YT_FX,'Factora Explains']]}};
/* news + banner live in data/announcements.json (edit that file to post) */
let NEWS=[];
const THUMB={diamond:DIA,'factora-banner':`<img class="keep" src="${IMG.fb}" alt="" draggable="false">`,'factora-avatar':`<img class="keep" src="${IMG.fa}" alt="" draggable="false">`};

/* external links get the custom confirm window */
document.addEventListener('click',async e=>{const a=e.target.closest('[data-go]');if(!a)return;e.preventDefault();
 if(await ask('Leave MiniDiamond?','You are about to open '+(a.dataset.nm||'this link')+' in a new tab.','Open'))window.open(a.dataset.go,'_blank','noopener,noreferrer');});

function buildSlider(host){
 host.innerHTML='<div class="sview">'+SLIDES.map(h=>'<div class="slide">'+h+'</div>').join('')+'</div>'
 +'<button class="sarr sprev" aria-label="Previous slide"><svg class="i" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button>'
 +'<button class="sarr snext" aria-label="Next slide"><svg class="i" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button><div class="sdots"></div><div class="sbar"><i></i></div>';
 const sl=[...host.querySelectorAll('.slide')],dots=host.querySelector('.sdots'),bar=host.querySelector('.sbar i');let i=0,t=null,hold=false,x0=null;
 const view=()=>host.closest('.view');
 sl.forEach((_,k)=>{const d=document.createElement('button');d.className='sdot';d.setAttribute('aria-label','Go to slide '+(k+1));d.onclick=()=>show(k);dots.appendChild(d);});
 function arm(){clearTimeout(t);bar.style.animation='none';void bar.offsetWidth;bar.style.animation='';
  t=setTimeout(()=>{(!hold&&document.visibilityState==='visible'&&view().classList.contains('active'))?show(i+1):arm();},6000);}
 function show(n){i=(n+sl.length)%sl.length;sl.forEach((s,k)=>{s.classList.toggle('on',k===i);s.classList.toggle('before',k<i);});
  [...dots.children].forEach((d,k)=>d.classList.toggle('on',k===i));arm();}
 host.querySelector('.sprev').onclick=()=>{sfx('click');show(i-1);};host.querySelector('.snext').onclick=()=>{sfx('click');show(i+1);};
 const pause=v=>{hold=v;host.classList.toggle('paused',v);};
 host.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')pause(true);});host.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){pause(false);arm();}});
 host.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))pause(true);});host.addEventListener('focusout',()=>{pause(false);arm();});
 host.addEventListener('pointerdown',e=>{x0=e.clientX;host._sw=false;});
 host.addEventListener('pointerup',e=>{if(x0===null)return;const dx=e.clientX-x0;x0=null;host._sw=Math.abs(dx)>10;if(Math.abs(dx)>45)show(i+(dx<0?1:-1));});
 host.addEventListener('click',e=>{if(host._sw){e.preventDefault();e.stopPropagation();host._sw=false;}},true);
 host.reset=()=>{sl.forEach(s=>s.classList.remove('on','before'));void host.offsetWidth;show(0);};show(0);}
buildSlider($('sliderHome'));buildSlider($('sliderNews'));

/* news list + filters (grouped by channel) */
let nf='All';
const TAGS=['All','MiniDiamond','Factora Explains'];
$('chips').innerHTML=TAGS.map(t=>`<button class="chipf" data-f="${t}">${t}</button>`).join('');
$('chips').addEventListener('click',e=>{const b=e.target.closest('.chipf');if(b){nf=b.dataset.f;sfx('click');renderNews();}});
function renderNews(){[...$('chips').children].forEach(b=>b.classList.toggle('on',b.dataset.f===nf));let k=0;
 $('newsList').innerHTML=Object.entries(CH).filter(([t])=>nf==='All'||nf===t).map(([t,c])=>
 `<section class="chsec ${c.cls}"><div class="chhead keep"><div class="chb">${c.banner}</div><div class="chrow"><img class="av3" src="${c.avatar}" alt="" draggable="false"><div class="chtxt"><h3>${c.name}</h3><small>${c.handle}</small></div><div class="chbtn">${c.btns.map(b=>go(b[0],b[1],b[2])).join('')}</div></div><p>${c.desc}</p></div>`
 +NEWS.filter(n=>n.tag===t).map(n=>`<article class="ncard ${c.cls}" style="animation-delay:${(k++)*80}ms"><div class="nth keep">${THUMB[n.thumb]||DIA}</div><div class="nbody"><div class="nmeta"><span class="tag ${c.cls}">${esc(n.tag)}</span><time>${esc(n.date)}</time></div><h3>${esc(n.title)}</h3><p>${esc(n.body)}</p><div class="nbtns">${(n.btns||[]).map(b=>go(b[0],b[1],b[2])).join('')}</div></div></article>`).join('')
 +'</section>').join('');}
renderNews();
const resetSliders=()=>{$('sliderHome').reset();$('sliderNews').reset();};
addEventListener('hashchange',()=>setTimeout(resetSliders,60));
new MutationObserver((m,o)=>{if(document.body.classList.contains('ready')){o.disconnect();setTimeout(resetSliders,900);}}).observe(document.body,{attributes:true,attributeFilter:['class']});
fetch('data/announcements.json',{cache:'no-cache'}).then(r=>r.ok?r.json():Promise.reject(r.status)).then(d=>{
 if(Array.isArray(d.news)){NEWS=d.news;renderNews();}
 const bn=document.querySelector('#banner span');if(bn&&typeof d.banner==='string'){if(d.banner)bn.textContent=d.banner;else $('banner').classList.add('gone');}
}).catch(()=>{});
