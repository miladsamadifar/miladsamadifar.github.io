function navigation(name){
return `<header><a class="brand" href="#home" aria-label="${name}"><img class="personal-mark" src="milad.svg" alt=""><span>MILAD SAMADIFAR</span></a>
<nav><a href="#about" aria-label="${t('About','درباره من')}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5"><circle cx="12" cy="7" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg></a><button id="menu" aria-haspopup="dialog"><span>＝</span>${t('Menu','منو')}</button></nav></header>
<dialog><div class="row">${t('MENU','منو')}<button aria-label="${t('Close','بستن')}">×</button></div>${[['home',t('Home','خانه')],['work',t('Work','پروژه‌ها')],['process',t('How I work','روش کارم')],['about',t('About','درباره من')],...cases.map(c=>[c[0],t(c[1],c[2])])].map(([id,title],i)=>`<a href="${portfolioLink(id)}"><small>0${i+1}</small>${title}</a>`).join('')}</dialog>`
}
function bindNav(){
const dialog=document.querySelector('dialog')
document.querySelector('#menu').onclick=()=>dialog.showModal()
dialog.onclick=e=>{if(e.target.closest('button,a')||e.target===dialog)dialog.close()}
}
function intro(){return `<section class="hero"><canvas aria-hidden="true"></canvas>
<div class="copy"><div class="meta"><span>${t('Senior Product Designer','طراح ارشد محصول')}</span><span>${t('Web & Mobile','وب و موبایل')}</span><time></time></div>
<h1>${t('I help teams decide what to build and why.','به تیم‌ها کمک می‌کنم تصمیم بگیرن چی بسازن و چرا.')}</h1>
<p class="lead">${t('I’m Milad, a Senior Product Designer at Azki. I work on insurance, payments and credit. I work with product and engineering from the first conversations with customers through implementation.','من میلادم، طراح ارشد محصول در ازکی. روی بیمه، پرداخت و اعتبار کار می‌کنم و از پیدا کردن مسئله تا پیاده‌سازی دیزاین با تیم محصول و فنی همراه می‌شم.')}</p>
<div class="actions"><a class="pill blue" href="#work"><span>${t('See the work','مشاهده پروژه‌ها')}<small>${t('Case studies & prototypes','کیس‌استادی و پروتوتایپ‌ها')}</small></span><i>→</i></a><a class="pill" href="#about">${t('About me','درباره من')}<i>→</i></a></div></div>
<div class="signature" dir="ltr"><span>MILAD SAMADIFAR</span></div></section>`}
function startScene(){
 const clock=()=>document.querySelector('time').textContent=new Date().toLocaleTimeString(fa?'fa-IR':'en-GB',{timeZone:'Asia/Tehran',hour:'2-digit',minute:'2-digit'})+t(' in Tehran',' تهران')
 clock()
 const timer=setInterval(clock,30000)
 const logo=document.querySelector('.personal-mark')
 const word=document.querySelector('.signature span')
 const fit=()=>{
  if(!word.isConnected)return
  word.style.transform='none'
  word.style.transform='scaleX('+word.parentElement.clientWidth/word.getBoundingClientRect().width+')'
 }
 fit()
 document.fonts.ready.then(fit)
 window.addEventListener('resize',fit)
 const dispose=[...document.querySelectorAll('.hero canvas,.cover-dots')].map(cv=>dotField(cv,logo))
 stopScene=()=>{clearInterval(timer);window.removeEventListener('resize',fit);dispose.forEach(fn=>fn())}
}

