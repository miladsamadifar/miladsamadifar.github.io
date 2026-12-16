let fa=new URLSearchParams(location.search).get('lang')==='fa'
const t=(a,b)=>fa?b:a
const cases=[
 ['azki-installments-credit-en','Installments & credit','اقساط و اعتبار','One place to see what’s due and pay several insurance installments together.','دیدن بدهی‌ها و پرداخت هم‌زمان چند قسط بیمه در یک صفحه.'],
 ['azki-unified-payment-case-study-en','Unified payment','پرداخت یکپارچه','Switching between a full payment and installments without leaving checkout.','تغییر روش پرداخت بین نقدی و اقساطی بدون خروج از صفحهٔ پرداخت.']
]
function portfolioLink(id){
 return cases.some(c=>c[0]===id)?id+'.html'+t('','?lang=fa'):'#'+id
}
const steps=[
 ['Find where people get stuck','پیدا کردن موانع کاربران',
 'I talk to customers, listen to what reaches support, and look at how people actually use the product. That helps me decide which problem is worth solving.',
 'با مشتری‌ها صحبت می‌کنم، بازخوردهایی رو که به پشتیبانی می‌رسه می‌خونم و می‌بینم مردم چطور از محصول استفاده می‌کنن. این‌طوری تصمیم می‌گیرم حل کدوم مسئله ارزش بیشتری داره.',
 'Interviews|Support insights|Clarity','مصاحبه|بازخورد پشتیبانی|Clarity'],
 ['Make the tradeoffs visible','روشن کردن هزینهٔ انتخاب‌ها',
 'I bring options to product and engineering early. We can see what each option makes easier for customers, what it costs to build, and what can wait.',
 'از همون اول گزینه‌ها رو با تیم محصول و مهندسی بررسی می‌کنم. با هم می‌سنجیم هر گزینه چه کاری رو برای مشتری راحت‌تر می‌کنه، ساختنش چقدر هزینه داره و چه چیزی می‌تونه صبر کنه.',
 'Product thinking|Prioritization|Collaboration','تفکر محصول|اولویت‌بندی|همکاری'],
 ['Design beyond the happy path','طراحی برای وقتی که مشکلی پیش میاد',
 'I design the main flow and what happens when something changes: a request fails, a user goes back, or a step takes longer than expected. I use the design system to keep those states consistent.',
 'کنار مسیر اصلی، حالت‌هایی رو هم طراحی می‌کنم که درخواست ناموفق می‌شه، کاربر برمی‌گرده یا یک مرحله بیشتر از انتظار طول می‌کشه. از دیزاین سیستم کمک می‌گیرم تا این حالت‌ها یکدست باشن.',
 'Figma|Design systems|Interaction states','فیگما|دیزاین سیستم|حالت‌های تعامل'],
 ['Prototype what needs to feel real','ساخت پروتوتایپ با رفتار واقعی',
 'When a decision depends on how something behaves, I build a version people can try. I use Codex and Claude to help turn Figma flows into HTML prototypes with real inputs, working states, and responsive layouts.',
 'وقتی تصمیم به رفتار محصول بستگی داره، نسخه‌ای می‌سازم که بشه باهاش کار کرد. با کمک Codex و Claude مسیرهای فیگما رو به پروتوتایپ HTML با ورودی‌های واقعی، حالت‌های تعاملی و چیدمان واکنش‌گرا تبدیل می‌کنم.',
 'Codex|Claude|HTML prototypes','Codex|Claude|پروتوتایپ HTML'],
 ['Test, revise, and hand off','تست، اصلاح و تحویل',
 'I watch people try the flow, revise what confuses them, and make the rules and edge cases clear for the team building it.',
 'می‌بینم آدم‌ها چطور مسیر رو طی می‌کنن، جاهای گیج‌کننده رو اصلاح می‌کنم و قوانین و حالت‌های خاص رو برای تیمی که محصول رو می‌سازه توضیح می‌دم.',
 'Usability testing|Iteration|Handoff','تست کاربردپذیری|بازنگری|تحویل طرح']
]
const paragraphs=[
 t('I’m Milad Samadifar, a Senior Product Designer at Azki. I do my best work when the problem is still open and several teams need to agree on what to solve. I talk to customers, look at how they use the product, and bring what I learn into conversations with product and engineering.',
 'من میلاد صمدی‌فرم، طراح ارشد محصول در ازکی. بهترین کارم رو وقتی انجام می‌دم که مسئله هنوز بازه و چند تیم باید روی چیزی که قراره حل کنن به توافق برسن. با مشتری‌ها صحبت می‌کنم، می‌بینم چطور از محصول استفاده می‌کنن و از چیزهایی که یاد می‌گیرم توی گفت‌وگو با تیم محصول و مهندسی استفاده می‌کنم.'),
 t('I pay close attention to the parts of a flow that are easy to miss: what changes when someone picks a different option, what happens when a step fails, and whether they know how to continue. I like making those decisions visible early, while the team can still change them.',
 'به بخش‌هایی از مسیر کاربر دقت می‌کنم که ممکنه به‌راحتی نادیده گرفته بشن. با انتخاب گزینه‌ای دیگه چی تغییر می‌کنه؟ اگه مرحله‌ای ناموفق باشه چی می‌شه؟ کاربر می‌دونه چطور ادامه بده؟ دوست دارم این تصمیم‌ها رو زود با تیم در میون بذارم، وقتی هنوز فرصت تغییرشون هست.'),
 t('I use Figma to explore options and AI-assisted coding to build prototypes when a static screen can’t answer the question. I like leaving behind something other people can build on: a clearer decision, a reusable pattern, or a flow the team can test for themselves.',
 'با فیگما گزینه‌های مختلف رو بررسی می‌کنم و وقتی یک تصویر ثابت جواب سؤالم رو نمی‌ده، با کمک هوش مصنوعی کد می‌زنم و پروتوتایپ می‌سازم. دوست دارم نتیجهٔ کارم به بقیه کمک کنه کار رو ادامه بدن، چه تصمیمی روشن‌تر باشه، چه الگویی قابل‌استفادهٔ مجدد یا مسیری که تیم بتونه خودش امتحان کنه.')
]
function bindBiography(){
 const rail=document.querySelector('.bio-rail'),items=[...rail.children]
 const [prev,next]=document.querySelectorAll('.bio-nav button')
 const count=document.querySelector('.bio-nav output')
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 const step=()=>Math.abs(items[1].offsetLeft-items[0].offsetLeft)
 const direction=fa?-1:1
 let active=-1,drag=null
 function update(){
  const progress=Math.abs(rail.scrollLeft)/step()||0
  const i=Math.max(0,Math.min(items.length-1,Math.round(progress)))
  if(i===active)return
  active=i
  items.forEach((p,k)=>p.classList.toggle('current',k===i))
  count.textContent='0'+(i+1)+' / 03'
  prev.disabled=i===0;next.disabled=i===items.length-1
 }
 function go(i){
  rail.scrollTo({left:direction*step()*i,behavior:motion.matches?'instant':'smooth'})
 }
 prev.onclick=()=>go(active-1)
 next.onclick=()=>go(active+1)
 rail.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return
  e.preventDefault()
  go(e.key==='Home'?0:e.key==='End'?2:active+direction*(e.key==='ArrowRight'?1:-1))
 })
 rail.addEventListener('scroll',update,{passive:true})
 // Use native touch and trackpad scrolling. Give mouse users the same drag gesture.
 rail.onpointerdown=e=>{
  if(e.pointerType!=='mouse'||e.button!==0)return
  drag={x:e.clientX,offset:rail.scrollLeft,index:active,target:items.indexOf(e.target)}
  rail.setPointerCapture(e.pointerId)
  rail.classList.add('dragging')
 }
 rail.onpointermove=e=>{if(drag)rail.scrollLeft=drag.offset+drag.x-e.clientX}
 rail.onlostpointercapture=e=>{
  if(!drag)return
  const delta=(drag.offset-rail.scrollLeft)*direction
  const target=Math.abs(delta)>Math.min(50,step()*.15)?drag.index-Math.sign(delta):
    (Math.abs(delta)<4&&drag.target>=0?drag.target:drag.index)
  drag=null
  rail.classList.remove('dragging')
  go(target)
 }
 update()
}

