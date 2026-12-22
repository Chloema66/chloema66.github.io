const scene=$('#scene'),pet=$('#pet'),girl=$('#girl'),note=$('#speech'),indexBtn=$('#index'),menu=$('#links'),again=$('#again');
const quiet=matchMedia('(prefers-reduced-motion: reduce)');
const groups=[['work','Work',542,767],['germany','AI Projects',665,664],['volunteer','Volunteering',1022,701],['life','Life & art',1290,632],['hello','Say hello',1366,787]];
const hoverPads=[0,0,0,0,0],tiltPads=[0,0,0,0,0];
const seen=new Set(),pads=[],pos=(el,x,y)=>{el.style.left=x/16.72+'%';el.style.top=y/9.41+'%'};

function wave(parent,d,color,width){
 const p=document.createElementNS('http://www.w3.org/2000/svg','path');
 for(const [key,value] of Object.entries({d,fill:'none',stroke:color,'stroke-width':width,'stroke-linecap':'round'}))p.setAttribute(key,value);
 parent.append(p);return p
}
const reflections=[[438,696],[510,679],[527,704],[723,724],[783,694],[828,617],[865,625],[791,796],[886,782],[956,798],[1020,600],[1114,633],[1146,753],[1196,776],[1286,709],[1335,693],[1407,719],[1480,669],[1442,733],[685,807],[923,659],[759,645]];
reflections.forEach(([x,y],i)=>{
 const length=14+(i*17)%45,sign=i%2?1:-1;
 const p=wave($('#glints'),'M'+x+' '+y+'q'+length*.35+' '+sign*2+' '+length+' 0',i%4?'#fff9da':'#465d64',1+i%3*.6);
 p.style.setProperty('--period',(5.2+(i*3.79)%6)+'s');p.style.setProperty('--phase',(-i*2.71)+'s')
})
let lastWave=-2000;
function ripple(x,y){
 if(quiet.matches||performance.now()-lastWave<320)return;
 lastWave=performance.now();
 for(let i=0;i<3;i++){
 const p=wave($('#ripples'),i===1?'M-68 1 C-45 -18 50 -18 72 0 M60 5 Q18 19 -36 10':'M-66 0 C-61 15 49 19 72 0 M-50 -6 Q-13 -15 34 -9',i===1?'#344d50':'#fffae5',1.6);
 p.style.transformOrigin='0 0';p.style.opacity='0';
 const frame=(v,a)=>({transform:'translate('+ (x+v*9)+'px,'+y+'px) scale('+v+')',opacity:a});
 p.animate([frame(.14,0),frame(.45,i===1?.22:.54),frame(1.04,.19),frame(1.45,0)],{delay:i*185,duration:1700+i*120,easing:'cubic-bezier(.2,.45,.38,1)'}).onfinish=()=>p.remove()
 }
}
function navigate(id){menu.hidden=true;indexBtn.setAttribute('aria-expanded','false');if(location.hash==='#'+id)route();else location.hash=id}
groups.forEach(([key,label,x,y],i)=>{
 const b=document.createElement('button');b.className='pad';pos(b,x,y);
 b.setAttribute('aria-label',label);
 const words=document.createElement('span');words.textContent=label;words.className='padName';b.append(words);
 const line=wave($('#leaders'),'M0 0','#292922',1.55);line.setAttribute('vector-effect','non-scaling-stroke');
 b.line=line;b.words=words;
 b.onpointerenter=e=>{if(e.pointerType==='mouse')ripple(x,y+19);hoverPads[i]=1};
 b.onpointermove=e=>{const rect=b.getBoundingClientRect();tiltPads[i]=Math.max(-1,Math.min(1,2*(e.clientX-rect.left)/rect.width-1))};
 b.onfocus=()=>hoverPads[i]=1;
 b.onblur=b.onpointerleave=()=>{hoverPads[i]=0;tiltPads[i]=0};
 b.onclick=()=>{hoverPads[i]=0;ripple(x,y);navigate(key)};$('#pads').append(b);pads.push(b)
})
for(let [id,label] of [['me','About Ming'],...groups]){
 let a=document.createElement('a');a.href='#'+id;a.textContent=label;a.onclick=e=>{e.preventDefault();navigate(id)};menu.append(a)
}
const linked=document.createElement('a');
linked.href='https://www.linkedin.com/in/ming-ma-pm/';linked.target='_blank';linked.rel='noopener noreferrer';linked.textContent='LinkedIn';menu.append(linked)
indexBtn.onclick=()=>{menu.hidden=!menu.hidden;indexBtn.setAttribute('aria-expanded',!menu.hidden)}
document.addEventListener('click',e=>{if(!menu.hidden&&!menu.contains(e.target)&&e.target!==indexBtn)indexBtn.click()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden)indexBtn.click()})
girl.onclick=()=>navigate('me');
scene.addEventListener('click',e=>{if(e.target.closest('button'))return;let r=scene.getBoundingClientRect(),x=(e.clientX-r.left)*1672/r.width,y=(e.clientY-r.top)*941/r.height;if(y>590&&y<830&&x>360&&x<1540)ripple(x,y)})
let visited=null,from=414,to=414,start=-5000,finish=false,petTime=-5000,pat=0,raf;
const now=()=>performance.now(),clamp=n=>Math.max(0,Math.min(1,n)),ease=t=>t*t*(3-2*t);
function route(){
 let id=location.hash.slice(1),i=0;
 if(['accounting','controlling'].includes(id)){i=+(id==='controlling');id='germany'}
 const routes={kuaishou:['work',1],yodo1:['work',2],shop:['work',3],esmt:['germany',2],'peace-run':['volunteer',1],'after-hours':['life',1],languages:['life',2]};
 if(Object.hasOwn(routes,id))[id,i]=routes[id];
 if(id==='capcut'||id==='ai-edit'){i=0;id='work'}
if(!Object.hasOwn(stories,id)){if(modal.open)modal.close();return}
 visited=id;show(id,i);if(location.hash==="#ai-edit")$("#idea").click()
}
modal.addEventListener('close',()=>{
 if(modal.open)return;
 if(location.hash)try{history.replaceState(null,'',location.href.split('#')[0])}catch{}
 let i=groups.findIndex(g=>g[0]===visited);if(i<0||seen.has(i))return;
 from=locationX(now());seen.add(i);markMobile(i,true);pads[i].classList.add('seen');to=414+seen.size*157;finish=seen.size===5;start=now();petTime=-5000;wake()
})
addEventListener('hashchange',route);
again.onclick=()=>{seen.clear();groups.forEach((_,i)=>markMobile(i,false));pads.forEach(p=>p.classList.remove('seen'));finish=false;from=to=414;petTime=start=-5000;again.hidden=true;wake()}
pet.onclick=()=>{petTime=now();pat++;wake()}
const path=(id,d)=>$('#'+id).setAttribute('d',d),tr=(id,x,y,r=0,sx=1,sy=sx)=>$('#'+id).setAttribute('transform','translate('+x+' '+y+') rotate('+r+') scale('+sx+' '+sy+')');
const locationX=t=>from+(to-from)*ease(clamp((t-start)/920));
function bridge(x){const u=(Math.sqrt(576*576+85*(x-274))-576)/85;return 658-330*u+268*u*u}
let scale=1,aspect=1;
function resize(){let r=scene.getBoundingClientRect();aspect=r.height/r.width*1672/941;arrangeNotes(r);scale=aspect>1.1?Math.min(1.05,1.78/aspect):1;wake()}
function draw(t){
 moveFly(t);
 let dt=quiet.matches?4000:t-start,u=clamp(dt/920),x=quiet.matches?to:locationX(t),y=bridge(x),s=quiet.matches?0:t/1000;
 let walk=Math.sin(u*4*Math.PI)*Math.sin(Math.PI*u),bounce=Math.abs(walk)*6;
 const crouch=finish?ease(clamp((dt-820)/440)):0, hug=finish?ease(clamp((dt-1300)/500)):0;
 let pt=t-petTime,play=quiet.matches?0:Math.sin(Math.PI*clamp(pt/650)),jump=play*26;
 let sx=scale*aspect;
 tr('ming',x,y,0,sx,scale);
 tr('figure',0,-bounce);
 tr('chest',0,36*crouch,10*crouch);
 tr('face',0,Math.sin(s*2)*1.2,-4*hug);
 for(let j of [-1,1]){
 let foot=j*(18*(1-crouch)+walk*24)+crouch*3,fy=-4-Math.max(0,j*walk)*16;
 let k=j===1?'A':'B';
 path('leg'+k,'M'+(j*9)+' -55 Q'+(foot*.4+28*crouch)+' -28 '+foot+' '+fy+'l10 -3l-7 5l-3 -2');
 let arm= j*(32+walk*20)*(1-crouch);
 path('arm'+k,'M0 -105 Q'+(arm*.6+13*crouch)+' -85 '+(arm+crouch*(40+j*14))+' '+(-72-15*hug+j*5)+'l3 1')
 }
 pos(girl,x,y-90*scale+36*crouch);
 const run=finish?ease(clamp((dt-460)/870)):0;
 let cx=1385+(to+49*sx-1385)*run,cy=bridge(cx)-jump-41*hug*scale;
 const gait=Math.sin(run*Math.PI*6)*Math.sin(Math.PI*run);cy-=Math.abs(gait)*9;
 tr('cat',cx,cy,0,sx,scale);tr('kitty',0,0,3*play-8*hug);
 const wag=17*Math.sin(s*2.7)+13*Math.sin(s*1.1)+play*16;
 const tail='M18 -6 Q43 -7 42 -34 C42 -50 '+(46+wag)+' -68 '+(55+wag)+' -57';
 path('tail',tail);path('tailWhite',tail);
 path('body','M-16 -45Q-16 -19 -23 -5Q-16 2 25 -4 Q38 -8 26 -32 Q17 -50 -7 -52Z')
 path('paws','M-9 -21l'+(-5+gait*14)+' 18m13 -18l'+(-2-gait*14)+' 18M18 -16q-10 0 -9 12l'+(10+gait*9)+' 0');
 tr('head',-10,-57+1.8*Math.sin(2*s),-6+4*Math.sin(s*1.5)-play*16+12*hug)
 path('embrace',hug>.1?'M0 -60 Q28 -29 '+(45*hug)+' -56l4 -3':'');
 tr('embrace',x,y,0,sx,scale);
 pos(pet,cx,cy-37*scale);
 let text=pt<1550?['prrr…','meow!','mrrp?'][pat%3]:hug===1?'♡':'';
 if(note.textContent!==text)note.textContent=text;pos(note,cx-8,cy-115*scale);
 again.hidden=hug!==1;
 raf=0;if(!quiet.matches||pt<1600)wake()
}
function wake(){if(!raf)raf=requestAnimationFrame(draw)}
addEventListener('resize',resize);quiet.addEventListener('change',wake);resize();route()
const bird=$('#bird'),player=$('#player'),audio=$('#audio'),track=$('#track');

