(()=>{
const order=()=>pages.indexOf(location.hash.slice(1)||'about');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let last=Math.max(order(),0),startAngle=0;
function copy(el,z){const c=el.cloneNode(true);c.classList.add('leaf');c.classList.remove('dragging');c.style.zIndex=z;return c}
function turn(leaf,from,to,done){leaf.animate([{transform:`perspective(2200px) rotateY(${from}deg)`,filter:`brightness(${from?.7:1})`},{transform:`perspective(2200px) rotateY(${to}deg)`,filter:`brightness(${to?.7:1})`}],{duration:850,easing:'ease-in-out',fill:'forwards'}).onfinish=done}
onhashchange=()=>{
 document.querySelectorAll('.leaf').forEach(l=>l.remove());
 const old=copy(main,2),y=main.scrollTop,now=Math.max(order(),0);
 main.style.transform='';show();main.scrollTop=0;
 if(calm){last=now;return}
 if(now>=last){document.body.append(old);old.scrollTop=y;turn(old,startAngle,-100,()=>old.remove())}
 else{old.style.transform='';old.style.zIndex=1;const page=copy(main,2);document.body.append(old,page);old.scrollTop=y;turn(page,-100,0,()=>{old.remove();page.remove()})}
 last=now;startAngle=0;
};
const go=step=>{const p=pages[order()+step];if(p)location.hash=p;return !!p};
let x=null,y0=0,dx=0;
main.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('button,a'))return;x=e.clientX;y0=e.clientY;dx=0});
addEventListener('pointermove',e=>{if(x===null)return;const d=e.clientX-x;
 if(!main.classList.contains('dragging')){if(Math.abs(d)<12||Math.abs(d)<Math.abs(e.clientY-y0))return;main.classList.add('dragging')}
 dx=d;main.style.transform=`perspective(2200px) rotateY(${Math.max(-55,Math.min(8,d/5))}deg)`});
const end=cancel=>{if(x===null)return;x=null;main.classList.remove('dragging');
 if(!cancel&&Math.abs(dx)>90){startAngle=dx<0?Math.max(-55,dx/5):0;if(go(dx<0?1:-1))return;startAngle=0}
 main.style.transform=''};
addEventListener('pointerup',()=>end(false));addEventListener('pointercancel',()=>end(true));
addEventListener('keydown',e=>{if(box.open)return;if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)});
const cover=document.createElement('button');cover.id='cover';cover.innerHTML='Translation Portfolio<br>Rayhan Raynaldi<br><small>Click to open</small>';
cover.onclick=()=>calm?cover.remove():turn(cover,0,-110,()=>cover.remove());
if(!location.hash)document.body.append(cover);
addEventListener('hashchange',()=>cover.remove());
})();
