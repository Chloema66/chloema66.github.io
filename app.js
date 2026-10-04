'use strict';
const $=s=>document.querySelector(s);
const site=window.SITE_CONTENT||{};
const time=$('#berlin-time');
if(time){const update=()=>time.textContent=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Berlin',hour:'2-digit',minute:'2-digit'}).format(new Date());update();setInterval(update,60000)}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let effects=!reduced.matches;
const toggle=$('#motion-toggle');
function setMotion(){toggle.textContent=effects?'Sparkles on':'Sparkles off';toggle.setAttribute('aria-pressed',String(effects))}
setMotion();toggle.addEventListener('click',()=>{effects=!effects;setMotion()});reduced.addEventListener('change',e=>{effects=!e.matches;setMotion()});
const canvas=$('#fireworks'),ctx=canvas.getContext('2d');let particles=[],raf=0;
function resize(){const d=Math.min(devicePixelRatio||1,2);canvas.width=innerWidth*d;canvas.height=innerHeight*d;ctx.setTransform(d,0,0,d,0,0)}resize();addEventListener('resize',resize);
function draw(){ctx.clearRect(0,0,innerWidth,innerHeight);particles=particles.filter(p=>p.life>0);for(const p of particles){p.x+=p.vx;p.y+=p.vy;p.vy+=.035;p.vx*=.983;p.life-=.022;ctx.globalAlpha=Math.max(0,p.life);ctx.strokeStyle=p.color;ctx.lineWidth=p.size;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*2.2,p.y-p.vy*2.2);ctx.stroke()}ctx.globalAlpha=1;if(particles.length)raf=requestAnimationFrame(draw);else raf=0}
document.addEventListener('pointerdown',e=>{if(!effects||e.button!==0||e.target.closest('input,textarea,select,dialog'))return;const colors=['#b9fff0','#c4e5ff','#fff6cd','#9ec7ff','#ffcee7'];for(let i=0;i<36;i++){const a=Math.PI*2*i/36,s=1.3+Math.random()*3.5;particles.push({x:e.clientX,y:e.clientY,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:.8+Math.random()*.3,size:1+Math.random(),color:colors[i%colors.length]})}particles=particles.slice(-240);if(!raf)raf=requestAnimationFrame(draw)});
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>document.getElementById(b.dataset.open).showModal()));
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}));
function spotifyPath(raw){const u=new URL(raw);if(u.protocol!=='https:'||u.hostname!=='open.spotify.com')throw Error();const m=u.pathname.match(/^\/(?:intl-[a-z]+\/)?(playlist|album|track)\/([A-Za-z0-9]{22})\/?$/);if(!m)throw Error();return m[1]+'/'+m[2]}
function showSpotify(raw){const path=spotifyPath(raw);const frame=document.createElement('iframe');frame.title='Spotify music player';frame.src='https://open.spotify.com/embed/'+path+'?utm_source=generator&theme=0';frame.allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';$('#spotify-player').replaceChildren(frame);$('#spotify-link').href='https://open.spotify.com/'+path}
function videoId(raw){const u=new URL(raw);if(u.protocol!=='https:')throw Error();let id;if(u.hostname==='youtu.be')id=u.pathname.slice(1);else if(['youtube.com','www.youtube.com','m.youtube.com'].includes(u.hostname))id=u.searchParams.get('v')||u.pathname.match(/^\/(?:shorts|embed)\/([^/]+)/)?.[1];if(!id||! /^[a-zA-Z0-9_-]{11}$/.test(id))throw Error();return id}
function showVideo(raw){const id=videoId(raw),frame=document.createElement('iframe');frame.title='Ming’s selected YouTube video';frame.src='https://www.youtube-nocookie.com/embed/'+id;frame.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';frame.allowFullscreen=true;$('#video-screen').replaceChildren(frame);$('#video-label').textContent='Selected video';document.querySelector('[data-open="video-dialog"]').textContent='Change video'}
function savePreview(key,value){try{sessionStorage.setItem('ming-preview-'+key,value);return true}catch{return false}}
function getPreview(key){try{return sessionStorage.getItem('ming-preview-'+key)}catch{return null}}
$('#music-form')?.addEventListener('submit',e=>{e.preventDefault();try{const raw=$('#music-url').value.trim();showSpotify(raw);savePreview('spotify',raw);$('#music-error').textContent='';$('#music-dialog').close()}catch{$('#music-error').textContent='Please use a Spotify track, album, or playlist link.'}});
$('#video-form')?.addEventListener('submit',e=>{e.preventDefault();try{const raw=$('#video-url').value.trim();showVideo(raw);savePreview('youtube',raw);$('#video-error').textContent='';$('#video-dialog').close()}catch{$('#video-error').textContent='Please use a YouTube video or Shorts link, rather than a channel link.'}});
if($('#spotify-player')){const p=getPreview('spotify');if(p)try{showSpotify(p)}catch{}}
if($('#video-screen')){const y=getPreview('youtube')||site.youtube;if(y)try{showVideo(y)}catch{}}
let photoURLs=[];
function renderPhotos(photos){const container=$('#photos');container.replaceChildren();photos.forEach((p,i)=>{const b=document.createElement('button');b.className='photo';b.type='button';b.dataset.photo=p.src;b.setAttribute('aria-label','Enlarge '+(p.caption||'photograph '+(i+1)));const img=document.createElement('img');img.src=p.src;img.alt=p.caption||'Selected photograph '+(i+1);const cap=document.createElement('span');cap.textContent=String(i+1).padStart(2,'0')+' / '+(p.caption||'Little moments');b.append(img,cap);container.append(b)})}
$('#add-photos')?.addEventListener('click',()=>$('#photo-input').click());
$('#photo-input')?.addEventListener('change',e=>{const files=Array.from(e.target.files).filter(f=>['image/jpeg','image/png','image/webp','image/gif'].includes(f.type));if(!files.length)return;photoURLs.forEach(u=>URL.revokeObjectURL(u));photoURLs=files.map(f=>URL.createObjectURL(f));renderPhotos(photoURLs.map((src,i)=>({src,caption:files[i].name.replace(/\.[^.]+$/,'')})));$('#gallery-note').textContent='Preview only · visible in this tab. Send your chosen photos in the chat to publish them.'});
if($('#photos')&&site.photos?.length){renderPhotos(site.photos);$('#gallery-note').textContent='Selected photographs by Ming.'}
$('#photos')?.addEventListener('click',e=>{const p=e.target.closest('[data-photo]');if(!p)return;$('#lightbox-img').src=p.dataset.photo;$('#lightbox-img').alt=p.querySelector('img').alt;$('#lightbox-caption').textContent=p.querySelector('img').alt;$('#lightbox').showModal()});
const hellos=['你好.','Hello.','Hallo.'];let hi=0;$('#hello-next')?.addEventListener('click',()=>{$('#hello-word').textContent=hellos[++hi%hellos.length]});
