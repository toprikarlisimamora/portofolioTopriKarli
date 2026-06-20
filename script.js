// Tahun otomatis di footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Inisialisasi AOS
  AOS.init({ duration: 800, once: true });

  // Efek mengetik (Typed.js)
  new Typed('#typed', {
    strings: ['Mahasiswa Teknik Informatika', 'Pemrogram Pemula', 'Calon Software Developer', 'Pecinta Teknologi'],
    typeSpeed: 60,
    backSpeed: 35,
    backDelay: 1500,
    loop: true
  });

  // Navbar: highlight link aktif saat scroll
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      const top = window.scrollY;
      const offset = sec.offsetTop - 120;
      const height = sec.offsetHeight;
      if (top >= offset && top < offset + height) {
        current = sec.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });

    // Tombol back to top
    const backToTop = document.getElementById('backToTop');
    if (window.scrollY > 400) {
      backToTop.style.display = 'flex';
    } else {
      backToTop.style.display = 'none';
    }
  });

  document.getElementById('backToTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Animasi progress bar skill saat terlihat di viewport
  const progressBars = document.querySelectorAll('.progress-bar');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.getAttribute('data-width');
        bar.style.width = width + '%';
      }
    });
  }, { threshold: 0.4 });
  progressBars.forEach(bar => skillObserver.observe(bar));

  // Tutup menu navbar mobile otomatis setelah klik link
  document.querySelectorAll('#navMenu .nav-link').forEach(link => {
    link.addEventListener('click', () => {
      const navMenu = document.getElementById('navMenu');
      if (navMenu.classList.contains('show')) {
        new bootstrap.Collapse(navMenu).hide();
      }
    });
  });

  // Particle background sederhana di canvas
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  function resizeCanvas(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  let particles = [];
  const particleCount = 60;
  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 1,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4
    });
  }

  function animateParticles(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 212, 255, 0.5)';
      ctx.fill();
    });
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  // ===== Lightbox Foto Sertifikat (Fullscreen) =====
  function openLightbox(src) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    lightboxImg.src = src;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox(e) {
    // Tutup hanya jika klik di luar gambar (background/tombol close)
    if (e.target.id === 'lightbox' || e.target.classList.contains('lightbox-close')) {
      const lightbox = document.getElementById('lightbox');
      lightbox.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  }

  // Tutup lightbox dengan tombol Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.getElementById('lightbox').classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  });
