// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const navbar = document.querySelector('.navbar');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
  });
});

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Handle skill progress bars
      if (entry.target.classList.contains('skill-progress')) {
        const progress = entry.target.getAttribute('data-progress');
        entry.target.style.width = '0';
        
        // Small delay to ensure the initial width is set to 0 before animating
        setTimeout(() => {
          entry.target.style.transition = 'width 1.5s cubic-bezier(0.4, 0, 0.2, 1)';
          entry.target.style.width = progress + '%';
          
          // Add a subtle glow effect when animation completes
          entry.target.addEventListener('transitionend', function glowEffect() {
            entry.target.style.boxShadow = `0 0 15px ${getComputedStyle(document.documentElement).getPropertyValue('--accent-color')}`;
            setTimeout(() => {
              entry.target.style.boxShadow = 'none';
            }, 300);
            entry.target.removeEventListener('transitionend', glowEffect);
          });
        }, 50);
      }

      // Handle other animated elements
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      
      // Unobserve after animation completes
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

const animatedElements = document.querySelectorAll('.timeline-item, .project-card, .course-card, .skill-category');
animatedElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// Initialize skill bars with 0 width and add transition properties
const skillBars = document.querySelectorAll('.skill-progress');
skillBars.forEach(bar => {
  bar.style.width = '0';
  bar.style.transition = 'none';
  bar.style.borderRadius = '4px';
  bar.style.height = '100%';
  bar.style.display = 'flex';
  bar.style.alignItems = 'center';
  bar.style.justifyContent = 'flex-end';
  bar.style.paddingRight = '8px';
  bar.style.fontSize = '12px';
  bar.style.fontWeight = '600';
  bar.style.color = 'white';
  
  // Add percentage text inside the progress bar
  const percentage = bar.getAttribute('data-progress') + '%';
  bar.textContent = percentage;
  
  // Add gradient background
  bar.style.background = 'linear-gradient(90deg, var(--primary-color), var(--accent-color))';
  
  observer.observe(bar);
});

// Handle all internal anchor links with smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const target = document.querySelector(targetId);
    if (target) {
      const headerOffset = 80; // Height of your fixed header
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });

      // Update URL without adding to history
      history.pushState(null, null, targetId);
    }
  });
});
});
