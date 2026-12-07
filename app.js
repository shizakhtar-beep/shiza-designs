// Experience total counts up from August 2021 (5 years & 4 months as of December 2026), so it never needs editing
const CAREER_START=new Date(2021,7,1);
const years=document.querySelector('.years');
if(years){
  const now=new Date();
  const months=(now.getFullYear()-CAREER_START.getFullYear())*12+now.getMonth()-CAREER_START.getMonth()-(now.getDate()<CAREER_START.getDate()?1:0);
  const y=Math.floor(months/12), m=months%12;
  const plural=(n,w)=>`${n} ${w}${n===1?'':'s'}`;
  years.textContent=`(${plural(y,'year')}${m?` & ${plural(m,'month')}`:''})`;
}

// Tapping the pin knocks the photo down; a doodled face fills the gap until it comes back
const pin=document.querySelector('.pin'), photoWrap=document.querySelector('.photo-wrap');
pin.addEventListener('click',()=>{
  pin.classList.remove('back'); photoWrap.classList.remove('back');
  pin.classList.add('out'); photoWrap.classList.add('fallen');
  setTimeout(()=>{
    pin.classList.replace('out','back'); photoWrap.classList.replace('fallen','back');
  },4400);
});

// Each tap peels the tape's corner back further; the last tap pulls it off and the card drops
const tape=document.querySelector('.tape'), profile=document.querySelector('.profile');
const PEEL_STEPS=['10px','20px'];
let peeled=0;
tape.addEventListener('click',()=>{
  if(peeled<PEEL_STEPS.length){tape.style.setProperty('--s',PEEL_STEPS[peeled++]); return}
  tape.classList.add('off'); profile.classList.remove('back'); profile.classList.add('fallen');
  setTimeout(()=>{
    peeled=0; tape.style.setProperty('--s','0px'); tape.classList.remove('off');
    profile.classList.replace('fallen','back');
  },3000);
});

const tabs=[...document.querySelectorAll('.tab')];
const sections=tabs.map(t=>document.querySelector(t.getAttribute('href')));
const bar=document.querySelector('.tabs');

// Highlight the tab for the section currently under the sticky bar
function spy(){
  const line=bar.offsetHeight+120;
  let current=0;
  sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<=line) current=i});
  // At the very bottom, the last section wins even if it's short
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-2) current=sections.length-1;
  tabs.forEach((t,i)=>i===current?t.setAttribute('aria-current','true'):t.removeAttribute('aria-current'));
}
addEventListener('scroll',spy,{passive:true});
addEventListener('resize',spy);
spy();

// Work pages open over the main page when the hash names one (#nurture). Project pages (#shoutout) open from the
// Bricks Tech page and close back to it. Links opened in-site are pushed onto history, so closing goes back a step
// and the page you return to keeps its scroll position.
const casePages=[...document.querySelectorAll('.case-page')];
const openers=[];

document.querySelectorAll('.item-link,.sub-link').forEach(link=>link.addEventListener('click',e=>{
  e.preventDefault();
  openers.push(link);
  history.pushState({inSite:true},'',link.getAttribute('href'));
  route(true);
}));

function closeCase(){
  if(history.state&&history.state.inSite){history.back(); return}
  const open=casePages.find(p=>!p.hidden);
  history.replaceState(null,'',location.pathname+location.search+'#'+(open?.dataset.parent||'work'));
  route(false);
}
function route(forward){
  const target=casePages.find(p=>'#'+p.id===location.hash);
  let closed=false;
  casePages.forEach(p=>{
    if(p!==target&&!p.hidden){p.dataset.y=p.scrollTop; p.classList.remove('open'); p.hidden=true; closed=true}
  });
  if(target&&target.hidden){
    target.hidden=false;
    target.scrollTop=forward?0:(+target.dataset.y||0);
    requestAnimationFrame(()=>requestAnimationFrame(()=>{target.classList.add('open'); target.dispatchEvent(new Event('scroll'))}));
    if(forward) target.querySelector('.case-close').focus({preventScroll:true});
  }
  document.body.classList.toggle('case-open',!!target);
  // popstate and hashchange can both fire for one Back; only hand focus back when a page actually closed
  if(!forward&&closed&&openers.length){const el=openers.pop(); requestAnimationFrame(()=>el.focus({preventScroll:true}))}
}
casePages.forEach(p=>p.querySelectorAll('.case-close').forEach(b=>b.addEventListener('click',closeCase)));
addEventListener('keydown',e=>{if(e.key==='Escape'&&casePages.some(p=>!p.hidden)) closeCase()});
addEventListener('popstate',()=>route(false));
addEventListener('hashchange',()=>route(false));
route(false);

