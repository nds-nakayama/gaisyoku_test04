(()=>{
 const section=document.querySelector('section'), button=document.querySelector('#period');
 const periods=['朝','昼','夕方','夜'], icons=['☀','☀','☀','☾'];
 let manual=-1;
 function update(){
   const h=new Date().getHours();
   const index=manual<0?(h<5?3:h<10?0:h<16?1:h<19?2:3):manual;
   section.dataset.time=periods[index];
   button.textContent=icons[index]+' '+(manual<0?'自動・':'')+periods[index]+' ↻';
   button.title='次は'+(manual===3?'自動':periods[manual+1])+'に切り替え';
   button.setAttribute('aria-label',button.textContent+'。'+button.title);
 }
 button.onclick=()=>{
   manual=manual===3?-1:manual+1;
   update();
 };
 update();setInterval(update,30000);
const v=document.querySelector('video');
function sync(){
 if(document.hidden||document.body.classList.contains('still'))v.pause();
 else v.play().catch(e=>{if(e.name==='NotAllowedError')stop(true)});
}
document.addEventListener('visibilitychange',sync);
pause.addEventListener('click',sync);
sync();
})();
