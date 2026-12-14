const openBtn=document.getElementById('openBtn');
const letter=document.getElementById('letter');
const photoFrame=document.getElementById('photoFrame');
const hint=document.getElementById('hint');
const music=document.getElementById('backgroundMusic');
const musicBtn=document.getElementById('musicBtn');
const musicText=document.getElementById('musicText');
if(music){music.volume=.55;music.loop=true;}
openBtn?.addEventListener('click',()=>{
 const opened=letter?.classList.toggle('show') ?? false;
 photoFrame?.classList.toggle('show',opened);
 letter?.setAttribute('aria-hidden',String(!opened));
 photoFrame?.setAttribute('aria-hidden',String(!opened));
 document.body.classList.toggle('garden-opened',opened);
 if(opened){openBtn.textContent='✿ Surprise Unlocked! ✿';openBtn.classList.add('unlocked');if(hint)hint.textContent='Yeay! Surat rahasia berhasil dibuka. Semoga harimu ikut berbunga! 🌼';setTimeout(()=>letter?.scrollIntoView({behavior:'smooth',block:'start'}),180);}
 else{openBtn.textContent='Buka Pesan Rahasia 💌';openBtn.classList.remove('unlocked');if(hint)hint.textContent='Tenang, suratnya nggak akan kabur. Boleh dibuka lagi.';}
});
musicBtn?.addEventListener('click',async()=>{
 if(!music)return;
 if(music.paused){try{await music.play();}catch(err){console.error(err);if(musicText)musicText.textContent='Cek file musik';if(hint)hint.textContent='Pastikan file MP3 ada satu folder dengan index.html dan namanya sama persis.';}}
 else music.pause();
});
music?.addEventListener('play',()=>{if(musicText)musicText.textContent='Pause the soundtrack';musicBtn?.setAttribute('aria-pressed','true');});
music?.addEventListener('pause',()=>{if(musicText)musicText.textContent='Play Some Happiness';musicBtn?.setAttribute('aria-pressed','false');});
music?.addEventListener('error',()=>{if(musicText)musicText.textContent='File musik tidak ditemukan';});
const flowers=['🌸','🌷','✿','❀','🌼','🍃'];
for(let i=0;i<20;i++){const p=document.createElement('span');p.className='petal';p.textContent=flowers[Math.floor(Math.random()*flowers.length)];p.style.left=`${Math.random()*100}vw`;p.style.fontSize=`${12+Math.random()*12}px`;p.style.animationDuration=`${13+Math.random()*14}s`;p.style.animationDelay=`${-Math.random()*24}s`;p.style.setProperty('--drift',`${Math.random()*140-70}px`);document.body.appendChild(p);}
