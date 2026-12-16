;(()=>{
 const html=document.documentElement
 function update(){
  const fa=html.lang==='fa',url=new URL(location.href)
  if(fa)url.searchParams.set('lang','fa');else url.searchParams.delete('lang')
  history.replaceState(history.state,'',url)
  const link=document.querySelector('.identity,.wordmark')
  if(!link)return
  link.href='./'+(fa?'?lang=fa':'')+'#work'
  link.title=fa?'بازگشت به پروژه‌ها':'Back to selected work'
  link.setAttribute('aria-label',link.title)
 }
 if(new URLSearchParams(location.search).get('lang')==='fa'&&html.lang!=='fa')document.querySelector('.language').click()
 document.querySelector('header .language')?.remove()
 update()
 new MutationObserver(update).observe(html,{attributes:true,attributeFilter:['lang']})
})()