const volume=$('#volume'),percent=$('#percent'),songTitle=track.textContent;
let context,gain,fade=0,playingRequest=0;
function musicPanel(open){
 player.hidden=!open;bird.setAttribute('aria-expanded',String(open))
}
function setLevel(level){
 if(gain)gain.gain.value=level;
 else audio.volume=level
}
function state(playing){
 bird.classList.toggle('playing',playing);
 bird.setAttribute('aria-pressed',String(playing));
 bird.title=(playing?'Pause ':'Play ')+'Gymnopédie No. 1';
 bird.setAttribute('aria-label',bird.title)
}
function fadeIn(){
 cancelAnimationFrame(fade);
 const begin=performance.now();
 function step(t){
  if(audio.paused)return;
  const u=Math.min(1,Math.max(0,(t-begin)/2000));
  setLevel(+volume.value/100*u*u*(3-2*u));
  if(u<1)fade=requestAnimationFrame(step)
 }
 fade=requestAnimationFrame(step)
}
volume.oninput=()=>{cancelAnimationFrame(fade);percent.textContent=volume.value+'%';setLevel(+volume.value/100)}
async function playSong(){
 const token=++playingRequest;
 if(!context){
  try{
   const AC=window.AudioContext||window.webkitAudioContext;
   const ctx=new AC(),node=ctx.createGain();
   node.gain.value=0;node.connect(ctx.destination);
   const input=ctx.createMediaElementSource(audio);input.connect(node);
   gain=node;context=ctx;
  }catch{ /* Direct media volume on browsers without Web Audio. */ }
 }
 setLevel(0);
 try{
  await Promise.all([context?.resume(),audio.play()])
 }catch(e){
  if(token!==playingRequest||e.name==='AbortError')return;
  audio.pause();state(false);musicPanel(true);track.textContent='Could not start music. Tap the bird to try again.'
 }
}
bird.onclick=()=>{
 if(audio.paused){musicPanel(true);playSong()}
 else{playingRequest++;audio.pause();musicPanel(false)}
}
audio.onplaying=()=>{track.textContent=songTitle;state(true);fadeIn()}
audio.onpause=()=>{cancelAnimationFrame(fade);setLevel(0);state(false)}
document.addEventListener('click',e=>{if(!player.hidden&&!$('#music').contains(e.target))musicPanel(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!player.hidden){musicPanel(false);bird.focus()}})
// Use the garden painting as a texture. The upper boundary follows the bridge.
function paintWater(){
 const pond=$('#pond'),source=$('h1 img');
 if(!pond.getContext||!source.naturalWidth)return;
 const gl=pond.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:false,depth:false});
 const still=$('#still'),lift=[0,0,0,0,0],lean=[0,0,0,0,0];
 let render;
 if(gl){
 const program=gl.createProgram();
 function attach(type,code){
 const shader=gl.createShader(type);gl.shaderSource(shader,code);gl.compileShader(shader);
 if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
 gl.attachShader(program,shader)
 }
 attach(gl.VERTEX_SHADER,'attribute vec2 point; void main(){gl_Position=vec4(point,0.,1.);}');
 attach(gl.FRAGMENT_SHADER,`
 precision highp float;
 uniform sampler2D photo;
 uniform float time;
 uniform vec2 touch[5];
 vec2 at;
 vec2 offset;
 float leaves;
 void leaf(vec2 ctr,vec2 size,vec2 action,float phase){
  vec2 r=at-ctr;
  float mask=1.-smoothstep(.73,1.18,length(r/size));
  float swing=sin(time*(.74+phase*.038)+phase);
  float lift=action.x;
  vec2 motion=vec2(2.65*cos(time*.58+phase)+.6*swing,2.9*swing+.78*sin(time*1.3+phase)-lift*6.);
  motion+=vec2(-r.y,r.x)*(.011*swing+action.y*.043*lift)+r*.035*lift;
  offset=mix(offset,motion,mask);
  leaves=max(leaves,mask);
 }
 void main(){
  at=vec2(gl_FragCoord.x+280.,856.-gl_FragCoord.y);
  float u=(sqrt(560.*560.+105.*(at.x-290.))-560.)/105.;
  float line=at.x>1515.?596.+(at.x-1515.)*.11852:661.-338.*u+273.*u*u;
  if(at.y<line||at.x<290.)discard;
  float x=at.x,y=at.y;
  float a=x*.021+y*.069+1.25*sin(.008*x+.42*time)+time*.77;
  float b=x*.011-y*.125+.88*sin(.024*x-.53*time)+time*.94;
  float c=x*.029+y*.041+.67*sin(.12*y+time*.73)-time*.61;
  float slope=.53*sin(a)+.29*sin(b)+.18*cos(c);
  offset=vec2(3.7*slope+1.7*sin(c),1.85*cos(a)+1.2*sin(b)+.6*cos(c));
  leaves=0.;
  leaf(vec2(543.,766.),vec2(198.,75.),touch[0],.3);
  leaf(vec2(665.,665.),vec2(110.,43.),touch[1],1.9);
  leaf(vec2(1024.,702.),vec2(194.,79.),touch[2],3.6);
  leaf(vec2(1298.,637.),vec2(157.,51.),touch[3],5.1);
  leaf(vec2(1361.,787.),vec2(161.,58.),touch[4],6.2);
  float edge=smoothstep(2.,24.,at.y-line);
  vec2 uv=(at-offset*edge)/vec2(1672.,941.);
  vec3 col=texture2D(photo,uv).rgb;
  float shimmer=(.026*slope+.048*pow(max(0.,cos(b)*sin(a)),4.))*(1.-leaves);
  col+=vec3(.88,.98,1.)*shimmer*edge*(1.-smoothstep(.81,.98,col.r));
  gl_FragColor=vec4(col,1.);
 }`);
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const attr=gl.getAttribLocation(program,'point');gl.enableVertexAttribArray(attr);gl.vertexAttribPointer(attr,2,gl.FLOAT,false,0,0);
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,source);
 const clockLoc=gl.getUniformLocation(program,'time'),actionLoc=gl.getUniformLocation(program,'touch[0]');
 render=t=>{
 gl.uniform1f(clockLoc,t);gl.uniform2fv(actionLoc,new Float32Array(lift.flatMap((v,i)=>[v,lean[i]])));
 gl.drawArrays(gl.TRIANGLES,0,3)
 };
 pond.addEventListener('webglcontextlost',()=>{still.style.visibility='visible';pond.hidden=true});
 }else{
 const g=pond.getContext('2d');if(!g)return;
 g.translate(-280,-520);g.clip(new Path2D('M290 661 Q850 492 1515 596L1650 612V910H290Z'));
 render=t=>{
 g.drawImage(source,0,0);
 for(let row=595;row<830;row+=3){
 const shift=2.15*Math.sin(row*.065+t*.72)+1.35*Math.cos(row*.12-t);
 g.drawImage(source,300,row,1340,3,300+shift,row,1340,3)
 }
 groups.forEach(([,label,x,y],i)=>{
 const [w,h]=[[185,66],[102,38],[178,65],[148,45],[147,55]][i];
 g.save();g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.clip();
 g.translate(x+1.8*Math.cos(.7*t+i),y+2.4*Math.sin(t*.85+i*2)-5*lift[i]);g.rotate(.025*lean[i]*lift[i]);g.drawImage(source,-x,-y);g.restore()
 })
 }
 }
 let prev=-100,frame;
 function drawPond(ms){
 if(quiet.matches||pond.hidden)return;
 if(ms-prev>=32&&!modal.open&&!document.hidden&&!matchMedia("(max-aspect-ratio:1/1)").matches){
 prev=ms;
 for(let i=0;i<5;i++){lift[i]+=(hoverPads[i]-lift[i])*.21;lean[i]+=(tiltPads[i]-lean[i])*.18}
 render(ms*.001);still.style.visibility='hidden'
 }
 frame=requestAnimationFrame(drawPond)
 }
 function toggle(){if(frame)cancelAnimationFrame(frame);still.style.visibility='visible';pond.style.visibility=quiet.matches?'hidden':'visible';if(!quiet.matches)frame=requestAnimationFrame(drawPond)}
 quiet.addEventListener('change',toggle);toggle()
}
function initWater(){try{paintWater()}catch(err){console.warn('Static pond',err)}}
if($('h1 img').complete)initWater();else $('h1 img').addEventListener('load',initWater,{once:true});
function arrangeNotes(rect){
 const narrow=matchMedia("(max-aspect-ratio:1/1)").matches||rect.height/rect.width>.65;
 const layout=narrow?[[443,894],[687,1002],[958,901],[1213,1004],[1484,893]]:
 [[224,758],[585,886],[968,893],[1267,879],[1510,858]];
 const ends=[[396,764],[638,687],[978,754],[1297,666],[1422,797]];
 pads.forEach((b,i)=>{
 const [x,y]=layout[i],[px,py]=groups[i].slice(2),[ex,ey]=ends[i];
 const dx=rect.width/1672,dy=rect.height/941;
 b.words.style.setProperty('--nx',(x-px)*dx+'px');b.words.style.setProperty('--ny',(y-py)*dy+'px');
 b.words.style.setProperty('--rot',[-5,2,-2,3,-4][i]+'deg');
 const left=i===0&&!narrow,tx=left?x+65:x,ty=left?y:y-Math.min(37,15/dy);
 const bend=[-25,47,-32,-67,36][i];
 b.line.setAttribute('d','M'+ex+' '+ey+' Q'+((tx+ex)/2+bend)+' '+((ty+ey)/2+(left?-39:13))+' '+tx+' '+ty);
 b.line.setAttribute('stroke-width',narrow?'1.05':'1.35');
 })
}
function moveFly(t){
 if(quiet.matches)return;
 const spots=[[745,621],[1134,681],[587,738],[1355,608],[906,689],[1454,760]];
 let f=t/8600,k=Math.floor(f),u=ease(clamp(((f-k)-.64)/.36));
 const [x,y]=spots[k%spots.length],[a,b]=spots[(k+1)%spots.length];
 tr('fly',x+(a-x)*u+Math.sin(t/470)*4,y+(b-y)*u-95*Math.sin(u*Math.PI)+Math.sin(t/335)*2,19*Math.sin(t/990)+(a-x)*.05*Math.sin(u*Math.PI),.93)
}

