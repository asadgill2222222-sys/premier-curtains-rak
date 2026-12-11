const toggle=document.querySelector('.toggle'), menu=document.querySelector('#menu'), closeMenu=menu.querySelector('button');
toggle.onclick=()=>{menu.showModal();toggle.setAttribute('aria-expanded','true');closeMenu.focus()};
closeMenu.onclick=()=>menu.close();
menu.onclose=()=>{toggle.setAttribute('aria-expanded','false');toggle.focus()};
menu.onclick=e=>{if(e.target===menu && e.clientX>menu.getBoundingClientRect().right)menu.close()};
menu.onkeydown=e=>{
 const last=menu.querySelector('a:last-child');
 if(e.key==='Tab'&&((e.shiftKey&&document.activeElement===closeMenu)||(!e.shiftKey&&document.activeElement===last))){e.preventDefault();(e.shiftKey?last:closeMenu).focus()}
};
const chat=document.querySelector('.float'),hero=document.querySelector('.hero'),cta=document.querySelector('.closing .primary');
function positionChat(){
 const r=cta.getBoundingClientRect(), hide=hero.getBoundingClientRect().bottom>0||(Math.abs((r.top+r.bottom-innerHeight)/2)<80);
 chat.hidden=hide;chat.inert=hide;
}
addEventListener('scroll',positionChat,{passive:true});addEventListener('resize',positionChat);positionChat();
