(()=>{
 if(window.hgEngagement)return;
 window.hgEngagement=true;
 const log=event=>(window.dataLayer ||= []).push({event});
 let elapsed=false,half=false,engaged=false;
 function engage(){if(engaged)return;try{if(sessionStorage.getItem('hg-engaged'))return;sessionStorage.setItem('hg-engaged','1')}catch{}engaged=true;log('engaged_visitor')}
 try{const previous=sessionStorage.getItem('hg-page');if(previous&&previous!==location.pathname)engage();sessionStorage.setItem('hg-page',location.pathname)}catch{}
 function scroll(){const distance=document.documentElement.scrollHeight-innerHeight;if(distance>0&&scrollY>=distance*.5)half=true;if(half&&elapsed)engage()}
 setTimeout(()=>{elapsed=true;scroll()},45000);addEventListener('scroll',scroll,{passive:true});scroll();
 document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(!a)return;const url=a.getAttribute('href');
 for(const [prefix,event] of [['tel:','click_phone'],['viber:','click_viber'],['https://t.me/','click_telegram'],['https://wa.me/','click_whatsapp']])if(url.startsWith(prefix)){log(event);engage();break}
 });
})();