// Index tabs on the side of a work page scroll to their section and follow along as you read
casePages.forEach(page=>{
  const tabs=[...page.querySelectorAll('.side-tabs button')];
  if(!tabs.length) return;
  const targets=tabs.map(t=>page.querySelector('#'+t.dataset.target));
  tabs.forEach((t,i)=>t.addEventListener('click',()=>targets[i].scrollIntoView({behavior:'smooth',block:'start'})));
  const nav=page.querySelector('.side-tabs'), folder=page.querySelector('.folder');
  let shift=0;
  const follow=()=>{
    if(page.hidden) return;
    // Slide the stuck tabs up as the folder ends, so they never hang below it
    const natural=nav.getBoundingClientRect().bottom-shift;
    shift=Math.min(0,folder.getBoundingClientRect().bottom-16-natural);
    nav.style.transform=shift?`translateY(${shift}px)`:'';
    let current=-1;
    targets.forEach((el,i)=>{if(el.getBoundingClientRect().top<=200) current=i});
    tabs.forEach((t,i)=>i===current?t.setAttribute('aria-current','true'):t.removeAttribute('aria-current'));
  };
  page.addEventListener('scroll',follow,{passive:true});
  addEventListener('resize',follow);
  follow();
});

// Selected text gets a rough, translucent highlighter stroke drawn over each line, instead of the browser's flat box
const hlLayer=document.createElement('div');
hlLayer.className='hl-layer';
document.body.append(hlLayer);
document.documentElement.classList.add('hl-on');
function paintHighlight(){
  hlLayer.textContent='';
  const sel=getSelection();
  if(!sel.rangeCount||sel.isCollapsed) return;
  const rects=[...sel.getRangeAt(0).getClientRects()].filter(r=>r.width>2&&r.height>4&&r.height<64);
  rects.forEach((r,i)=>{
    const mark=document.createElement('span');
    mark.className='hl-mark';
    // Slightly uneven strokes, like a real highlighter pass
    const tilt=[-.6,.4,-.2][i%3], lift=[1,-1,0][i%3];
    Object.assign(mark.style,{left:r.left-3+'px',top:r.top+2+lift+'px',width:r.width+6+'px',height:r.height-2+'px',transform:`rotate(${tilt}deg)`});
    hlLayer.append(mark);
  });
}
document.addEventListener('selectionchange',()=>requestAnimationFrame(paintHighlight));
addEventListener('scroll',paintHighlight,{passive:true,capture:true});
addEventListener('resize',paintHighlight);

// Numbers count up from zero (scores, reading time as m:ss)
function countUp(n){
  const time=n.hasAttribute('data-count-time'), end=+(n.dataset.count||n.dataset.countTime), t0=performance.now(), dur=1600;
  const fmt=v=>time?`${Math.floor(v/60)}:${String(Math.floor(v%60)).padStart(2,'0')}`:Math.round(v);
  const step=t=>{const k=Math.min(1,(t-t0)/dur), e=1-Math.pow(1-k,3); n.textContent=fmt(end*e); if(k<1) requestAnimationFrame(step)};
  requestAnimationFrame(step);
}

// Playground pieces animate as each one scrolls into view, not when its section first appears, so the lower half of
// a tall board hasn't already played by the time you reach it. A scroll check (not an observer) so nothing can stay
// hidden if the page is in a background tab.
if(matchMedia('(prefers-reduced-motion: reduce)').matches){
  document.querySelectorAll('[data-count],[data-count-time]').forEach(n=>{const v=+(n.dataset.count||n.dataset.countTime); n.textContent=n.hasAttribute('data-count-time')?`${Math.floor(v/60)}:${String(v%60).padStart(2,'0')}`:v});
}else{
  document.documentElement.classList.add('reveal-on');
  const counters='[data-count],[data-count-time]';
  // Skill chips slide in one after another, so each list needs its order
  document.querySelectorAll('.skill-chips').forEach(ul=>[...ul.children].forEach((li,i)=>li.style.setProperty('--i',i)));
  let pending=[...document.querySelectorAll(`[data-reveal],.pg-sec>:not(.sw-infos,.wr-cards),.sw-infos>*,.wr-cards>*,.sw-pills,.wl-strip,.wl-sps>*,.wl-stats>*,.art-grid,.skill-chips,${counters}`)];
  const reveal=()=>{
    pending=pending.filter(el=>{
      const r=el.getBoundingClientRect(), line=innerHeight*(el.hasAttribute('data-reveal')?.92:.82);
      if(!r.width||r.top>=line||r.bottom<=0) return true;
      if(el.matches(counters)) countUp(el);
      else if(el.matches('.art-grid')){
        // The whole gallery drops in together, row by row and left to right, as soon as it reaches the screen
        el.querySelectorAll('.art-col').forEach((col,c)=>col.querySelectorAll('figure').forEach((f,r)=>{f.style.animationDelay=`${r*160+c*70}ms`; f.addEventListener('animationend',()=>{f.classList.add('landed'); f.style.animationDelay=''},{once:true}); f.classList.add('in')}));
      }
      else {el.classList.add('in'); el.dispatchEvent(new Event('reveal'))}
      return false;
    });
    if(!pending.length) removeEventListener('scroll',reveal,true);
  };
  addEventListener('scroll',reveal,{passive:true,capture:true});
  addEventListener('resize',reveal);
  addEventListener('hashchange',()=>setTimeout(reveal,400));
  reveal();
}

