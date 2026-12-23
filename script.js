// Menu mobile
const btnMobile = document.getElementById('btn-mobile');
const nav = document.getElementById('nav');

function toggleMenu() {
  const active = nav.classList.toggle('active');
  btnMobile.setAttribute('aria-expanded', String(active));
  btnMobile.setAttribute('aria-label', active ? 'Fechar menu' : 'Abrir menu');
}

btnMobile.addEventListener('click', toggleMenu);

// Fecha o menu ao escolher um item ou apertar Esc
nav.addEventListener('click', (event) => {
  if (event.target.closest('.menu a') && nav.classList.contains('active')) {
    toggleMenu();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('active')) {
    toggleMenu();
    btnMobile.focus();
  }
});

// Tema claro e escuro
const themeToggle = document.getElementById('theme-toggle');

function reflectTheme() {
  const isLight = document.documentElement.dataset.theme === 'light';
  themeToggle.setAttribute('aria-pressed', String(isLight));
  themeToggle.setAttribute(
    'aria-label',
    isLight ? 'Alternar para o tema escuro' : 'Alternar para o tema claro'
  );
}

themeToggle.addEventListener('click', () => {
  const next =
    document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch (e) {
    /* localStorage indisponível: o tema vale só nesta visita */
  }
  reflectTheme();
});

reflectTheme();

/* ------------------------------------------------------------------ */
/* Hero animado com GSAP + lata 3D (Three.js)                          */
/* Sem GSAP/WebGL ou com prefers-reduced-motion, a página fica         */
/* estática e legível, com a imagem original da lata.                  */
/* ------------------------------------------------------------------ */
const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

// A lata 3D expõe o estado aqui para a troca de tema girá-la.
window.__canState = null;
themeToggle.addEventListener('click', () => {
  if (window.__canState && !prefersReducedMotion) {
    window.__canState.rotY += Math.PI * 2;
  }
});

const FLAVORS = {
  original: {
    label: 'original',
    bg: ['#a80006', '#f40009', '#a80006'],
    scriptTint: '#ffffff',
    labelInk: '#ffffff',
    wave: ['#f7c8c8', '#ffffff', '#e8a3a3'],
    shoulder: 0xc40007,
    desc: 'O clássico vermelho de sempre, desde 1886. Arraste a lata para ver de todos os ângulos.',
  },
  zero: {
    label: 'zero',
    bg: ['#050505', '#171717', '#050505'],
    scriptTint: null, // mantém o vermelho original do script
    labelInk: '#ffffff',
    wave: ['#8f9296', '#f2f3f4', '#7d8085'],
    shoulder: 0x1a1a1a,
    desc: 'O mesmo sabor de sempre, zero açúcar. Arraste a lata para ver de todos os ângulos.',
  },
  baunilha: {
    label: 'baunilha',
    bg: ['#e5cfa8', '#f3e5cf', '#e5cfa8'],
    scriptTint: null,
    labelInk: '#4a2f1d',
    wave: ['#c9a877', '#f7ead2', '#b89468'],
    shoulder: 0xd9bd93,
    desc: 'Cremosa, com o toque suave da baunilha sobre o sabor clássico. Arraste a lata para girar.',
  },
};

