// 1. Animated Constellation / Code-Node Canvas Background
(() => {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const mouse = { x: null, y: null };
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const nodeCount = Math.min(65, Math.floor((width * height) / 22000));
  const nodes = Array.from({ length: nodeCount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.45,
    vy: (Math.random() - 0.5) * 0.45,
    r: Math.random() * 1.8 + 1
  }));

  function draw() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;

      if (a.x < 0 || a.x > width) a.vx *= -1;
      if (a.y < 0 || a.y > height) a.vy *= -1;

      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 229, 163, 0.55)';
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 135) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dist / 135) * 0.16})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      if (mouse.x !== null) {
        const mdx = a.x - mouse.x;
        const mdy = a.y - mouse.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < 160) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(0, 229, 163, ${(1 - mdist / 160) * 0.25})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

// 2. Typing Role Animation
(() => {
  const target = document.getElementById('typed-role');
  if (!target) return;

  const phrases = [
    'Full Stack & Forward Deployed Engineer',
    'AI-Accelerated Delivery (.NET, Angular, PostgreSQL)',
    'Android & Hardware-Accelerated Video',
    'Adversarial AI & Transformer Visualization'
  ];

  let phraseIdx = 0;
  let charIdx = 0;
  let deleting = false;

  function tick() {
    const current = phrases[phraseIdx];
    target.textContent = current.slice(0, charIdx);

    if (!deleting && charIdx < current.length) {
      charIdx++;
      setTimeout(tick, 52);
    } else if (!deleting && charIdx === current.length) {
      deleting = true;
      setTimeout(tick, 1800);
    } else if (deleting && charIdx > 0) {
      charIdx--;
      setTimeout(tick, 28);
    } else {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      setTimeout(tick, 350);
    }
  }
  tick();
})();

// 3. Scroll Reveal Observer
(() => {
  const items = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  items.forEach((el) => observer.observe(el));
})();

// 4. Card Mouse-Follow Glow & Subtle 3D Tilt
(() => {
  const cards = document.querySelectorAll('[data-tilt]');
  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);

      const rotateX = ((y / rect.height) - 0.5) * -5;
      const rotateY = ((x / rect.width) - 0.5) * 5;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

// 5. Project Category Filtering
(() => {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      cards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });
})();

// 6. Interactive Terminal
(() => {
  const form = document.getElementById('terminal-form');
  const input = document.getElementById('terminal-input');
  const output = document.getElementById('terminal-output');
  const quickBtns = document.querySelectorAll('.quick-cmd');
  if (!form || !input || !output) return;

  const responses = {
    help: 'Commands: <span class="term-cmd">whoami</span>, <span class="term-cmd">experience</span>, <span class="term-cmd">projects</span>, <span class="term-cmd">stack</span>, <span class="term-cmd">contact</span>, <span class="term-cmd">clear</span>',
    whoami: '<span class="term-accent">Mayank Rawat (@mayankprg)</span> — Full Stack & Forward Deployed Engineer (.NET, Angular, PostgreSQL) & BCA graduate (Manipal University Jaipur, Sep 2026). Combines stakeholder-driven delivery with AI-native engineering.',
    experience: '<span class="term-accent">Full Stack Developer @ Sri Datta Group InfoTech (2025–Present)</span> — Enterprise software for Hindustan Aeronautics Limited (HAL): Suggestion Management & multi-level approvals, Policy-Based Auth, Time Estimation, Booking/Clocking, Awards, Patents, and Lookup Master.',
    projects: 'Highlighted builds: <span class="term-accent">CamerPC</span> (Kotlin), <span class="term-accent">Adversarial AI Minimax</span> (Python), <span class="term-accent">Traffic Sign Classifier</span> (CNN), <span class="term-accent">Auctions & Mail</span> (Django/Docker).',
    stack: 'Frontend: Angular, TypeScript, HTML5/CSS3 | Backend: ASP.NET Core, C#, EF Core, Python, Kotlin | DB: PostgreSQL, SQL | AI Tooling: Antigravity/Gemini, GitHub Copilot, ChatGPT Codex, Claude.',
    contact: 'Email: <span class="term-cmd">mayankrawatprg@gmail.com</span> · GitHub: <span class="term-cmd">https://github.com/mayankprg</span> · X: <span class="term-cmd">https://x.com/mayankrawatprg</span>'
  };

  function runCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      output.innerHTML = '';
      return;
    }

    const promptLine = document.createElement('div');
    promptLine.className = 'term-line';
    promptLine.innerHTML = `<span class="term-accent">mayankprg@dev:~$</span> ${cmd.replace(/</g, '&lt;')}`;
    output.appendChild(promptLine);

    const replyLine = document.createElement('div');
    replyLine.className = 'term-line term-muted';
    replyLine.innerHTML = responses[cmd] || `Command not found: ${cmd.replace(/</g, '&lt;')}. Try <span class="term-cmd">help</span>.`;
    output.appendChild(replyLine);

    output.scrollTop = output.scrollHeight;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    runCommand(input.value);
    input.value = '';
  });

  quickBtns.forEach((btn) => {
    btn.addEventListener('click', () => runCommand(btn.dataset.cmd || ''));
  });
})();
