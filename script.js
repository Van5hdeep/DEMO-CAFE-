document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     A. SMOOTH HEADER TRANSFORMATION ON SCROLL
     ========================================================================== */
  const header = document.getElementById('main-header');
  
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Execute on initial load


  /* ==========================================================================
     B. RESPONSIVE MOBILE NAVIGATION SLIDEOUT
     ========================================================================== */
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileDropdown = document.getElementById('mobile-dropdown-menu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  const toggleMenu = () => {
    hamburgerBtn.classList.toggle('active');
    mobileDropdown.classList.toggle('active');
  };

  const closeMenu = () => {
    hamburgerBtn.classList.remove('active');
    mobileDropdown.classList.remove('active');
  };

  hamburgerBtn.addEventListener('click', toggleMenu);

  // Close hamburger dropdown when an anchor link is clicked
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      setTimeout(closeMenu, 150);
    });
  });

  // Close drawer if clicked outside bounds
  window.addEventListener('click', (e) => {
    if (mobileDropdown.classList.contains('active') && 
        !mobileDropdown.contains(e.target) && 
        !hamburgerBtn.contains(e.target)) {
      closeMenu();
    }
  });


  /* ==========================================================================
     C. HTML5 CANVAS "AROMA" PARTICLES SYSTEM
     ========================================================================== */
  const canvas = document.getElementById('aroma-canvas');
  const ctx = canvas.getContext('2d');
  
  let particlesArray = [];
  const numberOfParticles = 35;

  const resizeCanvas = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    
    // Scale for high resolution displays (retina screens)
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
  };

  window.addEventListener('resize', () => {
    resizeCanvas();
    initParticles();
  });
  resizeCanvas(); // Set dimensions on load

  class Particle {
    constructor() {
      const rect = canvas.getBoundingClientRect();
      this.w = rect.width;
      this.h = rect.height;
      
      this.reset();
      // Spawn particles randomly along the Y-axis initially to distribute them on startup
      this.y = Math.random() * this.h;
    }

    reset() {
      const rect = canvas.getBoundingClientRect();
      this.w = rect.width;
      this.h = rect.height;
      
      this.x = Math.random() * this.w;
      this.y = this.h + Math.random() * 80; // Spawn below canvas bottom edge
      this.radius = 1.2 + Math.random() * 2.5; // Fine organic particle sizes
      this.maxRadius = this.radius * (2 + Math.random() * 1.5);
      this.speedY = 0.35 + Math.random() * 0.75; // Ambient thermal rise velocity
      this.alpha = 0.08 + Math.random() * 0.28; // Muted subtle opacity
      this.maxAlpha = this.alpha;
      
      // Horizontal wave movement using Math.sin simulating subtle air drafts
      this.sineOffset = Math.random() * Math.PI * 2;
      this.sineSpeed = 0.008 + Math.random() * 0.012;
      this.sineAmplitude = 0.4 + Math.random() * 0.8;
    }

    update() {
      this.y -= this.speedY; // Ascent
      
      // Horizontal drift
      this.sineOffset += this.sineSpeed;
      this.x += Math.sin(this.sineOffset) * this.sineAmplitude;
      
      // Slowly expand in diameter as particle ascends
      if (this.radius < this.maxRadius) {
        this.radius += 0.006;
      }

      // Linear fade out as particles reach top 35% of the hero container
      const topThreshold = this.h * 0.35;
      if (this.y < topThreshold) {
        const factor = Math.max(0, this.y / topThreshold);
        this.alpha = this.maxAlpha * factor;
      }

      // Reset when particle leaves screen or becomes completely invisible
      if (this.y < -10 || this.alpha <= 0.005) {
        this.reset();
      }
    }

    draw() {
      ctx.beginPath();
      // Render steam particle with a soft radial color blend for high-end realism
      const gradient = ctx.createRadialGradient(
        this.x, this.y, 0,
        this.x, this.y, this.radius
      );
      gradient.addColorStop(0, `rgba(230, 198, 135, ${this.alpha})`);
      gradient.addColorStop(0.5, `rgba(243, 236, 227, ${this.alpha * 0.5})`);
      gradient.addColorStop(1, `rgba(243, 236, 227, 0)`);
      
      ctx.fillStyle = gradient;
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const initParticles = () => {
    particlesArray = [];
    for (let i = 0; i < numberOfParticles; i++) {
      particlesArray.push(new Particle());
    }
  };

  const animateParticles = () => {
    const rect = canvas.getBoundingClientRect();
    ctx.clearRect(0, 0, rect.width, rect.height);
    
    particlesArray.forEach(particle => {
      particle.update();
      particle.draw();
    });
    
    requestAnimationFrame(animateParticles);
  };

  initParticles();
  animateParticles();


  /* ==========================================================================
     D. RESERVATION FORM INTERCEPTION & SUCCESS MODAL
     ========================================================================== */
  const subscriptionForm = document.getElementById('subscription-form');
  const successModal = document.getElementById('success-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const userEmailInput = document.getElementById('user-email');

  subscriptionForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Stop standard form page reload

    const emailVal = userEmailInput.value.trim();
    
    // Log details to developer console in a premium design
    console.log(`%c[The Velvet Grind Seating Reservation]%c Secured table for candidate: ${emailVal}`, 'color: #D4AF37; font-weight: bold;', 'color: #181311;');
    
    // Present custom modern victory overlay
    successModal.classList.add('active');
    
    // Fire a parallel native browser alert as required:
    // "displays an elegant browser alert saying 'Thank you for connecting with us.'"
    setTimeout(() => {
      alert("Thank you for connecting with us.");
    }, 100);
  });

  // Modal dismissal actions
  modalCloseBtn.addEventListener('click', () => {
    successModal.classList.remove('active');
    subscriptionForm.reset();
  });

  successModal.addEventListener('click', (e) => {
    if (e.target === successModal) {
      successModal.classList.remove('active');
      subscriptionForm.reset();
    }
  });
  
});
