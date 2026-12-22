const stories={
me:[['About Ming','From accounting to CapCut','I grew up in China and studied accounting in Changsha. I took statistics and linear algebra for fun. Yes, really.','I kept wondering what people had done to make the numbers change. That question took me into product management in Beijing, then to Berlin for my MBA at ESMT.','And the little cat? I’m allergic. A drawing seemed like a good compromise.']],
work:[
['CapCut','What if the search box comes up empty?','Imagine finishing a video and getting stuck on the music. You know what to type, but the editor has nothing to show you.','At ByteDance, I worked on search for music, stickers and effects. Before launch, I used interviews and research on other editors to predict common searches. Our content team filled the gaps we found.','We shipped on desktop and mobile in two months. Fewer than 5% of searches came up empty.'],
['Kuaishou','When a good ad gets blocked','An ad review system can catch harmful content and still get things wrong. I worked on the other side of that problem, where legitimate ads were getting held back.','I worked with teams across 13 industries, including beauty and gaming, to refine our review criteria. We gave reviewers different levels of checks depending on the risk.'],
['Yodo1','Which game ad earned its keep?','A video can get plenty of clicks and still be a poor use of a game studio’s budget.','I built an AI insights tool for the user acquisition team. It brought together data from AppLovin, Google and TikTok so the team could compare clicks with the revenue each advertising dollar brought back.'],
['My shop','A very small wardrobe','For a while, the products I picked out were small enough to fit in my palm. I ran a shop selling clothes for collectible dolls.','I went to Yiwu to meet suppliers and negotiate prices. Then I had to put my own money behind a guess about which outfits people would like. My shop earned a 4.9 out of 5 rating.']],
germany:[
['Invoice assistant','An email worth automating','Three weeks into my four-month internship in Germany, I was working on a very ordinary email. The accounting team had to look up invoice details in SAP and write similar messages to suppliers over and over.','I built a Copilot agent that used those records to draft the emails. Processing time fell by 80%. My favorite part was how happy the team was to get that time back.'],
['Cost analysis','Ten hours down to two','At Eberspächer, the finance team had to review differences between planned and actual figures for business units across more than 30 countries.','I connected Anaplan and Alteryx to automate the repetitive checks. A review that used to take ten hours took two, including the handover.'],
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
function show(key,i=0){
 const pages=stories[key], [label,title,...copy]=pages[i];
 modal.classList.toggle('spread',(key==='volunteer'&&i===1)||(key==='life'&&i===0)); $('small').textContent=label;
 $('article').innerHTML='<h2 id="title">'+title+'</h2>'+copy.map(p=>'<p>'+p+'</p>').join('');
 modal.setAttribute('aria-labelledby','title');
 if(modal.classList.contains('spread')){
 const fish=key==='life',article=$('article');
 const prose=document.createElement('div');prose.append(...article.childNodes);
 const photo=document.createElement('button');photo.className='snap '+(fish?'fish':'run');
 photo.innerHTML='<span class="frame"><img src="'+(fish?'ming-garden/journal.jpg':'ming-garden/run.jpg')+'" alt="'+(fish?'My open journal with ink drawings of fish beside two cinema tickets':'A young runner reaching out for a high five at the Berlin Peace Run')+'"></span><span class="caption" aria-live="polite">'+(fish?'See the drawings up close':'Tap for a high five!')+'</span>';
 article.append(photo,prose);
 photo.onclick=()=>{
   const active=photo.classList.toggle('active');
   photo.lastChild.textContent=fish?(active?'See the whole page':'See the drawings up close'):(active?'Energy received! ♥':'Tap for a high five!');
   if(!fish && active && !matchMedia('(prefers-reduced-motion: reduce)').matches)photo.animate([{transform:'rotate(-2deg)'},{transform:'rotate(2deg) scale(1.035)'},{transform:'rotate(-2deg)'}],{duration:360})
 };
 }
 if(key==='germany'&&i<2)demo(i);
 $('footer').replaceChildren();
 modal.insertBefore($('footer'), key==='germany'?$('article'):null);
 modal.classList.toggle('projects',key==='germany');
 $('footer').style.display=pages.length>1?'flex':'none';
 if(pages.length>1)pages.forEach(([name],n)=>{
 const b=document.createElement('button');b.textContent=name;b.setAttribute('aria-pressed',n===i);
 b.onclick=()=>{if(key==='germany')history.replaceState(null,'','#'+['accounting','controlling','germany'][n]);show(key,n)};$('footer').append(b)
 });
 if(!modal.open)modal.showModal();else $('footer button[aria-pressed=true]')?.focus();
 modal.scrollTop=0;
}
modal.onclick=e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}}
function demo(cost){
 const box=document.createElement('section');box.className='demo';
 box.innerHTML='<h3>Try it · Sample data</h3>'+(cost?
 'France · Monthly costs<p>Anaplan forecast €100,000<br>Actual costs €125,000</p><button class="go">Calculate variance</button>':
 '<p>From a supplier</p><p>“We haven’t received €12,500 for invoice INV-2026-0892. Could you check the payment status?”</p><button class="go">Match email to SAP</button>')+'<output aria-live="polite"></output>';
 $('article').append(box);const out=box.querySelector('output'),go=box.querySelector('.go');
 go.onclick=()=>{
 go.hidden=true;
 if(cost){
 out.innerHTML='Forecast · €100,000<span class="bar"></span>Actual · €125,000<span class="bar over"></span><b>France &nbsp; −€25,000 &nbsp; (−25%)</b><p>(Forecast − actual) ÷ forecast</p><p>Which explanation fits? Explore three possible scenarios.</p><div></div><p class="reason"></p>';
 const cases=[['Higher costs','Check supplier prices. The same 1,000 units now cost €125 each instead of €100. The €25,000 increase is real.'],['Timing','Check posting dates. €25,000 planned for next month was booked this month. Compare both months before revising the annual forecast.'],['Forecast method','Check the model version. The forecast excludes €25,000 in freight that actual costs include. Align the categories and recalculate.']];
 cases.forEach(([label,reason])=>{const b=document.createElement('button');b.textContent=label;out.querySelector('div').append(b);b.onclick=()=>{out.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b));out.querySelector('.reason').textContent=reason}});
 }else{
 out.innerHTML='<strong>SAP · INV-2026-0892</strong><p>€12,500 · Payment released<br>Transfer in transit · Bank processing</p><button>Draft supplier reply</button><p class="draft"></p>';
 out.querySelector('button').onclick=e=>{e.target.hidden=true;out.querySelector('.draft').textContent='Dear Supplier, we released €12,500 for invoice INV-2026-0892. The transfer is still being processed by the bank. Please allow a few more business days for the funds to arrive. If the payment hasn’t reached you by then, please let us know so we can trace it.';out.insertAdjacentHTML('beforeend','<b>Draft for review · Nothing sent</b>')}
 }
 box.scrollIntoView({block:'nearest'})
 }
}