function initCan3D() {
  const wrap = document.getElementById('can-wrap');
  const fallback = document.getElementById('can-img');
  const scriptImg = document.getElementById('script-img');
  if (!wrap || !window.THREE) return;

  function tintedScript(color) {
    if (!scriptImg || !scriptImg.complete || !scriptImg.naturalWidth) return null;
    if (!color) return scriptImg;
    const c = document.createElement('canvas');
    c.width = scriptImg.naturalWidth;
    c.height = scriptImg.naturalHeight;
    const x = c.getContext('2d');
    x.drawImage(scriptImg, 0, 0);
    x.globalCompositeOperation = 'source-in';
    x.fillStyle = color;
    x.fillRect(0, 0, c.width, c.height);
    return c;
  }

  function makeTexture(flavorKey) {
    const flavor = FLAVORS[flavorKey] || FLAVORS.zero;
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 1024;
    const x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, 1024, 0);
    g.addColorStop(0, flavor.bg[0]);
    g.addColorStop(0.5, flavor.bg[1]);
    g.addColorStop(1, flavor.bg[2]);
    x.fillStyle = g;
    x.fillRect(0, 0, 1024, 1024);

    // Duas frentes iguais: frente e verso da lata.
    [0, 512].forEach((off) => {
      // Faixa prateada ondulada
      x.save();
      x.beginPath();
      x.moveTo(off + 392, 0);
      x.bezierCurveTo(off + 330, 300, off + 452, 620, off + 392, 1024);
      x.lineTo(off + 452, 1024);
      x.bezierCurveTo(off + 512, 620, off + 390, 300, off + 452, 0);
      x.closePath();
      const sg = x.createLinearGradient(off + 330, 0, off + 512, 0);
      sg.addColorStop(0, flavor.wave[0]);
      sg.addColorStop(0.5, flavor.wave[1]);
      sg.addColorStop(1, flavor.wave[2]);
      x.fillStyle = sg;
      x.fill();
      x.restore();

      // Script Coca-Cola na vertical
      const scriptArt = tintedScript(flavor.scriptTint);
      if (scriptArt) {
        x.save();
        x.translate(off + 150, 512);
        x.rotate(-Math.PI / 2);
        x.drawImage(scriptArt, -330, -110, 660, 220);
        x.restore();
      }

      // "zero" na vertical
      x.save();
      x.translate(off + 318, 560);
      x.rotate(-Math.PI / 2);
      x.fillStyle = flavor.labelInk;
      x.font = '300 ' + (flavor.label.length > 5 ? 84 : 118) + 'px Inter, Arial, sans-serif';
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.fillText(flavor.label, 0, 0);
      x.restore();

      x.save();
      x.translate(off + 318, 150);
      x.rotate(-Math.PI / 2);
      x.fillStyle = flavor.labelInk;
      x.font = '700 30px Inter, Arial, sans-serif';
      x.textAlign = 'center';
      x.fillText('REAL TASTE', 0, 0);
      x.restore();
    });

    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 8;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  } catch (e) {
    return; // sem WebGL: fica a imagem original
  }
  renderer.setClearColor(0x000000, 0); // fundo transparente
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  function canSize() {
    const w = Math.max(240, Math.min(380, wrap.clientWidth || 360, window.innerWidth - 32));
    return { w, h: Math.round(w * 1.08) };
  }
  let { w: W, h: H } = canSize();
  renderer.setSize(W, H);
  renderer.domElement.className = 'can-canvas';
  renderer.domElement.setAttribute('role', 'img');
  renderer.domElement.setAttribute(
    'aria-label',
    'Lata de Coca-Cola em 3D. Arraste ou use as setas do teclado para girar.'
  );
  renderer.domElement.setAttribute('tabindex', '0');
  wrap.appendChild(renderer.domElement);
  if (fallback) fallback.style.display = 'none';

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, W / H, 0.1, 100);
  camera.position.set(0, 0.35, 7.6);
  camera.lookAt(0, 0, 0);

  scene.add(new THREE.AmbientLight(0xffffff, 0.95));
  const key = new THREE.DirectionalLight(0xffffff, 1.9);
  key.position.set(3, 4, 5);
  scene.add(key);
  const rim = new THREE.PointLight(0xf40009, 18, 20);
  rim.position.set(-4.5, 1.2, 3);
  scene.add(rim);
  const fill = new THREE.DirectionalLight(0xdfe8ff, 0.55);
  fill.position.set(-3, -2, 4);
  scene.add(fill);

  const can = new THREE.Group();
  const silver = new THREE.MeshStandardMaterial({
    color: 0xc9ccd1,
    metalness: 0.92,
    roughness: 0.28,
  });
  const darkMetal = new THREE.MeshStandardMaterial({
    color: 0x1a1a1a,
    metalness: 0.65,
    roughness: 0.4,
  });
  const bodyMaterial = new THREE.MeshStandardMaterial({
    map: makeTexture('zero'),
    metalness: 0.5,
    roughness: 0.34,
  });
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(1, 1, 3.05, 96, 1, true),
    bodyMaterial
  );
  can.add(body);
  const shoulder = new THREE.Mesh(
    new THREE.CylinderGeometry(0.79, 1, 0.3, 96, 1, true),
    darkMetal
  );
  shoulder.position.y = 1.675;
  can.add(shoulder);
  const topRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.79, 0.05, 20, 96),
    silver
  );
  topRim.rotation.x = Math.PI / 2;
  topRim.position.y = 1.83;
  can.add(topRim);
  const top = new THREE.Mesh(new THREE.CircleGeometry(0.79, 96), silver);
  top.rotation.x = -Math.PI / 2;
  top.position.y = 1.83;
  can.add(top);
  const tab = new THREE.Mesh(
    new THREE.TorusGeometry(0.16, 0.035, 14, 40),
    silver
  );
  tab.rotation.x = Math.PI / 2;
  tab.scale.set(1, 1.55, 1);
  tab.position.set(0, 1.87, 0.08);
  can.add(tab);
  const bottomTaper = new THREE.Mesh(
    new THREE.CylinderGeometry(1, 0.88, 0.24, 96, 1, true),
    darkMetal
  );
  bottomTaper.position.y = -1.645;
  can.add(bottomTaper);
  const bottom = new THREE.Mesh(new THREE.CircleGeometry(0.88, 96), silver);
  bottom.rotation.x = Math.PI / 2;
  bottom.position.y = -1.765;
  can.add(bottom);
  scene.add(can);

  const state = {
    rotY: -0.5,
    rotX: 0.06,
    vel: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
    lastInteract: 0,
    hoverX: 0,
    hoverY: 0,
  };
  const cur = { rotY: state.rotY, rotX: state.rotX };
  window.__canState = state;
  window.__setFlavor = (flavorKey) => {
    const flavor = FLAVORS[flavorKey];
    if (!flavor) return;
    const old = bodyMaterial.map;
    bodyMaterial.map = makeTexture(flavorKey);
    bodyMaterial.needsUpdate = true;
    if (old) old.dispose();
    darkMetal.color.setHex(flavor.shoulder);
    if (!prefersReducedMotion) state.rotY += Math.PI * 2;
  };

  if (window.gsap && !prefersReducedMotion) {
    gsap.from(state, {
      rotY: state.rotY - Math.PI * 2,
      duration: 1.5,
      ease: 'power3.out',
      delay: 0.25,
    });
  }

  const el = renderer.domElement;
  el.style.touchAction = 'none';
  el.style.cursor = 'grab';
  el.addEventListener('pointerdown', (e) => {
    state.dragging = true;
    state.vel = 0;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
    state.lastInteract = performance.now();
    el.setPointerCapture(e.pointerId);
    el.style.cursor = 'grabbing';
  });
  el.addEventListener('pointermove', (e) => {
    if (!state.dragging) return;
    const dx = e.clientX - state.lastX;
    const dy = e.clientY - state.lastY;
    state.rotY += dx * 0.014;
    state.vel = dx * 0.014;
    state.rotX = Math.max(-0.5, Math.min(0.5, state.rotX + dy * 0.005));
    state.lastX = e.clientX;
    state.lastY = e.clientY;
    state.lastInteract = performance.now();
  });
  const endDrag = () => {
    state.dragging = false;
    el.style.cursor = 'grab';
    state.lastInteract = performance.now();
  };
  el.addEventListener('keydown', (e) => {
    const step = Math.PI / 8;
    if (e.key === 'ArrowLeft') state.rotY -= step;
    else if (e.key === 'ArrowRight') state.rotY += step;
    else if (e.key === 'ArrowUp') state.rotX = Math.max(-0.5, state.rotX - 0.12);
    else if (e.key === 'ArrowDown') state.rotX = Math.min(0.5, state.rotX + 0.12);
    else return;
    e.preventDefault();
    state.vel = 0;
    state.lastInteract = performance.now();
  });
  el.addEventListener('pointerup', endDrag);
  el.addEventListener('pointercancel', endDrag);

  // Inclina seguindo o mouse no hero inteiro (só onde há mouse de verdade)
  const hero = document.querySelector('.hero, .page-hero');
  if (
    hero &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches
  ) {
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      state.hoverX = ((e.clientX - r.left) / r.width - 0.5) * 2;
      state.hoverY = ((e.clientY - r.top) / r.height - 0.5) * 2;
    });
    hero.addEventListener('pointerleave', () => {
      state.hoverX = 0;
      state.hoverY = 0;
    });
  }

  window.addEventListener('resize', () => {
    const next = canSize();
    if (next.w === W) return;
    W = next.w;
    H = next.h;
    renderer.setSize(W, H);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
  });

  const shadow = document.getElementById('can-shadow');
  const start = performance.now();
  function tick(now) {
    requestAnimationFrame(tick);
    const t = (now - start) / 1000;
    if (!state.dragging) {
      state.rotY += state.vel;
      state.vel *= 0.94; // inércia do arrasto
      if (!prefersReducedMotion && now - state.lastInteract > 2600) {
        state.rotY += 0.0042; // giro lento sozinha
      }
      state.rotX += (0.06 - state.rotX) * 0.02;
    }
    cur.rotY += (state.rotY + state.hoverX * 0.55 - cur.rotY) * 0.09;
    cur.rotX += (state.rotX + state.hoverY * 0.26 - cur.rotX) * 0.09;
    can.rotation.y = cur.rotY;
    can.rotation.x = cur.rotX;
    can.position.y = prefersReducedMotion ? 0 : Math.sin(t * 1.7) * 0.085;
    if (shadow) {
      const s = 1 - Math.sin(t * 1.7) * 0.07;
      shadow.style.transform = 'translateX(-50%) scaleX(' + s + ')';
      shadow.style.opacity = String(0.5 - Math.sin(t * 1.7) * 0.1);
    }
    renderer.render(scene, camera);
  }
  requestAnimationFrame(tick);
}

