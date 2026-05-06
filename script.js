// Simple interactivity for the birthday page
// - Replace image src in index.html to customize photos
// - Optional: add a music file by setting `#bg-music` src attribute

document.addEventListener('DOMContentLoaded', ()=>{
  const preloader = document.getElementById('preloader');
  setTimeout(()=>{preloader.style.opacity = 0; setTimeout(()=>preloader.remove(),600);}, 900);

  // Scroll reveal for a softer, more premium entrance effect
  const revealTargets = document.querySelectorAll(
    '.hero-content, .section, .glass-card, .timeline-item, .reason-card, .polaroid, .baby-visual'
  );

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -8% 0px' });

    revealTargets.forEach(el => revealObserver.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add('is-visible'));
  }

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lbImg = lightbox.querySelector('img');
  document.querySelectorAll('.polaroid img, .timeline-photo').forEach(img=>{
    img.addEventListener('click', ()=>{
      lbImg.src = img.src; lightbox.classList.add('active');
    });
  });
  lightbox.querySelector('.lb-close').addEventListener('click', ()=>{lightbox.classList.remove('active');});
  lightbox.addEventListener('click',(e)=>{if(e.target===lightbox)lightbox.classList.remove('active')});

  // Music toggle (user must set a valid audio src in index.html's audio tag)
  const musicToggle = document.getElementById('music-toggle');
  const bgMusic = document.getElementById('bg-music');
  const musicStatus = document.getElementById('music-status');
  let audioContext;
  let musicNodes = [];
  let musicLoopTimer;

  function stopDreamMusic(){
    if (musicLoopTimer) {
      clearInterval(musicLoopTimer);
      musicLoopTimer = undefined;
    }
    musicNodes.forEach(node => {
      try { node.stop(); } catch (_) {}
      try { node.disconnect(); } catch (_) {}
    });
    musicNodes = [];
    if (audioContext) {
      audioContext.close().catch(() => {});
      audioContext = null;
    }
    if (musicStatus) musicStatus.textContent = 'Music off';
  }

  function playDreamMusic(){
    if (bgMusic.getAttribute('src')) {
      bgMusic.play();
      return;
    }

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    audioContext = new AudioContextClass();
    audioContext.resume().catch(() => {});
    const master = audioContext.createGain();
    master.gain.value = 0.09;
    master.connect(audioContext.destination);

    const melody = [261.63, 293.66, 329.63, 392.00, 329.63, 293.66, 261.63, 196.00];
    const bass = [130.81, 146.83, 164.81, 174.61];

    const triggerChime = (startOffset = 0) => {
      melody.forEach((frequency, index) => {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        oscillator.type = 'sine';
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0.0001, audioContext.currentTime + startOffset + index * 0.35);
        gain.gain.linearRampToValueAtTime(0.8, audioContext.currentTime + startOffset + index * 0.35 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + startOffset + index * 0.35 + 0.32);
        oscillator.connect(gain);
        gain.connect(master);
        oscillator.start(audioContext.currentTime + startOffset + index * 0.35);
        oscillator.stop(audioContext.currentTime + startOffset + index * 0.35 + 0.34);
        musicNodes.push(oscillator, gain);
      });

      const bassOscillator = audioContext.createOscillator();
      const bassGain = audioContext.createGain();
      bassOscillator.type = 'triangle';
      bassOscillator.frequency.value = bass[(Math.floor(startOffset * 2) % bass.length)];
      bassGain.gain.value = 0.04;
      bassOscillator.connect(bassGain);
      bassGain.connect(master);
      bassOscillator.start(audioContext.currentTime + startOffset);
      bassOscillator.stop(audioContext.currentTime + startOffset + 1.45);
      musicNodes.push(bassOscillator, bassGain);
    };

    triggerChime(0);
    musicLoopTimer = setInterval(() => {
      if (!audioContext) return;
      triggerChime(0.1);
    }, 2200);
  }

  musicToggle.addEventListener('click', ()=>{
    if (bgMusic.getAttribute('src')) {
      if(bgMusic.paused) {
        bgMusic.play();
        musicToggle.textContent='Pause Music';
        if (musicStatus) musicStatus.textContent = 'Music playing';
      } else {
        bgMusic.pause();
        musicToggle.textContent='Play Music';
        if (musicStatus) musicStatus.textContent = 'Music paused';
      }
      return;
    }

    if (musicToggle.dataset.playing === 'true') {
      stopDreamMusic();
      musicToggle.dataset.playing = 'false';
      musicToggle.textContent = 'Play Music';
      musicToggle.setAttribute('aria-pressed', 'false');
      return;
    }

    playDreamMusic();
    musicToggle.dataset.playing = 'true';
    musicToggle.textContent = 'Pause Music';
    musicToggle.setAttribute('aria-pressed', 'true');
    if (musicStatus) musicStatus.textContent = 'Music playing';
  });

  // Confetti simple burst on load
  window.setTimeout(()=>{burstConfetti();}, 800);

  // Cursor sparkle
  const sparkleLayer = document.getElementById('sparkle-layer');
  function spawnFairies(x, y, count = 3){
    for (let index = 0; index < count; index += 1) {
      const fairy = document.createElement('div');
      fairy.className = 'fairy';
      fairy.style.left = `${x + (Math.random() * 14 - 7)}px`;
      fairy.style.top = `${y + (Math.random() * 14 - 7)}px`;
      fairy.style.setProperty('--dx', `${Math.random() * 90 - 45}px`);
      fairy.style.setProperty('--dy', `${Math.random() * -90 - 30}px`);
      fairy.style.animationDelay = `${index * 0.03}s`;
      sparkleLayer.appendChild(fairy);
      setTimeout(() => fairy.remove(), 1250);
    }
  }

  window.addEventListener('mousemove', e=>{
    const s = document.createElement('div');
    s.className = 'sparkle';
    s.style.left = (e.clientX - 6) + 'px';
    s.style.top = (e.clientY - 6) + 'px';
    sparkleLayer.appendChild(s);
    setTimeout(()=>s.remove(),600);
  });

  window.addEventListener('pointerdown', e => {
    spawnFairies(e.clientX, e.clientY, 4);
  });

  window.addEventListener('touchstart', e => {
    const touch = e.touches[0];
    if (!touch) return;
    spawnFairies(touch.clientX, touch.clientY, 5);
  }, { passive: true });

  // Small floating balloons using CSS classes could be added; simple parallax on scroll
  window.addEventListener('scroll', ()=>{
    const y = window.scrollY;
    document.querySelectorAll('.hero-bg, .clouds').forEach(el=>{el.style.transform = `translateY(${y*0.05}px)`});
  });
});

