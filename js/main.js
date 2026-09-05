/**
 * Main Application Logic for NGUYỄN Mạnh Quyết Portfolio
 * Lightweight, zero-dependency, works directly on Google Chrome (file:// or http://)
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  initHeroTabs();
  initProjects();
  initModal();
  initContactActions();
  initStage3DCanvas();
});

/* --------------------------------------------------------------------------
   1. Theme Management (Light by default, Dark mode toggle with localStorage)
   -------------------------------------------------------------------------- */
function initTheme() {
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const savedTheme = localStorage.getItem('mq_theme') || 'light';

  document.documentElement.setAttribute('data-theme', savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('mq_theme', newTheme);
    });
  }
}

/* --------------------------------------------------------------------------
   2. Navigation & Mobile Menu
   -------------------------------------------------------------------------- */
function initNavigation() {
  const mobileToggleBtn = document.getElementById('mobileToggleBtn');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  // Mobile menu toggle
  if (mobileToggleBtn && navMenu) {
    mobileToggleBtn.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });

    // Close menu when link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
      });
    });
  }

  // Active section indicator on scroll
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      const sectionId = section.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });
}

/* --------------------------------------------------------------------------
   3. Hero Window Tabs Switching
   -------------------------------------------------------------------------- */
function initHeroTabs() {
  const tabs = document.querySelectorAll('.dev-window .window-tab');
  const panes = document.querySelectorAll('.dev-window .tab-pane');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetTab = tab.getAttribute('data-tab');

      tabs.forEach(t => t.classList.remove('active'));
      panes.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      const activePane = document.getElementById(`tab-${targetTab}`);
      if (activePane) activePane.classList.add('active');
    });
  });
}

/* --------------------------------------------------------------------------
   4. Projects Rendering & Category Filtering
   -------------------------------------------------------------------------- */
function initProjects() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'grid';
          setTimeout(() => { card.style.opacity = '1'; }, 20);
        } else {
          card.style.opacity = '0';
          card.style.display = 'none';
        }
      });
    });
  });

  // Attach click listener for "Xem chi tiết →" buttons
  const viewDetailBtns = document.querySelectorAll('[data-project-id]');
  viewDetailBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projectId = btn.getAttribute('data-project-id');
      openProjectModal(projectId);
    });
  });
}

/* --------------------------------------------------------------------------
   5. Project Detail Modal
   -------------------------------------------------------------------------- */
let activeModalBackdrop = null;

function initModal() {
  activeModalBackdrop = document.getElementById('projectModal');
  const closeBtn = document.getElementById('modalCloseBtn');

  if (closeBtn && activeModalBackdrop) {
    closeBtn.addEventListener('click', closeModal);
    activeModalBackdrop.addEventListener('click', (e) => {
      if (e.target === activeModalBackdrop) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

function openProjectModal(projectId) {
  if (!PORTFOLIO_DATA || !PORTFOLIO_DATA.projects) return;

  const project = PORTFOLIO_DATA.projects.find(p => p.id === projectId);
  if (!project) return;

  const titleEl = document.getElementById('modalTitle');
  const subtitleEl = document.getElementById('modalSubtitle');
  const bodyEl = document.getElementById('modalBody');
  const noteEl = document.getElementById('modalSourceNote');

  if (titleEl) titleEl.textContent = project.name;
  if (subtitleEl) subtitleEl.textContent = `${project.role} (${project.period})`;
  if (noteEl) noteEl.textContent = project.details.sourceNote || '';

  // Build Modal Content
  let tagsHtml = project.tags.map(t => `<span class="badge mono">${t}</span>`).join(' ');

  let respHtml = project.details.responsibilities.map(r => `<li>${r}</li>`).join('');

  let challengesHtml = project.details.challenges.map(c => `
    <div class="challenge-item">
      <div class="challenge-title">⚠️ Thách thức: ${c.title}</div>
      <div class="challenge-sol">💡 Giải pháp: ${c.solution}</div>
    </div>
  `).join('');

  let resultsHtml = project.details.results.map(res => `<li>${res}</li>`).join('');

  bodyEl.innerHTML = `
    <div class="modal-section">
      <div class="modal-section-title">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
        Tổng quan dự án
      </div>
      <p>${project.details.overview}</p>
      <div style="margin-top: 0.5rem; display: flex; flex-wrap: wrap; gap: 0.4rem;">${tagsHtml}</div>
    </div>

    <div class="modal-section">
      <div class="modal-section-title">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
        Trách nhiệm & Đóng góp chính
      </div>
      <ul class="modal-list">${respHtml}</ul>
    </div>

    <div class="modal-section">
      <div class="modal-section-title">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
        Thách thức kỹ thuật & Giải pháp
      </div>
      <div>${challengesHtml}</div>
    </div>

    <div class="modal-section">
      <div class="modal-section-title">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        Kết quả đạt được
      </div>
      <ul class="modal-list">${resultsHtml}</ul>
    </div>
  `;

  if (activeModalBackdrop) {
    activeModalBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal() {
  if (activeModalBackdrop) {
    activeModalBackdrop.classList.remove('active');
    document.body.style.overflow = '';
  }
}

/* --------------------------------------------------------------------------
   6. Contact Actions & Toast Notifications
   -------------------------------------------------------------------------- */
function initContactActions() {
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const copyPhoneBtn = document.getElementById('copyPhoneBtn');

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      copyToClipboard('manhquyet.vtby@email.com', 'Đã sao chép Email vào bộ nhớ đệm!');
    });
  }

  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener('click', () => {
      copyToClipboard('0862140010', 'Đã sao chép Số điện thoại vào bộ nhớ đệm!');
    });
  }
}

function copyToClipboard(text, successMessage) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(successMessage);
    }).catch(() => {
      fallbackCopy(text, successMessage);
    });
  } else {
    fallbackCopy(text, successMessage);
  }
}