function initHeroAnimation() {
  if (!window.gsap || prefersReducedMotion) return;
  if (window.SplitText) gsap.registerPlugin(SplitText);

  let chars = '#slogan';
  if (window.SplitText) {
    const split = new SplitText('#slogan', {
      type: 'words,chars',
      wordsClass: 'word',
      charsClass: 'char',
    });
    chars = split.chars;
  }

  const tl = gsap.timeline({
    defaults: { ease: 'power3.out' },
    onComplete: startBubbles,
  });
  const step = (target, vars, position) => {
    if (document.querySelector(target)) tl.from(target, vars, position);
  };
  step('[data-anim="header"]', { y: -26, autoAlpha: 0, duration: 0.6 });
  step('#script-img:not([hidden])', { scale: 0.9, x: -46, autoAlpha: 0, duration: 1.05, ease: 'power2.out' }, '-=.35');
  step('#can-wrap', { y: 90, scale: 0.92, autoAlpha: 0, duration: 1.05, ease: 'back.out(1.2)' }, '-=.72');
  step('[data-anim="badge"]', { x: 44, autoAlpha: 0, duration: 0.55 }, '-=.55');
  tl.from(
    chars,
    {
      y: 28,
      rotationX: -55,
      autoAlpha: 0,
      duration: 0.62,
      stagger: 0.017,
      ease: 'expo.out',
    },
    '-=.32'
  );
  step('[data-anim="sub"]', { y: 18, autoAlpha: 0, duration: 0.5 }, '-=.3');
  step('[data-anim="cta"]', { y: 18, autoAlpha: 0, duration: 0.5 }, '-=.32');

  // Parallax do mouse: script e lata em profundidades diferentes
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const sx = gsap.quickTo('#script-img', 'x', {
      duration: 0.9,
      ease: 'power3',
    });
    const sy = gsap.quickTo('#script-img', 'y', {
      duration: 0.9,
      ease: 'power3',
    });
    const cx = gsap.quickTo('#can-wrap', 'x', {
      duration: 0.7,
      ease: 'power3',
    });
    const heroEl = document.querySelector('.hero');
    if (heroEl) heroEl.addEventListener('pointermove', (e) => {
      const nx = gsap.utils.clamp(
        -1,
        1,
        gsap.utils.mapRange(0, window.innerWidth, -1, 1, e.clientX)
      );
      const ny = gsap.utils.clamp(
        -1,
        1,
        gsap.utils.mapRange(0, window.innerHeight, -1, 1, e.clientY)
      );
      sx(nx * -22);
      sy(ny * -12);
      cx(nx * 14);
    });
  }
}