// Confetti implementation (very light)
function burstConfetti(){
  const canvas = document.getElementById('confetti-canvas');
  if(!canvas) return;
  canvas.width = window.innerWidth; canvas.height = window.innerHeight;
  const ctx = canvas.getContext('2d');
  const pieces = [];
  const colors = ['#ffd1e6','#ff9fc0','#fff1d6','#e9d9ff','#bfe6ff'];
  for(let i=0;i<80;i++){
    pieces.push({x:Math.random()*canvas.width,y:-20+Math.random()*100,vy:Math.random()*3+1, vx:(Math.random()-0.5)*3, size:Math.random()*8+4, color:colors[Math.floor(Math.random()*colors.length)], rot:Math.random()*360});
  }
  let t=0;
  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    for(const p of pieces){
      p.x += p.vx; p.y += p.vy; p.vy += 0.03; p.rot += p.vx*2;
      ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.rot*Math.PI/180);
      ctx.fillStyle = p.color; ctx.fillRect(-p.size/2,-p.size/2,p.size,p.size*0.6);
      ctx.restore();
    }
    t++; if(t<300) requestAnimationFrame(draw); else ctx.clearRect(0,0,canvas.width,canvas.height);
  }
  draw();
}

// Notes: this script is intentionally small and dependency-free for portability.
