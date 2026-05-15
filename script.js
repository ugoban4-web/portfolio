// STARFIELD
const sf = document.getElementById('starfield');
const sctx = sf.getContext('2d');
let stars=[], SW, SH;
function resizeSF(){ SW=sf.width=window.innerWidth; SH=sf.height=window.innerHeight; }
function initStars(){
  stars=Array.from({length:300},()=>({
    x:Math.random()*SW, y:Math.random()*SH,
    r:Math.random()*1.1+0.2,
    a:Math.random(), da:(Math.random()-0.5)*0.004,
    vx:(Math.random()-0.5)*0.04, vy:(Math.random()-0.5)*0.04
  }));
}
function drawSF(){
  sctx.clearRect(0,0,SW,SH);
  stars.forEach(s=>{
    s.x+=s.vx; s.y+=s.vy; s.a+=s.da;
    if(s.a<0){s.a=0;s.da*=-1;} if(s.a>1){s.a=1;s.da*=-1;}
    if(s.x<0)s.x=SW; if(s.x>SW)s.x=0;
    if(s.y<0)s.y=SH; if(s.y>SH)s.y=0;
    sctx.beginPath(); sctx.arc(s.x,s.y,s.r,0,Math.PI*2);
    sctx.fillStyle=`rgba(232,234,240,${s.a*0.7})`; sctx.fill();
  });
  requestAnimationFrame(drawSF);
}
resizeSF(); initStars(); drawSF();
window.addEventListener('resize',()=>{resizeSF();initStars();});

// SPACE CANVAS
const sc=document.getElementById('spaceCanvas');
const scx=sc.getContext('2d');
function initSpace(){
  sc.width=sc.offsetWidth*2||500; sc.height=380; sc.style.height='190px';
}
initSpace();
const CX=()=>sc.width/2, CY=()=>sc.height/2;
const parts=Array.from({length:200},()=>({
  angle:Math.random()*Math.PI*2,
  orbit:10+Math.random()*120,
  speed:(0.15+Math.random()*0.7)*(Math.random()<0.5?1:-1),
  r:Math.random()*2.5+0.3,
  hue:Math.random()*80+200,
  inc:(Math.random()-0.5)*1.2,
}));
function drawSpace(){
  const cx=CX(), cy=CY();
  scx.fillStyle='rgba(9,13,26,0.16)'; scx.fillRect(0,0,sc.width,sc.height);
  parts.forEach(p=>{
    p.angle+=p.speed*0.012;
    const x=cx+Math.cos(p.angle)*p.orbit;
    const y=cy+Math.sin(p.angle)*p.orbit*Math.cos(p.inc*0.4+0.6);
    scx.beginPath(); scx.arc(x,y,p.r,0,Math.PI*2);
    scx.fillStyle=`hsla(${p.hue},75%,70%,0.9)`; scx.fill();
  });
  const g=scx.createRadialGradient(cx,cy,0,cx,cy,40);
  g.addColorStop(0,'rgba(124,106,245,0.75)'); g.addColorStop(1,'rgba(124,106,245,0)');
  scx.beginPath(); scx.arc(cx,cy,40,0,Math.PI*2); scx.fillStyle=g; scx.fill();
  scx.beginPath(); scx.ellipse(cx,cy,90,22,0,0,Math.PI*2);
  scx.strokeStyle='rgba(124,106,245,0.15)'; scx.lineWidth=1; scx.stroke();
  requestAnimationFrame(drawSpace);
}
drawSpace();

// DIANA STARS
const dc=document.getElementById('dianaStars');
const dctx=dc.getContext('2d');
function resizeDiana(){
  const p=dc.parentElement;
  dc.width=p.offsetWidth; dc.height=p.offsetHeight;
}
resizeDiana();
const dStars=Array.from({length:70},()=>({
  x:Math.random()*dc.width, y:Math.random()*dc.height,
  r:Math.random()*1.2+0.2, a:Math.random()*0.5+0.1,
  da:(Math.random()-0.5)*0.005
}));
function drawDiana(){
  dctx.clearRect(0,0,dc.width,dc.height);
  dStars.forEach(s=>{
    s.a+=s.da;
    if(s.a<0.05){s.a=0.05;s.da*=-1;} if(s.a>0.65){s.a=0.65;s.da*=-1;}
    dctx.beginPath(); dctx.arc(s.x,s.y,s.r,0,Math.PI*2);
    dctx.fillStyle=`rgba(232,213,192,${s.a})`; dctx.fill();
  });
  requestAnimationFrame(drawDiana);
}
drawDiana();

// SCROLL REVEAL
const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible');});
},{threshold:0.07});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
document.querySelectorAll('.projects-grid .project-card').forEach((c,i)=>{
  c.style.transitionDelay=`${i*0.07}s`;
});