function startBubbles() {
  const box = document.getElementById('bubbles');
  if (!box || !window.gsap) return;
  for (let i = 0; i < 16; i++) {
    const b = document.createElement('span');
    const size = gsap.utils.random(6, 20, 1);
    b.className = 'bubble';
    b.style.width = b.style.height = size + 'px';
    b.style.left = gsap.utils.random(24, 68) + '%';
    box.appendChild(b);
    gsap.fromTo(
      b,
      { y: 0, autoAlpha: 0 },
      {
        y: gsap.utils.random(-560, -400),
        x: gsap.utils.random(-36, 36),
        autoAlpha: 0.85,
        duration: gsap.utils.random(3.4, 6.2),
        delay: gsap.utils.random(0, 4),
        repeat: -1,
        ease: 'sine.out',
      }
    );
  }
}

initCan3D();
initHeroAnimation();


/* ------------------------------------------------------------------ */
/* Páginas internas: sabores, reveals no scroll, contato e bolhas 3D   */
/* ------------------------------------------------------------------ */
function initFlavorPicker() {
  const buttons = document.querySelectorAll('.flavor-btn');
  if (!buttons.length) return;
  const desc = document.getElementById('flavor-desc');

  function select(key, focus) {
    buttons.forEach((btn) => {
      const active = btn.dataset.flavor === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
      if (active && focus) btn.focus();
    });
    if (desc && FLAVORS[key]) desc.textContent = FLAVORS[key].desc;
    if (window.__setFlavor) window.__setFlavor(key);
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => select(btn.dataset.flavor, false));
  });

  const fromHash = window.location.hash.replace('#', '');
  if (FLAVORS[fromHash] && fromHash !== 'zero') {
    // Espera a lata 3D nascer para trocar a roupa dela.
    setTimeout(() => select(fromHash, false), 350);
  }
}

