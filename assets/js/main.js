(() => {
  'use strict';

  const $ = (sel, el = document) => el.querySelector(sel);
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  // Celular ou tela estreita: parede mais leve (menos rabiscos, menos ícones flutuando)
  const lite = !finePointer || window.innerWidth < 760;
  // Versão dos arquivos (?v=commit, posta pelo deploy) para os scripts carregados depois
  const VERSION = (document.currentScript && document.currentScript.src.split('?v=')[1]) || '';
  const ICON_NAMES = Object.keys(window.ICONS);
  const NEON = ['#ff3d7f', '#2de2ff', '#8bff5a', '#ffd23f', '#ff8a3d', '#a77bff'];
  const WORDS = ['PRESS START', '1UP', 'GAME OVER', 'HI-SCORE', 'LEVEL UP', '+100', 'READY?', 'COMBO x3',
    'INSERT COIN', 'WIN!', 'GG', 'BOSS', 'XP', 'NEW RECORD', 'CONTINUE? 9', 'PLAYER 2', 'PAUSE'];

  /* ---------- Biblioteca de ícones ---------- */
  $('#icon-defs').innerHTML = ICON_NAMES.map((name) =>
    `<symbol id="i-${name}" viewBox="0 0 64 64" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${window.ICONS[name]}</symbol>`
  ).join('');

  /* Gerador pseudoaleatório com semente: a parede sai igual a cada visita */
  function seeded(seed) {
    return () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const pick = (r, list) => list[Math.floor(r() * list.length)];
  const n1 = (v) => Math.round(v * 10) / 10;

  /* ---------- Vitrine ---------- */
  // Botões, abas, tooltip e toast são componentes Sakuga VFX (assets/vendor/sakuga-vfx)
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  function renderWindows() {
    const list = $('#windows');
    list.innerHTML = window.GAMES.map((g, i) => {
      const screen = g.image
        ? `<img src="${g.image}${VERSION ? `?v=${VERSION}` : ''}" alt="" loading="lazy" width="640" height="360">`
        : (window.COVERS[g.id] || '');
      const action = g.url
        ? `<sakuga-button class="play" data-url="${esc(g.url)}">Jogar</sakuga-button>`
        : `<sakuga-button class="play" variant="secondary" data-soon="${esc(g.title)}">Em breve</sakuga-button>`;
      return `
        <li class="win${g.placeholder ? ' win--next' : ''}" data-cat="${g.cat}" style="--accent:${g.accent};--tilt:${g.tilt}deg;--i:${i}">
          <article class="win__frame" aria-labelledby="g-${g.id}">
            <div class="win__bar">
              <span class="win__file">${g.file}</span>
              <span class="win__ctrls" aria-hidden="true"><i></i><i></i><i></i></span>
            </div>
            <div class="win__screen">${screen}<span class="win__status">${g.status}</span></div>
            <div class="win__body">
              <h3 id="g-${g.id}">${g.title}</h3>
              <p>${g.blurb}</p>
              <ul class="win__tags" aria-label="Etiquetas">${g.tags.map((t) => `<li>${t}</li>`).join('')}</ul>
              ${action}
            </div>
          </article>
        </li>`;
    }).join('');
  }

  function renderMenu() {
    $('#menu-list').innerHTML = window.GAMES.filter((g) => g.genre).map((g) =>
      `<li><span class="board__name">${g.title}</span><span class="board__dots" aria-hidden="true"></span><span class="board__genre">${g.genre}</span></li>`
    ).join('');
  }

  renderWindows();
  renderMenu();
  $('#year').textContent = new Date().getFullYear();

  // Espera a reação do botão aparecer antes de sair da página ou rolar
  const afterImpact = (fn) => setTimeout(fn, reduceMotion ? 0 : 420);
  const toast = $('#aviso');

  $('#windows').addEventListener('click', (e) => {
    const btn = e.target.closest('sakuga-button');
    if (!btn) return;
    if (btn.dataset.url) {
      afterImpact(() => { window.location.href = btn.dataset.url; });
    } else if (btn.dataset.soon) {
      // cabe em ~12 letras: o toast tem uma linha só
      loadExtras();
      customElements.whenDefined('sakuga-toast').then(() => toast.show('Tá no forno!'));
    }
  });

  $('#cta').addEventListener('click', () => {
    afterImpact(() => $('#vitrine').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }));
  });

  /* Abas: filtram as janelas por gênero; "Todos" mostra também a janela do próximo jogo */
  const panel = $('#painel');
  $('#filtro').addEventListener('change', (e) => {
    const { value, label } = e.detail;
    panel.setAttribute('aria-label', value === 'todos' ? 'Todos os jogos' : `Jogos de ${label}`);
    panel.querySelectorAll('.win').forEach((w) => {
      w.hidden = value !== 'todos' && w.dataset.cat !== value;
    });
  });

  /* Abas, tooltip e aviso só carregam quando a vitrine se aproxima (ou com o navegador ocioso):
     a primeira tela no celular precisa só do letreiro e do botão */
  let extrasLoaded = false;
  function loadExtras() {
    if (extrasLoaded) return;
    extrasLoaded = true;
    ['tabs', 'tooltip', 'toast'].forEach((name) => {
      const sc = document.createElement('script');
      sc.src = `assets/vendor/sakuga-vfx/${name}.js${VERSION ? `?v=${VERSION}` : ''}`;
      sc.async = false; // mantém a ordem: o primeiro arquivo define o núcleo compartilhado
      document.body.appendChild(sc);
    });
  }
  if ('IntersectionObserver' in window) {
    const near = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { near.disconnect(); loadExtras(); }
    }, { rootMargin: '600px 0px' });
    near.observe($('#vitrine'));
  }
  const whenIdle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1500));
  window.addEventListener('load', () => whenIdle(loadExtras, { timeout: 4000 }));

  /* Janelas entram em cascata quando aparecem na tela */
  const wins = document.querySelectorAll('.win');
  if (!reduceMotion && 'IntersectionObserver' in window) {
    wins.forEach((w) => w.classList.add('is-pending'));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    wins.forEach((w) => io.observe(w));
  }

  /* ---------- A parede em camadas ---------- */
  // s: fração da rolagem que a camada acompanha; a: deslocamento máximo com o mouse (px)
  const DEPTH = {
    mural: { s: 0.22, a: 14, seed: 7 },
    mid: { s: 0.45, a: 36, seed: 11 },
    near: { s: 0.8, a: 78, seed: 23 }
  };
  const layers = [...document.querySelectorAll('[data-depth]')].map((el) => ({
    el, name: el.dataset.depth, ...DEPTH[el.dataset.depth], w: 0, h: 0, builtW: 0, builtH: 0
  }));

  function buildMural(L) {
    const r = seeded(L.seed);
    const cell = lite ? 100 : 104;
    const cols = Math.ceil(L.w / cell);
    const rows = Math.ceil(L.h / cell);
    let out = '';
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const cx = x * cell;
        const cy = y * cell;
        const roll = r();
        if (roll < 0.8) {
          const size = cell * (0.44 + r() * 0.3);
          const px = n1(cx + r() * (cell - size));
          const py = n1(cy + r() * (cell - size));
          const rot = n1((r() - 0.5) * 56);
          const tint = r() < 0.16 ? ` class="c${Math.floor(r() * 5)}"` : '';
          out += `<use href="#i-${pick(r, ICON_NAMES)}" x="${px}" y="${py}" width="${n1(size)}" height="${n1(size)}" transform="rotate(${rot} ${n1(px + size / 2)} ${n1(py + size / 2)})"${tint}/>`;
        } else if (roll < 0.92) {
          const pixel = r() < 0.6;
          const fs = pixel ? 9 + Math.floor(r() * 4) : 22 + Math.floor(r() * 10);
          const px = n1(cx + r() * cell * 0.3);
          const py = n1(cy + cell * (0.35 + r() * 0.4));
          const rot = n1((r() - 0.5) * 30);
          out += `<text x="${px}" y="${py}" font-size="${fs}" transform="rotate(${rot} ${px} ${py})"${pixel ? '' : ' class="v"'}>${pick(r, WORDS)}</text>`;
        }
        // Rabiscos miúdos que preenchem os vãos, como num mural pintado à mão
        const fillers = roll >= 0.92 ? (lite ? 2 : 3) : (r() < (lite ? 0.35 : 0.6) ? 1 : 0);
        for (let k = 0; k < fillers; k++) {
          const fx = n1(cx + 6 + r() * (cell - 12));
          const fy = n1(cy + 6 + r() * (cell - 12));
          const kind = r();
          if (kind < 0.3) out += `<path class="f" d="M${fx - 4} ${fy}h8M${fx} ${fy - 4}v8"/>`;
          else if (kind < 0.55) out += `<circle class="d" cx="${fx}" cy="${fy}" r="${n1(1.2 + r() * 1.4)}"/>`;
          else if (kind < 0.8) out += `<path class="f" d="M${fx - 10} ${fy}q2.5-5 5 0t5 0t5 0t5 0"/>`;
          else out += `<path class="f" d="M${fx} ${fy - 5}l1.6 3.4 3.4 1.6-3.4 1.6-1.6 3.4-1.6-3.4-3.4-1.6 3.4-1.6z"/>`;
        }
      }
    }
    const svg = L.el.firstElementChild;
    svg.setAttribute('width', L.w);
    svg.setAttribute('height', L.h);
    svg.setAttribute('viewBox', `0 0 ${L.w} ${L.h}`);
    svg.innerHTML = out;
  }

  function buildFloats(L) {
    const r = seeded(L.seed);
    const near = L.name === 'near';
    const count = lite
      ? Math.max(near ? 2 : 6, Math.round(L.h / (near ? 900 : 260)))
      : Math.max(near ? 3 : 8, Math.round(L.h / (near ? 520 : 165)));
    const margin = Math.max(near ? 120 : 150, (L.w - 1120) / 2);
    const colors = [...NEON].sort(() => r() - 0.5);
    let html = '';
    for (let i = 0; i < count; i++) {
      const size = near ? 150 + r() * 110 : 54 + r() * 58;
      const left = r() < 0.5;
      let x;
      if (near) {
        x = left ? -size * 0.4 + r() * margin * 0.35 : L.w - size * 0.6 - r() * margin * 0.35;
      } else if (r() < 0.8) {
        x = left ? r() * (margin - size * 0.5) : L.w - size - r() * (margin - size * 0.5);
      } else {
        x = r() * (L.w - size);
      }
      const y = ((i + r()) / count) * L.h - size / 2;
      const style = [
        `left:${n1(x)}px`, `top:${n1(y)}px`, `width:${n1(size)}px`, `height:${n1(size)}px`,
        `color:${colors[i % colors.length]}`, `--r:${n1((r() - 0.5) * 40)}deg`,
        `--dur:${n1(4 + r() * 4)}s`, `--delay:${n1(-r() * 6)}s`
      ].join(';');
      html += `<div class="float" style="${style}"><svg viewBox="0 0 64 64"><use href="#i-${pick(r, ICON_NAMES)}"/></svg></div>`;
    }
    L.el.innerHTML = html;
  }

  function layout() {
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
    layers.forEach((L) => {
      const s = reduceMotion ? 0 : L.s;
      const a = reduceMotion || !finePointer ? 0 : L.a;
      const pad = a + 24;
      L.w = Math.ceil(vw + pad * 2);
      L.h = Math.ceil(vh + pad * 2 + maxScroll * s);
      L.el.style.left = `${-pad}px`;
      L.el.style.top = `${-pad}px`;
      L.el.style.width = `${L.w}px`;
      L.el.style.height = `${L.h}px`;
      // Só redesenha se a largura mudou bastante ou se a camada cresceu além do que já foi desenhado
      // Desenha com 20% de folga na altura: no celular a barra de endereço some ao rolar e muda
      // a altura da janela; sem folga a parede seria redesenhada no meio da rolagem
      if (Math.abs(L.w - L.builtW) > 80 || L.h > L.builtH) {
        const h = L.h;
        L.h = Math.ceil(h * 1.2);
        if (L.name === 'mural') buildMural(L); else buildFloats(L);
        L.builtW = L.w;
        L.builtH = L.h;
        L.h = h;
      }
    });
  }

  /* ---------- Parallax ---------- */
  const root = document.documentElement;
  let tx = 0, ty = 0, px = 0, py = 0, running = false;

  function frame() {
    px += (tx - px) * 0.08;
    py += (ty - py) * 0.08;
    const sy = window.scrollY;
    for (const L of layers) {
      const a = finePointer ? L.a : 0;
      L.el.style.transform = `translate3d(${(-px * a).toFixed(2)}px, ${(-py * a - sy * L.s).toFixed(2)}px, 0)`;
    }
    if (finePointer) {
      root.style.setProperty('--mx', `${(50 + px * 100).toFixed(1)}%`);
      root.style.setProperty('--my', `${(50 + py * 100).toFixed(1)}%`);
    }
    if (Math.abs(tx - px) > 0.0005 || Math.abs(ty - py) > 0.0005) {
      requestAnimationFrame(frame);
    } else {
      running = false;
    }
  }
  function kick() {
    if (!running) {
      running = true;
      requestAnimationFrame(frame);
    }
  }

  // A parede é decoração: monta depois do primeiro desenho da página, para não atrasar o letreiro
  const afterPaint = (fn) => requestAnimationFrame(() => setTimeout(fn, 0));
  afterPaint(() => { layout(); kick(); });
  if (!reduceMotion) {
    window.addEventListener('scroll', kick, { passive: true });
    if (finePointer) {
      window.addEventListener('pointermove', (e) => {
        tx = e.clientX / window.innerWidth - 0.5;
        ty = e.clientY / window.innerHeight - 0.5;
        kick();
      }, { passive: true });
      document.addEventListener('pointerleave', () => { tx = 0; ty = 0; kick(); });
    }
  }

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { layout(); kick(); }, 150);
  });
  // As fontes mudam a altura da página quando carregam
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { layout(); kick(); });
})();
