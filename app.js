
(()=>{'use strict';

const D=window.ACADEMY_DATA;
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const store={
get(k,d){
try{return JSON.parse(localStorage.getItem('pma_'+k))??d}
catch{return d}
},
set(k,v){
try{localStorage.setItem('pma_'+k,JSON.stringify(v));return true}catch(e){return false}
}
};

let state={
lang:store.get('lang','en'),
page:(location.hash.slice(1)||'home').split('?')[0],
topic:null,
searchTerm:'',
quizIndex:0
};
if(!D||!D.sections||!D.topics){document.body.innerHTML='<main style="font:16px sans-serif;padding:32px"><h1>Academy data could not be loaded</h1><p>Check that data.js is in the repository root and loads before app.js.</p></main>';return;}

const icons={
home:'⌂',academy:'▤',markets:'◈',gold:'◆',
silver:'◇',analysis:'⌁',strategies:'◎',risk:'⬡',
tools:'⌘',simulator:'▣',journal:'▤',glossary:'Aa',
library:'▥',quiz:'✓',progress:'♜',profile:'◉'
};

const t=(en,ur)=>state.lang==='ur'?ur:en;
const name=s=>state.lang==='ur'?s.ur:s.en;

const allTopics=()=>Object.entries(D.topics).flatMap(
([cat,arr])=>arr.map((topic,i)=>({cat,topic,i}))
);

function notify(msg){
let el=$('#toast');
if(!el)return;
el.textContent=msg;
el.classList.add('show');
setTimeout(()=>el.classList.remove('show'),2300);
}

function saveProgress(id){
let p=store.get('completed',[]);
if(!p.includes(id)){
p.push(id);
store.set('completed',p);
}
}

function sectionLabel(id){
let s=D.sections.find(x=>x.id===id);
return s?name(s):id;
}

function nav(){
const groups=[
{label:t('OVERVIEW','جائزہ'),ids:['home']},
{label:t('LEARNING','تعلیم'),ids:['academy','gold','silver','analysis','strategies','risk']},
{label:t('PRACTICE','مشق'),ids:['tools','simulator','journal','quiz']},
{label:t('RESOURCES','وسائل'),ids:['markets','glossary','library']},
{label:t('ACCOUNT','اکاؤنٹ'),ids:['progress','profile']}
];
let html=groups.map(group=>{
const links=group.ids.map(id=>D.sections.find(s=>s.id===id)).filter(Boolean);
return `<div class="nav-group"><div class="side-label">${group.label}</div>${links.map(s=>
`<a class="nav-link ${state.page===s.id?'active':''}" href="#${s.id}">
<span class="nav-ico">${icons[s.id]||'•'}</span><span>${name(s)}</span></a>`).join('')}</div>`;
}).join('');
$('#sideNav').innerHTML=html;
let mobile=['home','academy','markets','tools','profile'];
$('#mobileNav').innerHTML=mobile.map(id=>
`<a class="${state.page===id?'active':''}" href="#${id}">
<span>${icons[id]}</span><span>${sectionLabel(id)}</span></a>`
).join('');
}
function header(){
let s=D.sections.find(x=>x.id===state.page);

$('#crumb').textContent=state.topic?
state.topic.topic:(s?name(s):'Lesson');

$('#languageToggle').textContent=state.lang==='en'?'اردو':'English';

document.documentElement.lang=state.lang==='ur'?'ur':'en';
document.documentElement.dir=state.lang==='ur'?'rtl':'ltr';
document.body.classList.toggle('urdu',state.lang==='ur');
}

function cardStat(icon,label,value,sub){
return `<div class="card stat-card">
<div class="stat-icon">${icon}</div>
<div>
<div class="muted tiny">${label}</div>
<div class="stat-value">${value}</div>
<div class="muted tiny">${sub}</div>
</div></div>`;
}

function home(){
let completed=store.get('completed',[]);
let journal=store.get('journal',[]);
let bookmarks=store.get('bookmarks',[]);
let profile=store.get('profile',{name:'Learner',goal:'Build strong foundations'});
let pct=Math.min(100,Math.round(completed.length/Math.max(1,allTopics().length)*100));
let firstName=(profile.name||'Learner').trim().split(/\s+/)[0]||'Learner';
const goBtn=(id,label)=>`<button class="text-link" data-go="${id}">${label} <span>→</span></button>`;
const metalIcon={Gold:'▰',Silver:'⬡',Platinum:'⬡',Copper:'◆'};
const paths=[
 {name:'Beginner',sub:'Build strong foundations',count:Object.keys(D.topics).includes('Beginner')?D.topics.Beginner.length:10,cls:'beginner',symbol:'✦',cat:'Beginner'},
 {name:'Intermediate',sub:'Read markets with confidence',count:Object.keys(D.topics).includes('Intermediate')?D.topics.Intermediate.length:12,cls:'intermediate',symbol:'↗',cat:'Intermediate'},
 {name:'Advanced',sub:'Develop analytical skills',count:Object.keys(D.topics).includes('Advanced')?D.topics.Advanced.length:14,cls:'advanced',symbol:'♛',cat:'Advanced'},
 {name:'Professional',sub:'Institutional-level knowledge',count:Object.keys(D.topics).includes('Professional')?D.topics.Professional.length:16,cls:'professional',symbol:'◇',cat:'Professional'}
];
const tools=[['Risk Calculator','◉','tools'],['Position Sizer','▦','tools'],['Pip Calculator','%','tools'],['Economic Calendar','▦','library']];
return `
<div class="home-page">
  <section class="welcome-banner">
    <div class="welcome-copy">
      <div class="welcome-kicker">PRECIOUS METALS • TRADING ACADEMY</div>
      <h1>${t('Assalam o Alaikum','السلام علیکم')} <span class="wave">👋</span></h1>
      <div class="welcome-time">${t('Welcome back,','خوش آمدید،')} ${esc(firstName)}</div>
      <p>${t('Learn • Practice • Build professional market skills','سیکھیں • مشق کریں • پروفیشنل مہارتیں بنائیں')}</p>
      <button class="btn gold" data-go="academy">${t('Explore Academy','اکیڈمی دیکھیں')} <span>→</span></button>
    </div>
    <div class="welcome-art" aria-hidden="true"><div class="art-orbit orbit-one"></div><div class="art-orbit orbit-two"></div><div class="art-chart"><i></i><i></i><i></i><i></i><i></i><i></i><b>↗</b></div><div class="art-moon">☾</div><div class="art-dome dome-main"></div><div class="art-dome dome-small"></div><div class="art-minaret"></div></div>
  </section>

  <section class="market-strip-section">
    <div class="home-section-heading"><div><span class="section-icon">◈</span><h2>${t('Metal Watchlist','میٹل واچ لسٹ')}</h2></div><span class="demo-label">DEMO DATA · NOT LIVE</span></div>
    <div class="metal-strip">
      <button class="metal-ticker gold-metal" data-go="markets"><span class="metal-symbol gold-symbol">▰</span><span class="metal-info"><b>Gold</b><small>XAU/USD</small></span><span class="metal-quote"><b>$2,650.00</b><small class="up">▲ 0.45%</small></span></button>
      <button class="metal-ticker silver-metal" data-go="markets"><span class="metal-symbol silver-symbol">⬡</span><span class="metal-info"><b>Silver</b><small>XAG/USD</small></span><span class="metal-quote"><b>$31.20</b><small class="up">▲ 0.32%</small></span></button>
      <button class="metal-ticker platinum-metal" data-go="markets"><span class="metal-symbol platinum-symbol">⬡</span><span class="metal-info"><b>Platinum</b><small>XPT/USD</small></span><span class="metal-quote"><b>${t('Intro only','تعارف')}</b><small>${t('Learning','تعلیم')}</small></span></button>
      <button class="metal-ticker copper-metal" data-go="markets"><span class="metal-symbol copper-symbol">◆</span><span class="metal-info"><b>Copper</b><small>HG</small></span><span class="metal-quote"><b>${t('Intro only','تعارف')}</b><small>${t('Learning','تعلیم')}</small></span></button>
    </div>
  </section>

  <section class="learning-progress-panel">
    <div class="progress-ring" style="--progress:${pct*3.6}deg"><div><strong>${pct}%</strong><small>${t('DONE','مکمل')}</small></div></div>
    <div class="progress-copy"><span class="progress-eyebrow">${t('YOUR JOURNEY','آپ کا سفر')}</span><h2>${t('Your Learning Progress','آپ کی تعلیمی پیش رفت')}</h2><p>${completed.length} ${t('lessons completed','اسباق مکمل')} · ${allTopics().length} ${t('available lessons','دستیاب اسباق')}</p><div class="progress-line"><i style="width:${pct}%"></i></div></div>
    <button class="btn gold progress-action" data-go="progress">${t('Continue Learning','سیکھنا جاری رکھیں')} <span>›</span></button>
  </section>

  <section class="quick-launch-grid">
    <button class="launch-tile" data-go="academy"><span class="launch-icon academy-icon">▤</span><b>${t('Academy','اکیڈمی')}</b><small>${t('Courses & lessons','کورسز اور اسباق')}</small></button>
    <button class="launch-tile" data-go="markets"><span class="launch-icon market-icon">↗</span><b>${t('Markets','مارکیٹس')}</b><small>${t('Metals overview','میٹلز کا جائزہ')}</small></button>
    <button class="launch-tile" data-go="tools"><span class="launch-icon tools-icon">▦</span><b>${t('Tools','ٹولز')}</b><small>${t('Practice tools','مشق کے ٹولز')}</small></button>
    <button class="launch-tile" data-go="progress"><span class="launch-icon trophy-icon">♛</span><b>${t('Progress','پیش رفت')}</b><small>${t('Your achievements','آپ کی کامیابیاں')}</small></button>
  </section>

  <section class="today-lesson-panel">
    <div class="home-section-heading"><div><span class="section-icon cap-icon">◆</span><h2>${t("Today's Lesson",'آج کا سبق')}</h2></div>${goBtn('academy',t('View all','سب دیکھیں'))}</div>
    <div class="today-lesson-content"><div class="lesson-art"><div class="lesson-bars"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="gold-stack"><b></b><b></b><b></b></div><span>GOLD</span></div><div class="today-lesson-copy"><span class="lesson-tag">${t('BEGINNER','ابتدائی')}</span><h3>${t('Introduction to Gold Trading','گولڈ ٹریڈنگ کا تعارف')}</h3><p>${t('Learn the basics of gold trading and understand what moves the market.','گولڈ ٹریڈنگ کی بنیادی باتیں اور مارکیٹ پر اثرانداز ہونے والے عوامل سمجھیں۔')}</p><button class="btn gold" data-topic="Trading Introduction" data-cat="Beginner">${t('Start Lesson','سبق شروع کریں')} <span>›</span></button></div></div>
  </section>

  <section class="learning-path-section"><div class="home-section-heading"><div><span class="section-icon">▤</span><h2>${t('Learning Paths','تعلیمی راستے')}</h2></div>${goBtn('academy',t('See all','سب دیکھیں'))}</div><div class="learning-path-grid">${paths.map((p,i)=>`<button class="path-tile ${p.cls}" data-cat="${p.cat}"><span class="path-medal"><b>${p.symbol}</b></span><strong>${t(p.name,({'Beginner':'ابتدائی','Intermediate':'درمیانی','Advanced':'ایڈوانس','Professional':'پروفیشنل'})[p.name])}</strong><small>${p.count} ${t('lessons','اسباق')}</small><span class="path-progress"><i style="width:${Math.min(100,Math.round((completed.length/Math.max(1,p.count))*100))}%"></i></span></button>`).join('')}</div></section>

  <section class="trading-tools-section"><div class="home-section-heading"><div><span class="section-icon">⚒</span><h2>${t('Trading Tools','ٹریڈنگ ٹولز')}</h2></div>${goBtn('tools',t('See all','سب دیکھیں'))}</div><div class="home-tools-grid">${tools.map(x=>`<button class="home-tool" data-go="${x[2]}"><span>${x[1]}</span><b>${t(x[0],({'Risk Calculator':'رسک کیلکولیٹر','Position Sizer':'پوزیشن سائز','Pip Calculator':'پِپ کیلکولیٹر','Economic Calendar':'اکنامک کیلنڈر'})[x[0]])}</b></button>`).join('')}</div></section>

  <section class="pro-banner"><div class="pro-trophy">♛</div><div><span>${t('LEVEL UP YOUR SKILLS','اپنی مہارت بڑھائیں')}</span><h2>${t('Become a Pro Trader','پروفیشنل ٹریڈر بنیں')}</h2><p>${t('Build knowledge, practice with discipline and track your progress.','علم حاصل کریں، نظم و ضبط سے مشق کریں اور اپنی پیش رفت دیکھیں۔')}</p></div><button class="btn gold" data-go="academy">${t('Explore More','مزید دیکھیں')} →</button><div class="pro-chart" aria-hidden="true">▁▂▃▂▄▅▆▇↗</div></section>
  <div class="home-footnote">${t('Educational content only. Market figures shown above are illustrative demo values, not live quotes or investment advice.','صرف تعلیمی مواد۔ اوپر دی گئی مارکیٹ قیمتیں فرضی ڈیمو ویلیوز ہیں، لائیو قیمتیں یا سرمایہ کاری کی ہدایت نہیں۔')}</div>
</div>`;
}

function academy(){
return `
<div class="eyebrow">CURRICULUM MAP</div>
<h1 class="page-title">${t('Learning Academy','تعلیمی اکیڈمی')}</h1>
<p class="page-sub">${t('A structured curriculum from beginner foundations to professional and quantitative concepts. Select a track to explore its lessons.','ابتدائی بنیادوں سے پروفیشنل اور مقداری تصورات تک منظم نصاب۔ اسباق دیکھنے کے لیے کوئی ٹریک منتخب کریں۔')}</p>

<div class="section-head"><h2>${t('Learning Levels','تعلیمی سطحیں')}</h2></div>

<div class="grid cols-3">
${D.levels.map((l,i)=>`
<div class="card course-card">
<div class="course-top">
<span class="tag ${i>2?'gold':''}">LEVEL 0${i+1}</span>
<span class="muted tiny">${i<2?'FOUNDATION':i<4?'DEVELOPMENT':'SPECIALIST'}</span>
</div>
<h3>${name(l)}</h3>
<p>${state.lang==='ur'?l.ur+' — مرحلہ وار تعلیمی مواد، مثالیں اور مشقیں۔':l.desc}</p>
<button class="btn secondary small" data-level="${l.id}">${t('View curriculum →','نصاب دیکھیں ←')}</button>
</div>`).join('')}
</div>

<div class="section-head">
<div>
<h2>${t('Course Library','کورس لائبریری')}</h2>
<p>${t('All core subject areas are represented below.','تمام بنیادی موضوعات نیچے موجود ہیں۔')}</p>
</div>
</div>

<div class="grid cols-3">
${Object.entries(D.topics).map(([cat,arr])=>`
<div class="card course-card">
<div class="course-top">
<span class="tag gold">${arr.length} ${t('lessons','اسباق')}</span>
<span class="muted tiny">TRACK</span>
</div>
<h3>${cat}</h3>
<p>${t('Structured lessons, examples, practice prompts and knowledge checks.','منظم اسباق، مثالیں، مشقیں اور معلوماتی ٹیسٹ۔')}</p>
<button class="btn secondary small" data-cat="${esc(cat)}">${t('Open track →','ٹریک کھولیں ←')}</button>
</div>`).join('')}
</div>`;
}

function categoryPage(cat){
let arr=D.topics[cat]||[];
let done=store.get('completed',[]);
if(!arr.length)return `<button class="btn secondary small" data-go="academy">← ${t('Back to Academy','اکیڈمی واپس')}</button><div class="empty" style="margin-top:22px"><h2>${esc(cat)}</h2><p>${t('This track is being prepared. Explore the available course library for related topics.','یہ ٹریک تیار کیا جا رہا ہے۔ متعلقہ موضوعات کے لیے کورس لائبریری دیکھیں۔')}</p><button class="btn" data-go="academy">${t('Open course library','کورس لائبریری کھولیں')}</button></div>`;
let book=store.get('bookmarks',[]);

return `
<button class="btn secondary small" data-go="academy">← ${t('Back to Academy','اکیڈمی واپس')}</button>
<div class="eyebrow" style="margin-top:20px">COURSE TRACK</div>
<h1 class="page-title">${esc(cat)}</h1>
<p class="page-sub">${t('Explore each topic as an individual lesson. Mark lessons complete and save important topics.','ہر موضوع کو الگ سبق کے طور پر پڑھیں۔ اسباق مکمل کریں اور اہم موضوعات محفوظ کریں۔')}</p>

<div class="card" style="margin:20px 0">
<div class="course-top">
<b>${t('Track progress','کورس کی پیش رفت')}</b>
<span class="muted tiny">${arr.filter(x=>done.includes(cat+'::'+x)).length} / ${arr.length}</span>
</div>
<div class="progress-track">
<div class="progress-fill" style="width:${arr.filter(x=>done.includes(cat+'::'+x)).length/Math.max(1,arr.length)*100}%"></div>
</div>
</div>

<div class="topic-list">
${arr.map((x,i)=>{
let id=cat+'::'+x;
return `
<div class="topic-row">
<span class="topic-index">${String(i+1).padStart(2,'0')}</span>
<div>
<strong>${esc(x)}</strong>
<small>${cat} · ${t('Lesson','سبق')}</small>
</div>
<span class="push"></span>
${done.includes(id)?'<span class="tag">✓ DONE</span>':''}
<button class="btn secondary small" data-topic="${esc(x)}" data-cat="${esc(cat)}">${t('Study','مطالعہ')}</button>
<button class="btn secondary small" data-bookmark="${esc(id)}">${book.includes(id)?'★':'☆'}</button>
</div>`;
}).join('')}
</div>`;
}

function lesson(cat,topic){
let key=cat+'::'+topic;
let rich=window.PMA_LESSONS?.[key];
let lang=state.lang==='ur'?'ur':'en';

if(rich){
let c=rich[lang]||rich.en;
let bullets=a=>(a||[]).map(x=>`<li>${esc(x)}</li>`).join('');

return `
<button class="btn secondary small" data-cat="${esc(cat)}">← ${t('Back to','واپس')} ${esc(cat)}</button>
<div class="eyebrow" style="margin-top:22px">${esc(cat.toUpperCase())} / LESSON</div>
<h1 class="page-title">${esc(topic)}</h1>
<p class="page-sub">${t('Simple explanation with everyday market examples.','آسان الفاظ اور مارکیٹ کی عام مثالوں کے ساتھ مکمل وضاحت۔')}</p>

<article class="card lesson-body rich-lesson" style="margin-top:20px">
<div class="lesson-section">
<h3>${t('1. What does it mean?','۱۔ اس کا مطلب کیا ہے؟')}</h3>
<p>${esc(c.intro)}</p>
</div>

<div class="lesson-section">
<h3>${t('2. Simple explanation','۲۔ آسان الفاظ میں')}</h3>
<p>${esc(c.simple)}</p>
</div>

<div class="callout">
<b>${t('Market example','مارکیٹ کی مثال')}:</b> ${esc(c.example)}
</div>

<div class="lesson-section">
<h3>${t('3. Why is it important?','۳۔ یہ کیوں ضروری ہے؟')}</h3>
<p>${esc(c.why)}</p>
</div>

<div class="lesson-section">
<h3>${t('4. How to understand it','۴۔ اسے کیسے سمجھیں؟')}</h3>
<ul>${bullets(c.steps)}</ul>
</div>

<div class="lesson-section">
<h3>${t('5. Common beginner mistakes','۵۔ نئے لوگوں کی عام غلطیاں')}</h3>
<ul>${bullets(c.mistakes)}</ul>
</div>

<div class="callout">
<b>${t('Practice task','مشق')}:</b> ${esc(c.task)}
</div>

<div class="callout">
<b>${t('Remember','یاد رکھیں')}:</b> ${esc(c.takeaway)}
</div>

<button class="btn gold" data-complete="${esc(key)}">${t('Mark lesson complete ✓','سبق مکمل نشان زد کریں ✓')}</button>
</article>`;
}

return `
<button class="btn secondary small" data-cat="${esc(cat)}">← ${t('Back to','واپس')} ${esc(cat)}</button>
<div class="eyebrow" style="margin-top:22px">${esc(cat.toUpperCase())} / LESSON</div>
<h1 class="page-title">${esc(topic)}</h1>
<p class="page-sub">${t('A guided learning note with definitions, context, examples and a practice task.','تعریف، پس منظر، مثال اور عملی مشق کے ساتھ رہنمائی پر مبنی سبق۔')}</p>

<article class="card lesson-body" style="margin-top:20px">
<h3>${t('1. Introduction','۱۔ تعارف')}</h3>
<p>${esc(topic)} ${t('is an important concept in precious-metals education. Before applying it to Gold (XAU/USD) or Silver (XAG/USD), understand its definition, assumptions and limitations. No single concept predicts price with certainty.','قیمتی دھاتوں کی تعلیم کا ایک اہم تصور ہے۔ اسے Gold (XAU/USD) یا Silver (XAG/USD) پر لاگو کرنے سے پہلے اس کی تعریف، مفروضے اور حدود سمجھیں۔ کوئی ایک تصور قیمت کی یقینی پیش گوئی نہیں کرتا۔')}</p>

<h3>${t('2. Learning objectives','۲۔ سیکھنے کے مقاصد')}</h3>
<ul>
<li>${t('Explain the concept in your own words.','اس تصور کو اپنے الفاظ میں بیان کر سکیں۔')}</li>
<li>${t('Identify where it may appear in a market chart or report.','چارٹ یا رپورٹ میں اس کی ممکنہ موجودگی پہچان سکیں۔')}</li>
<li>${t('Recognise limitations and avoid treating it as a guaranteed signal.','اس کی حدود سمجھیں اور اسے یقینی سگنل نہ سمجھیں۔')}</li>
</ul>

<h3>${t('3. Core explanation','۳۔ بنیادی وضاحت')}</h3>
<p>${t('Study the concept in context. Ask what data is being observed, which timeframe is relevant, what alternative explanation could exist, and what would invalidate the interpretation. For precious metals, consider the US dollar, real yields, liquidity conditions, market session and scheduled economic releases where relevant.','اس تصور کو مکمل پس منظر میں سمجھیں۔ دیکھیں کون سا ڈیٹا زیرِ مشاہدہ ہے، کون سا ٹائم فریم متعلقہ ہے، متبادل وضاحت کیا ہو سکتی ہے اور کون سی صورتحال آپ کی تشریح کو غلط ثابت کرے گی۔ قیمتی دھاتوں میں ضرورت کے مطابق امریکی ڈالر، حقیقی شرح منافع، لیکویڈیٹی، مارکیٹ سیشن اور معاشی اعلانات کو بھی دیکھیں۔')}</p>

<div class="callout">
<b>${t('Important distinction','اہم فرق')}:</b>
${t('An educational framework is not a trading recommendation. Validate every idea with reliable data and risk controls.','تعلیمی فریم ورک ٹریڈنگ کی سفارش نہیں۔ ہر خیال کو قابلِ اعتماد ڈیٹا اور رسک کنٹرول کے ساتھ جانچیں۔')}
</div>

<h3>${t('4. Gold and Silver application','۴۔ گولڈ اور سلور میں اطلاق')}</h3>
<p><b>Gold (XAU/USD):</b> ${t('Compare the concept with dollar strength, Treasury yields, central-bank demand and event risk.','اس تصور کا موازنہ ڈالر کی مضبوطی، ٹریژری ییلڈز، مرکزی بینکوں کی طلب اور اہم خبروں کے خطرے سے کریں۔')}</p>
<p><b>Silver (XAG/USD):</b> ${t('Also consider industrial demand, manufacturing conditions and its sometimes higher volatility.','صنعتی طلب، مینوفیکچرنگ حالات اور بعض اوقات زیادہ اتار چڑھاؤ کو بھی مدنظر رکھیں۔')}</p>

<h3>${t('5. Common mistakes','۵۔ عام غلطیاں')}</h3>
<ul>
<li>${t('Using one signal without broader context.','وسیع پس منظر کے بغیر صرف ایک سگنل استعمال کرنا۔')}</li>
<li>${t('Ignoring transaction costs, spread and slippage.','اخراجات، اسپریڈ اور سلپیج نظر انداز کرنا۔')}</li>
<li>${t('Assuming past behaviour guarantees future outcomes.','یہ سمجھنا کہ ماضی کا رویہ مستقبل کی ضمانت ہے۔')}</li>
</ul>

<h3>${t('6. Practice task','۶۔ عملی مشق')}</h3>
<p>${t('Open a historical chart or a public market report. Find one example that appears to fit this concept and one example that does not. Write down the evidence and what could disprove your interpretation.','کسی تاریخی چارٹ یا عوامی مارکیٹ رپورٹ میں ایک ایسی مثال تلاش کریں جو اس تصور سے مطابقت رکھتی ہو اور ایک جو نہ رکھتی ہو۔ شواہد اور اپنی تشریح کو غلط ثابت کرنے والے عوامل نوٹ کریں۔')}</p>

<div class="callout">
<b>${t('Key takeaway','اہم نکتہ')}:</b>
${t('Understand first, test second, and manage risk at all times.','پہلے سمجھیں، پھر جانچیں، اور ہر وقت رسک مینجمنٹ کریں۔')}
</div>

<button class="btn gold" data-complete="${esc(key)}">${t('Mark lesson complete ✓','سبق مکمل نشان زد کریں ✓')}</button>
</article>`;
}

function tools(){
return `
<div class="eyebrow">TOOLS CENTRE</div>
<h1 class="page-title">${t('Trading Tools & Calculators','ٹریڈنگ ٹولز اور کیلکولیٹرز')}</h1>
<p class="page-sub">${t('Educational calculators. Results depend on the contract specifications and account currency you enter; verify broker-specific values independently.','تعلیمی کیلکولیٹرز۔ نتائج آپ کے درج کردہ کنٹریکٹ اور اکاؤنٹ کی تفصیلات پر منحصر ہیں؛ بروکر کی مخصوص ویلیوز الگ سے تصدیق کریں۔')}</p>

<div class="grid cols-2" style="margin-top:20px">

<div class="card">
<h3>Position Size Calculator</h3>
<p class="muted tiny">${t('Simplified sizing using risk budget and stop distance.','رسک بجٹ اور اسٹاپ فاصلے سے سادہ پوزیشن سائز۔')}</p>
<div class="form-grid">
<div class="field"><label>Account balance ($)</label><input class="input" id="bal" type="number" value="1000" min="0"></div>
<div class="field"><label>Risk (%)</label><input class="input" id="riskPct" type="number" value="1" min="0" max="100" step=".1"></div>
<div class="field"><label>Stop distance (price units)</label><input class="input" id="stopDist" type="number" value="5" min=".00001" step=".01"></div>
<div class="field"><label>Value per 1.00 price move per lot ($)</label><input class="input" id="unitValue" type="number" value="100" min=".00001"></div>
</div>
<button class="btn" id="calcSize">${t('Calculate position size','پوزیشن سائز نکالیں')}</button>
<div class="result-box" id="sizeResult">${t('Enter assumptions and calculate.','ویلیوز درج کر کے حساب کریں۔')}</div>
<p class="notice">${t('Formula: risk budget ÷ (stop distance × value per price unit per lot). This is a simplified model, not universal contract advice.','فارمولا: رسک بجٹ ÷ (اسٹاپ فاصلہ × فی لاٹ فی پرائس یونٹ ویلیو)۔ یہ سادہ ماڈل ہے، ہر کنٹریکٹ کے لیے یکساں نہیں۔')}</p>
</div>

<div class="card">
<h3>Risk / Reward Calculator</h3>
<div class="form-grid">
<div class="field"><label>Entry price</label><input class="input" id="entry" type="number" value="2650" step=".01"></div>
<div class="field"><label>Stop loss</label><input class="input" id="sl" type="number" value="2645" step=".01"></div>
<div class="field"><label>Take profit</label><input class="input" id="tp" type="number" value="2665" step=".01"></div>
<div class="field"><label>Direction</label><select class="select" id="direction"><option value="long">Long</option><option value="short">Short</option></select></div>
</div>
<button class="btn" id="calcRR">${t('Calculate R:R','رسک ریوارڈ نکالیں')}</button>
<div class="result-box" id="rrResult">—</div>
</div>

<div class="card">
<h3>Gold / Silver Ratio</h3>
<div class="form-grid">
<div class="field"><label>Gold price (per oz)</label><input class="input" id="goldPrice" type="number" value="2650"></div>
<div class="field"><label>Silver price (per oz)</label><input class="input" id="silverPrice" type="number" value="31.2"></div>
</div>
<button class="btn" id="calcRatio">${t('Calculate ratio','ریشیو نکالیں')}</button>
<div class="result-box" id="ratioResult">—</div>
<p class="notice">${t('The ratio is a relative price measure, not a standalone buy/sell signal.','یہ نسبت قیمتوں کا تقابلی پیمانہ ہے، خود سے خرید و فروخت کا سگنل نہیں۔')}</p>
</div>

<div class="card">
<h3>Drawdown & Recovery</h3>
<div class="form-grid">
<div class="field"><label>Previous equity peak</label><input class="input" id="peak" type="number" value="10000"></div>
<div class="field"><label>Current equity</label><input class="input" id="current" type="number" value="8500"></div>
</div>
<button class="btn" id="calcDD">${t('Calculate drawdown','ڈرا ڈاؤن نکالیں')}</button>
<div class="result-box" id="ddResult">—</div>
</div>
</div>

<div class="section-head"><h2>${t('Analysis Checklists','تجزیاتی چیک لسٹس')}</h2></div>
<div class="grid cols-2">
<div class="card">
<h3>Pre-analysis checklist</h3>
${['What is the higher-timeframe context?','Are major economic releases scheduled?','What is the current session and liquidity?','Where are invalidation levels?','Have spread and volatility been considered?'].map(x=>`<label class="quiz-option"><input type="checkbox"> ${x}</label>`).join('')}
</div>
<div class="card">
<h3>Strategy validation checklist</h3>
${['Rules are written and unambiguous','A meaningful sample size was tested','Costs and slippage were included','Out-of-sample testing was performed','Drawdown and risk of ruin were reviewed'].map(x=>`<label class="quiz-option"><input type="checkbox"> ${x}</label>`).join('')}
</div>
</div>`;
}

function journal(){
let rows=store.get('journal',[]);

return `
<div class="eyebrow">PERSONAL PRACTICE LOG</div>
<h1 class="page-title">${t('Trading Journal','ٹریڈنگ جرنل')}</h1>
<p class="page-sub">${t('Record simulated or historical observations only. No broker connection or live order execution is provided.','صرف فرضی یا تاریخی مشاہدات محفوظ کریں۔ بروکر کنکشن یا حقیقی آرڈر بھیجنے کی سہولت موجود نہیں۔')}</p>

<div class="grid cols-2" style="margin-top:20px">
<div class="card">
<h3>${t('New journal entry','نیا جرنل اندراج')}</h3>
<div class="field">
<label>${t('Instrument','انسٹرومنٹ')}</label>
<select class="select" id="jInstrument"><option>XAU/USD</option><option>XAG/USD</option></select>
</div>

<div class="form-grid">
<div class="field"><label>${t('Direction','سمت')}</label><select class="select" id="jDirection"><option>Long</option><option>Short</option></select></div>
<div class="field"><label>${t('Outcome','نتیجہ')}</label><select class="select" id="jOutcome"><option>Win</option><option>Loss</option><option>Breakeven</option></select></div>
<div class="field"><label>${t('Entry price','انٹری قیمت')}</label><input class="input" id="jEntry" type="number" step=".01"></div>
<div class="field"><label>${t('Exit price','ایگزٹ قیمت')}</label><input class="input" id="jExit" type="number" step=".01"></div>
</div>

<div class="field"><label>${t('Strategy / setup','اسٹریٹیجی')}</label><input class="input" id="jStrategy" placeholder="e.g. Breakout retest"></div>
<div class="field"><label>${t('Notes and lessons','نوٹس اور سبق')}</label><textarea class="textarea" id="jNotes"></textarea></div>
<button class="btn gold" id="saveJournal">${t('Save practice record','پریکٹس ریکارڈ محفوظ کریں')}</button>
</div>

<div class="card">
<h3>${t('Journal summary','جرنل خلاصہ')}</h3>
${cardStat('▣',t('Total records','کل ریکارڈ'),rows.length,t('Saved locally on this device','اسی ڈیوائس پر محفوظ'))}
${cardStat('✓',t('Wins','منافع والے'),rows.filter(x=>x.outcome==='Win').length,t('Practice observations','مشق کے مشاہدات'))}
${cardStat('×',t('Losses','نقصان والے'),rows.filter(x=>x.outcome==='Loss').length,t('Practice observations','مشق کے مشاہدات'))}
</div>
</div>

<div class="section-head"><h2>${t('Journal history','جرنل ہسٹری')}</h2></div>

${rows.length?`
<div class="card table-wrap">
<table class="data-table">
<thead><tr><th>Date</th><th>Instrument</th><th>Direction</th><th>Entry</th><th>Exit</th><th>Outcome</th><th>Notes</th><th></th></tr></thead>
<tbody>
${rows.slice().reverse().map(x=>`
<tr>
<td>${new Date(x.date).toLocaleDateString()}</td>
<td>${esc(x.instrument)}</td>
<td>${esc(x.direction)}</td>
<td>${esc(x.entry||'—')}</td>
<td>${esc(x.exit||'—')}</td>
<td>${esc(x.outcome)}</td>
<td>${esc((x.notes||'').slice(0,35))}</td>
<td><button class="btn secondary small" data-delete-journal="${esc(x.id)}">Delete</button></td>
</tr>`).join('')}
</tbody>
</table>
</div>`:
'<div class="empty">No records yet. Add your first educational practice entry above.</div>'}`;
}

function simulator(){
return `
<div class="eyebrow">RISK-FREE PRACTICE</div>
<h1 class="page-title">${t('Practice Simulator','پریکٹس سمیولیٹر')}</h1>
<p class="page-sub">${t('A manual decision worksheet for replaying a hypothetical setup. It does not connect to live prices or place orders.','فرضی سیٹ اپ کی مشق کے لیے دستی ورک شیٹ۔ یہ لائیو قیمتوں سے منسلک نہیں اور کوئی آرڈر نہیں بھیجتی۔')}</p>

<div class="grid cols-2" style="margin-top:20px">
<div class="card">
<h3>Scenario builder</h3>
<div class="field"><label>Instrument</label><select id="simSymbol" class="select"><option>XAU/USD</option><option>XAG/USD</option></select></div>
<div class="form-grid">
<div class="field"><label>Virtual balance ($)</label><input id="simBalance" class="input" type="number" value="10000"></div>
<div class="field"><label>Virtual risk (%)</label><input id="simRisk" class="input" type="number" value="1"></div>
<div class="field"><label>Entry</label><input id="simEntry" class="input" type="number" value="2650"></div>
<div class="field"><label>Stop loss</label><input id="simStop" class="input" type="number" value="2645"></div>
<div class="field"><label>Take profit</label><input id="simTarget" class="input" type="number" value="2660"></div>
<div class="field"><label>Hypothetical exit</label><input id="simExit" class="input" type="number" value="2657"></div>
</div>
<button class="btn" id="runSim">${t('Evaluate scenario','منظرنامہ جانچیں')}</button>
<div class="result-box" id="simResult">Set your assumptions and evaluate the scenario.</div>
</div>

<div class="card">
<h3>Practice rules</h3>
<ul class="lesson-body">
<li>Write the market context before choosing direction.</li>
<li>Define invalidation before the hypothetical entry.</li>
<li>Do not change rules after seeing the outcome.</li>
<li>Record multiple examples, including failed setups.</li>
<li>Never interpret simulated results as expected real returns.</li>
</ul>
<div class="callout">Virtual balance is a learning aid only. There is no real capital, broker, deposit, withdrawal or market order functionality.</div>
</div>
</div>`;
}

function glossary(){
let q=state.searchTerm.toLowerCase();
let rows=D.glossary.filter(x=>x.join(' ').toLowerCase().includes(q));

return `
<div class="eyebrow">TRADING DICTIONARY</div>
<h1 class="page-title">${t('Glossary','ٹریڈنگ لغت')}</h1>
<p class="page-sub">${t('A growing bilingual reference of important market terms.','اہم مارکیٹ اصطلاحات کی دو لسانی لغت۔')}</p>
<div class="field" style="max-width:450px;margin-top:20px">
<label>${t('Find a term','اصطلاح تلاش کریں')}</label>
<input class="input" id="glossarySearch" placeholder="Search English or Urdu..." value="${esc(state.searchTerm)}">
</div>

<div class="topic-list">
${rows.map(x=>`
<div class="card">
<div class="course-top"><b>${esc(x[0])}</b><span class="tag gold">${esc(x[1])}</span></div>
<p class="muted" style="line-height:1.7">${esc(x[2])}</p>
</div>`).join('')||'<div class="empty">No matching terms.</div>'}
</div>`;
}

function quiz(){
let questions=[
{q:'What does XAU/USD represent?',o:['Gold priced in US dollars','Silver priced in euros','A gold mining company'],a:0,e:'XAU is the currency code convention for one troy ounce of gold; USD is the quote currency.'},
{q:'What is the spread?',o:['Daily high-low range','Difference between bid and ask','Broker account balance'],a:1,e:'The spread is the difference between the ask and bid prices.'},
{q:'What does a stop-loss aim to do?',o:['Guarantee no loss','Limit loss according to a predefined exit','Increase leverage'],a:1,e:'A stop-loss is an exit instruction intended to limit loss; execution can differ in fast markets.'},
{q:'Which factor can influence gold?',o:['US real yields','Only the weather','A company logo'],a:0,e:'Real yields, dollar conditions, risk sentiment and many other factors can influence gold.'},
{q:'Does leverage remove risk?',o:['Yes','No','Only for silver'],a:1,e:'Leverage magnifies exposure and can magnify losses as well as gains.'}
];

let ix=state.quizIndex%questions.length;
let q=questions[ix];

return `
<div class="eyebrow">KNOWLEDGE CHECK</div>
<h1 class="page-title">${t('Quizzes & Assessments','کوئزز اور امتحانات')}</h1>
<p class="page-sub">${t('A short foundational quiz. Choose an answer to see an explanation.','بنیادی معلومات کا مختصر ٹیسٹ۔ جواب منتخب کریں اور وضاحت دیکھیں۔')}</p>

<div class="card" style="max-width:720px;margin-top:22px">
<div class="course-top"><span class="tag gold">FOUNDATION QUIZ</span><span class="muted tiny">${ix+1} / ${questions.length}</span></div>
<div class="progress-track"><div class="progress-fill" style="width:${(ix+1)/questions.length*100}%"></div></div>
<h2 style="font-size:17px;margin:20px 0">${q.q}</h2>
<div id="quizOptions">
${q.o.map((x,i)=>`<label class="quiz-option"><input type="radio" name="answer" value="${i}"> ${x}</label>`).join('')}
</div>
<div id="quizFeedback"></div>
<button class="btn" id="checkAnswer">${t('Check answer','جواب چیک کریں')}</button>
<button class="btn secondary" id="nextQuestion">${t('Next question →','اگلا سوال ←')}</button>
</div>`;
}

function progress(){
let done=store.get('completed',[]);
let book=store.get('bookmarks',[]);
let total=allTopics().length;
let pct=Math.round(done.length/total*100);

return `
<div class="eyebrow">YOUR LEARNING JOURNEY</div>
<h1 class="page-title">${t('Progress & Achievements','پیش رفت اور کامیابیاں')}</h1>
<p class="page-sub">${t('Your lesson completion and saved learning items are stored locally in this browser.','آپ کے مکمل اسباق اور محفوظ موضوعات اسی براؤزر میں محفوظ ہوتے ہیں۔')}</p>

<div class="grid cols-4" style="margin-top:20px">
${cardStat('✓',t('Completed lessons','مکمل اسباق'),done.length,'')}
${cardStat('◎',t('Overall completion','مجموعی تکمیل'),pct+'%','')}
${cardStat('☆',t('Bookmarks','محفوظ موضوعات'),book.length,'')}
${cardStat('▤',t('Available topics','کل موضوعات'),total,'')}
</div>

<div class="card" style="margin-top:16px">
<div class="course-top"><b>${t('Overall curriculum progress','مجموعی نصابی پیش رفت')}</b><b>${pct}%</b></div>
<div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
</div>

<div class="section-head"><h2>${t('Track completion','کورسز کی تکمیل')}</h2></div>

<div class="grid cols-2">
${Object.entries(D.topics).map(([cat,arr])=>{
let n=arr.filter(x=>done.includes(cat+'::'+x)).length;
return `
<div class="card">
<div class="course-top"><b>${cat}</b><span class="muted tiny">${n}/${arr.length}</span></div>
<div class="progress-track"><div class="progress-fill" style="width:${n/arr.length*100}%"></div></div>
</div>`;
}).join('')}
</div>`;
}

function profile(){
let p=store.get('profile',{name:'Learner',goal:'Build strong foundations'});

return `
<div class="eyebrow">PERSONAL SPACE</div>
<h1 class="page-title">${t('Profile & Settings','پروفائل اور سیٹنگز')}</h1>
<p class="page-sub">${t('Personalise your learning space and manage locally stored data.','اپنی تعلیمی جگہ کی ترتیبات اور مقامی ڈیٹا سنبھالیں۔')}</p>

<div class="grid cols-2" style="margin-top:20px">
<div class="card">
<h3>${t('Learner profile','صارف پروفائل')}</h3>
<div class="field">
<label>${t('Display name','نام')}</label>
<input class="input" id="profileName" value="${esc(p.name)}">
</div>
<div class="field">
<label>${t('Learning goal','تعلیمی مقصد')}</label>
<select class="select" id="profileGoal">
<option ${p.goal==='Build strong foundations'?'selected':''}>Build strong foundations</option>
<option ${p.goal==='Improve chart analysis'?'selected':''}>Improve chart analysis</option>
<option ${p.goal==='Study Gold and Silver fundamentals'?'selected':''}>Study Gold and Silver fundamentals</option>
<option ${p.goal==='Research advanced methods'?'selected':''}>Research advanced methods</option>
</select>
</div>
<button class="btn" id="saveProfile">${t('Save profile','پروفائل محفوظ کریں')}</button>
</div>

<div class="card">
<h3>${t('Preferences & data','ترجیحات اور ڈیٹا')}</h3>
<div class="field">
<label>${t('Language','زبان')}</label>
<select class="select" id="profileLang">
<option value="en" ${state.lang==='en'?'selected':''}>English</option>
<option value="ur" ${state.lang==='ur'?'selected':''}>اردو</option>
</select>
</div>
<button class="btn secondary" id="exportData">${t('Export my learning data (JSON)','میرا ڈیٹا ایکسپورٹ کریں')}</button>
<hr class="divider">
<p class="notice">${t('Data is stored in this browser on this device. Clearing browser data may remove it. Export a backup before resetting.','ڈیٹا اسی ڈیوائس کے براؤزر میں محفوظ ہے۔ براؤزر ڈیٹا صاف کرنے سے یہ حذف ہو سکتا ہے۔ ری سیٹ سے پہلے بیک اپ ایکسپورٹ کریں۔')}</p>
<button class="btn danger" id="resetData">${t('Reset learning data','تعلیمی ڈیٹا ری سیٹ کریں')}</button>
</div>
</div>

<div class="callout">
<b>${t('Privacy note','رازداری')}:</b>
${t('This static GitHub Pages app does not provide accounts, cloud sync or server-side storage. Local records remain in this browser profile.','یہ GitHub Pages ایپ اکاؤنٹس، کلاؤڈ سنک یا سرور اسٹوریج فراہم نہیں کرتی۔ مقامی ریکارڈ اسی براؤزر پروفائل میں رہتے ہیں۔')}
</div>`;
}

function markets(){
return `
<div class="eyebrow">PRECIOUS METALS</div>
<h1 class="page-title">${t('Markets Overview','مارکیٹس کا جائزہ')}</h1>
<p class="page-sub">${t('Gold and Silver are the primary learning markets. Platinum and Palladium are limited to introductory context. Prices below are illustrative placeholders, not current quotes.','گولڈ اور سلور بنیادی تعلیمی مارکیٹس ہیں۔ پلاٹینم اور پیلیڈیم صرف تعارفی سطح پر ہیں۔ نیچے قیمتیں صرف مثال ہیں، موجودہ مارکیٹ قیمت نہیں۔')}</p>

<div class="grid cols-2" style="margin-top:20px">
${[['Gold','XAU/USD','Gold is commonly quoted in US dollars per troy ounce. Study real yields, the dollar, central-bank demand and risk sentiment.'],['Silver','XAG/USD','Silver has both investment and industrial demand drivers. Study manufacturing, solar demand, supply and its relationship with gold.'],['Platinum','XPT/USD','Introductory overview only: industrial use, automotive catalysts and supply concentration.'],['Palladium','XPD/USD','Introductory overview only: industrial use, substitution dynamics and supply concentration.']].map((x,i)=>`
<div class="card">
<div class="course-top"><span class="tag ${i<2?'gold':'neutral'}">${i<2?'CORE MARKET':'INTRODUCTION ONLY'}</span><span class="muted tiny">${x[1]}</span></div>
<h2>${x[0]}</h2>
<p class="muted" style="line-height:1.8">${x[2]}</p>
<button class="btn secondary small" data-cat="${i===0?'Gold Mastery':i===1?'Silver Mastery':'Market Infrastructure'}">${t('Explore learning topics →','متعلقہ موضوعات دیکھیں ←')}</button>
</div>`).join('')}
</div>`;
}

function genericPage(id){
if(id==='risk')return categoryPage('Risk Management');
if(id==='gold')return categoryPage('Gold Mastery');
if(id==='silver')return categoryPage('Silver Mastery');
if(id==='analysis'){
return `
<div class="eyebrow">RESEARCH DESK</div>
<h1 class="page-title">Analysis Academy</h1>
<p class="page-sub">Explore analytical disciplines and their limitations.</p>
<div class="grid cols-3" style="margin-top:20px">
${['Technical Analysis','Fundamental Analysis','Price Action','SMC','ICT','Wyckoff','Order Flow','Intermarket','Sessions'].map(x=>`
<div class="card">
<h3>${x}</h3>
<p class="muted tiny">Structured concepts, context and practical study tasks.</p>
<button class="btn secondary small" data-cat="${esc(x)}">Explore →</button>
</div>`).join('')}
</div>`;
}
if(id==='strategies')return categoryPage('Strategies');

if(id==='library'){
return `
<div class="eyebrow">RESEARCH RESOURCES</div>
<h1 class="page-title">Digital Library & Research</h1>
<p class="page-sub">Use primary sources and public research institutions. External resources open in a new tab.</p>
<div class="grid cols-3" style="margin-top:20px">
${[['World Gold Council','https://www.gold.org/'],['The Silver Institute','https://silverinstitute.org/'],['CME Group','https://www.cmegroup.com/'],['LBMA','https://www.lbma.org.uk/'],['Federal Reserve','https://www.federalreserve.gov/'],['CFTC','https://www.cftc.gov/'],['BLS','https://www.bls.gov/'],['BEA','https://www.bea.gov/'],['TradingView','https://www.tradingview.com/']].map(x=>`
<a class="card" style="text-decoration:none;color:var(--text)" href="${x[1]}" target="_blank" rel="noopener">
<h3>${x[0]} ↗</h3>
<p class="muted tiny">Official research / platform resource</p>
</a>`).join('')}
</div>
<div class="callout">Always verify publication dates, methodology and the original source before using market information.</div>`;
}
return '';
}

function render(){
header();
nav();

let html='';

switch(state.page){
case 'home':html=home();break;
case 'academy':html=academy();break;
case 'markets':html=markets();break;
case 'tools':html=tools();break;
case 'journal':html=journal();break;
case 'simulator':html=simulator();break;
case 'glossary':html=glossary();break;
case 'quiz':html=quiz();break;
case 'progress':html=progress();break;
case 'profile':html=profile();break;
default:html=genericPage(state.page)||home();
}

if(state.topic){
html=lesson(state.topic.cat,state.topic.topic);
}

$('#appContent').innerHTML=html;
$('#appContent').focus({preventScroll:true});
}

function go(id){
state.topic=null;
state.page=D.sections.some(x=>x.id===id)?id:'home';
location.hash=id;
render();
$('#sidebar').classList.remove('open');
}

function openLevel(level){
const groups={
'Beginner':['Beginner'],
'Foundation':['Foundation'],
'Intermediate':['Technical Analysis','Gold Mastery','Silver Mastery','Market Infrastructure'],
'Advanced':['Fundamental Analysis','Indicators','Price Action','SMC','ICT','Wyckoff','Order Flow','Intermarket','Sessions','Strategies','Risk Management','Psychology'],
'Professional':['Backtesting','Advanced & Ultra Pro','Platforms & Research'],
'Ultra Pro':['Advanced & Ultra Pro','Backtesting','Order Flow','Intermarket']
};
const cats=(groups[level]||[]).filter(cat=>D.topics[cat]);
state.topic=null;state.page='academy';history.replaceState(null,'','#academy');
header();nav();
$('#appContent').innerHTML=`<button class="btn secondary small" data-go="academy">← ${t('Back to Academy','اکیڈمی واپس')}</button><div class="eyebrow" style="margin-top:20px">LEARNING LEVEL</div><h1 class="page-title">${esc(level)}</h1><p class="page-sub">${t('A guided collection of subject tracks for this learning stage.','اس تعلیمی مرحلے کے لیے منتخب موضوعاتی ٹریکس۔')}</p><div class="grid cols-3 level-track-grid" style="margin-top:20px">${cats.map(cat=>`<div class="card course-card"><div class="course-top"><span class="tag gold">${D.topics[cat].length} ${t('lessons','اسباق')}</span><span class="muted tiny">TRACK</span></div><h3>${esc(cat)}</h3><p>${t('Structured lessons, examples and practice tasks.','منظم اسباق، مثالیں اور مشقیں۔')}</p><button class="btn secondary small" data-cat="${esc(cat)}">${t('Open track →','ٹریک کھولیں ←')}</button></div>`).join('')}</div>`;
$('#crumb').textContent=level;
}

function openCategory(cat){
state.topic=null;
state.page='academy';
history.replaceState(null,'','#academy');
render();
$('#appContent').innerHTML=categoryPage(cat);
$('#crumb').textContent=cat;
}

function openTopic(cat,topic){
state.topic={cat,topic};
state.page='academy';
history.replaceState(null,'','#academy');
render();
}

function bind(){

document.addEventListener('click',e=>{

let b=e.target.closest('[data-go]');
if(b){
go(b.dataset.go);
return;
}

/* IMPORTANT:
   data-topic must be checked before data-cat.
   Study buttons contain BOTH attributes.
*/
b=e.target.closest('[data-topic]');
if(b){
openTopic(b.dataset.cat,b.dataset.topic);
return;
}

b=e.target.closest('[data-cat]');
if(b){
openCategory(b.dataset.cat);
return;
}

b=e.target.closest('[data-bookmark]');
if(b){
let a=store.get('bookmarks',[]);
let id=b.dataset.bookmark;
a=a.includes(id)?a.filter(x=>x!==id):[...a,id];
store.set('bookmarks',a);
notify('Bookmarks updated');
b.textContent=a.includes(id)?'★':'☆';
return;
}

b=e.target.closest('[data-complete]');
if(b){
saveProgress(b.dataset.complete);
notify('Lesson marked complete');
b.textContent='✓ Completed';
return;
}

b=e.target.closest('[data-level]');
if(b){openLevel(b.dataset.level);return;}

b=e.target.closest('[data-delete-journal]');
if(b){
store.set('journal',store.get('journal',[]).filter(x=>x.id!==b.dataset.deleteJournal));
render();
notify('Journal record deleted');
return;
}

});

$('#languageToggle').onclick=()=>{
state.lang=state.lang==='en'?'ur':'en';
store.set('lang',state.lang);
render();
};

$('#menuToggle').onclick=()=>$('#sidebar').classList.toggle('open');
$('#profileShortcut').onclick=()=>go('profile');

$('#globalSearch').addEventListener('input',e=>{
let q=e.target.value.trim().toLowerCase();
let box=$('.search-results');

if(box)box.remove();
if(!q)return;

let hits=allTopics().filter(x=>
(x.topic+' '+x.cat).toLowerCase().includes(q)
).slice(0,9);

let el=document.createElement('div');
el.className='search-results';

el.innerHTML=hits.map(x=>`
<button data-search-topic="${esc(x.topic)}" data-search-cat="${esc(x.cat)}">
${esc(x.topic)}
<small style="color:#8795aa"> · ${esc(x.cat)}</small>
</button>
`).join('')||'<div class="empty">No results</div>';

$('.topbar').appendChild(el);

el.querySelectorAll('button').forEach(btn=>{
btn.onclick=()=>{
el.remove();
$('#globalSearch').value='';
openTopic(btn.dataset.searchCat,btn.dataset.searchTopic);
};
});
});

document.addEventListener('keydown',e=>{
if(e.key==='Escape')$('#sidebar').classList.remove('open');
if(e.key==='/'&&document.activeElement.tagName!=='INPUT'&&document.activeElement.tagName!=='TEXTAREA'){
e.preventDefault();
$('#globalSearch').focus();
}
});

document.addEventListener('click',e=>{
if(!e.target.closest('.topbar')){
$('.search-results')?.remove();
}
});
}

function bindPage(){

let el=$('#calcSize');

if(el)el.onclick=()=>{
let b=+$('#bal').value;
let r=+$('#riskPct').value;
let d=+$('#stopDist').value;
let v=+$('#unitValue').value;

if(!(b>0&&r>0&&r<=100&&d>0&&v>0))
return notify('Enter valid positive values');

let budget=b*r/100;
let lot=budget/(d*v);

$('#sizeResult').innerHTML=`
Risk budget <b>$${budget.toFixed(2)}</b>
<strong>${lot.toFixed(4)} lots</strong>
<small class="muted">Simplified theoretical size; verify contract value, currency conversion and minimum lot step.</small>`;
};

el=$('#calcRR');

if(el)el.onclick=()=>{
let e=+$('#entry').value;
let s=+$('#sl').value;
let p=+$('#tp').value;
let dir=$('#direction').value;

let risk=dir==='long'?e-s:s-e;
let reward=dir==='long'?p-e:e-p;

if(!(risk>0&&reward>0))
return notify('Prices do not match selected direction');

$('#rrResult').innerHTML=`
Potential distance
<strong>${(reward/risk).toFixed(2)} : 1</strong>
<small class="muted">Reward / risk distance ratio before costs. Not a probability estimate.</small>`;
};

el=$('#calcRatio');

if(el)el.onclick=()=>{
let g=+$('#goldPrice').value;
let s=+$('#silverPrice').value;

if(!(g>0&&s>0))return notify('Enter valid prices');

$('#ratioResult').innerHTML=`
Gold / Silver
<strong>${(g/s).toFixed(2)} : 1</strong>
<small class="muted">Gold price divided by silver price, using same unit and currency.</small>`;
};

el=$('#calcDD');

if(el)el.onclick=()=>{
let p=+$('#peak').value;
let c=+$('#current').value;

if(!(p>0&&c>=0&&c<=p))
return notify('Current equity must be between zero and peak');

let dd=(p-c)/p*100;
let rec=c?((p-c)/c)*100:Infinity;

$('#ddResult').innerHTML=`
Drawdown
<strong>${dd.toFixed(2)}%</strong>
<small class="muted">Recovery required to return to peak: ${isFinite(rec)?rec.toFixed(2)+'%':'Not defined at zero equity'}.</small>`;
};

el=$('#saveJournal');

if(el)el.onclick=()=>{
let rows=store.get('journal',[]);

rows.push({
id:String(Date.now()),
date:new Date().toISOString(),
instrument:$('#jInstrument').value,
direction:$('#jDirection').value,
outcome:$('#jOutcome').value,
entry:$('#jEntry').value,
exit:$('#jExit').value,
strategy:$('#jStrategy').value,
notes:$('#jNotes').value
});

store.set('journal',rows);
render();
notify('Practice record saved locally');
};

el=$('#runSim');

if(el)el.onclick=()=>{
let bal=+$('#simBalance').value;
let r=+$('#simRisk').value;
let e=+$('#simEntry').value;
let s=+$('#simStop').value;
let p=+$('#simTarget').value;
let x=+$('#simExit').value;

if(!(bal>0&&r>0&&r<=100&&e>0&&s>0&&p>0&&x>0))
return notify('Enter valid scenario values');

let risk=Math.abs(e-s);
let move=x-e;
let dir=e>s?'Long':'Short';

let valid=(dir==='Long'&&s<e&&p>e)||(dir==='Short'&&s>e&&p<e);

if(!valid)return notify('Check entry, stop and target direction');

let riskCash=bal*r/100;
let signedMove=move*(dir==='Long'?1:-1);
let outcome=signedMove>0?'Hypothetical gain':'Hypothetical loss';

$('#simResult').innerHTML=`
${outcome}
<strong>${(signedMove/risk*riskCash).toFixed(2)} virtual units</strong>
<small class="muted">Risk budget: ${riskCash.toFixed(2)} · Planned R:R: ${(Math.abs(p-e)/risk).toFixed(2)}:1 · Direction: ${dir}. Illustrative only.</small>`;
};

el=$('#glossarySearch');

if(el)el.oninput=()=>{
state.searchTerm=el.value;
let pos=el.selectionStart;
render();
let n=$('#glossarySearch');
if(n){
n.focus();
n.setSelectionRange(pos,pos);
}
};

el=$('#checkAnswer');

if(el)el.onclick=()=>{
let qs=[0,1,1,0,1];
let sel=$('input[name=answer]:checked');

if(!sel)return notify('Choose an answer');

let correct=+sel.value===qs[state.quizIndex%5];

$('#quizFeedback').innerHTML=`
<div class="callout">
${correct?'✓ Correct.':'Not quite.'}
${['XAU/USD is gold quoted in US dollars.','Spread is the difference between bid and ask.','A stop-loss aims to limit loss, but execution is not guaranteed.','Real yields can influence gold alongside many other drivers.','Leverage magnifies exposure and risk.'][state.quizIndex%5]}
</div>`;

store.set('quizLast',{question:state.quizIndex,correct});
};

el=$('#nextQuestion');

if(el)el.onclick=()=>{
state.quizIndex=(state.quizIndex+1)%5;
render();
};

el=$('#saveProfile');

if(el)el.onclick=()=>{
store.set('profile',{name:$('#profileName').value.trim()||'Learner',goal:$('#profileGoal').value});
notify('Profile saved');
render();
};

el=$('#profileLang');

if(el)el.onchange=()=>{
state.lang=el.value;
store.set('lang',state.lang);
render();
};

el=$('#exportData');

if(el)el.onclick=()=>{
let obj={
profile:store.get('profile',{}),
completed:store.get('completed',[]),
bookmarks:store.get('bookmarks',[]),
journal:store.get('journal',[]),
exportedAt:new Date().toISOString()
};

let a=document.createElement('a');
let url=URL.createObjectURL(new Blob([JSON.stringify(obj,null,2)],{type:'application/json'}));

a.href=url;
a.download='precious-metals-academy-data.json';
a.click();
URL.revokeObjectURL(url);
};

el=$('#resetData');

if(el)el.onclick=()=>{
if(confirm('Reset all locally saved academy progress, bookmarks and journal records?')){
['completed','bookmarks','journal','profile'].forEach(k=>localStorage.removeItem('pma_'+k));
notify('Local learning data reset');
render();
}
};

}

window.addEventListener('hashchange',()=>{
state.page=location.hash.slice(1)||'home';
state.topic=null;
render();
});

if('serviceWorker' in navigator&&location.protocol==='https:'){
navigator.serviceWorker.register('./sw.js').catch(()=>{});
}

bind();
render();
bindPage();

const obs=new MutationObserver(()=>bindPage());
obs.observe($('#appContent'),{childList:true});

})();