const pool=$('#mobileWater');
function markMobile(i,on){pool.querySelectorAll('button')[i].classList.toggle('seen',on)}
groups.forEach(([id,label],i)=>{
 const [x,y,l,t]=[[25,28,12,13],[76,30,83,12],[53,51,17,43],[77,66,85,83],[26,74,15,91]][i];
 const b=document.createElement('button');b.innerHTML='<span>'+label+'</span>';
 Object.assign(b.style,{left:x+'%',top:y+'%'});
 b.style.setProperty('--dx',(l-x)+'cqw');b.style.setProperty('--dy',(t-y)+'cqh');
 b.onclick=()=>navigate(id);pool.append(b);
})
let dropTime=-500;
function splash(e){
 if(quiet.matches||now()-dropTime<110)return;
 dropTime=now();const r=pool.getBoundingClientRect(),d=document.createElement('i');
 d.style.left=e.clientX-r.left+'px';d.style.top=e.clientY-r.top+'px';pool.append(d);
 d.animate([{opacity:.86,transform:'translate(-50%,-50%) scale(.1)'},{opacity:0,transform:'translate(-50%,-50%) scale(1.35)'}],{duration:940,easing:'ease-out'}).onfinish=()=>d.remove()
}
pool.onpointerdown=splash;pool.onpointermove=e=>{if(e.buttons)splash(e)}
