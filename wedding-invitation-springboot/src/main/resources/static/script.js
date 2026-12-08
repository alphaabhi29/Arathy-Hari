const video=document.getElementById('bgVideo');
const soundToggle=document.getElementById('soundToggle');
const soundLabel=document.getElementById('soundLabel');
soundToggle.addEventListener('click',async()=>{video.muted=!video.muted;if(!video.muted){try{await video.play();}catch(e){video.muted=true;}}soundLabel.textContent=video.muted?'SOUND OFF':'SOUND ON';soundToggle.setAttribute('aria-label',video.muted?'Turn video sound on':'Mute video');});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add('visible');}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
// Keep the background video independent from page scrolling.
video.addEventListener('ended',()=>{video.currentTime=0;video.play().catch(()=>{});});