// Wilt: the stage slider swaps the plant for each of its nine wilt stages. It plays through once by itself the
// first time it scrolls into view, then is yours to drag.
document.querySelectorAll('.wl-scrub').forEach(box=>{
  const srcs=box.dataset.srcs.split(' '), health=box.dataset.health.split(' ').map(Number);
  const img=box.querySelector('img'), range=box.querySelector('input'), nums=box.querySelectorAll('.wl-scrub-t b'), bar=box.querySelector('.wl-bar');
  srcs.forEach(src=>{new Image().src=src});
  const show=i=>{
    img.src=srcs[i]; img.alt=`A monstera at stage ${i+1} of 9`; range.value=i;
    nums[0].textContent=i+1; nums[1].textContent=health[i];
    bar.style.setProperty('--hp',health[i]+'%'); bar.style.setProperty('--hp-n',health[i]);
  };
  let timer=null;
  range.addEventListener('input',()=>{clearInterval(timer); show(+range.value)});
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  box.addEventListener('reveal',()=>{
    let i=0; show(0);
    timer=setInterval(()=>{if(++i>=srcs.length){clearInterval(timer); return} show(i)},550);
  },{once:true});
});

// Wilt: the app's butterfly visits the board. It comes in from a side, wanders in a wavy line to a perch (a plant
// on screen, never a wilted one), rests with slow wing beats, then leaves. Only while the Wilt page is open.
document.querySelectorAll('.wl-fly').forEach(fly=>{
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const board=fly.parentElement, page=fly.closest('.case-page');
  const rand=(a,b)=>a+Math.random()*(b-a);
  const perches=()=>[...board.querySelectorAll('.wl-sp img,.wl-st:nth-child(-n+3) img,.wl-scrub-img,.wl-dec .wl-dv-plant,.wl-bfly-art')].filter(el=>{
    const r=el.getBoundingClientRect(); return r.width&&r.top>60&&r.bottom<innerHeight-40;
  });
  const at=el=>{const b=board.getBoundingClientRect(), r=el.getBoundingClientRect(); return {x:r.left-b.left+r.width*rand(.3,.7)-fly.offsetWidth/2, y:r.top-b.top+r.height*rand(.05,.25)-fly.offsetHeight}};
  const path=(from,to)=>{const pts=[], phase=rand(0,6), lift=rand(26,48);
    for(let i=1;i<=8;i++){const t=i/9, s=1-t*.7; pts.push({x:from.x+(to.x-from.x)*t+rand(-26,26)*s, y:from.y+(to.y-from.y)*t+Math.sin(phase+t*Math.PI*2.8)*lift*s})}
    return [from,...pts,to].map(p=>({transform:`translate(${p.x}px,${p.y}px) scaleX(${to.x<from.x?-1:1})`}));
  };
  let busy=false;
  const visit=async()=>{
    if(busy||page.hidden) return;
    const options=perches(); if(!options.length) return;
    busy=true;
    const b=board.getBoundingClientRect(), side=Math.random()<.5, y0=Math.max(0,-b.top)+rand(80,innerHeight*.6);
    const start={x:side?-50:board.clientWidth+20,y:y0}, perch=at(options[Math.floor(Math.random()*options.length)]);
    fly.style.opacity=1;
    await fly.animate(path(start,perch),{duration:7000,easing:'ease-in-out',fill:'forwards'}).finished.catch(()=>{});
    fly.classList.add('perched');
    await new Promise(r=>setTimeout(r,rand(3500,5500)));
    fly.classList.remove('perched');
    const away={x:Math.random()<.5?-60:board.clientWidth+30,y:perch.y-rand(120,260)};
    await fly.animate(path(perch,away),{duration:5500,easing:'ease-in',fill:'forwards'}).finished.catch(()=>{});
    fly.style.opacity=0; busy=false;
  };
  let timer;
  const loop=()=>{timer=setTimeout(async()=>{await visit(); loop()},busy?1000:rand(4000,9000))};
  const watch=()=>{clearTimeout(timer); if(!page.hidden){timer=setTimeout(async()=>{await visit(); loop()},2500)}};
  addEventListener('hashchange',watch); watch();
});

// Wilt: the stage row shows one species at a time. It cycles through all seven once it is on screen, until someone
// picks one.
document.querySelectorAll('.wl-tabs').forEach(tabs=>{
  const strip=tabs.nextElementSibling, base=strip.dataset.base, btns=[...tabs.children], imgs=[...strip.querySelectorAll('img')];
  let cur=0, timer=null;
  const show=i=>{
    cur=i; btns.forEach((b,k)=>b.setAttribute('aria-selected',k===i?'true':'false'));
    strip.classList.add('swap');
    setTimeout(()=>{imgs.forEach((img,k)=>{img.src=`${base}st-${btns[i].dataset.sp}-${k+1}.svg`}); strip.classList.remove('swap')},250);
  };
  btns.forEach((b,i)=>b.addEventListener('click',()=>{clearInterval(timer); timer=null; show(i)}));
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  strip.addEventListener('reveal',()=>{timer=setInterval(()=>show((cur+1)%btns.length),3200)},{once:true});
});
