/* Shared by every dish page: brand theme for the Tailwind CDN + page behaviour. */

tailwind.config = {
  theme: {
    extend: {
      colors: {
        'brand-dark': '#160c07',
        'brand-darker': '#0e0804',
        'brand-cream': '#faf6f0',
        'brand-cream2': '#f2ead8',
        'brand-gold': '#c2a278',
        'brand-gold2': '#d4b896',
        'brand-gold3': '#a07850',
        'brand-burgundy': '#531611',
      },
      fontFamily: {
        cairo: ['Cairo', 'sans-serif'],
        amiri: ['Amiri', 'serif'],
        reem: ['Reem Kufi', 'sans-serif'],
      },
      boxShadow: {
        'gold-lg': '0 0 60px rgba(194, 162, 120, 0.3)',
        'card': '0 8px 40px rgba(22, 12, 7, 0.12)',
      },
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {

  /* Navbar background on scroll */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  /* Mobile menu */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    const icon = mobileMenuBtn.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-xmark');
  });

  /* Video: swap the poster for the real player on click.
     Pages with no footage yet have no #main-video, so this stays inert. */
  const videoContainer = document.getElementById('video-container');
  const mainVideo = document.getElementById('main-video');
  const placeholder = document.getElementById('video-placeholder');
  const playBtn = document.getElementById('play-btn');

  if (videoContainer && mainVideo && placeholder) {
    let started = false;

    const start = () => {
      if (started) return;
      started = true;

      placeholder.style.opacity = '0';
      setTimeout(() => {
        placeholder.style.display = 'none';
        mainVideo.classList.remove('hidden');
        mainVideo.controls = true;
        // play() rejects if the browser blocks it; leave the controls up rather than failing silently
        const p = mainVideo.play();
        if (p) p.catch(() => { });
      }, 300);
    };

    videoContainer.addEventListener('click', start);

    if (playBtn) {
      playBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        start();
      });

      playBtn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          start();
        }
      });
    }
  }
});
