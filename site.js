const reduced=matchMedia('(prefers-reduced-motion: reduce)');
if(document.getElementById('waves')){
const group=document.getElementById('waves');

const toggle=document.querySelector('.motion-toggle');
let paused=reduced.matches, inView=true, frame=0, phase=0, last=0;
const paths=Array.from({length:23},(_,j)=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('opacity',(.4+Math.abs(j-11)/32).toFixed(2));group.appendChild(p);return p;});
function draw(t){paths.forEach((p,j)=>{let d='';for(let x=40;x<=440;x+=5){const u=(x-40)/400;const y=240+(j-11)*6+Math.sin(u*Math.PI*2+(j-11)*.12+t)*Math.sin(u*Math.PI)*100;d+=(x===40?'M':'L')+x+','+y.toFixed(2);}p.setAttribute('d',d);});}
function animate(now){if(paused||!inView||document.hidden){frame=0;last=0;return;}if(last)phase+=Math.min(now-last,50)*.00035;last=now;draw(phase);frame=requestAnimationFrame(animate);}
function sync(){toggle.textContent=paused?'Play animation':'Pause animation';toggle.setAttribute('aria-pressed',String(paused));if(paused||!inView||document.hidden){cancelAnimationFrame(frame);frame=0;last=0;}else if(!frame)frame=requestAnimationFrame(animate);}
toggle.addEventListener('click',()=>{paused=!paused;sync();});reduced.addEventListener('change',()=>{paused=reduced.matches;sync();});document.addEventListener('visibilitychange',sync);
new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;sync();}).observe(document.querySelector('.art'));
draw(0);sync();

}
const reveals=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){if(!reduced.matches)e.target.classList.add('reveal');reveals.unobserve(e.target);}});},{threshold:.12});document.querySelectorAll('.section-head,.research,.teaching>div,.about>div,.footer-panel,.page-title,.page-link,.person').forEach(e=>reveals.observe(e));
const progress=document.getElementById('reading-progress');const back=document.querySelector('.back-top');let ticking=false;
function scrollState(){const total=document.documentElement.scrollHeight-innerHeight;progress.style.transform='scaleX('+(total>0?Math.min(1,scrollY/total):0)+')';back.hidden=scrollY<550;ticking=false;}
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(scrollState);}},{passive:true});addEventListener('resize',scrollState);scrollState();document.getElementById('year').textContent=new Date().getFullYear();
