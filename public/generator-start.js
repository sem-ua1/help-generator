(() => {
 const section=document.querySelector('[data-section=benefits]');
 const generator=section?.querySelector('.generator-machine');
 if(!section||!generator)return;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const clamp=x=>Math.min(1,Math.max(0,x));
 let current=0, angle=0, last=0, frame=0;
 function draw(now){
  frame=0;
  const rect=generator.getBoundingClientRect();
  const elapsed=last?Math.min(40,now-last):16;
  last=now;
  const center=(rect.top+rect.height/2)/innerHeight;
  const visible=rect.bottom>0&&rect.top<innerHeight;
  const target=visible&&scrollY>0?clamp((1.02-center)/.52):0;
  current=reduce.matches?target:Number((current+(target-current)*Math.min(1,elapsed/115)).toFixed(5));
  if(Math.abs(target-current)<.002)current=target;
  const running=visible&&current>.02&&!reduce.matches;
  generator.toggleAttribute('data-running',running);
  if(running)angle=(angle+(elapsed*.84*current))%3600;
  section.style.setProperty('--generator-load',current.toFixed(3));
  generator.style.setProperty('--generator-angle',angle.toFixed(1)+'deg');
  generator.style.setProperty('--generator-belt-shift',(angle*.2 % 13).toFixed(1)+'px');
  generator.style.setProperty('--generator-vibration',running?(Math.sin(angle*.13)*current*.45).toFixed(2)+'px':'0px');
  if(running||Math.abs(target-current)>.002)schedule();
  else last=0;
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(draw);}
 new ResizeObserver(schedule).observe(section);
 addEventListener('scroll',schedule,{passive:true});
 addEventListener('resize',schedule);
 reduce.addEventListener('change',schedule);
 schedule();
})();
