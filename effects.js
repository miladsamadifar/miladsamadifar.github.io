;(()=>{
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 // Let the browser snapshot the scroll position for both normal and history navigation.
 if(!('onpageswap' in window)){
  document.addEventListener('click',e=>{
   const a=e.target.closest('a')
   if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||a.download||a.origin!==location.origin||a.pathname===location.pathname)return
   e.preventDefault()
   document.documentElement.style.backgroundColor='#141414'
   document.body.animate([{transform:'scale(1)'},{transform:'scale(.855)'},{transform:'translateY(-100%) scale(.855)'}],{duration:570,easing:'ease-in-out',fill:'forwards'}).finished.then(()=>location.assign(a.href))
  })
  addEventListener('pageshow',()=>{document.body.getAnimations().forEach(a=>a.cancel());document.documentElement.style.backgroundColor=''})
 }
 if(!matchMedia('(any-pointer:fine)').matches)return
 const trail=document.createElement('canvas'),ctx=trail.getContext('2d')
 trail.id='trail';trail.setAttribute('aria-hidden',true)
 function mount(){document.body.append(trail);size()}
 function size(){
  const d=Math.min(2,devicePixelRatio)
  trail.width=innerWidth*d;trail.height=innerHeight*d;ctx.setTransform(d,0,0,d,0,0)
 }
 mount();new MutationObserver(()=>{if(!trail.isConnected)mount()}).observe(document.body,{childList:true})
 addEventListener('resize',size)
 let dots=new Map(),last,frame
 function draw(now){
  ctx.clearRect(0,0,innerWidth,innerHeight)
  for(const [id,p] of dots){
   const f=(now-p.t)/p.life
   if(f>=1){dots.delete(id);continue}
   ctx.fillStyle=p.color;ctx.globalAlpha=(1-Math.max(0,f))**1.5*p.opacity
   ctx.fillRect(p.x,p.y,2,2)
  }
  frame=dots.size?requestAnimationFrame(draw):0
 }
 function move(x,y,hot){
  const now=performance.now(),dx=x-(last?.x??x),dy=y-(last?.y??y)
  const n=last&&now-last.t<80?Math.min(22,Math.ceil(Math.hypot(dx,dy)/6)):1
  for(let i=0;i<n;i++){
   const cx=Math.round((x-i/n*dx)/4),cy=Math.round((y-i/n*dy)/4)
   for(let j=-7;j<=7;j++)for(let k=-7;k<=7;k++){
    const r=(j*j+k*k)/49
    if(r>1||Math.random()<r*.95)continue
    dots.set((cx+j)*10000+cy+k,{x:(cx+j)*4,y:(cy+k)*4,t:now,life:200+Math.random()*435,opacity:(1-r)*.88,color:hot?'#224bff':'#848484'})
   }
  }
  last={x,y,t:now};if(!frame)frame=requestAnimationFrame(draw)
 }
 document.addEventListener('pointermove',e=>{if(e.pointerType!=='touch')move(e.clientX,e.clientY,e.target.closest('button,a,summary,select'))},{passive:true})
 window.addEventListener('message',e=>{
  if(e.data?.type!=='folio-pointer')return
  const f=document.querySelector('#proto-viewer iframe,#prototype-frame')
  if(!f||e.source!==f.contentWindow)return
  const r=f.getBoundingClientRect()
  move(r.left+e.data.x*r.width,r.top+e.data.y*r.height,e.data.hot)
 })
})()