// Each canvas samples the same mark and redraws only while its dots are moving.
function dotField(cv,logo){
 const ctx=cv.getContext('2d'),host=cv.parentElement
 const cover=cv.classList.contains('cover-dots')
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let w,h,points=[],mx=-999,my=-999,frame=0
 function size(){
  w=cv.clientWidth;h=cv.clientHeight
  if(!logo.naturalWidth||!w||!h)return
  const d=Math.min(devicePixelRatio,2)
  cv.width=w*d;cv.height=h*d;ctx.setTransform(d,0,0,d,0,0)
  const mask=document.createElement('canvas')
  mask.width=w;mask.height=h
  const g=mask.getContext('2d')
  const scale=cover?Math.max(w/logo.naturalWidth,h/logo.naturalHeight)*1.18:Math.min((w-8)/logo.naturalWidth,(h-8)/logo.naturalHeight)
  const sw=logo.naturalWidth*scale,sh=logo.naturalHeight*scale
  const offset=host.classList.contains('checkout-cover') ? .36 : .64
  g.drawImage(logo,cover?w*offset-sw/2:(w-sw)/2,cover?h*.20-sh*.55:(h-sh)/2,sw,sh)
  const pixels=g.getImageData(0,0,w,h).data
  points=[]
  for(let j=0;j<h;j+=4)for(let i=0;i<w;i+=4)if(pixels[(j*w+i)*4+3]>100)points.push([i,j,i,j])
  request()
 }
 function request(){if(!frame)frame=requestAnimationFrame(paint)}
 function move(e){
  if(reduce.matches)return
  const rect=cv.getBoundingClientRect()
  mx=e.clientX-rect.left;my=e.clientY-rect.top
  request()
 }
 function reset(){mx=my=-999;request()}
 function up(e){if(e.pointerType==='touch')reset()}
 function paint(){
  frame=0
  ctx.clearRect(0,0,w,h);ctx.fillStyle='#0028D8'
  const radius=Math.min(116,w*.21)
  let moving=false
  for(const p of points){
   const dx=p[0]-mx,dy=p[1]-my,r=Math.hypot(dx,dy)||.1
   const f=r<radius*1.65?Math.pow(1-r/(radius*1.65),2)*radius*1.12/r:0
   const a=p[0]+dx*f,b=p[1]+dy*f
   p[2]+=(a-p[2])*.23;p[3]+=(b-p[3])*.23
   if(Math.abs(a-p[2])+Math.abs(b-p[3])>.1)moving=true
   ctx.fillRect(Math.round(p[2]),Math.round(p[3]),2,2)
  }
  if(moving)request()
 }
 const observer=new ResizeObserver(size)
 observer.observe(cv)
 logo.addEventListener('load',size,{once:true})
 host.onpointermove=move
 host.onpointerleave=host.onpointercancel=reset
 host.onpointerup=up
 return ()=>{observer.disconnect();cancelAnimationFrame(frame);logo.removeEventListener('load',size);host.onpointermove=host.onpointerleave=host.onpointercancel=host.onpointerup=null}
}

