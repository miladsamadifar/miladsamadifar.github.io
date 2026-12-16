// The isolated live demos can pass pointer coordinates to their parent without sharing their document.
if(matchMedia('(any-pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
 window.trailLayer=`<script>
 document.addEventListener('pointermove',function(e){
  if(e.pointerType!=='touch')parent.postMessage({type:'folio-pointer',x:e.clientX/innerWidth,y:e.clientY/innerHeight,hot:!!e.target.closest('button,a')},'*')
 },{passive:true})
 </script>`
}
