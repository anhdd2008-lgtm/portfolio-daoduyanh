/* ============================================================
   ĐÀO DUY ANH · VINTAGE SCRAPBOOK PORTFOLIO INTERACTIONS
   ============================================================ */

(function () {
  'use strict';

  const DATA = window.PORTFOLIO_DATA;
  let lang = 'vi';
  let activeView = 'gioi-thieu';
  let openProjectIds = new Set([1]);
  let pledgedPrinciples = loadJSON('dda_pledged_principles', []);
  let selectedStamp = 'flower';
  let customPostcards = loadJSON('dda_postcards_v1', null);
  let lightboxState = { projectId: null, index: 0, zoomed: false };
  let pdfState = { zoomed: false, totalPages: 0, renderToken: 0 };
  let pdfjsLibPromise = null;
  let sfxEnabled = true;
  let projectsOpenedOnce = false;

  const STAMP_ASSETS = {
    flower: 'assets/flowers.png',
    compass: 'assets/compass.jpg',
    butterfly: 'assets/butterfly.png',
    moon: 'assets/moon.png'
  };

  /* -------------------- HELPERS -------------------- */
  function loadJSON(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch { return fallback; }
  }
  function saveJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  }
  function getDeep(obj, path) {
    return path.split('.').reduce((acc, k) => (acc ? acc[k] : undefined), obj);
  }
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  let toastTimer;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2300);
  }

  /* -------------------- WEB AUDIO SYNTH (CASSETTE + SFX) -------------------- */
  let audioCtx = null;
  let ambientPlaying = false;
  let noiseNode = null;
  let noiseGain = null;
  let musicTimer = null;

  function ensureAudio() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playSfx(type) {
    if (!sfxEnabled) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (type === 'stamp') {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(145, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.11);
      g.gain.setValueAtTime(0.18, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.connect(g).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.15);
    } else if (type === 'paper') {
      const len = ctx.sampleRate * 0.08;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1800;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.06, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      src.connect(filter).connect(g).connect(ctx.destination);
      src.start(now);
    } else if (type === 'chime') {
      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.06);
        g.gain.setValueAtTime(0.001, now + idx * 0.06);
        g.gain.linearRampToValueAtTime(0.045, now + idx * 0.06 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0008, now + idx * 0.06 + 0.7);
        osc.connect(g).connect(ctx.destination);
        osc.start(now + idx * 0.06);
        osc.stop(now + idx * 0.06 + 0.75);
      });
    }
  }

  function startAmbientCassette() {
    const ctx = ensureAudio();
    if (!ctx) return;
    stopAmbientCassette();
    ambientPlaying = true;

    // Gentle vinyl/parchment crackle loop
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      d[i] = (Math.random() * 2 - 1) * 0.016 + (Math.random() > 0.9988 ? (Math.random() - 0.5) * 0.35 : 0);
    }
    noiseNode = ctx.createBufferSource();
    noiseNode.buffer = buf;
    noiseNode.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1400;
    noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.38;
    noiseNode.connect(filter).connect(noiseGain).connect(ctx.destination);
    noiseNode.start();

    // Soft nostalgic music-box arpeggio (warm F major / D minor progression)
    const chords = [
      [261.63, 329.63, 392.00, 493.88],
      [220.00, 261.63, 329.63, 392.00],
      [174.61, 220.00, 261.63, 329.63],
      [196.00, 246.94, 293.66, 392.00]
    ];
    let step = 0;
    const playNote = () => {
      if (!ambientPlaying || !audioCtx) return;
      const chord = chords[Math.floor(step / 4) % chords.length];
      const freq = chord[step % chord.length];
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(0.0005, now);
      g.gain.linearRampToValueAtTime(0.028, now + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0006, now + 1.5);
      osc.connect(g).connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 1.55);
      step++;
    };
    playNote();
    musicTimer = setInterval(playNote, 680);
    updateCassetteUI();
  }

  function stopAmbientCassette() {
    ambientPlaying = false;
    if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
    if (noiseNode) { try { noiseNode.stop(); } catch {} noiseNode = null; }
    updateCassetteUI();
  }

  function updateCassetteUI() {
    const widget = document.getElementById('cassette-widget');
    const playBtn = document.getElementById('cas-play-btn');
    const sfxBtn = document.getElementById('cas-sfx-btn');
    const sub = document.getElementById('cas-sub');
    const t = DATA.ui[lang].cassette;
    if (!widget) return;
    widget.classList.toggle('playing', ambientPlaying);
    playBtn.classList.toggle('playing', ambientPlaying);
    playBtn.textContent = ambientPlaying ? t.pause : t.play;
    sfxBtn.classList.toggle('active', sfxEnabled);
    sfxBtn.textContent = sfxEnabled ? t.sfxOn : t.sfxOff;
    sub.textContent = ambientPlaying ? t.subOn : t.subOff;
  }

  /* -------------------- ORNATE SVG FLOURISH INJECTION -------------------- */
  function injectFlourishes() {
    const cornerPath = `
      <path d="M6 74 V26 Q6 6 26 6 H74" fill="none" stroke="currentColor" stroke-width="1.6" />
      <path d="M12 58 V28 Q12 12 28 12 H58" fill="none" stroke="currentColor" stroke-width="1" opacity="0.7" />
      <path d="M6 34 Q20 34 22 20 Q24 6 38 6" fill="none" stroke="currentColor" stroke-width="1.2" />
      <circle cx="19" cy="19" r="3" fill="currentColor" opacity="0.75" />
      <circle cx="44" cy="12" r="1.8" fill="currentColor" />
      <circle cx="12" cy="44" r="1.8" fill="currentColor" />
      <path d="M26 26 Q34 22 36 30 Q28 34 26 26 Z" fill="currentColor" opacity="0.55" />
    `;
    document.querySelectorAll('.corner-flourish').forEach(svg => { svg.innerHTML = cornerPath; });

    const bannerPath = `
      <line x1="2" y1="13" x2="90" y2="13" stroke="currentColor" stroke-width="1.2" />
      <path d="M90 13 Q98 3 108 13 Q98 23 90 13 Z" fill="none" stroke="currentColor" stroke-width="1.2" />
      <circle cx="101" cy="13" r="2.2" fill="currentColor" />
      <path d="M22 13 Q30 6 38 13 Q30 20 22 13 Z" fill="currentColor" opacity="0.35" />
      <circle cx="62" cy="13" r="1.8" fill="currentColor" opacity="0.7" />
    `;
    document.querySelectorAll('.banner-ornament').forEach(svg => { svg.innerHTML = bannerPath; });
  }

  /* -------------------- ICON HELPERS -------------------- */
  function getAboutIcon(name) {
    const icons = {
      circuit: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 1v5M15 1v5M9 18v5M15 18v5M1 9h5M1 15h5M18 9h5M18 15h5"/></svg>',
      quill: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/></svg>',
      compass: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
      folder: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>'
    };
    return icons[name] || icons.quill;
  }

  /* -------------------- RENDERING -------------------- */
  function applyI18nText() {
    const t = DATA.ui[lang];
    document.title = t.pageTitle;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const val = getDeep(t, el.getAttribute('data-i18n'));
      if (typeof val === 'string') el.textContent = val;
    });

    const replayBtn = document.getElementById('replay-envelope-btn');
    if (replayBtn) {
      replayBtn.title = t.replaySeal;
      replayBtn.setAttribute('aria-label', t.replaySeal);
    }

    const nameIn = document.getElementById('pc-name');
    const msgIn = document.getElementById('pc-msg');
    if (nameIn) nameIn.placeholder = t.chapter4.namePlaceholder;
    if (msgIn) msgIn.placeholder = t.chapter4.msgPlaceholder;

    const pdfLink = document.getElementById('hero-pdf-link');
    if (pdfLink) pdfLink.href = DATA.links.portfolioPdf;

    // Language toggle buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
  }

  function renderHeroAndMarquee() {
    const t = DATA.ui[lang];
    const chipsEl = document.getElementById('hero-chips');
    if (chipsEl) {
      chipsEl.innerHTML = t.hero.chips.map(c => `<span class="hero-chip">${escapeHtml(c)}</span>`).join('');
    }
    const marqueeEl = document.getElementById('marquee-track');
    if (marqueeEl) {
      const items = [...t.marquee, ...t.marquee, ...t.marquee, ...t.marquee];
      marqueeEl.innerHTML = items.map(m => `<span class="marquee-item">${escapeHtml(m)}</span>`).join('');
    }
  }

  function renderAbout() {
    const t = DATA.ui[lang].chapter1;
    const grid = document.getElementById('about-grid');
    if (!grid) return;
    grid.innerHTML = t.cards.map((card, i) => `
      <article class="scrap-card tilt-card reveal-on-scroll revealed">
        <span class="washi-tape ${i % 2 === 0 ? 'tape-center' : 'tape-tr'}" aria-hidden="true"></span>
        ${i === 0 ? '<span class="paperclip" aria-hidden="true"></span>' : ''}
        <div class="scrap-card-head">
          <span class="scrap-icon">${getAboutIcon(card.icon)}</span>
          <h3>${escapeHtml(card.title)}</h3>
        </div>
        <ul>
          ${card.items.map(it => `<li>${escapeHtml(it)}</li>`).join('')}
        </ul>
      </article>
    `).join('');
    attachTiltListeners();
  }

  function renderProjectJumpChips() {
    const t = DATA.ui[lang].chapter2;
    const wrap = document.getElementById('project-jump-chips');
    if (!wrap) return;
    wrap.innerHTML = DATA.projects.map(p => {
      const isActive = openProjectIds.has(p.id);
      return `<button type="button" class="jump-chip ${isActive ? 'active' : ''}" data-jump="${p.id}" role="tab" aria-selected="${isActive}">${escapeHtml(t.chipPrefix)}${p.id}</button>`;
    }).join('');
    wrap.querySelectorAll('.jump-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.jump);
        openProjectIds.add(id);
        renderProjects();
        playSfx('paper');
        const card = document.getElementById(`project-card-${id}`);
        if (card) {
          card.scrollIntoView({ behavior: 'smooth', block: 'start' });
          const stamp = card.querySelector('.done-stamp');
          if (stamp) triggerRestamp(stamp);
        }
      });
    });
  }

  function triggerRestamp(stampEl) {
    stampEl.classList.remove('restamp');
    void stampEl.offsetWidth;
    stampEl.classList.add('restamp');
    playSfx('stamp');
  }

  function renderProjects() {
    const t = DATA.ui[lang].chapter2;
    const list = document.getElementById('projects-list');
    if (!list) return;

    renderProjectJumpChips();

    list.innerHTML = DATA.projects.map(p => {
      const d = p[lang];
      const isOpen = openProjectIds.has(p.id);

      const scoreHtml = p.scoreRows ? `
        <div class="score-box">
          <div class="score-head">
            <strong>${escapeHtml(t.scoreTitle)}</strong>
            <div class="score-badges">${t.scoreBadges.map(b => `<span>${escapeHtml(b)}</span>`).join('')}</div>
          </div>
          <div class="score-table-wrap">
            <table class="score-table">
              <thead>
                <tr>${t.scoreHeaders.map(h => `<th>${escapeHtml(h)}</th>`).join('')}</tr>
              </thead>
              <tbody>
                ${p.scoreRows.map(r => `
                  <tr>
                    <td>${escapeHtml(r[lang])}</td>
                    <td>${escapeHtml(r.basic)}</td>
                    <td>${escapeHtml(r.imp)}</td>
                    <td><strong>${escapeHtml(r.adv)}</strong></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          <div class="ink-bars">
            ${p.scoreRows.map(r => `
              <div class="ink-bar-row">
                <span>${escapeHtml(r[lang].split('·')[0].trim())} (${t.scoreHeaders[3]})</span>
                <div class="ink-bar-track"><div class="ink-bar-fill" data-width="${(r.advAvg / 5) * 100}%"></div></div>
                <strong>${r.advAvg.toFixed(1)}/5</strong>
              </div>
            `).join('')}
          </div>
          <p class="score-note">${escapeHtml(t.scoreNote)}</p>
        </div>
      ` : '';

      const principlesHtml = p.principles ? `
        <div class="principles-box">
          <div class="principles-head">
            <strong>${escapeHtml(t.principlesTitle)}</strong>
            <span class="principles-counter" id="principles-counter">${pledgedPrinciples.length} / 7 ${escapeHtml(t.principlesDone)}</span>
          </div>
          <div class="principles-grid">
            ${p.principles[lang].map((pr, idx) => {
              const checked = pledgedPrinciples.includes(idx);
              return `
                <button type="button" class="principle-chip ${checked ? 'checked' : ''}" data-principle="${idx}">
                  <span>${escapeHtml(pr)}</span>
                  <span class="pledge-seal">✓</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      ` : '';

      return `
        <article class="project-card ${isOpen ? 'open' : ''}" id="project-card-${p.id}" style="--accent:${p.accent}">
          <span class="washi-tape tape-tl" aria-hidden="true"></span>
          <button type="button" class="project-header" data-toggle="${p.id}" aria-expanded="${isOpen}">
            <span class="project-num">${p.id}</span>
            <div class="project-meta">
              <h3>${escapeHtml(d.title)}</h3>
              <span class="project-sub">${escapeHtml(d.sub)}</span>
              <span class="project-collapsed-hint">${escapeHtml(t.collapsedHint)}</span>
            </div>
            <div class="done-stamp" data-stamp="${p.id}" title="Chạm để đóng dấu lại">
              <strong>${escapeHtml(t.stampTop)}</strong>
              <small>${escapeHtml(t.stampBot)}</small>
            </div>
            <span class="project-chevron" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </span>
          </button>

          <div class="project-body">
            <div class="project-columns">
              <div class="project-left">
                <div class="section-micro-label"><span>${escapeHtml(t.goalLabel)}</span></div>
                <div class="goal-callout">${escapeHtml(d.goal)}</div>

                <div class="section-micro-label"><span>${escapeHtml(t.processLabel)}</span></div>
                <ol class="process-list">
                  ${d.steps.map(s => `<li>${escapeHtml(s)}</li>`).join('')}
                </ol>

                ${scoreHtml}
                ${principlesHtml}

                <div class="tags-row">
                  ${d.tags.map(tag => `<span class="tag-pill">${escapeHtml(tag)}</span>`).join('')}
                </div>

                <div class="section-micro-label"><span>${escapeHtml(t.productsLabel)}</span></div>
                <div class="downloads-list">
                  ${d.downloads.map(dl => `
                    <a href="${escapeHtml(dl.url)}" target="_blank" rel="noopener noreferrer" class="download-card" ${['PDF', 'DOCX', 'DOC'].includes(dl.type) ? `data-pdf-url="${escapeHtml(dl.url)}" data-pdf-title="${escapeHtml(dl.label)}" data-pdf-project="${p.id}" data-doc-type="${escapeHtml(dl.type)}"` : ''}>
                      <span class="doc-badge ${dl.type.toLowerCase()}">${escapeHtml(dl.type)}</span>
                      <span class="doc-info">
                        <strong>${escapeHtml(dl.label)}</strong>
                        <small>${escapeHtml(['PDF', 'DOCX', 'DOC'].includes(dl.type) ? t.downloadHint : (lang === 'vi' ? 'Mở trong tab mới · tải về nếu cần' : 'Open in new tab · download if needed'))}</small>
                      </span>
                    </a>
                  `).join('')}
                </div>
              </div>

              <div class="project-right">
                <div class="section-micro-label">
                  <span>${escapeHtml(t.galleryLabel)}</span>
                  <small>${escapeHtml(t.galleryHint)}</small>
                </div>
                <div class="polaroid-grid">
                  ${p.images.map((img, idx) => `
                    <figure class="polaroid-fig" data-lb-project="${p.id}" data-lb-idx="${idx}" tabindex="0" role="button" aria-label="${escapeHtml(img[lang])}">
                      <div class="polaroid-img-wrap">
                        <img src="${escapeHtml(img.url)}" alt="${escapeHtml(img[lang])}" loading="lazy" />
                        <div class="img-fallback" hidden>
                          <span>◈</span>
                          <span>${escapeHtml(t.chipPrefix)}${p.id} · #${idx + 1}</span>
                        </div>
                      </div>
                      <figcaption>${escapeHtml(img[lang])}</figcaption>
                    </figure>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');

    // Wire accordion toggles
    list.querySelectorAll('.project-header').forEach(btn => {
      btn.addEventListener('click', (e) => {
        // Clicking the rubber stamp re-stamps it playfully without collapsing!
        const stamp = e.target && e.target.closest ? e.target.closest('.done-stamp') : null;
        if (stamp) {
          e.stopPropagation();
          triggerRestamp(stamp);
          return;
        }
        const id = Number(btn.dataset.toggle);
        if (openProjectIds.has(id)) openProjectIds.delete(id);
        else openProjectIds.add(id);
        playSfx('paper');
        renderProjects();
      });
    });

    // Wire image error fallbacks gracefully
    list.querySelectorAll('.polaroid-img-wrap img').forEach(img => {
      const fb = img.nextElementSibling;
      img.addEventListener('error', () => {
        img.style.display = 'none';
        if (fb) fb.hidden = false;
      });
      img.addEventListener('load', () => {
        img.style.display = 'block';
        if (fb) fb.hidden = true;
      });
    });

    // Wire polaroid lightbox triggers
    list.querySelectorAll('.polaroid-fig').forEach(fig => {
      const open = () => openLightbox(Number(fig.dataset.lbProject), Number(fig.dataset.lbIdx));
      fig.addEventListener('click', open);
      fig.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });

    // Wire inline PDF & DOCX/DOC reader triggers
    list.querySelectorAll('a[data-pdf-url]').forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        openPdfReader({
          url: link.dataset.pdfUrl,
          title: link.dataset.pdfTitle,
          projectId: Number(link.dataset.pdfProject) || null,
          docType: link.dataset.docType || 'PDF'
        });
      });
    });

    // Wire Assignment 6 pledge buttons
    list.querySelectorAll('.principle-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const idx = Number(chip.dataset.principle);
        if (pledgedPrinciples.includes(idx)) {
          pledgedPrinciples = pledgedPrinciples.filter(x => x !== idx);
        } else {
          pledgedPrinciples.push(idx);
          playSfx('stamp');
        }
        saveJSON('dda_pledged_principles', pledgedPrinciples);
        chip.classList.toggle('checked');
        const counter = document.getElementById('principles-counter');
        if (counter) counter.textContent = `${pledgedPrinciples.length} / 7 ${t.principlesDone}`;
      });
    });

    // Animate ink bars for any open project containing scoreBars
    requestAnimationFrame(() => {
      list.querySelectorAll('.project-card.open .ink-bar-fill').forEach(bar => {
        bar.style.width = bar.dataset.width || '0%';
      });
    });
  }

  function renderSummary() {
    const t = DATA.ui[lang].chapter3;
    const container = document.getElementById('summary-container');
    if (!container) return;

    container.innerHTML = `
      <div class="timeline-card reveal-on-scroll revealed">
        <span class="washi-tape tape-center" aria-hidden="true"></span>
        <h3>${escapeHtml(t.timelineTitle)}</h3>
        <div class="timeline-track">
          ${t.timelineSteps.map((st, idx) => `
            <button type="button" class="tl-node" data-go-project="${idx + 1}">
              <span class="tl-dot">${escapeHtml(st.code)}</span>
              <span class="tl-label">${escapeHtml(st.label)}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="summary-grid-2">
        <article class="scrap-card tilt-card">
          <span class="washi-tape tape-tl" aria-hidden="true"></span>
          <div class="scrap-card-head">
            <span class="scrap-icon">${getAboutIcon('quill')}</span>
            <h3>${escapeHtml(t.expTitle)}</h3>
          </div>
          <ul>${t.expItems.map(i => `<li>${escapeHtml(i)}</li>`).join('')}</ul>
        </article>

        <article class="proud-certificate tilt-card">
          <svg class="corner-flourish tl" viewBox="0 0 80 80" aria-hidden="true"></svg>
          <svg class="corner-flourish br" viewBox="0 0 80 80" aria-hidden="true"></svg>
          <h3>${escapeHtml(t.proudTitle)}</h3>
          <p>${escapeHtml(t.proudText)}</p>
        </article>
      </div>

      <article class="scrap-card">
        <span class="washi-tape tape-tr" aria-hidden="true"></span>
        <div class="scrap-card-head">
          <span class="scrap-icon">${getAboutIcon('compass')}</span>
          <h3>${escapeHtml(t.skillsTitle)}</h3>
        </div>
        <ol class="process-list">${t.skills.map(s => `<li>${escapeHtml(s)}</li>`).join('')}</ol>
      </article>

      <article class="scrap-card">
        <span class="washi-tape tape-center" aria-hidden="true"></span>
        <div class="scrap-card-head">
          <span class="scrap-icon">${getAboutIcon('circuit')}</span>
          <h3>${escapeHtml(t.challengesTitle)}</h3>
        </div>
        ${t.challenges.map(c => `
          <div class="challenge-item">
            <span>${escapeHtml(c.prob)}</span>
            <span class="challenge-arrow">→</span>
            <span class="challenge-fix">${escapeHtml(c.fix)}</span>
          </div>
        `).join('')}
      </article>
    `;

    injectFlourishes();
    attachTiltListeners();

    container.querySelectorAll('.tl-node').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.goProject);
        openProjectIds.add(id);
        switchView('du-an');
        setTimeout(() => {
          const card = document.getElementById(`project-card-${id}`);
          if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      });
    });
  }

  function renderContact() {
    const t = DATA.ui[lang].chapter4;
    const grid = document.getElementById('contact-grid');
    if (grid) {
      grid.innerHTML = t.cards.map(c => `
        <article class="contact-card tilt-card">
          <span class="washi-tape tape-center" aria-hidden="true"></span>
          <div class="contact-card-label">${escapeHtml(c.label)}</div>
          <a href="${escapeHtml(c.href)}" class="contact-card-val" ${c.href.startsWith('#') ? `data-nav="${c.href.slice(1)}"` : ''}>${escapeHtml(c.value)}</a>
          ${c.copy ? `<button type="button" class="mini-vintage-btn copy-btn" data-copy="${escapeHtml(c.copy)}">${escapeHtml(t.copyBtn)}</button>` : ''}
        </article>
      `).join('');

      grid.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const text = btn.dataset.copy || '';
          const fallbackCopy = () => {
            try {
              const ta = document.createElement('textarea');
              ta.value = text;
              ta.setAttribute('readonly', '');
              ta.style.position = 'fixed';
              ta.style.left = '-9999px';
              ta.style.opacity = '0';
              document.body.appendChild(ta);
              ta.select();
              ta.setSelectionRange(0, text.length);
              document.execCommand('copy');
              document.body.removeChild(ta);
            } catch (_) {}
          };
          if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            navigator.clipboard.writeText(text).catch(fallbackCopy);
          } else {
            fallbackCopy();
          }
          playSfx('stamp');
          showToast(t.copiedMsg);
        });
      });
      grid.querySelectorAll('[data-nav]').forEach(a => {
        a.addEventListener('click', e => { e.preventDefault(); switchView(a.dataset.nav); });
      });
    }

    // Stamp picker
    const picker = document.getElementById('stamp-picker');
    if (picker) {
      picker.innerHTML = t.stamps.map(st => `
        <button type="button" class="stamp-option ${selectedStamp === st.id ? 'active' : ''}" data-stamp-pick="${st.id}">
          <img src="${STAMP_ASSETS[st.id]}" alt="" />
          <span>${escapeHtml(st.label)}</span>
        </button>
      `).join('');
      picker.querySelectorAll('.stamp-option').forEach(btn => {
        btn.addEventListener('click', () => {
          selectedStamp = btn.dataset.stampPick;
          playSfx('paper');
          picker.querySelectorAll('.stamp-option').forEach(b => b.classList.toggle('active', b === btn));
        });
      });
    }

    renderPostcardBoard();
    attachTiltListeners();
  }

  function renderPostcardBoard() {
    const t = DATA.ui[lang].chapter4;
    const notes = (customPostcards && customPostcards.length) ? customPostcards : t.defaultNotes;
    const board = document.getElementById('postcard-board');
    const count = document.getElementById('board-count');
    if (count) count.textContent = String(notes.length);
    if (!board) return;

    if (!notes.length) {
      board.innerHTML = `<p style="font-style:italic;color:var(--ink-soft)">${escapeHtml(t.emptyBoard)}</p>`;
      return;
    }

    board.innerHTML = notes.map(n => `
      <article class="pinned-postcard">
        <span class="washi-tape tape-mini" style="top:-7px;left:18px;transform:rotate(-8deg);" aria-hidden="true"></span>
        <div class="pinned-stamp"><img src="${STAMP_ASSETS[n.stamp] || STAMP_ASSETS.flower}" alt="" /></div>
        <p>“${escapeHtml(n.message)}”</p>
        <div class="pinned-meta">— ${escapeHtml(n.name)} · ${escapeHtml(n.date)}</div>
      </article>
    `).join('');
  }

  function renderAll() {
    applyI18nText();
    renderHeroAndMarquee();
    renderAbout();
    renderProjects();
    renderSummary();
    renderContact();
    updateCassetteUI();
    injectFlourishes();
  }

  /* -------------------- NAVIGATION -------------------- */
  function switchView(viewId) {
    const valid = ['gioi-thieu', 'du-an', 'tong-ket', 'lien-he'];
    if (!valid.includes(viewId)) viewId = 'gioi-thieu';
    activeView = viewId;

    document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === `view-${viewId}`));
    document.querySelectorAll('.nav-link').forEach(a => a.classList.toggle('active', a.dataset.nav === viewId));

    if (history.replaceState) history.replaceState(null, '', `#${viewId}`);
    try {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (_) {
      window.scrollTo(0, 0);
    }
    playSfx('paper');

    // Brief delightful fountain-pen progress strip on first Projects open
    if (viewId === 'du-an' && !projectsOpenedOnce) {
      projectsOpenedOnce = true;
      const loader = document.getElementById('journal-loader');
      const fill = document.getElementById('journal-loader-fill');
      const txt = document.getElementById('journal-loader-text');
      if (loader && fill && txt) {
        loader.hidden = false;
        txt.textContent = `${DATA.ui[lang].chapter2.openingMsg} 20%`;
        fill.style.width = '20%';
        setTimeout(() => { fill.style.width = '68%'; txt.textContent = `${DATA.ui[lang].chapter2.openingMsg} 68%`; }, 180);
        setTimeout(() => { fill.style.width = '100%'; txt.textContent = `${DATA.ui[lang].chapter2.openingMsg} 100%`; }, 420);
        setTimeout(() => { loader.hidden = true; }, 740);
      }
    }

    // Re-trigger ink bars if opening Projects
    if (viewId === 'du-an') {
      setTimeout(() => {
        document.querySelectorAll('.project-card.open .ink-bar-fill').forEach(b => { b.style.width = b.dataset.width || '0%'; });
      }, 100);
    }
  }

  /* -------------------- LIGHTBOX LOUPE -------------------- */
  function openLightbox(projectId, idx) {
    const project = DATA.projects.find(p => p.id === projectId);
    if (!project) return;
    lightboxState = { projectId, index: idx, zoomed: false };
    updateLightbox();
    document.getElementById('lightbox').hidden = false;
    playSfx('paper');
  }

  function updateLightbox() {
    const project = DATA.projects.find(p => p.id === lightboxState.projectId);
    if (!project) return;
    const items = project.images;
    const imgObj = items[lightboxState.index];
    const lbImg = document.getElementById('lb-img');
    const lbFb = document.getElementById('lb-fallback');
    const lbWrap = document.getElementById('lb-img-wrap');
    const lbZoomBtn = document.getElementById('lb-zoom-btn');

    document.getElementById('lb-counter').textContent =
      `${String(lightboxState.index + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
    document.getElementById('lb-caption').textContent = imgObj[lang];
    document.getElementById('lb-raw-link').href = imgObj.url;

    lbWrap.classList.toggle('zoomed', lightboxState.zoomed);
    lbZoomBtn.textContent = lightboxState.zoomed ? DATA.ui[lang].lightbox.zoomOut : DATA.ui[lang].lightbox.zoomIn;

    lbImg.style.display = 'block';
    lbFb.hidden = true;
    lbImg.src = imgObj.url;
    lbImg.alt = imgObj[lang];
    lbImg.onerror = () => {
      lbImg.style.display = 'none';
      lbFb.hidden = false;
    };
  }

  function closeLightbox() {
    document.getElementById('lightbox').hidden = true;
    lightboxState.zoomed = false;
  }

  function shiftLightbox(delta) {
    const project = DATA.projects.find(p => p.id === lightboxState.projectId);
    if (!project) return;
    const len = project.images.length;
    lightboxState.index = (lightboxState.index + delta + len) % len;
    lightboxState.zoomed = false;
    updateLightbox();
    playSfx('paper');
  }

  /* -------------------- INLINE PDF READER MODAL (PDF.JS FOR CHROME) -------------------- */
  function loadPdfJs() {
    if (!pdfjsLibPromise) {
      pdfjsLibPromise = import('/vendor/pdfjs/build/pdf.min.mjs').then(lib => {
        lib.GlobalWorkerOptions.workerSrc = '/vendor/pdfjs/build/pdf.worker.min.mjs';
        return lib;
      });
    }
    return pdfjsLibPromise;
  }

  const LOCAL_DOC_PAGES = {
    BwR6bSHxHoJWL8xpbDflhxVQgBK: { dir: 'assets/docs/portfolio', pages: 5, file: 'assets/files/Dao-Duy-Anh-Portfolio.pdf', filename: 'Dao-Duy-Anh-Portfolio.pdf' },
    GGEFbVmT8oyTIwx4tAflbdwigXc: { dir: 'assets/docs/bai1', pages: 8, file: 'assets/files/Bai-1-May-tinh-va-thiet-bi-ngoai-vi.pdf', filename: 'Bai-1-May-tinh-va-thiet-bi-ngoai-vi.pdf' },
    BNV6b655LoEGzRxj50QlFiMMgue: { dir: 'assets/docs/bai3', pages: 6, file: 'assets/files/Bai-3-Ky-nang-viet-prompt.pdf', filename: 'Bai-3-Ky-nang-viet-prompt.pdf' },
    YlBIbB84EorbG7xaF0BltDZuglf: { dir: 'assets/docs/bai4', pages: 8, file: 'assets/files/Bai-4-Du-an-nhom-Song-xanh.pdf', filename: 'Bai-4-Du-an-nhom-Song-xanh.pdf' },
    Jez1blCTBoKCJNxWfr5lzpJ6gWe: { dir: 'assets/docs/bai5', pages: 9, file: 'assets/files/Bai-5-Thiet-ke-infographic.pdf', filename: 'Bai-5-Thiet-ke-infographic.pdf' },
    GX9nb1E8So4fLkxIhaWl8K8fgD1: { dir: 'assets/docs/bai6', pages: 7, file: 'assets/files/Bai-6-Su-dung-AI-co-trach-nhiem.pdf', filename: 'Bai-6-Su-dung-AI-co-trach-nhiem.pdf' }
  };

  const LOCAL_STATIC_DOCX = {
    OYDRbTiu3oM2Plxlpo0l2J96grg: {
      fragmentUrl: 'assets/docs/bai4-minutes.html',
      viewUrl: 'assets/docs/bai4-minutes-view.html',
      downloadUrl: 'assets/files/Bien-ban-cuoc-hop-nhom-12.docx',
      filename: 'Bien-ban-cuoc-hop-nhom-12.docx'
    }
  };

  function resolveInlinePdfUrls(rawUrl, docType = 'PDF') {
    const marker = '/all_by_mount_point/';
    const idx = rawUrl.indexOf(marker);
    if (idx !== -1) {
      const id = rawUrl.slice(idx + marker.length).split(/[?#]/)[0];
      if (docType === 'DOCX' || docType === 'DOC') {
        const staticDocx = LOCAL_STATIC_DOCX[id];
        if (staticDocx) {
          return {
            id,
            fragmentUrl: staticDocx.fragmentUrl,
            viewUrl: staticDocx.viewUrl,
            downloadUrl: staticDocx.downloadUrl,
            filename: staticDocx.filename
          };
        }
        return {
          id,
          apiUrl: `/api/docx?id=${encodeURIComponent(id)}`,
          viewUrl: `/api/docx/view?id=${encodeURIComponent(id)}`,
          downloadUrl: `/api/docx?id=${encodeURIComponent(id)}&download=1`
        };
      }
      const staticPdf = LOCAL_DOC_PAGES[id];
      if (staticPdf) {
        return {
          id,
          viewUrl: staticPdf.file,
          downloadUrl: staticPdf.file,
          filename: staticPdf.filename
        };
      }
      return {
        id,
        viewUrl: `/api/pdf?id=${encodeURIComponent(id)}`,
        downloadUrl: `/api/pdf?id=${encodeURIComponent(id)}&download=1`
      };
    }
    const cleanName = rawUrl.split('?')[0].split('/').pop() || '';
    return {
      id: null,
      viewUrl: rawUrl,
      downloadUrl: rawUrl,
      filename: cleanName
    };
  }

  function renderInstantPages({ pages, pagesScroll, statusEl, counterEl, zoomBtn, t }) {
    pdfState.totalPages = pages.length;
    if (statusEl) statusEl.hidden = true;
    pagesScroll.hidden = false;
    pagesScroll.innerHTML = pages.map((pg, i) => `
      <div class="pdf-page-sheet" data-page="${i + 1}">
        <img src="${escapeHtml(pg.url)}" alt="${escapeHtml(pg.alt)}" decoding="async" loading="${i < 2 ? 'eager' : 'lazy'}" />
        <div class="pdf-page-num">${escapeHtml(t.pageLabel)} ${i + 1} / ${pages.length}</div>
      </div>
    `).join('');
    if (counterEl) counterEl.textContent = `1 / ${pages.length}`;
    if (zoomBtn) {
      zoomBtn.hidden = false;
      zoomBtn.textContent = t.zoomIn;
    }
  }

  async function renderDocxInline({ fragmentUrl, apiUrl, pagesScroll, statusEl, zoomBtn, token, t }) {
    try {
      let html = '';
      if (fragmentUrl) {
        const res = await fetch(fragmentUrl);
        if (!res.ok) throw new Error('DOCX HTML fetch failed');
        html = await res.text();
      } else {
        const res = await fetch(apiUrl);
        if (!res.ok) throw new Error('DOCX fetch failed');
        const data = await res.json();
        html = data.html || '';
      }
      if (token !== pdfState.renderToken) return;

      if (statusEl) statusEl.hidden = true;
      pagesScroll.hidden = false;
      pagesScroll.innerHTML = `<article class="docx-paper-sheet">${html}</article>`;
      if (zoomBtn) {
        zoomBtn.hidden = false;
        zoomBtn.textContent = t.zoomIn;
      }
    } catch {
      if (token !== pdfState.renderToken) return;
      if (statusEl) {
        statusEl.hidden = false;
        statusEl.textContent = t.errorDocx;
      }
    }
  }

  async function renderPdfWithPdfJs({ viewUrl, pagesScroll, statusEl, counterEl, zoomBtn, token, t }) {
    try {
      const pdfjsLib = await loadPdfJs();
      const loadingTask = pdfjsLib.getDocument({
        url: viewUrl,
        cMapUrl: '/vendor/pdfjs/cmaps/',
        cMapPacked: true,
        standardFontDataUrl: '/vendor/pdfjs/standard_fonts/'
      });
      const pdfDoc = await loadingTask.promise;
      if (token !== pdfState.renderToken) return;

      pdfState.totalPages = pdfDoc.numPages;
      if (counterEl) counterEl.textContent = `1 / ${pdfDoc.numPages}`;
      if (zoomBtn) {
        zoomBtn.hidden = false;
        zoomBtn.textContent = t.zoomIn;
      }
      if (statusEl) statusEl.hidden = true;
      pagesScroll.hidden = false;
      pagesScroll.innerHTML = '';

      const renderScale = Math.min(window.devicePixelRatio || 1, 2) * 1.5;

      for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum++) {
        if (token !== pdfState.renderToken) return;
        const page = await pdfDoc.getPage(pageNum);
        if (token !== pdfState.renderToken) return;

        const viewport = page.getViewport({ scale: renderScale });
        const sheet = document.createElement('div');
        sheet.className = 'pdf-page-sheet';
        sheet.dataset.page = String(pageNum);

        const canvas = document.createElement('canvas');
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        const ctx = canvas.getContext('2d');

        const footer = document.createElement('div');
        footer.className = 'pdf-page-num';
        footer.textContent = `${t.pageLabel} ${pageNum} / ${pdfDoc.numPages}`;

        sheet.appendChild(canvas);
        sheet.appendChild(footer);
        pagesScroll.appendChild(sheet);

        await page.render({ canvasContext: ctx, viewport }).promise;
      }
    } catch {
      if (token !== pdfState.renderToken) return;
      if (statusEl) {
        statusEl.hidden = false;
        statusEl.textContent = t.error;
      }
    }
  }

  function openPdfReader({ url, title, projectId, docType = 'PDF' }) {
    const modal = document.getElementById('pdf-reader');
    const badgeEl = document.getElementById('pdf-badge-inline');
    const titleEl = document.getElementById('pdf-title');
    const counterEl = document.getElementById('pdf-page-counter');
    const zoomBtn = document.getElementById('pdf-zoom-btn');
    const openTab = document.getElementById('pdf-open-tab');
    const downloadLink = document.getElementById('pdf-download-link');
    const pagesScroll = document.getElementById('pdf-pages-scroll');
    const statusEl = document.getElementById('pdf-status');
    const hint = document.getElementById('pdf-reader-hint');
    if (!modal || !pagesScroll) return;

    const isDocx = docType === 'DOCX' || docType === 'DOC';
    const t = DATA.ui[lang].pdfReader;
    const { id, fragmentUrl, apiUrl, viewUrl, downloadUrl, filename } = resolveInlinePdfUrls(url, docType);
    const token = ++pdfState.renderToken;
    pdfState.zoomed = false;
    pdfState.totalPages = 0;

    if (badgeEl) {
      badgeEl.textContent = isDocx ? docType : 'PDF';
      badgeEl.classList.toggle('docx', isDocx);
    }
    if (titleEl) titleEl.textContent = title || (isDocx ? docType : 'PDF');
    if (openTab) openTab.href = viewUrl;
    if (downloadLink) {
      downloadLink.href = downloadUrl;
      if (filename) downloadLink.setAttribute('download', filename);
      downloadLink.textContent = isDocx ? t.downloadDocx : t.download;
    }
    pagesScroll.classList.remove('zoomed');
    pagesScroll.scrollTop = 0;
    if (hint) hint.textContent = isDocx ? t.hintDocx : t.hint;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    playSfx('paper');

    if (isDocx) {
      if (counterEl) counterEl.textContent = '';
      if (zoomBtn) zoomBtn.hidden = true;
      pagesScroll.hidden = true;
      pagesScroll.innerHTML = '';
      if (statusEl) {
        statusEl.hidden = false;
        statusEl.textContent = t.loadingDocx;
      }
      renderDocxInline({ fragmentUrl, apiUrl, pagesScroll, statusEl, zoomBtn, token, t });
      return;
    }

    // Fast path 1: Assignment 2 (and any local PDF backed by project page images)
    const project = projectId ? DATA.projects.find(p => p.id === projectId) : null;
    if (project && (url.startsWith('assets/') || url.startsWith('/assets/')) && project.images && project.images.length) {
      renderInstantPages({
        pages: project.images.map(img => ({ url: img.url, alt: img[lang] })),
        pagesScroll, statusEl, counterEl, zoomBtn, t
      });
      return;
    }

    // Fast path 2: Pre-rendered local JPEG pages for instant zero-lag reading in Chrome
    const cachedSet = id ? LOCAL_DOC_PAGES[id] : null;
    if (cachedSet) {
      const pages = Array.from({ length: cachedSet.pages }, (_, i) => ({
        url: `${cachedSet.dir}/page-${i + 1}.jpg?v=hd`,
        alt: `${title || 'PDF'} · ${t.pageLabel} ${i + 1}`
      }));
      renderInstantPages({ pages, pagesScroll, statusEl, counterEl, zoomBtn, t });
      return;
    }

    // Fallback: render any future uncached PDF via local PDF.js onto canvas
    if (counterEl) counterEl.textContent = '';
    if (zoomBtn) zoomBtn.hidden = true;
    pagesScroll.hidden = true;
    pagesScroll.innerHTML = '';
    if (statusEl) {
      statusEl.hidden = false;
      statusEl.textContent = t.loading;
    }
    renderPdfWithPdfJs({ viewUrl, pagesScroll, statusEl, counterEl, zoomBtn, token, t });
  }

  function closePdfReader() {
    pdfState.renderToken++;
    const modal = document.getElementById('pdf-reader');
    const pagesScroll = document.getElementById('pdf-pages-scroll');
    const statusEl = document.getElementById('pdf-status');
    if (modal) modal.hidden = true;
    if (pagesScroll) pagesScroll.innerHTML = '';
    if (statusEl) statusEl.hidden = true;
    document.body.style.overflow = '';
  }

  /* -------------------- LIVE ROMAN CLOCK (HANOI ICT UTC+7) -------------------- */
  function initRomanClock() {
    const numG = document.getElementById('clock-numerals');
    if (numG) {
      const romans = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
      numG.innerHTML = romans.map((r, i) => {
        const ang = (i * 30 - 90) * Math.PI / 180;
        const x = 90 + Math.cos(ang) * 65;
        const y = 90 + Math.sin(ang) * 65 + 4;
        return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" font-family="Playfair Display, serif" font-size="11" font-weight="700" fill="#2f2013">${r}</text>`;
      }).join('');
    }

    const tick = () => {
      // Hanoi timezone (Asia/Ho_Chi_Minh = UTC+7)
      const now = new Date();
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Ho_Chi_Minh',
        hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
      }).formatToParts(now);
      const h = Number(parts.find(p => p.type === 'hour')?.value || 0);
      const m = Number(parts.find(p => p.type === 'minute')?.value || 0);
      const s = Number(parts.find(p => p.type === 'second')?.value || 0);

      const hDeg = (h % 12) * 30 + m * 0.5;
      const mDeg = m * 6 + s * 0.1;
      const sDeg = s * 6;

      document.getElementById('clock-hour')?.setAttribute('transform', `rotate(${hDeg} 90 90)`);
      document.getElementById('clock-min')?.setAttribute('transform', `rotate(${mDeg} 90 90)`);
      document.getElementById('clock-sec')?.setAttribute('transform', `rotate(${sDeg} 90 90)`);
      const dig = document.getElementById('clock-digital');
      if (dig) dig.textContent = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    };
    tick();
    setInterval(tick, 1000);
  }

  /* -------------------- INTERACTIVE CURSOR-TRACKING COMPASS -------------------- */
  function initCompass() {
    const widget = document.getElementById('compass-widget');
    const needle = document.getElementById('needle-group');
    if (!widget || !needle) return;

    let currentAngle = -18;
    let targetAngle = -18;

    window.addEventListener('pointermove', (e) => {
      const rect = widget.getBoundingClientRect();
      if (rect.width === 0) return;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      targetAngle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
    }, { passive: true });

    let rafId = null;
    const animate = () => {
      if (document.hidden) {
        rafId = null;
        return;
      }
      let diff = ((targetAngle - currentAngle + 540) % 360) - 180;
      currentAngle += diff * 0.085;
      needle.setAttribute('transform', `rotate(${currentAngle.toFixed(2)} 100 100)`);
      rafId = requestAnimationFrame(animate);
    };
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && rafId === null) animate();
    });
    animate();
  }

  /* -------------------- AMBIENT GOLDEN DUST MOTES CANVAS -------------------- */
  function initDustCanvas() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = document.getElementById('dust-canvas');
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isTouch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    let w, h;
    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const moteCount = isTouch ? 18 : 42;
    const motes = Array.from({ length: moteCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.9 + Math.random() * 2.1,
      vx: (Math.random() - 0.5) * 0.24,
      vy: -0.08 - Math.random() * 0.22,
      a: 0.14 + Math.random() * 0.28
    }));

    let rafId = null;
    const frame = () => {
      if (document.hidden) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        m.x += m.vx + Math.sin(m.y * 0.015) * 0.12;
        m.y += m.vy;
        if (m.y < -10) { m.y = h + 10; m.x = Math.random() * w; }
        if (m.x < -10) m.x = w + 10;
        if (m.x > w + 10) m.x = -10;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(148, 108, 48, ${m.a})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(frame);
    };
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && rafId === null) frame();
    });
    frame();
  }

  /* -------------------- 3D TILT HOVER INTERACTION -------------------- */
  function attachTiltListeners() {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    document.querySelectorAll('.tilt-card').forEach(el => {
      if (el.dataset.tiltBound) return;
      el.dataset.tiltBound = '1';
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(700px) rotateX(${(-py * 5.5).toFixed(2)}deg) rotateY(${(px * 5.5).toFixed(2)}deg) translateY(-3px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });
  }

  /* -------------------- ENVELOPE WAX SEAL INTRO -------------------- */
  function initEnvelope() {
    const overlay = document.getElementById('envelope-overlay');
    const card = document.getElementById('envelope-card');
    const sealBtn = document.getElementById('wax-seal-btn');
    const skipBtn = document.getElementById('env-skip-btn');
    const replayBtn = document.getElementById('replay-envelope-btn');

    const closeOverlay = () => overlay?.classList.add('closed-hidden');

    const openEnvelope = () => {
      if (!card || card.classList.contains('opening')) return;
      playSfx('stamp');
      card.classList.add('opening');
      setTimeout(() => playSfx('chime'), 340);
      setTimeout(() => closeOverlay(), 1380);
    };

    sealBtn?.addEventListener('click', openEnvelope);
    skipBtn?.addEventListener('click', () => {
      playSfx('paper');
      closeOverlay();
    });
    replayBtn?.addEventListener('click', () => {
      card?.classList.remove('opening');
      overlay?.classList.remove('closed-hidden');
      playSfx('paper');
    });
  }

  /* -------------------- SCROLL REVEAL & PROGRESS WIRE -------------------- */
  function initScrollEffects() {
    const fill = document.getElementById('scroll-wire-fill');
    window.addEventListener('scroll', () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const pct = total > 0 ? Math.min(100, (window.scrollY / total) * 100) : 0;
      if (fill) fill.style.width = `${pct}%`;
    }, { passive: true });

    const revealEls = document.querySelectorAll('.reveal-on-scroll');
    if (typeof IntersectionObserver === 'function') {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(en => {
          if (en.isIntersecting) {
            en.target.classList.add('revealed');
            obs.unobserve(en.target);
          }
        });
      }, { threshold: 0.1 });
      revealEls.forEach(el => obs.observe(el));
    } else {
      revealEls.forEach(el => el.classList.add('revealed'));
    }
  }

  /* -------------------- BOOTSTRAP -------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    renderAll();
    initEnvelope();
    initRomanClock();
    initCompass();
    initDustCanvas();
    initScrollEffects();

    // Respect initial hash route if present
    const initialHash = location.hash.replace('#', '');
    if (['gioi-thieu', 'du-an', 'tong-ket', 'lien-he'].includes(initialHash)) {
      switchView(initialHash);
    }

    // Header navigation links
    document.querySelectorAll('[data-nav]').forEach(el => {
      el.addEventListener('click', e => {
        e.preventDefault();
        switchView(el.dataset.nav);
      });
    });

    // Bilingual toggle
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (lang === btn.dataset.lang) return;
        lang = btn.dataset.lang;
        playSfx('paper');
        renderAll();
      });
    });

    // Expand / Collapse all projects
    document.getElementById('expand-all-btn')?.addEventListener('click', () => {
      openProjectIds = new Set(DATA.projects.map(p => p.id));
      playSfx('paper');
      renderProjects();
    });
    document.getElementById('collapse-all-btn')?.addEventListener('click', () => {
      openProjectIds.clear();
      playSfx('paper');
      renderProjects();
    });

    // Drifting butterflies scatter playfully on hover/click
    document.querySelectorAll('.flutter-butterfly').forEach(b => {
      const scatter = () => {
        if (b.classList.contains('scattered')) return;
        b.classList.add('scattered');
        playSfx('paper');
        setTimeout(() => b.classList.remove('scattered'), 4800);
      };
      b.addEventListener('mouseenter', scatter);
      b.addEventListener('click', scatter);
    });

    // Subtle sepia ink-drop click ripple
    document.addEventListener('click', (e) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const r = document.createElement('span');
      r.className = 'ink-ripple';
      r.style.left = `${e.clientX}px`;
      r.style.top = `${e.clientY}px`;
      document.body.appendChild(r);
      setTimeout(() => r.remove(), 680);
    });

    // Postcard guestbook composer
    document.getElementById('pc-send-btn')?.addEventListener('click', () => {
      const nameEl = document.getElementById('pc-name');
      const msgEl = document.getElementById('pc-msg');
      const name = (nameEl?.value || '').trim() || (lang === 'vi' ? 'Vị khách ghé thăm' : 'Kind Visitor');
      const message = (msgEl?.value || '').trim();
      if (!message) {
        showToast(lang === 'vi' ? 'Hãy viết đôi dòng lời nhắn trước nhé!' : 'Please write a short note first!');
        msgEl?.focus();
        return;
      }
      const dateStr = new Date().toLocaleDateString(lang === 'vi' ? 'vi-VN' : 'en-GB', {
        day: '2-digit', month: '2-digit', year: 'numeric'
      });
      const base = (customPostcards && customPostcards.length) ? customPostcards : [...DATA.ui[lang].chapter4.defaultNotes];
      customPostcards = [{ id: Date.now(), name, message, stamp: selectedStamp, date: dateStr }, ...base].slice(0, 12);
      saveJSON('dda_postcards_v1', customPostcards);
      if (nameEl) nameEl.value = '';
      if (msgEl) msgEl.value = '';
      playSfx('stamp');
      renderPostcardBoard();
      showToast(lang === 'vi' ? 'Đã đóng dấu và ghim bưu thiếp!' : 'Postcard stamped & pinned!');
    });

    // Mailto shortcut pre-fills the composed message
    document.getElementById('pc-mailto-btn')?.addEventListener('click', (e) => {
      const name = (document.getElementById('pc-name')?.value || '').trim();
      const msg = (document.getElementById('pc-msg')?.value || '').trim();
      const subj = encodeURIComponent(lang === 'vi' ? `Lời nhắn từ Portfolio · ${name || 'Khách'}` : `Portfolio Note from ${name || 'Visitor'}`);
      const body = encodeURIComponent(msg || (lang === 'vi' ? 'Chào Duy Anh,' : 'Hi Duy Anh,'));
      e.currentTarget.href = `mailto:anhdd2008@gmail.com?subject=${subj}&body=${body}`;
    });

    // Cassette player controls
    document.getElementById('cas-play-btn')?.addEventListener('click', () => {
      if (ambientPlaying) stopAmbientCassette();
      else startAmbientCassette();
    });
    document.getElementById('cas-sfx-btn')?.addEventListener('click', () => {
      sfxEnabled = !sfxEnabled;
      if (sfxEnabled) playSfx('paper');
      updateCassetteUI();
    });
    document.getElementById('cassette-collapse-tab')?.addEventListener('click', (e) => {
      const w = document.getElementById('cassette-widget');
      const collapsed = w.classList.toggle('collapsed');
      e.currentTarget.setAttribute('aria-expanded', String(!collapsed));
      playSfx('paper');
    });

    // Lightbox controls
    document.getElementById('lb-close-btn')?.addEventListener('click', closeLightbox);
    document.getElementById('lightbox-backdrop')?.addEventListener('click', closeLightbox);
    document.getElementById('lb-prev-btn')?.addEventListener('click', () => shiftLightbox(-1));
    document.getElementById('lb-next-btn')?.addEventListener('click', () => shiftLightbox(1));
    document.getElementById('lb-zoom-btn')?.addEventListener('click', () => {
      lightboxState.zoomed = !lightboxState.zoomed;
      updateLightbox();
    });
    document.getElementById('lb-img')?.addEventListener('click', () => {
      lightboxState.zoomed = !lightboxState.zoomed;
      updateLightbox();
    });
    document.getElementById('lb-retry-btn')?.addEventListener('click', () => updateLightbox());

    // Hero Portfolio PDF button opens inline reader
    document.getElementById('hero-pdf-link')?.addEventListener('click', e => {
      e.preventDefault();
      openPdfReader({
        url: DATA.links.portfolioPdf,
        title: lang === 'vi' ? 'Portfolio · Đào Duy Anh (PDF)' : 'Portfolio · Dao Duy Anh (PDF)',
        projectId: null
      });
    });

    // PDF reader modal controls
    document.getElementById('pdf-close-btn')?.addEventListener('click', closePdfReader);
    document.getElementById('pdf-backdrop')?.addEventListener('click', closePdfReader);
    document.getElementById('pdf-zoom-btn')?.addEventListener('click', () => {
      const pagesScroll = document.getElementById('pdf-pages-scroll');
      const zoomBtn = document.getElementById('pdf-zoom-btn');
      if (!pagesScroll || !zoomBtn) return;
      pdfState.zoomed = !pdfState.zoomed;
      pagesScroll.classList.toggle('zoomed', pdfState.zoomed);
      zoomBtn.textContent = pdfState.zoomed ? DATA.ui[lang].pdfReader.zoomOut : DATA.ui[lang].pdfReader.zoomIn;
    });
    document.getElementById('pdf-pages-scroll')?.addEventListener('scroll', (e) => {
      if (!pdfState.totalPages) return;
      const scroller = e.currentTarget;
      const sheets = scroller.querySelectorAll('.pdf-page-sheet');
      const mid = scroller.scrollTop + scroller.clientHeight * 0.4;
      let current = 1;
      sheets.forEach((sh, i) => {
        if (sh.offsetTop <= mid) current = i + 1;
      });
      const counterEl = document.getElementById('pdf-page-counter');
      if (counterEl) counterEl.textContent = `${current} / ${pdfState.totalPages}`;
    }, { passive: true });

    document.addEventListener('keydown', (e) => {
      if (!document.getElementById('pdf-reader').hidden) {
        if (e.key === 'Escape') closePdfReader();
        return;
      }
      if (document.getElementById('lightbox').hidden) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') shiftLightbox(-1);
      else if (e.key === 'ArrowRight') shiftLightbox(1);
    });
  });
})();
