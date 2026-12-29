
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
localStorage.setItem('pma_'+k,JSON.stringify(v))
}
};

let state={
lang:store.get('lang','en'),
page:location.hash.slice(1)||'home',
topic:null,
searchTerm:'',
quizIndex:0
};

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
 {en:'OVERVIEW',ur:'عمومی جائزہ',ids:['home']},
 {en:'LEARNING',ur:'تعلیم',ids:['academy','gold','silver','analysis','strategies']},
 {en:'PRACTICE & TOOLS',ur:'مشق اور ٹولز',ids:['markets','risk','tools','simulator','journal']},
 {en:'REFERENCE',ur:'حوالہ جاتی مواد',ids:['glossary','library','quiz','progress','profile']}
];
let html=groups.map(g=>{
 let links=g.ids.map(id=>{let s=D.sections.find(x=>x.id===id);if(!s)return '';return `<a class="nav-link ${state.page===id?'active':''}" href="#${id}"><span class="nav-ico">${icons[id]||'•'}</span><span>${name(s)}</span>${state.page===id?'<i class="nav-current"></i>':''}</a>`}).join('');
 return `<div class="nav-group"><div class="side-label">${t(g.en,g.ur)}</div>${links}</div>`;
}).join('');
$('#sideNav').innerHTML=html;
let mobile=['home','academy','markets','tools','profile'];
$('#mobileNav').innerHTML=mobile.map(id=>`<a class="${state.page===id?'active':''}" href="#${id}"><span>${icons[id]}</span><span>${sectionLabel(id)}</span></a>`).join('');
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
let completed=store.get('completed',[]), journal=store.get('journal',[]), bookmarks=store.get('bookmarks',[]);
let profile=store.get('profile',{name:'Learner'}), pct=Math.round(completed.length/Math.max(1,allTopics().length)*100);
let firstName=esc((profile.name||'Learner').split(' ')[0]);
let picks=[['Beginner','Trading Introduction','Start with the language of markets.'],['Technical Analysis','Candlestick Charts','Understand price structure and candles.'],['Risk Management','Position Sizing','Learn how risk is measured and controlled.']];
let metal=[
 {name:'Gold',symbol:'XAU / USD',color:'gold',mark:'Au',desc:'Precious metal'},
 {name:'Silver',symbol:'XAG / USD',color:'silver',mark:'Ag',desc:'Precious metal'},
 {name:'Platinum',symbol:'XPT / USD',color:'platinum',mark:'Pt',desc:'Overview'},
 {name:'Palladium',symbol:'XPD / USD',color:'palladium',mark:'Pd',desc:'Overview'}
];
return `
<div class="home-topline"><div><div class="eyebrow">PRECIOUS METALS ACADEMY <span class="eyebrow-dot"></span> LEARNING DESK</div><h1 class="home-title">${t('Welcome back,','خوش آمدید،')} ${firstName}</h1><p class="home-subtitle">${t('Your learning workspace, organised in one place.','آپ کا تعلیمی ورک اسپیس، تمام ضروری چیزیں ایک جگہ۔')}</p></div><button class="profile-mini" data-go="profile"><span class="profile-mini-icon">${esc((profile.name||'L').slice(0,1).toUpperCase())}</span><span><b>${firstName}</b><small>${t('My profile','میرا پروفائل')}</small></span><i>›</i></button></div>

<section class="welcome-strip"><div class="welcome-copy"><span class="strip-kicker">${t('YOUR LEARNING JOURNEY','آپ کا تعلیمی سفر')}</span><h2>${t('Understand the market. Build the skill.','مارکیٹ کو سمجھیں، مہارت بنائیں۔')}</h2><p>${t('A structured path to understanding Gold and Silver — from core concepts to research and risk management.','گولڈ اور سلور کو سمجھنے کا منظم راستہ — بنیادی تصورات سے تحقیق اور رسک مینجمنٹ تک۔')}</p><button class="text-action" data-go="academy">${t('Explore learning paths','تعلیمی راستے دیکھیں')} <span>→</span></button></div><div class="strip-emblem"><span>Au</span><small>79</small></div></section>

<div class="home-section-heading"><div><span class="section-kicker">AT A GLANCE</span><h2>${t('Your overview','آپ کی پیش رفت')}</h2></div><button class="plain-link" data-go="progress">${t('View progress','پیش رفت دیکھیں')} →</button></div>
<section class="overview-line"><div class="overview-item"><span class="overview-symbol gold-symbol">✓</span><div><small>${t('Lessons completed','مکمل اسباق')}</small><b>${completed.length}</b></div></div><div class="overview-item"><span class="overview-symbol progress-symbol">◔</span><div><small>${t('Overall progress','مجموعی پیش رفت')}</small><b>${pct}%</b></div></div><div class="overview-item"><span class="overview-symbol journal-symbol">▤</span><div><small>${t('Practice records','مشق کے ریکارڈ')}</small><b>${journal.length}</b></div></div><div class="overview-item"><span class="overview-symbol saved-symbol">☆</span><div><small>${t('Saved topics','محفوظ موضوعات')}</small><b>${bookmarks.length}</b></div></div></section>

<div class="home-two-col"><section class="home-panel"><div class="home-section-heading compact"><div><span class="section-kicker">METALS DESK</span><h2>${t('Market instruments','مارکیٹ انسٹرومنٹس')}</h2></div><button class="plain-link" data-go="markets">${t('Market guide','مارکیٹ گائیڈ')} →</button></div><p class="panel-note">${t('Reference instruments for learning. Prices are not live quotes.','تعلیم کے لیے بنیادی انسٹرومنٹس۔ قیمتیں لائیو نہیں ہیں۔')}</p><div class="metal-list">${metal.map(m=>`<button class="metal-row" data-go="${m.name==='Gold'?'gold':m.name==='Silver'?'silver':'markets'}"><span class="metal-disc ${m.color}">${m.mark}</span><span class="metal-details"><b>${m.name}</b><small>${m.symbol}</small></span><span class="metal-kind">${t(m.desc,m.desc)}</span><span class="row-arrow">›</span></button>`).join('')}</div><div class="data-disclaimer"><span>i</span>${t('Educational overview only · No live market feed connected','صرف تعلیمی جائزہ · لائیو مارکیٹ فیڈ منسلک نہیں')}</div></section>
<section class="home-panel"><div class="home-section-heading compact"><div><span class="section-kicker">QUICK ACCESS</span><h2>${t('Go to a workspace','اپنے مطلوبہ حصے میں جائیں')}</h2></div></div><div class="shortcut-list">${[
 ['academy','▥','Learning academy','Courses and structured lessons','تعلیمی اکیڈمی','کورسز اور منظم اسباق'],
 ['analysis','⌁','Market analysis','Technical and fundamental study','مارکیٹ تجزیہ','ٹیکنیکل اور فنڈامینٹل مطالعہ'],
 ['tools','⌘','Calculators & tools','Position size, ratio and risk','کیلکولیٹرز اور ٹولز','پوزیشن سائز، ریشیو اور رسک'],
 ['journal','▤','Learning journal','Record your practice notes','لرننگ جرنل','اپنی مشق کے نوٹس محفوظ کریں'],
 ['quiz','✓','Knowledge checks','Test what you have learned','علم کی جانچ','اپنی سیکھی ہوئی باتیں جانچیں']
].map(x=>`<button class="shortcut-row" data-go="${x[0]}"><span class="shortcut-icon">${x[1]}</span><span class="shortcut-copy"><b>${t(x[2],x[4])}</b><small>${t(x[3],x[5])}</small></span><span class="row-arrow">›</span></button>`).join('')}</div></section></div>

<div class="home-section-heading"><div><span class="section-kicker">PICK UP WHERE YOU LEFT OFF</span><h2>${t('Continue learning','سیکھنا جاری رکھیں')}</h2></div><button class="plain-link" data-go="academy">${t('All courses','تمام کورسز')} →</button></div>
<section class="continue-list">${picks.map((x,i)=>`<div class="continue-row"><span class="continue-number">0${i+1}</span><div class="continue-info"><small>${x[0]}</small><b>${x[1]}</b><span>${x[2]}</span></div><button class="outline-action" data-topic="${esc(x[1])}" data-cat="${esc(x[0])}">${t('Study','مطالعہ')} <span>→</span></button></div>`).join('')}</section>
<div class="home-footer-note"><span>◆</span>${t('Learn first. Practise with historical examples. Always understand risk.','پہلے سیکھیں، تاریخی مثالوں سے مشق کریں، اور رسک کو ہمیشہ سمجھیں۔')}</div>`;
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
let p=store.get('profile',{name:'Learner'});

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
<option>Build strong foundations</option>
<option>Improve chart analysis</option>
<option>Study Gold and Silver fundamentals</option>
<option>Research advanced methods</option>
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
state.page=id;
location.hash=id;
render();
$('#sidebar').classList.remove('open');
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
  if(!cat || !topic){
    notify(state.lang==='ur'?'سبق کا عنوان نہیں ملا۔ دوبارہ کوشش کریں۔':'Lesson details were not found. Please try again.');
    return;
  }
  state.topic={cat:String(cat),topic:String(topic)};
  state.page='academy';
  history.replaceState(null,'','#academy');
  render();
  // Keep the selected lesson visible after rendering.
  $('#appContent')?.scrollIntoView({behavior:'smooth',block:'start'});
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
if(b){
openCategory(
b.dataset.level==='Beginner'?'Beginner':
b.dataset.level==='Foundation'?'Foundation':
b.dataset.level==='Intermediate'?'Technical Analysis':
b.dataset.level==='Advanced'?'SMC':
'Advanced & Ultra Pro'
);
return;
}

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
store.set('profile',{name:$('#profileName').value.trim()||'Learner'});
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

// Re-bind page controls whenever a screen is replaced.
const obs=new MutationObserver(()=>bindPage());
if($('#appContent')) obs.observe($('#appContent'),{childList:true});

// Surface missing source files instead of silently showing an empty academy.
if(!window.ACADEMY_DATA){
  $('#appContent').innerHTML='<div class="card"><h2>Academy data could not be loaded</h2><p>Please refresh the page. If the problem continues, check that data.js is present in the repository root.</p></div>';
}

})();
