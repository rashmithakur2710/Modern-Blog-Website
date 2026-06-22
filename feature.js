// ============================================
// AI World Blog - Feature JavaScript
// ============================================

// Newsletter Subscription Handler
function initNewsletterForm() {
  const form = document.getElementById('newsletter');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = form.querySelector('input[type="email"]').value;
    const button = form.querySelector('button');
    const originalText = button.textContent;

    // Simple validation
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      button.textContent = '✗ Invalid email';
      setTimeout(() => {
        button.textContent = originalText;
      }, 2000);
      return;
    }

    // Simulate subscription
    button.textContent = 'Subscribing...';
    button.disabled = true;

    // Simulate API call
    setTimeout(() => {
      button.textContent = '✓ Subscribed!';
      form.querySelector('input[type="email"]').value = '';
      
      setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
      }, 2500);
    }, 1200);
  });
}

// Active Navigation Highlighting
function updateActiveNav() {
  const nav = document.querySelectorAll('.main-nav a:not(.btn)');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      
      if (window.pageYOffset >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });

    nav.forEach((link) => {
      link.style.color = '';
      if (link.getAttribute('href') === `#${current}`) {
        link.style.color = 'var(--accent)';
      }
    });
  });
}

// Smooth Scroll Enhancement
function enhanceSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      
      // Skip if it's the brand link or already handled
      if (href === '#home' || href === '#') {
        return;
      }

      e.preventDefault();
      const target = document.querySelector(href);
      
      if (target) {
        const headerHeight = document.querySelector('.site-header').clientHeight;
        const targetTop = target.offsetTop - headerHeight - 20;
        
        window.scrollTo({
          top: targetTop,
          behavior: 'smooth'
        });
      }
    });
  });
}

// Scroll Animation - Fade In Elements
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.card, .insight-card, .glass-card, .feature-list li').forEach((el) => {
    el.style.opacity = '0';
    observer.observe(el);
  });
}

// Add animation styles dynamically
function injectAnimations() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes pulse {
      0%, 100% {
        opacity: 1;
      }
      50% {
        opacity: 0.7;
      }
    }

    .btn {
      position: relative;
      overflow: hidden;
    }

    .btn::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      width: 0;
      height: 0;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.3);
      transform: translate(-50%, -50%);
      pointer-events: none;
    }

    .btn:hover::before {
      animation: ripple 0.6s ease-out;
    }

    @keyframes ripple {
      to {
        width: 300px;
        height: 300px;
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
}

// Header Scroll Effect
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  let lastScrollTop = 0;

  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > 100) {
      header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
    } else {
      header.style.boxShadow = 'none';
    }

    lastScrollTop = scrollTop;
  });
}

// Read More Links - Add Dynamic Behavior
function initReadMoreLinks() {
  document.querySelectorAll('.read-more').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      
      const card = link.closest('.card, .insight-card');
      if (card) {
        const title = card.querySelector('h3').textContent;
        showArticlePreview(title);
      }
    });
  });
}

// Article Preview Modal
function showArticlePreview(title) {
  const modal = document.createElement('div');
  modal.className = 'article-modal';
  modal.innerHTML = `
    <div class="modal-overlay"></div>
    <div class="modal-content glass-card">
      <button class="modal-close" aria-label="Close article preview">×</button>
      <h2>${title}</h2>
      <p>This AI World article explores important developments and insights in artificial intelligence and emerging technologies.</p>
      <p>Full article content would be loaded here. This is a preview feature showing the article framework.</p>
      <button class="btn btn-primary" onclick="this.closest('.article-modal').remove()">Read Full Article</button>
    </div>
  `;

  const style = document.createElement('style');
  style.textContent = `
    .article-modal {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 1000;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .modal-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.8);
      cursor: pointer;
    }

    .modal-content {
      position: relative;
      width: 90%;
      max-width: 600px;
      max-height: 80vh;
      overflow-y: auto;
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 28px;
      padding: 2.5rem;
      background: rgba(15, 22, 50, 0.95);
      box-shadow: 0 40px 120px rgba(0, 0, 0, 0.6);
      animation: slideIn 0.3s ease-out;
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateY(-20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .modal-close {
      position: absolute;
      top: 1.5rem;
      right: 1.5rem;
      width: 2.5rem;
      height: 2.5rem;
      border: none;
      background: rgba(255, 255, 255, 0.1);
      color: #fff;
      font-size: 1.8rem;
      cursor: pointer;
      border-radius: 50%;
      transition: background 0.25s ease;
    }

    .modal-close:hover {
      background: rgba(255, 255, 255, 0.15);
    }

    .modal-content h2 {
      margin: 0 0 1rem;
      font-size: 1.8rem;
      color: #fff;
    }

    .modal-content p {
      color: var(--muted);
      margin-bottom: 1.2rem;
    }

    .modal-content .btn {
      margin-top: 1.5rem;
    }
  `;

  document.head.appendChild(style);
  document.body.appendChild(modal);

  modal.querySelector('.modal-overlay').addEventListener('click', () => {
    modal.remove();
  });

  modal.querySelector('.modal-close').addEventListener('click', () => {
    modal.remove();
  });

  // Close modal with Escape key
  const closeOnEscape = (e) => {
    if (e.key === 'Escape') {
      modal.remove();
      document.removeEventListener('keydown', closeOnEscape);
    }
  };
  document.addEventListener('keydown', closeOnEscape);
}

// Dark Mode Toggle (Optional - already dark, but can switch themes)
function initThemeToggle() {
  // User preference - stored in localStorage
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
}

// Initialize All Features on Page Load
function initializeFeatures() {
  // Inject animations
  injectAnimations();

  // Initialize features
  initNewsletterForm();
  updateActiveNav();
  enhanceSmoothScroll();
  initScrollAnimations();
  initHeaderScroll();
  initReadMoreLinks();
  initThemeToggle();

  // Log initialization
  console.log('✓ AI World Blog features initialized');
}

// Run when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeFeatures);
} else {
  initializeFeatures();
}

// Performance Monitoring (Optional)
if (typeof PerformanceObserver !== 'undefined') {
  try {
    const perfObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        console.log(`${entry.name}: ${Math.round(entry.duration)}ms`);
      }
    });
    perfObserver.observe({ entryTypes: ['navigation', 'paint'] });
  } catch (e) {
    // Silently fail if not supported
  }
}
