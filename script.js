/* ============================================
   YASH PATEL — DEVELOPER PORTFOLIO
   Interactions & Animations
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Preloader ---------- */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader.classList.add('hidden'), 900);
  });
  // fallback in case load already fired
  setTimeout(() => preloader && preloader.classList.add('hidden'), 2200);

  /* ---------- Custom cursor ---------- */
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorRing = document.querySelector('.cursor-ring');
  if (cursorDot && cursorRing && !reduceMotion && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;
    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX; mouseY = e.clientY;
      cursorDot.style.left = mouseX + 'px';
      cursorDot.style.top = mouseY + 'px';
    });
    function animateRing() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursorRing.style.left = ringX + 'px';
      cursorRing.style.top = ringY + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    document.querySelectorAll('a, button, .chip, .project-card').forEach(el => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('active'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('active'));
    });
  } else if (cursorDot && cursorRing) {
    cursorDot.style.display = 'none';
    cursorRing.style.display = 'none';
  }

  /* ---------- Navbar scroll state ---------- */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  });

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  const navCta = document.querySelector('.nav-cta');
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('mobile-open');
    navCta.classList.toggle('mobile-open');
    navToggle.classList.toggle('open');
  });
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('mobile-open');
      navCta.classList.remove('mobile-open');
    });
  });

  /* ---------- Active link on scroll ---------- */
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 120 && rect.bottom >= 120) current = sec.id;
    });
    navAnchors.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  });

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

  /* ---------- Hero terminal typing sequence ---------- */
  const termBody = document.getElementById('termBody');
  const termSequence = [
    { type: 'prompt', text: 'yash@dev:~$ whoami' },
    { type: 'out', text: 'Yash Patel — Full-Stack Developer & Freelance Engineer' },
    { type: 'prompt', text: 'yash@dev:~$ cat skills.txt' },
    { type: 'out', text: 'React · Node.js · Python · Flutter · MySQL · MongoDB' },
    { type: 'prompt', text: 'yash@dev:~$ ./status' },
    { type: 'out', text: 'Available for freelance projects ✓' },
  ];

  function typeLine(el, text, speed, done) {
    let i = 0;
    const cursorSpan = '<span class="typed-cursor"></span>';
    function step() {
      el.innerHTML = text.slice(0, i) + cursorSpan;
      i++;
      if (i <= text.length) {
        setTimeout(step, speed);
      } else {
        el.innerHTML = text;
        done && done();
      }
    }
    step();
  }

  function runTerminal(index) {
    if (!termBody || index >= termSequence.length) return;
    const item = termSequence[index];
    const line = document.createElement('div');
    line.className = 'line';
    termBody.appendChild(line);

    if (item.type === 'prompt') {
      const span = document.createElement('span');
      span.className = 'prompt';
      line.appendChild(span);
      typeLine(span, item.text, reduceMotion ? 0 : 26, () => {
        setTimeout(() => runTerminal(index + 1), 250);
      });
    } else {
      const span = document.createElement('span');
      span.className = 'out';
      line.appendChild(span);
      span.textContent = item.text;
      setTimeout(() => runTerminal(index + 1), 550);
    }
  }
  runTerminal(0);

  /* ---------- Hero role typewriter loop ---------- */
  const roleEl = document.getElementById('roleText');
  const roles = [
    'Full-Stack Developer',
    'Freelance Software Engineer',
    'React · Node.js · Python',
    'Flutter App Builder'
  ];
  let roleIdx = 0;

  function typeRole() {
    if (reduceMotion) { roleEl.textContent = roles[0]; return; }
    const word = roles[roleIdx];
    let charIdx = 0;
    roleEl.textContent = '';
    const typing = setInterval(() => {
      roleEl.textContent = word.slice(0, charIdx);
      charIdx++;
      if (charIdx > word.length) {
        clearInterval(typing);
        setTimeout(eraseRole, 1800);
      }
    }, 55);
  }
  function eraseRole() {
    const word = roles[roleIdx];
    let charIdx = word.length;
    const erasing = setInterval(() => {
      roleEl.textContent = word.slice(0, charIdx);
      charIdx--;
      if (charIdx < 0) {
        clearInterval(erasing);
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(typeRole, 300);
      }
    }, 32);
  }
  typeRole();

  /* ---------- Counter animation ---------- */
  const counters = document.querySelectorAll('[data-count]');
  const counterIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 40));
        const tick = () => {
          current += step;
          if (current >= target) { el.textContent = target; }
          else { el.textContent = current; requestAnimationFrame(tick); }
        };
        tick();
        counterIO.unobserve(el);
      }
    });
  }, { threshold: 0.4 });
  counters.forEach(c => counterIO.observe(c));

  /* ---------- Project card tilt ---------- */
  if (!reduceMotion && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotateX = ((y / rect.height) - 0.5) * -6;
        const rotateY = ((x / rect.width) - 0.5) * 6;
        card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0)';
      });
    });
  }

  /* ---------- Copy email/contact buttons ---------- */
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const value = btn.dataset.copy;
      navigator.clipboard.writeText(value).then(() => {
        const original = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => btn.textContent = original, 1600);
      });
    });
  });

  /* ---------- Contact form (static demo) ---------- */
  const form = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      if (!name) return;
      formStatus.textContent = `> message queued — I'll reply at ${form.email.value || 'your inbox'} soon.`;
      form.reset();
      setTimeout(() => formStatus.textContent = '', 5000);
    });
  }

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});