function fallbackCopy(text, successMessage) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand('copy');
    showToast(successMessage);
  } catch (err) {
    showToast('Vui lòng sao chép thủ công: ' + text);
  }
  document.body.removeChild(textarea);
}

function showToast(message) {
  let toastContainer = document.getElementById('toastContainer');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toastContainer';
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.className = 'toast toast-success';
  toast.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
    <span>${message}</span>
  `;

  toastContainer.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 10);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/* --------------------------------------------------------------------------
   7. Interactive 3D Stage Canvas (Simulating OpenGL / Phong Lighting)
   -------------------------------------------------------------------------- */
function initStage3DCanvas() {
  const canvas = document.getElementById('stageCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let animationFrameId;
  let angleY = 0.4;
  let angleX = 0.35;
  let isDragging = false;
  let lastMouseX = 0;
  let lastMouseY = 0;

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * (window.devicePixelRatio || 1);
    canvas.height = rect.height * (window.devicePixelRatio || 1);
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Mouse interaction for rotating stage view
  canvas.addEventListener('mousedown', (e) => {
    isDragging = true;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const deltaX = e.clientX - lastMouseX;
    const deltaY = e.clientY - lastMouseY;
    angleY += deltaX * 0.008;
    angleX = Math.max(0.1, Math.min(1.2, angleX + deltaY * 0.008));
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
  });

  window.addEventListener('mouseup', () => { isDragging = false; });

  // 3D Math Helper: Project (x, y, z) into 2D Screen
  function project(x, y, z, width, height) {
    // Rotation Y
    const cosY = Math.cos(angleY);
    const sinY = Math.sin(angleY);
    const rx1 = x * cosY + z * sinY;
    const rz1 = -x * sinY + z * cosY;

    // Rotation X
    const cosX = Math.cos(angleX);
    const sinX = Math.sin(angleX);
    const ry2 = y * cosX - rz1 * sinX;
    const rz2 = y * sinX + rz1 * cosX;

    // Perspective projection
    const fov = 340;
    const distance = 420;
    const depth = distance + rz2;

    if (depth <= 10) return null;

    const scale = fov / depth;
    return {
      x: width / 2 + rx1 * scale,
      y: height / 2 + ry2 * scale,
      scale: scale,
      depth: depth
    };
  }

  let time = 0;
  function render() {
    time += 0.02;
    if (!isDragging) {
      angleY += 0.004; // Auto slow rotation
    }

    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);

    // Deep Stage Background
    ctx.fillStyle = '#050811';
    ctx.fillRect(0, 0, w, h);

    // Draw 3D Grid Floor
    ctx.lineWidth = 1;
    const gridSize = 180;
    const step = 30;

    ctx.strokeStyle = 'rgba(30, 58, 138, 0.25)';
    for (let x = -gridSize; x <= gridSize; x += step) {
      const p1 = project(x, 60, -gridSize, w, h);
      const p2 = project(x, 60, gridSize, w, h);
      if (p1 && p2) {
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }
    }

    for (let z = -gridSize; z <= gridSize; z += step) {
      const p1 = project(-gridSize, 60, z, w, h);
      const p2 = project(gridSize, 60, z, w, h);
      if (p1 && p2) {
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }
    }

    // Draw Main Stage Platform (Octagonal / Rectangular)
    const stageWidth = 90;
    const stageDepth = 80;
    const stageTopY = 45;
    const stageBottomY = 60;

    const cornersTop = [
      project(-stageWidth, stageTopY, -stageDepth, w, h),
      project(stageWidth, stageTopY, -stageDepth, w, h),
      project(stageWidth, stageTopY, stageDepth, w, h),
      project(-stageWidth, stageTopY, stageDepth, w, h)
    ];

    const cornersBottom = [
      project(-stageWidth, stageBottomY, -stageDepth, w, h),
      project(stageWidth, stageBottomY, -stageDepth, w, h),
      project(stageWidth, stageBottomY, stageDepth, w, h),
      project(-stageWidth, stageBottomY, stageDepth, w, h)
    ];

    // Stage Top Surface
    if (cornersTop.every(p => p !== null)) {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.95)';
      ctx.beginPath();
      ctx.moveTo(cornersTop[0].x, cornersTop[0].y);
      for (let i = 1; i < 4; i++) ctx.lineTo(cornersTop[i].x, cornersTop[i].y);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // Spotlights (4 dynamic spotlights casting onto stage)
    const lights = [
      { color: 'rgba(56, 189, 248, ', speed: 1.2, offset: 0, x: -100, z: -80 },
      { color: 'rgba(168, 85, 247, ', speed: 1.5, offset: 1.5, x: 100, z: -80 },
      { color: 'rgba(16, 185, 129, ', speed: 1.0, offset: 3.0, x: 0, z: -100 },
      { color: 'rgba(245, 158, 11, ', speed: 1.8, offset: 4.5, x: 0, z: 90 }
    ];

    lights.forEach((light) => {
      // Spotlight fixture in sky
      const fixtureY = -120;
      const fixP = project(light.x, fixtureY, light.z, w, h);

      // Target on stage (swaying in a circle/lissajous curve)
      const targetX = Math.sin(time * light.speed + light.offset) * 55;
      const targetZ = Math.cos(time * light.speed + light.offset) * 45;
      const tgtP = project(targetX, stageTopY, targetZ, w, h);

      if (fixP && tgtP) {
        // Draw light cone
        const radius = 28 * tgtP.scale;
        const grad = ctx.createRadialGradient(tgtP.x, tgtP.y, 2, tgtP.x, tgtP.y, radius);
        grad.addColorStop(0, light.color + '0.65)');
        grad.addColorStop(0.6, light.color + '0.2)');
        grad.addColorStop(1, light.color + '0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(tgtP.x, tgtP.y, radius, radius * 0.45, 0, 0, Math.PI * 2);
        ctx.fill();

        // Light beam ray
        const beamGrad = ctx.createLinearGradient(fixP.x, fixP.y, tgtP.x, tgtP.y);
        beamGrad.addColorStop(0, light.color + '0.45)');
        beamGrad.addColorStop(1, light.color + '0.05)');

        ctx.fillStyle = beamGrad;
        ctx.beginPath();
        ctx.moveTo(fixP.x, fixP.y);
        ctx.lineTo(tgtP.x - radius * 0.7, tgtP.y);
        ctx.lineTo(tgtP.x + radius * 0.7, tgtP.y);
        ctx.closePath();
        ctx.fill();

        // Fixture light bulb
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(fixP.x, fixP.y, 3 * fixP.scale, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    animationFrameId = requestAnimationFrame(render);
  }

  animationFrameId = requestAnimationFrame(render);
}
