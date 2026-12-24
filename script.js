const nav=document.querySelector('nav'),main=document.querySelector('main'),box=document.querySelector('dialog');
const pages=['about',...Array.from({length:16},(_,i)=>'meeting-'+(i+1)).filter(p=>!['meeting-6','meeting-11','meeting-13'].includes(p))];pages.push('assignments');
nav.innerHTML=pages.map((p,i)=>`<a href="#${p}">${p==='assignments'?'Group assignments':i?MEETINGS[p.split('-')[1]]?.label||'Meeting '+p.split('-')[1]:'About me'}</a>`).join('');
const about=`<h1>Hi, I’m Rayhan Raynaldi</h1><section><button class="polaroid"><img src="images/profile.jpg" alt="Portrait of Rayhan"></button>
<p>English Literature, class C, Universitas Sumatera Utara<br>Supervising lecturer: Ely Hayati Nasution, S.S., M.Si., CIT</p></section>
<section class="lined"><h2>A little about me</h2><p>I am an English Literature student at USU, class of 2025. I have always dreamed of becoming a great writer, although I have not started writing seriously yet.</p><p>I love reading, even though classic English literature is still hard for me. I promise to keep improving my English by learning until the end of my life.</p></section>
<section class="sticky"><p class="hand" style="font-size:1.6rem">“Whoever has never tasted the bitterness of seeking knowledge, even for a moment, will swallow the humiliation of ignorance for life.”</p><p>Imam Syafi’i</p></section>`;
const tasks=`<h1>Group assignments</h1><section><p>The group assignments I completed with my group, collected here to make checking easier, Ma’am.</p></section><section class="sticky"><h2>Group assignment 1</h2><p><a href="https://drive.google.com/file/d/1LyH4u_mNkRoxQX2gXmXUjpgZxVMBxfWP/view?usp=drivesdk" target="_blank" rel="noopener">Open on Google Drive</a></p></section><section class="sticky"><h2>Group assignment 2</h2><p><a href="https://docs.google.com/document/d/1ksI4i95hxRloZktAXlt3UfStDEh-0f1E/view" target="_blank" rel="noopener">Open on Google Drive</a></p></section><section class="sticky"><h2>Group assignment 3</h2><p><a href="https://drive.google.com/drive/folders/1-qII3Z4gYdvC7m68INVC4IFRYpQuAski" target="_blank" rel="noopener">Open on Google Drive</a></p></section>`;
function show(){
 const id=pages.includes(location.hash.slice(1))?location.hash.slice(1):'about',n=+id.split('-')[1],m=MEETINGS[n];
 [...nav.children].forEach(a=>a.classList.toggle('on',a.hash==='#'+id));nav.classList.remove('open');scrollTo(0,0);
 if(!n){main.innerHTML=id==='about'?about:tasks}else if(!m){main.innerHTML=`<h1>Meeting ${n}</h1><section><p>Notes for this meeting will be added soon.</p></section>`}
 else{main.innerHTML=`<h1>${m.label||'Meeting '+n}: ${m.title}</h1><p class="hand">${m.date}</p>
 <section class="sticky"><h2>About the material</h2><p>${m.desc}</p></section>
 <section><h2>Class notes</h2><div class="photos">${m.photos.map((s,i)=>`<button class="polaroid"><img src="${s}" alt="Note page ${i+1}"></button>`).join('')||'<p>No note pages for this meeting.</p>'}</div></section>
 <section class="lined"><h2>My reflection</h2>${m.reflection.map(p=>`<p>${p}</p>`).join('')}</section>
 ${m.cards?`<section><h2>Flashcards</h2><p id="count"></p><button class="card"></button><button class="btn" data-a="next">Next card</button><button class="btn" data-a="know">I know this</button><button class="btn" data-a="reset">Shuffle and restart</button></section>`:''}`;if(m.cards)cards(m.cards)}
}
function cards(all){
 let deck=[...all],i=0,back=false;const card=main.querySelector('.card'),count=main.querySelector('#count');
 const draw=()=>{card.classList.toggle('back',back);card.textContent=deck.length?deck[i][+back]:'All cards learned!';count.textContent=`${all.length-deck.length} of ${all.length} learned. Tap the card to flip it.`};
 card.onclick=()=>{back=!back&&deck.length>0;draw()};
 main.querySelectorAll('.btn').forEach(b=>b.onclick=()=>{const a=b.dataset.a;
  if(a==='reset'){deck=[...all].sort(()=>Math.random()-.5);i=0}else if(deck.length){if(a==='know')deck.splice(i,1);else i++;i%=deck.length||1}back=false;draw()});
 draw();
}
main.onclick=e=>{const img=e.target.closest('.polaroid')?.querySelector('img');if(img){box.querySelector('img').src=img.src;box.showModal()}};
box.onclick=()=>box.close();document.querySelector('#menu').onclick=()=>nav.classList.toggle('open');
onhashchange=show;show();
