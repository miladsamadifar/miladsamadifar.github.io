const fa=false
{const url=new URL(location.href);if(url.searchParams.has('lang')){url.searchParams.delete('lang');history.replaceState(history.state,'',url)}}
const t=(a,b)=>fa?b:a
const cases=[
 ['azki-installments-credit-en','Installments & credit','اقساط و اعتبار','I moved installments into the main navigation so customers could find their payments and pay several in one transaction. In the first three months, about 85% of installment payment value went through the new page.','دسترسی به اقساط رو به ناوبری اصلی آوردم تا مشتری‌ها بدهی‌هاشون رو راحت‌تر پیدا کنن و چند قسط رو با یک تراکنش پرداخت کنن.'],
 ['azki-unified-payment-case-study-en','Unified payment','پرداخت یکپارچه','I designed one checkout for three credit providers. In the second usability round, all six participants found the lowest upfront and monthly payments without help.','صفحه پرداخت رو برای سه سرویس اعتباری یکپارچه کردم. در دور دوم تست، هر شش نفر بدون کمک کمترین پیش‌پرداخت و کمترین قسط ماهانه رو پیدا کردن.']
]
function projectCover(i){
 return `<div class="visual ${i?"checkout-cover":"credit-cover"}" aria-hidden="true" style="--capture:url(cover${i}${t("en","fa")}.png)">
   <canvas class="cover-dots"></canvas>
   <div class="cover-stage">
     <div class="cover-phone"><div></div></div>
     <div class="cover-focus"></div>
   </div>
 </div>`
}
function portfolioLink(id){
 return cases.some(c=>c[0]===id)?id+'.html'+t('','?lang=fa'):'#'+id
}
const steps=[
 ['Find the problem first','اول مسئله رو پیدا می‌کنم',
 'Before designing, I talk to customers, review support feedback and look at how people use the product. I want to understand where they get stuck and why.',
 'قبل از شروع دیزاین با مشتری‌ها صحبت می‌کنم، بازخوردهای پشتیبانی رو می‌خونم و رفتار کاربرها رو بررسی می‌کنم تا بفهمم دقیقاً کجا و چرا به مشکل می‌خورن.',
 'Interviews|Support insights|Clarity','مصاحبه|بازخورد پشتیبانی|Clarity'],
 ['Discuss options with the team','بررسی راه‌حل‌ها با تیم',
 'I discuss different solutions with product and engineering early, so we can decide what makes sense for the user, the business and the time we have.',
 'از همون اول راه‌حل‌ها رو با تیم محصول و فنی بررسی می‌کنم تا ببینیم با توجه به نیاز کاربر، بیزنس و زمانی که داریم کدوم گزینه منطقی‌تره.',
 'Product thinking|Prioritization|Collaboration','تفکر محصول|اولویت‌بندی|همکاری'],
 ['Design the whole flow','طراحی تمام حالت‌های فلو',
 'I design the main flow, but I also think about errors, loading, going back and changing a choice. I use the design system to keep those states consistent.',
 'فقط مسیر اصلی رو طراحی نمی‌کنم؛ خطاها، لودینگ، برگشت و تغییر انتخاب کاربر رو هم در نظر می‌گیرم. از دیزاین سیستم استفاده می‌کنم تا همه حالت‌ها یکدست باشن.',
 'Figma|Design systems|Interaction states','فیگما|دیزاین سیستم|حالت‌های تعامل'],
 ['Build a prototype people can use','ساخت پروتوتایپ تعاملی',
 'Sometimes a Figma prototype isn\'t enough to see how a flow works. I use Codex and Claude to build interactive HTML prototypes and test them on mobile and desktop.',
 'بعضی وقت‌ها پروتوتایپ فیگما برای بررسی رفتار فلو کافی نیست. با Codex و Claude پروتوتایپ HTML می‌سازم تا بتونم فلو رو در موبایل و دسکتاپ امتحان کنم.',
 'Codex|Claude|HTML prototypes','Codex|Claude|پروتوتایپ HTML'],
 ['Test, revise, and hand off','تست، اصلاح و تحویل',
 'I test the design with users, fix what doesn\'t work and document the flow and its different states before handoff.',
 'دیزاین رو با کاربر تست می‌کنم، مشکلاتی که می‌بینم رو اصلاح می‌کنم و قبل از تحویل، فلو و حالت‌های مختلفش رو مستند می‌کنم.',
 'Usability testing|Iteration|Handoff','تست کاربردپذیری|بازنگری|تحویل طرح']
]
const paragraphs=[
 t('I’m Milad Samadifar, a Senior Product Designer at Azki. Most of my work is in insurance, payments and credit. I enjoy projects where the problem isn\'t fully defined yet. I work with product and engineering to understand it before we decide what to build.',
 'من میلاد صمدی‌فرم، طراح ارشد محصول در ازکی. بیشتر روی پروژه‌های بیمه، پرداخت و اعتبار کار می‌کنم. پروژه‌هایی رو دوست دارم که مسئله‌شون هنوز کاملاً مشخص نیست. با تیم محصول و فنی مسئله رو بررسی می‌کنیم، قبل از اینکه تصمیم بگیریم چی بسازیم.'),
 t('The details of a flow matter to me. What happens when a user changes their mind, hits an error or tries to go back? I try to answer those questions during design, before they become problems during implementation.',
 'جزئیات فلو برام مهمه. اگه کاربر نظرش عوض بشه، به خطا بخوره یا بخواد برگرده چه اتفاقی می‌افته؟ سعی می‌کنم جواب این سؤال‌ها رو موقع دیزاین پیدا کنم، نه وقتی که تیم فنی داره پیاده‌سازیش می‌کنه.'),
 t('I use Figma to explore and design solutions. When I need to understand how something actually works, I make an HTML prototype with Codex or Claude. I want the team to be able to try the flow before they build it.',
 'با فیگما راه‌حل‌های مختلف رو دیزاین می‌کنم. وقتی می‌خوام رفتار واقعی یه فلو رو بررسی کنم، با Codex یا Claude پروتوتایپ HTML می‌سازم تا تیم بتونه قبل از پیاده‌سازی اون رو امتحان کنه.')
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
 document.title=name+' — '+t('Senior Product Designer','طراح ارشد محصول')
 stopScene();cleanMotion()
 document.body.innerHTML=`${navigation(name)}
 <main>${intro()}
 <div class="night">
 <canvas class="edge" aria-hidden="true"></canvas>
 <section id="work">
 <h2 class="tag">${t('Selected work','پروژه‌های منتخب')}</h2>
 <div class="projects">${cases.map(([id,n,f,en,ir],i)=>`<a class="project" href="${portfolioLink(id)}">
 ${projectCover(i)}
 <div class="summary"><small dir="ltr">AZKI / 0${i+1}</small><h3>${t(n,f)}</h3><p>${t(en,ir)}</p>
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
 <footer>© ${name}</footer>`
 if(!fa) document.querySelectorAll('.cover-focus').forEach((el,i)=>{
   el.inert=true
   el.attachShadow({mode:'open'}).innerHTML=coverFragments[i]
 })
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
