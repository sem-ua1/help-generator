(() => {
 let previous = Math.max(0,window.scrollY);
 function update(){
   const current = Math.max(0,window.scrollY);
   if(current<8 || Math.abs(current-previous)>=5){
     document.documentElement.classList.toggle('hg-scroll-down',current>60 && current>previous);
     previous=current;
   }
 }
 const menus='.mobile-menu[open],.reference .ref-head > details[open]';
 addEventListener('scroll',update,{passive:true});
 document.addEventListener('click',event=>{
  if(!matchMedia('(max-width:768px)').matches) return;
  for(const menu of document.querySelectorAll(menus)){
   if(menu.querySelector('summary')?.contains(event.target)||menu.querySelector('nav')?.contains(event.target)) continue;
   menu.open=false;
   event.preventDefault();
   event.stopPropagation();
  }
 },true);
 document.addEventListener('keydown',event=>{
  if(event.key!=='Escape') return;
  const menu=document.querySelector(menus);
  if(!menu) return;
  menu.open=false;
  menu.querySelector('summary')?.focus();
 });
})();