function initReveals() {
  if (!window.gsap || !window.ScrollTrigger || prefersReducedMotion) return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.utils.toArray('[data-reveal]').forEach((el) => {
    gsap.from(el, {
      y: 36,
      autoAlpha: 0,
      duration: 0.7,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%' },
    });
  });
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const success = document.getElementById('form-success');

  function check(id, valid) {
    const field = document.getElementById('field-' + id);
    const error = document.getElementById('error-' + id);
    field.setAttribute('aria-invalid', String(!valid));
    if (error) error.hidden = valid;
    return valid;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('field-name').value.trim();
    const email = document.getElementById('field-email').value.trim();
    const message = document.getElementById('field-message').value.trim();
    const okName = check('name', name.length > 1);
    const okEmail = check('email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
    const okMessage = check('message', message.length > 2);
    if (!okName || !okEmail || !okMessage) {
      success.hidden = true;
      form.querySelector('[aria-invalid="true"]').focus();
      return;
    }
    success.textContent =
      'Valeu, ' + name.split(' ')[0] + '! Sua mensagem foi registrada aqui na tela. Como este é um projeto de estudo, nada foi enviado para um servidor.';
    success.hidden = false;
    form.reset();
  });
}

function initBubbles3D() {
  const canvas = document.getElementById('bubbles-3d');
  if (!canvas || !window.THREE || prefersReducedMotion) return;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  } catch (e) {
    return;
  }
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
  camera.position.z = 9;

  const count = 260;
  const positions = new Float32Array(count * 3);
  const speeds = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 18;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
    speeds[i] = 0.15 + Math.random() * 0.5;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({
    color: 0xf40009,
    size: 0.09,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  });
  const points = new THREE.Points(geometry, material);
  scene.add(points);

  function resize() {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  const start = performance.now();
  let last = start;
  function tick(now) {
    requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const pos = geometry.attributes.position.array;
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 1] += speeds[i] * dt;
      pos[i * 3] += Math.sin(now / 900 + i) * 0.0016;
      if (pos[i * 3 + 1] > 6.5) pos[i * 3 + 1] = -6.5;
    }
    geometry.attributes.position.needsUpdate = true;
    renderer.render(scene, camera);
  }
  requestAnimationFrame(tick);
}

initFlavorPicker();
initReveals();
initContactForm();
initBubbles3D();