// Sample five line drawings on the same grid so the individual dots can travel between them.
function glyphs(){
 const paths=[
 'M211 231H128L57 294V231H40V53H332V108 M181 133H460V312H426V368L352 312H181Z M236 224h22m42 0h22m42 0h22',
 'M70 200H181C256 200 226 76 312 76H455M181 200C256 200 226 324 312 324H455M400 21L455 76L400 131M400 269L455 324L400 379 M70 200a24 24 0 1 1-48 0a24 24 0 1 1 48 0',
 'M22 86H143V266H22ZM188 86H309V266H188ZM354 86H475V266H354ZM22 128H143M188 128H309M354 128H475 M414 157v47m0 15v15M414 285v37H87v-27m-33 33 33-33 33 33',
 'M265 320H34V47H463V320H421M34 110H463 M59 79h18m15 0h18m15 0h18 M280 200L320 368L354 321L409 302Z M272 144V117 M227 164L203 140M219 213H180 M321 166L345 142',
 'M24 64H175V171H24ZM99 172V273H197 M158 232L199 273L158 314M459 271a111 111 0 1 0-222 0a111 111 0 1 0 222 0M283 268L332 314L409 230'
 ]
 const mask=document.createElement('canvas');mask.width=500;mask.height=400
 const ctx=mask.getContext('2d');ctx.lineWidth=24;ctx.lineJoin='round'
 return paths.map(path=>{
  ctx.clearRect(0,0,500,400);ctx.stroke(new Path2D(path))
  const pixels=ctx.getImageData(0,0,500,400).data,list=[]
  for(let y=0;y<400;y+=3)for(let x=0;x<500;x+=3)
   if(pixels[(y*500+x)*4+3]>100)list.push([x-250,y-200])
  return list
 })
}
function drawEdge(canvas){
 const w=canvas.width=canvas.clientWidth,h=canvas.height=canvas.clientHeight
 const c=canvas.getContext('2d')
 c.fillStyle=canvas.classList.contains('reverse')?'#eee':'#fff'
 c.fillRect(0,0,w,h)
 let seed=235
 const random=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let y=0;y<h;y+=4)for(let x=0;x<w;x+=4){
  const level=y/h+.105*Math.sin(x/w*11)+.04*Math.sin(x/w*25)+(random()-.5)*.24
  if(level<.20)continue
  const side=Math.min(4,Math.round((level-.18)*7))
  c.fillStyle='#161616'
  c.fillRect(x,y+4-side,4,side);c.fillRect(x+4-side,y,side,4)
  if(level>.59&&random()<Math.min(1,(level-.59)*6))c.clearRect(x,y,4,4)
 }
}
function initMotion(){
 const el=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 const word=el('.signature span'), name=word.textContent
 word.parentNode.setAttribute('aria-label',name);word.setAttribute('aria-hidden','true')
 word.innerHTML=[...name].map(l=>`<b data-letter="${l}">${l}</b>`).join('')
 const letters=all('.signature b'),section=el('#process'),pin=el('.pin'),buttons=all('.dial button'),pages=all('.slides article')
 const cv=el('.shape'),ctx=cv.getContext('2d'),clouds=glyphs()
 const clamp=v=>Math.min(1,Math.max(0,v)),ease=x=>x*x*(3-2*x)
 let w,h,scale,index=-1,position=0,last=-1,dirty=true,raf,mx=-2000,my=-2000,rx=0,ry=0,x=0,y=0
 const distance=()=>section.offsetHeight-pin.offsetHeight
 function jump(i){scrollTo({top:section.offsetTop+distance()*(.05+.225*i),behavior:reduce?'instant':'smooth'})}
 buttons.forEach((b,i)=>b.onclick=()=>jump(i))
 function key(e){
  if(el('dialog').open||Math.abs(pin.getBoundingClientRect().top)>1||!['ArrowLeft','ArrowRight'].includes(e.key))return
  jump(Math.min(4,Math.max(0,index+(e.key==='ArrowRight'?1:-1))))
 }
 function scroll(){
  if(!reduce&&scrollY<innerHeight*1.6){
   const f=scrollY/Math.min(430,innerHeight*.55)
   letters.forEach((l,i)=>l.style.transform='translateY('+(-100*ease(clamp((f-i*.041)/.46)))+'%)')
  }
  const p=clamp((scrollY-section.offsetTop)/distance()),z=Math.min(4,Math.max(0,(p-.05)/.225))
  let k=Math.round(z)
  if(k!==index){
   index=k
   el('.track-head output').textContent='0'+(k+1)+' / 05'
   pages.forEach((a,i)=>{a.hidden=i!==k;buttons[i].setAttribute('aria-current',i===k)})
  }
  const next=reduce?k:Math.floor(z)+ease(clamp((z%1-.23)/.54))
  if(next!==last){
   position=last=next;dirty=true
   buttons.forEach((b,i)=>{
    const angle=(i-position)*27
    b.style.transform=innerWidth<=760?'none':'rotate('+angle+'deg)'+(fa?' scaleY(1)':'')
    b.style.visibility=Math.abs(angle)>80&&innerWidth>760?'hidden':'visible'
   })
  }
 }
 function size(){
  w=cv.clientWidth;h=cv.clientHeight;const d=Math.min(2,devicePixelRatio)
  cv.width=w*d;cv.height=h*d;ctx.setTransform(d,0,0,d,0,0);scale=Math.min(w/535,h/435)
  all('.edge').forEach(drawEdge);last=-1;scroll()
 }
 function pointer(e){
  if(reduce)return
  const r=cv.getBoundingClientRect()
  mx=e.clientX-r.left;my=e.clientY-r.top
  rx=(e.clientX/innerWidth-.5)*.46;ry=(e.clientY/innerHeight-.5)*.42;dirty=true
 }
 function reset(){mx=my=-2000;rx=ry=0;dirty=true}
 function paint(){
  raf=requestAnimationFrame(paint)
  if(!dirty||!w||scrollY<section.offsetTop-innerHeight||scrollY>section.offsetTop+section.offsetHeight)return
  x+=(rx-x)*.12;y+=(ry-y)*.12;dirty=Math.abs(rx-x)+Math.abs(ry-y)>.001
  ctx.clearRect(0,0,w,h)
  const a=clouds[Math.floor(position)],b=clouds[Math.ceil(position)],n=Math.max(a.length,b.length),u=position%1
  const scatter=u*(1-u)*110,unit=Math.max(1,1.72*scale)
  for(let layer=2;layer>=0;layer--){
   ctx.fillStyle=['#1944ff','#132fc0','#101f73'][layer]
   for(let i=0;i<n;i++){
    const [ax,ay]=a[Math.floor(i*a.length/n)],[bx,by]=b[Math.floor(i*b.length/n)]
    const X=ax+(bx-ax)*u+Math.sin(i*17)*scatter,Y=ay+(by-ay)*u+Math.cos(i*13)*scatter
    const z=layer*6+Math.sin(X*.013+Y*.018)*8
    let px=w/2+scale*(X*Math.cos(x)+z*Math.sin(x)+layer*2.9),py=h/2+scale*(Y*Math.cos(y)+z*Math.sin(y)+layer*3.4+X*x*.12)
    const dx=px-mx,dy=py-my,r=Math.hypot(dx,dy)||.1,f=Math.max(0,1-r/80)**2*45/r
    ctx.fillRect(px+dx*f,py+dy*f,unit,unit)
   }
  }
 }
 const events=[[window,'scroll',scroll],[window,'resize',size],[window,'keydown',key],[pin,'pointermove',pointer],[pin,'pointerleave',reset],[pin,'pointercancel',reset]]
 events.forEach(([a,k,f])=>a.addEventListener(k,f,{passive:true}))
 size();paint()
 return ()=>{events.forEach(([a,k,f])=>a.removeEventListener(k,f));cancelAnimationFrame(raf)}
}
