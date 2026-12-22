const stories={
me:[['About Ming','From accounting to CapCut','I grew up in China and studied accounting in Changsha. I took statistics and linear algebra for fun. Yes, really.','I kept wondering what people had done to make the numbers change. That question took me into product management in Beijing, then to Berlin for my MBA at ESMT.','And the little cat? I’m allergic. A drawing seemed like a good compromise.']],
work:[
['CapCut','When a search comes up empty','You’re editing a holiday video. You type “summer” and find nothing.','At ByteDance, I worked on search for music, stickers and effects. Before launch, I used interviews and research on other editors to predict common searches. Our content team filled the gaps we found.','We shipped on desktop and mobile in two months. Fewer than 5% of searches came up empty.'],
['Kuaishou','When a good ad gets blocked','An ad review system can catch harmful content and still get things wrong. I worked on the other side of that problem, where legitimate ads were getting held back.','I worked with teams across 13 industries, including beauty and gaming, to refine our review criteria. We gave reviewers different levels of checks depending on the risk.'],
['Yodo1','Which game ad earned its keep?','A video can get plenty of clicks and still be a poor use of a game studio’s budget.','I built an AI insights tool for the user acquisition team. It brought together data from AppLovin, Google and TikTok so the team could compare clicks with the revenue each advertising dollar brought back.'],
['My shop','A very small wardrobe','For a while, the products I picked out were small enough to fit in my palm. I ran a shop selling clothes for collectible dolls.','I went to Yiwu to meet suppliers and negotiate prices. Then I had to put my own money behind a guess about which outfits people would like. My shop earned a 4.9 out of 5 rating.']],
germany:[
['Invoice assistant','Has my invoice been paid?','Three weeks into my four-month internship in Germany, I was working on a very ordinary email. The accounting team had to look up invoice details in SAP and write similar messages to suppliers over and over.','I built a Copilot agent that used those records to draft the emails. Processing time fell by 80%. My favorite part was how happy the team was to get that time back.'],
['Cost analysis','Why is France over budget?','At Eberspächer, the finance team had to review differences between planned and actual figures for business units across more than 30 countries.','I connected Anaplan and Alteryx to automate the repetitive checks. A review that used to take ten hours took two, including the handover.'],
['ESMT Berlin','Back in the classroom','After working on video apps in Beijing, I moved to Berlin for an MBA at ESMT. My focus is managerial analytics.','One question I keep coming back to after my internship is simple. When an AI tool saves someone an hour, what do they finally have time to do?']],
volunteer:[['Why I volunteer','Room to grow','I care about how children grow, especially autistic children and children with ADHD. I want to support them at their own pace and make room for the different ways they communicate and learn.','One of the bigger events I volunteered at was the Berlin Peace Run. My assignment was to keep the course clear. The kids had another job in mind for me.'],['Berliner Friedenslauf','Energy check!',
'My job at the Berlin Peace Run was simple. Stand by the course and keep the way clear. Kids from all over Berlin had gathered at the Brandenburg Gate to run 1.7 km laps in solidarity with people living through conflict.',
'At first I stood there like a fence post, occasionally calling out “Go, go, go!” Then kids started sticking out their hands as they ran past, shouting “Energy check!”',
'Somehow I’d become a human charging station.',
'One boy spotted me and ran straight over, grinning, his arm already in the air. His hand looked like a little peace sign. When our hands met, I felt a jolt.',
'<em>I thought I was giving the kids energy. He was giving it to me.</em>',
'I watched parents push their kids in wheelchairs, lap after lap.',
'I walked home feeling warm. Maybe it was because I hadn’t had to say much or impress anyone. I’d just stood there, and someone had run over to give me a high five.']],
life:[['Journal','The fish I drew in a café',
'I’ve kept a journal for years. It’s where I put the little things I find beautiful and want to remember. On this page, two cinema tickets share a spread with some fish I drew in a café. One of them is riding in a shopping cart.',
'As I drew, I remembered a book I’d read years ago, Lulu Miller’s <cite>Why Fish Don’t Exist</cite>. What stayed with me was the idea that “fish” is a category we made up. I wondered if we do something similar when we give a name to the times we live in.',
'The unknown can scare me. But look how much there is in one afternoon. The curve of a fin. Light on the page. Two seats next to each other in row nine.',
'Maybe what gives my life meaning is being present enough to notice these fragments of an ordinary day and feel them fully.',
'<em>I hope time never dulls the way you and I feel the world.</em>'],['After hours','A walk, a book, dinner.','My idea of a good day off in Berlin involves a long walk somewhere with plenty of trees, a book to disappear into and time to cook dinner.','If you have a favorite walking route in Berlin, <a href="mailto:mingxin.ma@esmt.berlin?subject=A%20Berlin%20walk">send it my way</a>. Bonus points for trees.'],
['Languages','你好, hello, hallo!','I grew up speaking Mandarin, work in English and am learning German. One day I’m talking about AI in English. The next I’m trying to explain in German how I’d redesign a bike lane.','My favorite kind of language practice is a conversation where I forget I’m practicing.']],
hello:[['Say hello','What are you working on?','I’m in Berlin and always happy to talk about creative tools, practical uses for AI or a good book. Write to me in Mandarin, English or German.','<a href="mailto:mingxin.ma@esmt.berlin">mingxin.ma@esmt.berlin</a> · <a href="https://www.linkedin.com/in/ming-ma-pm/" target="_blank" rel="noopener noreferrer">LinkedIn</a>']]
};
const $=s=>document.querySelector(s),modal=$('dialog');
const sections={me:'About Ming',work:'Work',germany:'AI Projects',volunteer:'Volunteering',life:'Life & art',hello:'Say hello'};
const thoughts={
 CapCut:['Would I still build a search bar?',
 'When I worked on CapCut, I wanted creators to find the right music or sticker faster. Today I’d ask what they wanted their audience to feel before asking them to pick a track.',
 '“Make a quiet film about my summer in Italy” already tells me a lot. I’d let an agent look through the clips, retrieve suitable music and suggest a first cut. I’d keep search one tap away for the person who knows exactly which song belongs there.',
 'I’d measure time to a first draft, the share of creators who finish an edit and how much of the draft survives their changes. I’d also ask which moments felt like their own.'],
 Kuaishou:['Which ads deserve a second look?','I’d use AI to flag cases where similar ads get different decisions. I’d show reviewers the conflicting examples and the relevant rule, then track overturned decisions alongside missed violations.'],
 Yodo1:['What made a creative work?','I’d tag each opening scene, offer and call to action, then compare similar audiences. If a pattern looked promising, I’d test it by changing only one element in the next creative.'],
 'My shop':['What would I order twice?','I’d group reviews by fit, fabric and finish, then compare those notes with returns and repeat orders. That would help me decide what to ask suppliers the next time I visit Yiwu.'],
 'Invoice assistant':['When should the assistant stay quiet?','I’d require a match on the supplier, invoice ID and amount. If the records disagree, I’d show the accountant exactly where they differ and hold the draft for review.'],
 'Cost analysis':['Is the variance real?','I’d check posting dates and forecast versions before asking a model to explain a cost increase. I’d want every explanation to link back to the rows a controller could verify.']
};
const art={
 fish:'<path d="M6 18Q19 2 39 18Q19 35 6 18L1 10V25L6 18M26 11Q21 16 26 24M30 18h1M14 13l-2 -5 10 2"/><circle cx="39" cy="7" r="2"/>',
 search:'<circle cx="16" cy="14" r="11"/><path d="M24 22L36 33L39 30L26 20M8 14Q8 7 16 6M29 5l3 -3M32 11l6 -2"/>',
 mail:'<path d="M4 9L36 6L39 27L6 30ZM5 10L23 20L36 7M31 2l1 -2M38 3l3 -2"/>',
 pen:'<path d="M3 30L7 20L29 2L35 9L12 28ZM7 20L12 28M25 6L31 12M3 30L9 27M18 31Q25 29 40 31"/>'
};
function icon(name){return '<svg class="drawn" viewBox="0 0 44 36" aria-hidden="true">'+art[name]+'</svg>'}
let currentKey,currentPage;
function show(key,i=0){
 currentKey=key;currentPage=i;
 const pages=stories[key],[label,title,...copy]=pages[i],project=!!thoughts[label],article=$('article');
 modal.classList.toggle('spread',(key==='volunteer'&&i===1)||(key==='life'&&i===0));
 modal.classList.toggle('projects',project);$('small').textContent=sections[key];
 const tabs=$('footer');tabs.replaceChildren();tabs.hidden=pages.length===1;
 if(!tabs.hidden)pages.forEach(([name],n)=>{
  const b=document.createElement('button');b.textContent=name;b.setAttribute('aria-pressed',n===i);
  b.onclick=()=>change(n);tabs.append(b)
 });
 const doodle=key==='life'&&!i?'fish':label==='CapCut'?'search':label==='Invoice assistant'?'mail':'';
 article.innerHTML='<div class="prose"><h2 id="title">'+title+(doodle?icon(doodle):'')+'</h2>'+copy.map(p=>'<p>'+p+'</p>').join('')+'</div>';
 if(modal.classList.contains('spread')){
  const fish=key==='life',photo=document.createElement('button');photo.className='snap '+(fish?'fish':'run');
  photo.innerHTML='<span class="frame"><img src="'+(fish?'ming-garden/journal.jpg':'ming-garden/run.jpg')+'" alt="'+(fish?'My open journal with ink drawings of fish beside two cinema tickets':'A young runner reaching out for a high five at the Berlin Peace Run')+'"></span><span class="caption" aria-live="polite">'+(fish?'See the whole photo':'Tap for a high five!')+'</span>';
  article.prepend(photo);photo.onclick=()=>{
   const active=photo.classList.toggle('active');photo.setAttribute('aria-pressed',active);
   photo.lastChild.textContent=fish?(active?'Back to the details':'See the whole photo'):(active?'Energy received! ♥':'Tap for a high five!');
   if(!fish&&active&&!matchMedia('(prefers-reduced-motion: reduce)').matches)photo.animate([{transform:'scale(1)'},{transform:'scale(1.04)'},{transform:'scale(1)'}],{duration:360})
  }
 }
 if(label==='CapCut')$('.prose').lastElementChild.innerHTML='We shipped on desktop and mobile in two months.<br><br><span class="impact"><b>&lt;5%</b> of searches returned no results</span>';
 if(project){
  if(key==='germany')demo(i);else portfolio(i);
  const box=$('.demo'),prose=$('.prose');prose.insertBefore(box,prose.querySelectorAll('p')[key==='work'?1:0]);
  const [question,...paras]=thoughts[label];
  prose.insertAdjacentHTML('beforeend','<details class="think"><summary>'+icon('pen')+'What I’d do differently today</summary><h3>'+question+'</h3>'+paras.map(p=>'<p>'+p+'</p>').join('')+'</details>')
 }
 if(!modal.open)modal.showModal();else tabs.querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
 modal.scrollTop=0;tabs.querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'nearest'})
}
function change(n){
 if(n<0||n>=stories[currentKey].length)return;
 const anchors={work:['capcut','kuaishou','yodo1','shop'],germany:['accounting','controlling','esmt'],volunteer:['volunteer','peace-run'],life:['life','after-hours','languages']};
 if(anchors[currentKey])try{history.replaceState(null,'','#'+anchors[currentKey][n])}catch{}
 show(currentKey,n)
}
modal.onclick=e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}}
let touch;
modal.addEventListener('touchstart',e=>{
 const p=e.touches[0];touch=e.touches.length===1&&!e.target.closest('input,textarea,select,button,footer,a,summary')?{x:p.clientX,y:p.clientY,top:!!e.target.closest('header')}:null
},{passive:true})
modal.addEventListener('touchend',e=>{
 if(!touch)return;const p=e.changedTouches[0],dx=p.clientX-touch.x,dy=p.clientY-touch.y;
 if(touch.top&&dy>65&&dy>Math.abs(dx)*1.6)modal.close();
 else if(!touch.top&&Math.abs(dx)>75&&Math.abs(dx)>Math.abs(dy)*2)change(currentPage+(dx<0?1:-1))
 touch=null
},{passive:true})
function demo(cost){
 const box=document.createElement('section');box.className='demo';
 box.innerHTML='<h3>Interactive demo · Sample data</h3>'+(cost?
 'France · Monthly costs<p>Anaplan forecast €100,000<br>Actual costs €125,000</p><button class="go">Calculate variance</button>':
 '<p>From a supplier</p><p class="letter">“We haven’t received €12,500 for invoice INV-2026-0892. Could you check the payment status?”</p><button class="go">Match email to SAP</button>')+'<output aria-live="polite"></output>';
 $('article').append(box);const out=box.querySelector('output'),go=box.querySelector('.go');
 go.onclick=()=>{
 go.hidden=true;
 if(cost){
 out.innerHTML='Forecast · €100,000<span class="bar"></span>Actual · €125,000<span class="bar over"></span><b>France &nbsp; −€25,000 &nbsp; (−25%)</b><p>(Forecast − actual) ÷ forecast</p><p>Which explanation fits? Explore three possible scenarios.</p><div></div><p class="reason"></p>';
 const cases=[['Higher costs','Check supplier prices. The same 1,000 units now cost €125 each instead of €100. The €25,000 increase is real.'],['Timing','Check posting dates. €25,000 planned for next month was booked this month. Compare both months before revising the annual forecast.'],['Forecast method','Check the model version. The forecast excludes €25,000 in freight that actual costs include. Align the categories and recalculate.']];
 cases.forEach(([label,reason])=>{const b=document.createElement('button');b.textContent=label;out.querySelector('div').append(b);b.onclick=()=>{out.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b));out.querySelector('.reason').textContent=reason}});
 }else{
 out.innerHTML='<strong>SAP record</strong><dl><dt>Invoice</dt><dd>INV-2026-0892</dd><dt>Amount</dt><dd>€12,500</dd><dt>Status</dt><dd><mark>In transit</mark></dd><dt>Reason</dt><dd>Bank processing</dd></dl><button class="go">Draft a reply</button><p class="draft"></p>';
 out.querySelector('button').onclick=e=>{e.target.hidden=true;out.querySelector('.draft').textContent='Dear Supplier, we released €12,500 for invoice INV-2026-0892. The transfer is still being processed by the bank. Please allow a few more business days for the funds to arrive. If the payment hasn’t reached you by then, please let us know so we can trace it.';out.insertAdjacentHTML('beforeend','<b>Draft for review · Nothing sent</b>')}
 }
 box.scrollIntoView({block:'nearest'})
 }
}
const scenes={
 Coast:'<circle cx="52" cy="34" r="17" fill="#ffda72"/><path fill="#b6dce2" d="M5 58Q22 46 39 56T75 54L96 51L96 72Q75 70 48 77T5 78Z"/><path d="M7 69Q23 60 34 65T66 66M14 37l10 -1m6 -20 5 6m16 -16v6m24 3 -7 8m13 12h8"/>',
 Gelato:'<path fill="#eac393" d="M29 38L48 84L67 38ZM36 52L55 67M39 63L57 48"/><path fill="#c3dce9" d="M26 40C20 22 37 9 48 10Q72 11 70 34Q81 48 62 48Q55 54 49 47Q36 57 33 46Q17 49 26 40Z"/><path d="M29 30q4 -12 15 -13"/>',
 Lemon:'<path fill="#f8db72" d="M13 33Q14 70 49 69Q84 69 85 33Z"/><path fill="#fff6d1" d="M20 34Q25 61 50 62Q72 61 79 34ZM48 35V61M47 34L29 53M51 35L68 55"/><path fill="#a9c895" d="M53 27Q59 9 83 13Q75 31 53 27Z"/>',
 Night:'<path fill="#f8d893" d="M53 9Q11 60 77 59C30 100 1 21 53 9Z"/><path d="M69 14V34M60 25H79M79 41H90M84 35V47"/>',
 Hills:'<path fill="#adc2ae" d="M6 70L38 19L66 70ZM41 70L65 30L94 70Z"/><path fill="white" d="M25 39L38 19L49 39L40 34L33 40Z"/>',
 Heart:'<path fill="#e49991" d="M50 76Q-14 21 27 15Q44 11 50 29Q59 9 77 16Q110 31 50 76Z"/>'
};
function sketch(k){return '<svg viewBox="0 0 100 90" aria-hidden="true"><g filter="url(#grain)" fill="none" stroke="#3b3630" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">'+scenes[k]+'</g></svg>'}
function portfolio(i){
 const box=document.createElement('section');box.className='demo';$('article').append(box);
 if(!i){capcut(box);return}
 const data=[
 null,
 ['Review an ad','Compare two skincare ads.',['“Daily moisturiser”','“Guaranteed cure”'],['Standard review · Check the product and landing page.','Specialist review · Verify evidence for the medical claim before approval.']],
 ['Compare creatives','Both ads cost €500. Which would you scale?',['Video A','Video B'],['4% CTR · €350 revenue · 0.7× ROAS. Strong clicks, but revenue fell short of spend.','2% CTR · €800 revenue · 1.6× ROAS. I’d check margins and retention before increasing spend.']],
 ['From Yiwu to my shop','Follow one tiny outfit from a market stall to a listing.',['Choose','Negotiate','List'],['I looked for doll clothes that stood out at a glance.','I spoke with suppliers in Yiwu and negotiated prices.','I sold the outfits through my own shop and followed customer reviews.']]
 ][i];
 box.innerHTML='<h3>'+data[0]+'</h3><p>'+data[1]+'</p><div></div><output aria-live="polite"></output><small>'+(i===3?'My sourcing process':'Illustrative example · Sample data')+'</small>';
 data[2].forEach((text,k)=>{const b=document.createElement('button');b.textContent=text;b.onclick=()=>{
 box.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b));box.querySelector('output').textContent=data[3][k]};box.querySelector('div').append(b);if(!k)b.click()})
}
function capcut(box){
 box.classList.add('editor');
 box.innerHTML='<div class="switch"><button id="then" aria-pressed="true">Asset search</button><button id="idea" aria-pressed="false">One sentence</button></div><section id="experiment"></section>';
 const view=box.querySelector('#experiment');
 function select(idea){
  $('#then').setAttribute('aria-pressed',!idea);$('#idea').setAttribute('aria-pressed',idea);
  if(currentKey==='work'&&currentPage===0&&(idea||location.hash==='#ai-edit'&&view.childNodes.length)){try{history.replaceState(null,'',idea?'#ai-edit':'#capcut')}catch{}}
  if(idea){brief(view);return}
  view.innerHTML='<label class="search">'+icon('search')+'<input aria-label="Search sample assets" type="search" value="summer" placeholder="Summer, night, heart…"></label><div class="tiles"></div><div class="compare"><button>Before</button><button>After</button></div><small>Illustrative search · Try summer, night or heart</small>';
  const input=view.querySelector('input'),tiles=view.querySelector('.tiles'),toggle=view.querySelectorAll('button');
  let after=true;
  function results(){
   const term=input.value.toLowerCase().trim();
   const keys=Object.keys(scenes).filter((k,n)=>!term||k.toLowerCase().includes(term)||after&&['summer sea sun beach water','summer ice cream italy food','summer fruit italy food','moon evening stars','mountains nature','love pink'][n].includes(term));
   tiles.innerHTML=keys.length?keys.slice(0,3).map(k=>'<figure>'+sketch(k)+'<figcaption>'+k+'</figcaption></figure>').join(''):'<p role="status">No matching assets. '+(after?'Try “summer”.':'Try the same search in After.')+'</p>';
   toggle.forEach((b,n)=>b.setAttribute('aria-pressed',after===!!n))
  }
  input.oninput=results;toggle.forEach((b,n)=>b.onclick=()=>{after=!!n;results()});results()
 }
 $('#then').onclick=()=>select(false);$('#idea').onclick=()=>select(true);select(false)
}
function planFor(raw){
 const text=raw.toLowerCase(),length=+(text.match(/\b(15|30|60)\b/)||[0,30])[1];
 const nostalgic=/nostalg|vintage|memory|怀旧/.test(text),fast=/fast|upbeat|energetic|快节奏/.test(text);
 const first=/hill|mountain|山/.test(text)?'Hills':/night|moon|夜/.test(text)?'Night':'Coast';
 const middle=/love|romantic|爱/.test(text)?'Heart':/lemon|fruit|柠檬/.test(text)?'Lemon':'Gelato';
 return {length,clips:[first,middle,first==='Night'?'Coast':'Night'],style:nostalgic?'Faded film':fast?'Bright colour':'Warm daylight',music:/piano|钢琴/.test(text)||nostalgic?'Soft piano':fast?'Upbeat percussion':'Acoustic guitar',cut:fast?'Quick cuts':nostalgic?'Slow dissolves':'Gentle fades'}
}
function brief(view){
 view.innerHTML='<small>My redesign concept · Local storyboard simulation</small><label>Describe your film<textarea rows="3" maxlength="280">Make a quiet 30-second film about my summer in Italy.</textarea></label><button class="go">Build a storyboard</button><output aria-live="polite"></output>';
 const field=view.querySelector('textarea'),out=view.querySelector('output');
 function render(){
  if(!field.value.trim()){out.textContent='Add a sentence to start.';return}
  const p=planFor(field.value),step=p.length/3;
  out.innerHTML='<div class="tiles">'+p.clips.map((k,j)=>'<figure>'+sketch(k)+'<figcaption>'+j*step+'–'+(j+1)*step+'s<br>'+k+'</figcaption></figure>').join('')+'</div><p>'+[p.style,p.music,p.cut].join(' · ')+'</p><div class="adjust"></div><small>Sample scenes only. No video is generated or uploaded.</small>';
  for(const [label,edit] of [['Make it nostalgic','Make it nostalgic.'],['Try a faster cut','Use fast cuts.'],['Open in the mountains','Start in the mountains.']]){
   const b=document.createElement('button');b.textContent=label;b.onclick=()=>{if(!field.value.includes(edit))field.value=field.value.trim()+' '+edit;render()};out.querySelector('.adjust').append(b)
  }
 }
 view.querySelector('.go').onclick=render
}