let stopScene=()=>{},cleanMotion=()=>{}
function render(){
 document.documentElement.lang=t('en','fa')
 document.documentElement.dir=t('ltr','rtl')
 const name=t('Milad Samadifar','میلاد صمدی‌فر')
 document.title=name+' — '+t('Product Designer','طراح محصول')
 stopScene();cleanMotion()
 document.body.innerHTML=`${navigation(name)}
 <main>${intro()}
 <div class="night">
 <canvas class="edge" aria-hidden="true"></canvas>
 <section id="work">
 <h2 class="tag">${t('Selected work','پروژه‌های منتخب')}</h2>
 <div class="projects">${cases.map(([id,n,f,en,ir],i)=>`<a class="project" href="${portfolioLink(id)}">
 <div class="visual"><img src="cover${i}${t('en','fa')}.png" alt=""></div>
 <div class="summary"><small>AZKI / 0${i+1}</small><h3>${t(n,f)}</h3><p>${t(en,ir)}</p>
 <span>${t('View case study','مشاهدهٔ کیس‌استادی')} <i>↗</i></span></div></a>`).join('')}</div>
 </section>
 <section id="process"><div class="pin">
 <div class="track-head"><h2 class="tag">${t('How I work','روش کارم')}</h2><span>${t('From research to handoff.','از تحقیق تا تحویل طرح.')}</span><output dir="ltr"></output></div>
 <div class="dial" dir="ltr">${steps.map((s,i)=>`<button aria-label="${t(s[0],s[1])}"><span>0${i+1}</span></button>`).join('')}</div>
 <div class="slides" aria-live="polite">${steps.map(([en,ir,p,u,tags,ftags],i)=>`<article hidden><small>${t('STEP 0'+(i+1),'مرحلهٔ '+(i+1).toLocaleString('fa-IR'))}</small><h3>${t(en,ir)}</h3><p>${t(p,u)}</p><div>${t(tags,ftags).split('|').map(v=>`<span>${v}</span>`).join('')}</div></article>`).join('')}</div>
 <canvas class="shape" aria-hidden="true"></canvas></div></section>
 <canvas class="edge reverse" aria-hidden="true"></canvas></div>
 <section id="about" aria-labelledby="bio-heading">
 <div class="bio">
 <h2 id="bio-heading">${t('About <em>me.</em>','دربارهٔ <em>من</em>')}</h2>
 <div class="bio-rail" role="region" aria-labelledby="bio-heading" tabindex="0">
 ${paragraphs.map((text,i)=>`<p class="${i===0?'current':''}">${text}</p>`).join('')}
 </div>
 <div class="bio-nav">
 <button aria-label="${t('Previous paragraph','متن قبلی')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7"/></svg></button>
 <output dir="ltr" aria-live="polite"></output>
 <button aria-label="${t('Next paragraph','متن بعدی')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg></button>
 </div>
 <div class="contacts"><a class="pill blue" href="mailto:md.samadifar@gmail.com"><span>${t('Email me','ایمیل')}<small dir="ltr">md.samadifar@gmail.com</small></span><i>↗</i></a>
 <a class="pill" href="https://www.linkedin.com/in/milad-samadifar/" target="_blank" rel="noopener">${t('LinkedIn','لینکدین')}<i>↗</i></a>
 <a class="pill resume" href="Milad-Samadifar-Resume.pdf" download="Milad-Samadifar-Resume.pdf"><span>${t('Résumé','رزومه')}<small>${t('Download PDF','دانلود PDF')}</small></span><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg></i></a></div></div></section></main>
 <footer>© ${name}<a href="#home">${t('Back to top','بازگشت به بالا')} ↑</a></footer>`
 bindNav();startScene();cleanMotion=initMotion()
 bindBiography()

}
render()
if(location.hash==='#azki')location.replace(portfolioLink(cases[0][0]))
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]')
 if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
 const target=document.getElementById(a.hash.slice(1))
 if(!target)return
 e.preventDefault()
 if(location.hash!==a.hash)history.pushState(null,'',a.hash)
 target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
})
