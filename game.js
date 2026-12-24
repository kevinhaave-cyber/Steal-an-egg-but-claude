const T=THREE,$=i=>document.getElementById(i);
const R=new T.WebGLRenderer({antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;document.body.prepend(R.domElement);
const S=new T.Scene();S.background=new T.Color(0x8fd3ff);S.fog=new T.Fog(0x8fd3ff,60,140);
const C=new T.PerspectiveCamera(65,1,.1,300);
S.add(new T.HemisphereLight(0xffffff,0x4a7a3a,.75));
const sun=new T.DirectionalLight(0xfff2d0,.7);sun.position.set(20,40,10);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-50,right:50,top:50,bottom:-50});S.add(sun);
const M=c=>new T.MeshPhongMaterial({color:c,shininess:35,specular:0x333333});
function mesh(g,c,x=0,y=0,z=0,p=S){const m=new T.Mesh(g,M(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m}
const box=(w,h,d,c,x,y,z,p)=>mesh(new T.BoxGeometry(w,h,d),c,x,y,z,p);
const ball=(r,c,x,y,z,p)=>mesh(new T.SphereGeometry(r,24,18),c,x,y,z,p);
const cap=(r,h,c,x,y,z,p)=>mesh(new T.CapsuleGeometry(r,h,6,16),c,x,y,z,p);
function studs(w,d,c,x,y,z){const v=document.createElement('canvas');v.width=v.height=64;const q=v.getContext('2d');q.fillStyle=c;q.fillRect(0,0,64,64);
for(const[dy,f]of[[3,'#0003'],[0,c],[-1,'#fff2']]){q.fillStyle=f;q.beginPath();q.arc(32,32+dy,17,0,7);q.fill()}
const t=new T.CanvasTexture(v);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(w/2,d/2);t.anisotropy=8;const m=mesh(new T.BoxGeometry(w,1,d),0xffffff,x,y,z);m.material.map=t;return m}
function label(text,col,x,y,z,p=S){const v=document.createElement('canvas');v.width=512;v.height=96;const q=v.getContext('2d');q.font='900 52px Fredoka,sans-serif';q.textAlign='center';q.lineWidth=12;q.lineJoin='round';q.strokeStyle='#14162b';q.strokeText(text,256,66);q.fillStyle=col;q.fillText(text,256,66);
const l=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(v)}));l.scale.set(6,1.12,1);l.position.set(x,y,z);p.add(l);return l}
let au;function beep(f,d=.12){try{au=au||new AudioContext();const o=au.createOscillator(),g=au.createGain();o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(f*1.6,au.currentTime+d);g.gain.setValueAtTime(.12,au.currentTime);g.gain.exponentialRampToValueAtTime(.001,au.currentTime+d);o.connect(g).connect(au.destination);o.start();o.stop(au.currentTime+d)}catch(e){}}
const H=z=>z<-30?(z+30)*.2:0,TILT=-Math.atan(.2);
studs(110,75,'#5fd14a',0,-.5,7.5);
['#46b83a','#3fc7a0','#f2a65a','#9fd36b','#8b6fc9'].forEach((c,k)=>{const z=-45-30*k;studs(34,30.6,c,0,H(z)-.5,z).rotation.x=TILT;
for(const x of[-18,18])studs(9,30.6,['#c4845a','#b87552','#d99a5b','#8d9a6a','#6f5a99'][k],x,H(z)+3.5,z).rotation.set(TILT,0,1.57)});
for(let i=0;i<90;i++){const x=(i%2?1:-1)*(23+Math.random()*30),z=Math.random()*220-185;cap(.35,1.6,0x8a5a33,x,H(z)+1,z);for(let j=0;j<3;j++)ball(1.5-j*.25,z<-140?0xff8fd0:0x35b54a,x+(j-1)*.6,H(z)+2.8+j*.8,z)}
for(let i=0;i<14;i++){const g=new T.Group();for(let j=0;j<4;j++)ball(2+Math.random(),0xffffff,j*2.4,Math.random(),0,g).castShadow=false;g.position.set(Math.random()*140-70,28+Math.random()*8,Math.random()*170-135);S.add(g)}
// navn, pris, inntekt/s, farge, sjanse, klekketid
const K=[['Kylling',50,5,0xffe066,50,4],['Frosk',200,20,0x4cd964,28,8],['Rev',800,70,0xff8c32,14,12],['Panda',3000,250,0xf4f4f4,6,18],['Drage',15000,900,0xa45cff,2,25]];
const roll=()=>{let r=Math.random()*100,i=0;while((r-=K[i][4])>0)i++;return i};
function egg(k){const o=new T.Group(),g=new T.Group();o.add(g);g.scale.setScalar(1+k*.3);e=ball(.65,K[k][3],0,.9,0,g);e.scale.y=1.35;for(let i=0;i<7;i++){const a=i*2.4,h=(i-3)*.22,r=.65*Math.sqrt(1-(h/.88)**2);ball(.14,0xffffff,Math.sin(a)*r,.9+h,Math.cos(a)*r,g)}return o}
function pet(k,col){const g=new T.Group(),c=col||K[k][3],d=k==3&&!col?0x25252f:c;ball(.62,c,0,.75,-.1,g).scale.set(1,.9,1.15);ball(.58,c,0,1.55,.3,g);
for(const s of[-1,1]){ball(.15,0x14162b,s*.22,1.66,.79,g);ball(.05,0xffffff,s*.19,1.71,.93,g);ball(.1,0xff8fa8,s*.4,1.45,.73,g);
if(k==2||k==4)mesh(new T.ConeGeometry(.18,.55,12),d,s*.32,2.15,.25,g);else if(k)ball(.2,d,s*.35,2.02,.25,g);
cap(.17,.15,d,s*.32,.25,.25,g);cap(.17,.15,d,s*.32,.25,-.45,g);if(k==4){const w=ball(.6,0xff5ca8,s*.85,1.15,-.25,g);w.scale.set(1,.15,.6);w.rotation.z=s*.5}}
if(!k)mesh(new T.ConeGeometry(.16,.35,10),0xff9a1f,0,1.45,.95,g).rotation.x=1.57;g.scale.setScalar(1+k*.14);return g}
function rb(w,h,d,c,x,y,z,p){const r=.12,q=new T.Shape(),a=w/2-r,b=h/2-r;q.absarc(a,b,r,0,1.57);q.absarc(-a,b,r,1.57,3.14);q.absarc(-a,-b,r,3.14,4.71);q.absarc(a,-b,r,4.71,6.28);
const g=new T.ExtrudeGeometry(q,{depth:d-r*2,bevelSize:0,bevelThickness:r,bevelSegments:3});g.translate(0,0,-d/2+r);return mesh(g,c,x,y,z,p)}
function print(g,txt,col){const v=document.createElement('canvas');v.width=v.height=256;const q=v.getContext('2d'),tex=new T.CanvasTexture(v);
const m=new T.Mesh(new T.PlaneGeometry(.8,.8),new T.MeshBasicMaterial({map:tex,transparent:true}));m.position.set(0,1.45,.32);g.add(m);
g.draw=(t,img)=>{q.clearRect(0,0,256,256);if(img){const i=new Image();i.onload=()=>{q.drawImage(i,0,0,256,256);tex.needsUpdate=true};i.src=img}else{q.textAlign='center';q.font='900 110px sans-serif';q.fillStyle='#fff';q.fillText(t[0],128,130);q.font='900 64px sans-serif';q.fillText(t[1],128,220)}tex.needsUpdate=true};g.draw(txt)}
function person(c,txt,pants=0x2b3a67){const g=new T.Group();g.legs=[];g.shirt=[rb(1,1.1,.6,c,0,1.45,0,g)];g.pants=[];
mesh(new T.CylinderGeometry(.42,.42,.7,24),0xffd23f,0,2.4,0,g);mesh(new T.CylinderGeometry(.45,.45,.22,24),0x5a3a22,0,2.82,0,g);
for(const s of[-1,1]){ball(.07,0x14162b,s*.15,2.48,.41,g);const l=new T.Group();l.position.set(s*.26,.9,0);g.pants.push(rb(.46,.9,.55,pants,0,-.45,0,l));g.add(l);g.legs.push(l)}
mesh(new T.TorusGeometry(.17,.035,8,16,3.14),0x14162b,0,2.34,.41,g).rotation.z=3.14;g.shirt.push(rb(.42,1.05,.5,c,-.74,1.45,0,g));
g.arm=new T.Group();g.arm.position.set(.74,1.85,0);g.shirt.push(rb(.42,1.05,.5,c,0,-.4,0,g.arm));g.add(g.arm);print(g,txt);S.add(g);return g}
const bases=[],COL=[0x2f7bff,0xff4d5e,0xffa600,0x9b4dff],NAMES=['Din base','NoahPlayz','EmmaGamer07','xLiam_Pro'];
[[-20,-18],[20,-18],[-20,18],[20,18]].forEach(([x,z],i)=>{studs(18,18,'#8be05f',x,-.38,z);const gate=x<0?9:-9;
for(let n=-9;n<=9;n+=1.5)for(const[px,pz]of[[n,-9],[n,9],[-9,n],[9,n]]){if(px==gate&&Math.abs(pz)<2.5)continue;cap(.18,1.2,0xc58a4a,x+px,.7,z+pz)}
for(const dz of[-9,9])for(const y of[.6,1.2])box(18,.18,.12,0xa86e35,x,y,z+dz);
for(const dx of[-9,9])for(const y of[.6,1.2])if(dx==gate)for(const q of[-1,1])box(.12,.18,6.5,0xa86e35,x+dx,y,z+q*5.75);else box(.12,.18,18,0xa86e35,x+dx,y,z);
for(const q of[-2.7,2.7]){cap(.3,2.2,0x8a5a2b,x+gate,1.3,z+q);ball(.4,COL[i],x+gate,2.9,z+q)}
const slots=[];for(let n=0;n<8;n++)slots.push({x:x-6+(n%4)*4,z:z+(n<4?-5:5),k:-1,t:0,m:null,l:null,sec:0,goal:null,b:{x,z}});bases.push({i,x,z,gate,slots})});
const FAM=[['Kylling','And','Påfugl'],['Frosk','Padde','Regnbuefrosk'],['Rev','Ulv','Ildrev'],['Panda','Koala','Isbjørn'],['Drage','Isdrage','Gulldrage']],VC=[[0,0xfff4d0,0x2fc4c9],[0,0x8a7a3a,0xff66cc],[0,0x9aa3b5,0xff3b1f],[0,0xa9a9b8,0xffffff],[0,0x66d9ff,0xffc61a]];
const name=s=>(s.gold?'Gull-':'')+(s.big?'Kjempe-':'')+FAM[s.k][s.v||0];
const inc1=s=>K[s.k][2]*[1,2,5][s.v||0]*(s.big?3:1)*(s.gold?5:1);
function mkegg(o){const e=egg(o.k);if(o.gold)e.traverse(m=>{if(m.isMesh&&m.material.color.getHex()!=0xffffff)m.material.color.set(0xffc400)});if(o.big)e.scale.setScalar(1.7);return e}
function draw(s){if(s.m)S.remove(s.m);s.m=null;s.l=null;s.sec=-1;s.goal=null;if(s.k<0)return;
if(s.hatched===false)s.m=mkegg(s);else{s.m=pet(s.k,VC[s.k][s.v||0]);if(s.big)s.m.scale.multiplyScalar(1.6);if(s.gold)s.m.traverse(m=>{if(m.isMesh&&m.position.y<1.3)m.material.color.set(0xffc400)})}
s.m.position.set(s.x,0,s.z);S.add(s.m);if(s.hatched!==false)s.l=label(`${name(s)} +$${inc1(s)}/s`,'#7dff6b',0,2.8,0,s.m)}
function put(s,k,t){s.k=k;s.t=t;s.v=0;draw(s)}
function live(s,dt){if(s.k<0)return;if(s.hatched===false){s.t=Math.max(0,s.t-dt);const sec=Math.ceil(s.t);if(sec!=s.sec){s.sec=sec;if(s.l){s.m.remove(s.l);s.l.material.map.dispose();s.l.material.dispose()}s.l=label(sec?`⏱ ${sec/60|0}:${String(sec%60).padStart(2,'0')}`:'Klar! Åpne',sec?'#fff':'#ffe066',0,2.8,0,s.m)}s.m.rotation.z=sec?0:Math.sin(performance.now()/80)*.2;return}
const p=s.m.position;if(!s.goal||Math.random()<dt*.3)s.goal={x:s.b.x+Math.random()*14-7,z:s.b.z+Math.random()*14-7};const dx=s.goal.x-p.x,dz=s.goal.z-p.z,l=Math.hypot(dx,dz);
if(l>.3){p.x+=dx/l*2*dt;p.z+=dz/l*2*dt;s.m.rotation.y=Math.atan2(dx,dz);p.y=Math.abs(Math.sin(performance.now()/130+s.x))*.25}}
const actors=bases.map((b,i)=>({b,g:person(COL[i],[['🥚','EGG'],['😎','SIGMA'],['🗿','BRUH'],['🐸','SUS']][i]),carry:-1,cm:null,stun:0,think:2+i,goal:null,vy:0,swing:0,cool:0}));
actors.forEach(a=>a.g.position.set(a.b.x,0,a.b.z));const me=actors[0];
label('Din base','#6fc3ff',-20,5.5,-18);
bases.slice(1).forEach(b=>label(NAMES[b.i]+' sin base','#fff',b.x,5.5,b.z));
const belt=studs(5,9,'#444a63',-35,-.3,-18);for(const x of[-37.7,-32.3]){rb(.5,.6,9.6,0x2a2d3e,x,.2,-18);cap(.18,2.6,0xc0c8e0,x,1.5,-21.8);cap(.17,3.4,0xc0c8e0,x,2.7,-20).rotation.x=1.57;cap(.22,1,0x222222,x,2.7,-19).rotation.x=1.57}rb(5.8,1.3,.4,0x2a2d3e,-35,3,-22);rb(3,.8,.1,0x3fe0ff,-35,3,-21.75);for(const z of[-22.6,-13.4])cap(.3,4.6,0x555a70,-35,.1,z).rotation.z=1.57;
const GAIN=[1,3,8,20,50],COST=[0,500,4000,25000,150000];let level=0,tl;
function setTread(){if(tl)S.remove(tl);tl=label(`Tredemølle nivå ${level+1}: +${GAIN[level]} fart/s`,'#ffe066',-35,4,-18);tl.scale.set(9,1.7,1);belt.material.color.set([0xffffff,0x66ff99,0x66bbff,0xdd88ff,0xffcc33][level])}setTread();
let money=100,speed=16,yaw=0,pitch=.55,dist=14,paused=1,msgT=0,saveT=0;
const say=t=>{$('msg').textContent=t;msgT=3};
const nests=[],zones=[[16,6],[50,9.2],[150,10.4],[400,11.5],[1000,13]].map(([req,sp],k)=>{const z=-45-30*k;
label(`${K[k][0]}: fart ${req}`,'#ffe066',0,H(z+15)+6,z+15).scale.set(9,1.7,1);const g=pet(k);g.scale.setScalar(2+k*.35);g.position.set(0,H(z-10),z-10);S.add(g);
[-11,0,11].forEach((x,i)=>{const nz=z+(i%2?-4:0),t=mesh(new T.TorusGeometry(1.1+k*.25,.4,10,24),0xa9743c,x,H(nz)+.4,nz);t.rotation.x=1.57;nests.push({x,z:nz,k:-1,t:0,m:null,kind:k})});return{z,sp,g,on:0}});
function fill(n,boost){n.k=n.kind;n.big=Math.random()<(boost?.3:.08);n.gold=Math.random()<(boost?.15:.03);n.m=mkegg(n);n.m.position.set(n.x,H(n.z)+.2,n.z);S.add(n.m);label((n.gold?'✨Gull ':'')+(n.big?'KJEMPE ':'')+K[n.k][0]+'-egg',n.gold?'#ffd21f':n.big?'#ff8fd0':'#fff',0,2.8,0,n.m).scale.set(4.5,.84,1)}nests.forEach(fill);
let sv=null;try{sv=JSON.parse(localStorage.eggrov)}catch(e){}
let seen={},items=bases[0].slots=[];
function add(o){const it={v:0,...o,b:bases[0],m:null};items.push(it);draw(it);return it}
if(sv){money=sv.money;speed=sv.speed||16;level=sv.level||0;seen=sv.seen||{};setTread();(sv.items||(sv.s||[]).filter(v=>v[0]>=0).map((v,n)=>({k:v[0],t:v[1],hatched:v[1]<=0,x:-26+n*1.7,z:-18}))).forEach(add)}
bases.slice(1).forEach(b=>{put(b.slots[0],0,0);put(b.slots[1],b.i-1,0);put(b.slots[5],b.i,0)});
const onTread=()=>Math.abs(me.g.position.x+35)<2.5&&Math.abs(me.g.position.z+18)<4.5;
const free=b=>b.slots.find(s=>s.k<0);
const near=(p,q,r)=>Math.hypot(p.x-q.x,p.z-q.z)<r;
const inside=(p,b)=>Math.abs(p.x-b.x)<9&&Math.abs(p.z-b.z)<9;
function carry(a,k,isEgg){a.isEgg=isEgg;if(a.cm)a.g.remove(a.cm);a.carry=k;a.cm=null;if(k>=0){a.cm=isEgg?mkegg({...a.cargo,k}):pet(k);a.cm.position.y=2.6;a.cm.scale.multiplyScalar(.7);a.g.add(a.cm)}}
function target(){const p=me.g.position;
if(me.carry>=0)return inside(p,bases[0])?{place:1,text:'Plasser egget'}:null;
if(roll_)return null;
if(onTread()&&level<4)return{up:1,text:`Oppgrader mølle ($${COST[level+1]})`};
for(const n of nests)if(n.k>=0&&near(p,n,3))return{n,text:`Stjel ${K[n.k][0]}-egg`};
for(const s of items){if(!near(p,s.m.position,2.4))continue;if(s.hatched!==false)return{s,text:`Selg ${name(s)} ($${inc1(s)*30})`};if(s.t<=0)return{open:s,text:'Åpne egget'}}}
let roll_=null;
function act(){const t=target();if(!t||paused)return;
if(t.place){const c=me.cargo;add({...c,t:120,hatched:false,x:Math.max(-27,Math.min(-13,me.g.position.x)),z:Math.max(-25,Math.min(-11,me.g.position.z))});speed+=1+c.k*4;carry(me,-1);beep(900,.3);say('Egget klekkes om 2 minutter')}
else if(t.open){const r=Math.random();roll_={s:t.open,time:3,v:r<.6?0:r<.9?1:2,tick:0}}
else if(t.up)upgrade();
else if(t.n){const n=t.n;me.cargo={k:n.k,big:n.big,gold:n.gold};carry(me,n.k,1);S.remove(n.m);n.k=-1;n.t=30;beep(500);zones[n.kind].on=1;say(`Løp opp! ${K[n.kind][0]}en jager deg!`)}
else{beep(700);money+=inc1(t.s)*30;S.remove(t.s.m);items.splice(items.indexOf(t.s),1)}}
function upgrade(){if(level>=4)return say('Møllen er på maks');if(money<COST[level+1])return say('Du har ikke nok penger.');money-=COST[++level];setTread();beep(900,.4)}
function panel(kind){const e=$('panel');if(!kind||e.dataset.k==kind){e.style.display='none';e.dataset.k='';return}e.dataset.k=kind;e.style.display='block';
e.innerHTML=kind=='shop'?`<h2>Butikk</h2><p>Tredemølle nivå ${level+1}: +${GAIN[level]} fart/s</p><button id="buy">${level<4?'Oppgrader $'+COST[level+1]:'Maks'}</button>`:'<h2>Indeks</h2>'+FAM.map((f,k)=>`<p>${K[k][0]}: ${f.map((n,v)=>seen[k+'-'+v]?n:'???').join(', ')}</p>`).join('');
if(kind=='shop')$('buy').onclick=()=>{upgrade();e.dataset.k='';panel('shop')}}
$('bShop').onclick=()=>panel('shop');$('bIdx').onclick=()=>panel('idx');
function move(a,dx,dz,sp,dt){const p=a.g.position,l=Math.hypot(dx,dz);if(l<.01||a.stun>0){a.g.legs.forEach(x=>x.rotation.x=0);return}
const v=sp*(a.carry>=0?(.9-a.carry*.09)*(a.cargo&&a.cargo.big?.85:1):1)*dt*Math.min(l,1)/l;let nx=Math.max(-44,Math.min(44,p.x+dx*v)),nz=Math.max(-183,Math.min(38,p.z+dz*v));
if(night>0&&nz<-29)return;for(const b of bases)if(inside(p,b)!=inside({x:nx,z:nz},b)&&!(Math.abs(nz-b.z)<2.3&&(nx-b.x)*b.gate>0))return;
if(nz<-30)nx=Math.max(-16,Math.min(16,nx));p.x=nx;p.z=nz;a.g.rotation.y=Math.atan2(dx,dz);a.g.legs.forEach((x,i)=>x.rotation.x=Math.sin(performance.now()/90+i*Math.PI)*.7)}
function bot(a,dt){const p=a.g.position;a.think-=dt;if(a.think<=0){a.think=3+Math.random()*5;a.goal={x:a.b.x+Math.random()*12-6,z:a.b.z+Math.random()*12-6}}
if(a.goal&&!near(p,a.goal,.5))move(a,a.goal.x-p.x,a.goal.z-p.z,4,dt);else a.g.legs.forEach(x=>x.rotation.x=0)}
const keys={},joy={x:0,y:0};
addEventListener('keydown',e=>{keys[e.code]=1;if(e.repeat)return;if(e.code=='KeyE')act();if(e.code=='Space'&&!me.air)me.vy=8});
addEventListener('keyup',e=>keys[e.code]=0);addEventListener('blur',()=>{for(const k in keys)keys[k]=0});
let cam=null,stick=null,lx,ly;const cv=R.domElement;
cv.onpointerdown=e=>{if(e.pointerType=='touch'&&e.clientX<innerWidth/2){stick={id:e.pointerId,x:e.clientX,y:e.clientY};Object.assign($('joy').style,{display:'block',left:e.clientX+'px',top:e.clientY+'px'})}else{cam=e.pointerId;lx=e.clientX;ly=e.clientY;}};
addEventListener('pointermove',e=>{if(stick&&e.pointerId==stick.id){joy.x=Math.max(-1,Math.min(1,(e.clientX-stick.x)/50));joy.y=Math.max(-1,Math.min(1,(e.clientY-stick.y)/50));$('nub').style.transform=`translate(${joy.x*35}px,${joy.y*35}px)`}
if(e.pointerId===cam){yaw-=(e.clientX-lx)*.006;pitch=Math.max(.15,Math.min(1.2,pitch+(e.clientY-ly)*.004));lx=e.clientX;ly=e.clientY}});
const up=e=>{if(stick&&e.pointerId==stick.id){stick=null;joy.x=joy.y=0;$('joy').style.display='none';$('nub').style.transform=''}if(e.pointerId===cam)cam=null};
addEventListener('pointerup',up);addEventListener('pointercancel',up);
[['bE',act],['bJ',()=>{if(!me.air)me.vy=8}]].forEach(([i,f])=>$(i).onpointerdown=e=>{e.preventDefault();f()});
if(matchMedia('(pointer:coarse)').matches)document.body.classList.add('touch');
const zoom=d=>dist=Math.max(6,Math.min(40,dist+d));addEventListener('wheel',e=>zoom(e.deltaY*.02));$('bIn').onpointerdown=()=>zoom(-4);$('bOut').onpointerdown=()=>zoom(4);
function menu(open){paused=open;$('menu').style.display=open?'flex':'none';for(const k in keys)keys[k]=0;joy.x=joy.y=0;$('new').textContent='Start på nytt'}
$('play').onclick=()=>menu(0);$('bM').onclick=()=>menu(1);addEventListener('keydown',e=>{if(e.code=='Escape')menu(!paused);if(e.code=='KeyI')zoom(-4);if(e.code=='KeyO')zoom(4)});
$('new').onclick=()=>{const b=$('new');if(b.textContent!='Trykk igjen for å slette')return b.textContent='Trykk igjen for å slette';
money=100;speed=16;level=0;setTread();items.forEach(x=>S.remove(x.m));items.length=0;seen={};roll_=null;$('roll').style.display='none';carry(me,-1);me.g.position.set(bases[0].x,0,bases[0].z);try{delete localStorage.eggrov}catch(e){}menu(0)};
let look={shirt:'#2f7bff',pants:'#2b3a67',img:null};try{look=JSON.parse(localStorage.eggklar)||look}catch(e){}
function dress(){me.g.shirt.forEach(m=>m.material.color.set(look.shirt));me.g.pants.forEach(m=>m.material.color.set(look.pants));me.g.draw(['🥚','EGG'],look.img);$('cs').value=look.shirt;$('cp').value=look.pants;try{localStorage.eggklar=JSON.stringify(look)}catch(e){say('Kunne ikke lagre klærne')}}
$('cs').oninput=e=>{look.shirt=e.target.value;dress()};$('cp').oninput=e=>{look.pants=e.target.value;dress()};$('noimg').onclick=()=>{look.img=null;dress()};
$('file').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>{const v=document.createElement('canvas');v.width=v.height=256;const m=Math.min(i.width,i.height);v.getContext('2d').drawImage(i,(i.width-m)/2,(i.height-m)/2,m,m,0,0,256,256);look.img=v.toDataURL('image/jpeg',.85);dress()};i.src=r.result};r.readAsDataURL(f);e.target.value=''};dress();
function size(){R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()}addEventListener('resize',size);size();
let day=180,night=0;const gate=box(36,7,1,0x555a70,0,3.5,-31);gate.visible=false;const arrow=mesh(new T.ConeGeometry(.6,1.4,3),0xff2a2a);
let last=performance.now();
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;if(paused){R.render(S,C);return requestAnimationFrame(loop)}
const f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-joy.y,r=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+joy.x;
move(me,-Math.sin(yaw)*f+Math.cos(yaw)*r,-Math.cos(yaw)*f-Math.sin(yaw)*r,Math.min(30,9+Math.sqrt(speed-16)*.5),dt);
const p=me.g.position;me.vy-=22*dt;me.air=Math.max(0,(me.air||0)+me.vy*dt);if(!me.air)me.vy=0;p.y=H(p.z)+me.air;
actors.slice(1).forEach(a=>bot(a,dt));
actors.forEach(a=>a.stun-=dt);me.g.rotation.z=me.stun>0?.3:0;me.g.arm.rotation.x=me.carry>=0?-2.8:0;
bases.forEach(b=>b.slots.forEach(s=>live(s,dt)));
if(night>0){night-=dt;if(night<=0){nests.forEach(n=>fill(n,1));day=180;S.background.set(0x8fd3ff);S.fog.color.set(0x8fd3ff);sun.intensity=.7;gate.visible=false;beep(900,.6);say('Banen er åpen! Nye egg!')}}
else if((day-=dt)<=0){night=10;S.background.set(0x141a3d);S.fog.color.set(0x141a3d);sun.intensity=.15;gate.visible=true;nests.forEach(n=>{if(n.k>=0)S.remove(n.m);n.k=-1;n.t=999});if(me.g.position.z<-29){carry(me,-1);me.g.position.set(-8,0,-18)}}
$('clock').textContent=night>0?`🌙 Åpner om ${Math.ceil(night)}`:`☀ Natt om ${day/60|0}:${String(day%60|0).padStart(2,'0')}`;
if(roll_){roll_.time-=dt;const q=roll_,x=q.s;$('roll').style.display='block';if(q.time>1){q.tick-=dt;if(q.tick<=0){q.tick=.05+(3-q.time)*.08;q.i=((q.i||0)+1)%3;$('roll').textContent='🎲 '+FAM[x.k][q.i];beep(400,.05)}}else if(x.hatched===false){x.v=q.v;x.hatched=true;seen[x.k+'-'+x.v]=1;draw(x);$('roll').textContent='🎉 '+name(x)+'!';beep(1100,.5)}
if(q.time<=0){roll_=null;$('roll').style.display='none'}}
const goal=me.carry>=0?bases[0]:nests.find(n=>n.k>=0&&n.kind==0);arrow.visible=!!goal&&!near(p,goal,5);if(goal){const a=Math.atan2(goal.x-p.x,goal.z-p.z);arrow.position.set(p.x+Math.sin(a)*3,p.y+.4,p.z+Math.cos(a)*3);arrow.rotation.set(1.57,0,-a)}
nests.forEach(n=>{if(n.k<0){n.t-=dt;if(n.t<=0)fill(n)}else n.m.rotation.y+=dt});
zones.forEach(z=>{const g=z.g.position,chase=z.on&&me.carry>=0&&me.isEgg&&p.z<-28,tx=chase?p.x:0,tz=chase?p.z:z.z-10,dx=tx-g.x,dz=tz-g.z,l=Math.hypot(dx,dz);if(!chase)z.on=0;
if(l>.3){const st=Math.min(l,(chase?z.sp:14)*dt);g.x+=dx/l*st;g.z+=dz/l*st;z.g.rotation.y=Math.atan2(dx,dz)}g.y=H(g.z)+(l>.3?Math.abs(Math.sin(now/110))*.6:0);
if(chase&&l<1.5+z.g.scale.x*.6){carry(me,-1);z.on=0;me.stun=1.2;me.vy=13;beep(90,.4);say('Du ble tatt! Tren mer fart.')}});
if(onTread()){speed+=dt*GAIN[level];me.g.legs.forEach((x,i)=>x.rotation.x=Math.sin(now/70+i*3.14))}belt.material.map.offset.y=now/600;
let inc=0;for(const x of items)if(x.hatched!==false)inc+=inc1(x);money+=inc*dt;
const t=target();$('bE').textContent=t?t.text:'Bruk';$('hint').textContent=t?(document.body.classList.contains('touch')?'':'E: ')+t.text:'';
$('money').textContent=`👟 ${Math.floor(speed)}\n$${Math.floor(money)} (+${inc}/s)`;msgT-=dt;if(msgT<0)$('msg').textContent='';
saveT+=dt;if(saveT>2){saveT=0;const l=items.map(({k,v,big,gold,t,hatched,x,z})=>({k,v,big,gold,t,hatched,x,z}));if(me.carry>=0)l.push({...me.cargo,t:120,hatched:false,x:-20,z:-18});try{localStorage.eggrov=JSON.stringify({money,speed,level,seen,items:l})}catch(e){}}
C.position.set(p.x+Math.sin(yaw)*Math.cos(pitch)*dist,p.y+2+Math.sin(pitch)*dist,p.z+Math.cos(yaw)*Math.cos(pitch)*dist);C.lookAt(p.x,p.y+2,p.z);
R.render(S,C);requestAnimationFrame(loop)}
say('Stjel egg nede i banen og plasser dem i basen');requestAnimationFrame(loop);
