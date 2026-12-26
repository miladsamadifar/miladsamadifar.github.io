;(()=>{
 const html=document.documentElement;html.lang='en';html.dir='ltr';
 const url=new URL(location.href);if(url.searchParams.has('lang')){url.searchParams.delete('lang');history.replaceState(history.state,'',url)}
 const link=document.querySelector('.identity,.wordmark');if(link){link.href='./#work';link.title='Back to selected work';link.setAttribute('aria-label',link.title)}
})()
