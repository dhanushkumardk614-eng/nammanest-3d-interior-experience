(() => {
  'use strict';

  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Build frame list helper
  const seq = (dir, start, end, step = 1) => {
    const out = [];
    for (let i = start; i <= end; i += step) {
      out.push(`${dir}/frame_${String(i).padStart(4, '0')}.jpg`);
    }
    return out;
  };

  // All 12 rooms — HONEST mapping to real extracted footage ONLY
  const ROOMS = [
    {
      id: 'home',
      label: 'Home',
      eyebrow: 'Complete Virtual Home Tour · Coimbatore',
      title: 'A Complete Luxury Indian Residence.',
      desc: 'Scroll through curated sequences from all five residence films — living room, modular kitchen, dining room, kids & guest suites, pooja sanctuary, dedicated walk-in wardrobe, home office, spa bathroom, balcony, and master retreat.',
      highlights: ['5 real walkthrough films combined', 'Scroll forward & reverse scrubbing', 'Teak, marble & antique brass palette', 'All 12 navigation spaces complete'],
      thumb: 'frames/frame_0001.jpg',
      status: 'Home Tour · 5 Videos',
      frames: [
        ...seq('frames', 1, 180, 6),
        ...seq('frames-v2', 1, 180, 6),
        ...seq('frames-v3', 1, 180, 6),
        ...seq('frames-wardrobe', 1, 180, 6),
        ...seq('frames-bathroom', 1, 180, 6),
      ],
      missing: false,
    },
    {
      id: 'living-room',
      label: 'Living Room',
      eyebrow: '01 · Gathering & Welcome',
      title: 'Living Room',
      desc: 'Sunlit L-shaped ivory sofa paired with a honed cream marble coffee table, teak feature panelling, and a glowing backlit golden jaali TV wall.',
      highlights: ['Teak feature wall', 'Marble coffee table', 'Brass jaali backlighting', 'Custom ivory L-sofa'],
      thumb: 'frames/frame_0008.jpg',
      status: 'Real Footage · Video Walkthrough',
      frames: seq('frames', 1, 56),
      missing: false,
    },
    {
      id: 'kitchen',
      label: 'Kitchen',
      eyebrow: '02 · Culinary Craft',
      title: 'Modular Kitchen',
      desc: 'Designed for Indian cooking and effortless hosting with matte champagne cabinetry, walnut upper units, a built-in oven stack, and a marble breakfast island.',
      highlights: ['Modular walnut cabinetry', 'Marble breakfast island', 'Integrated built-in storage', 'Brass bar stools & pendants'],
      thumb: 'frames/frame_0092.jpg',
      status: 'Real Footage · Video Walkthrough',
      frames: seq('frames', 80, 122),
      missing: false,
    },
    {
      id: 'dining-room',
      label: 'Dining Room',
      eyebrow: '03 · Shared Table',
      title: 'Dining Room',
      desc: 'A solid walnut six-seater table dressed with embroidered ivory chairs beneath triple antique brass pendants, framed by a veined marble accent wall.',
      highlights: ['Solid walnut dining table', 'Triple antique brass pendants', 'Embroidered ivory seating', 'Veined beige marble wall'],
      thumb: 'frames-v2/frame_0010.jpg',
      status: 'Real Footage · Video 02',
      frames: seq('frames-v2', 1, 40),
      missing: false,
    },
    {
      id: 'master-bedroom',
      label: 'Master Bedroom',
      eyebrow: '04 · Primary Sanctuary',
      title: 'Master Bedroom',
      desc: 'A calm retreat centred around a tufted ivory upholstered bed, vertical fluted walnut wall, twin backlit brass jaali panels, and sunlit balcony doors.',
      highlights: ['Fluted walnut panels', 'Upholstered tufted bed', 'Warm bedside brass lamps', 'Twin backlit jaali niches'],
      thumb: 'frames/frame_0158.jpg',
      status: 'Real Footage · Video Walkthrough',
      frames: seq('frames', 148, 180),
      missing: false,
    },
    {
      id: 'guest-bedroom',
      label: 'Guest Bedroom',
      eyebrow: '05 · Welcoming Retreat',
      title: 'Guest Bedroom',
      desc: 'Warm walnut-and-brass vertical panelling behind an ivory platform bed, softened by warm wall sconces and sunset views through sliding balcony glass.',
      highlights: ['Walnut & brass headboard', 'Soft ivory layered linen', 'Warm linear wall sconces', 'Balcony daylight access'],
      thumb: 'frames-v2/frame_0116.jpg',
      status: 'Real Footage · Video 02',
      frames: seq('frames-v2', 108, 121),
      missing: false,
    },
    {
      id: 'kids-bedroom',
      label: 'Kids Bedroom',
      eyebrow: '06 · Playful Warmth',
      title: 'Kids Bedroom',
      desc: 'Entered through a sculpted walnut arch, featuring a custom lofted bunk bed with integrated staircase storage, a cosy reading nook, and glowing display shelves.',
      highlights: ['Arched walnut doorway', 'Lofted bunk & stair storage', 'Cosy reading armchair nook', 'Backlit toy & book shelves'],
      thumb: 'frames-v2/frame_0060.jpg',
      status: 'Real Footage · Video 02',
      frames: seq('frames-v2', 56, 76),
      missing: false,
    },
    {
      id: 'pooja-room',
      label: 'Pooja Room',
      eyebrow: '07 · Sacred Serenity',
      title: 'Pooja Room',
      desc: 'A deeply rooted South Indian sanctuary featuring a carved teak arch backdrop, twin backlit jaali screens, hanging brass bells, and traditional standing lamps.',
      highlights: ['Carved teak arch backdrop', 'Backlit brass jaali wings', 'Soft warm illumination', 'Marble diya platform'],
      thumb: 'frames-v3/frame_0025.jpg',
      status: 'Real Footage · Video 03',
      frames: seq('frames-v3', 1, 38),
      missing: false,
    },
    {
      id: 'walk-in-wardrobe',
      label: 'Walk-in Wardrobe',
      eyebrow: '08 · Tailored Dressing',
      title: 'Walk-in Wardrobe',
      desc: 'Dedicated dressing suite featuring floor-to-ceiling tinted-glass walnut wardrobes with warm recessed LED strips, a marble-topped accessory island, arched antique brass mirror, and illuminated display shelves.',
      highlights: ['Glass-front walnut closets', 'Marble-top accessory island', 'Arched antique brass mirror', 'Illuminated handbag shelving'],
      thumb: 'frames-wardrobe/frame_0110.jpg',
      status: 'Real Footage · Video 04',
      frames: seq('frames-wardrobe', 1, 180),
      missing: false,
    },
    {
      id: 'home-office',
      label: 'Home Office',
      eyebrow: '09 · Quiet Focus',
      title: 'Home Office',
      desc: 'A refined executive study with a sculptural walnut desk, brass dome lamp, backlit built-in bookshelf wall, leather armchair, and curated contemporary art.',
      highlights: ['Sculptural walnut desk', 'Backlit library shelving', 'Antique brass desk lamp', 'Gallery wall artwork'],
      thumb: 'frames-v3/frame_0108.jpg',
      status: 'Real Footage · Video 03',
      frames: seq('frames-v3', 84, 120),
      missing: false,
    },
    {
      id: 'bathroom',
      label: 'Bathroom',
      eyebrow: '10 · Spa Sanctuary',
      title: 'Bathroom',
      desc: 'A serene spa retreat wrapped in veined beige marble, anchored by a freestanding sculptural soaking tub with brass floor filler, frameless glass rain shower, and floating walnut dual-basin vanity.',
      highlights: ['Veined beige marble surfaces', 'Freestanding soaking tub', 'Frameless glass rain shower', 'Backlit mirror & walnut vanity'],
      thumb: 'frames-bathroom/frame_0055.jpg',
      status: 'Real Footage · Video 05',
      frames: seq('frames-bathroom', 1, 180),
      missing: false,
    },
    {
      id: 'balcony',
      label: 'Balcony',
      eyebrow: '11 · Twilight Terrace',
      title: 'Balcony',
      desc: 'An elevated evening lounge featuring a lush vertical green garden wall, warm teak outdoor seating, subtle floor strip lighting, and twilight city views.',
      highlights: ['Vertical living garden wall', 'Weather-friendly teak sofa', 'Warm recessed deck glow', 'Glass balustrade views'],
      thumb: 'frames-v2/frame_0155.jpg',
      status: 'Real Footage · Video 02',
      frames: seq('frames-v2', 130, 180),
      missing: false,
    },
  ];

  // DOM References
  const navScroll = document.getElementById('room-nav');
  const roomGrid = document.getElementById('room-grid');
  const loader = document.getElementById('loader');
  const loaderBar = document.getElementById('loader-bar');
  const loaderCount = document.getElementById('loader-count');
  const loaderErr = document.getElementById('loader-err');
  const stage = document.getElementById('stage');
  const missingStage = document.getElementById('missing-stage');
  const missingTitle = document.getElementById('missing-title');
  const canvas = document.getElementById('walkthrough-canvas');
  const ctx = canvas.getContext('2d');
  const runway = document.getElementById('runway');
  const sceneOverlay = document.getElementById('scene-overlay');
  const sceneEyebrow = document.getElementById('scene-eyebrow');
  const sceneTitle = document.getElementById('scene-title');
  const sceneDesc = document.getElementById('scene-desc');
  const sceneHighlights = document.getElementById('scene-highlights');
  const hudBottom = document.getElementById('hud-bottom');
  const hudFill = document.getElementById('hud-fill');
  const hudReadout = document.getElementById('hud-readout');

  let activeIdx = 0;
  let activeFrames = [];
  let frameCache = new Map(); // URL -> HTMLImageElement (memory-safe reuse)
  let targetFrame = 0;
  let currentFrame = 0;
  let lastDrawn = -1;
  let loadToken = 0;

  // Build Floating Room Nav Pills
  ROOMS.forEach((room, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'room-pill' + (idx === 0 ? ' is-active' : '');
    btn.textContent = room.label;
    btn.dataset.roomId = room.id;
    btn.addEventListener('click', () => selectRoom(room.id, true));
    navScroll.appendChild(btn);
  });

  // Build Below-the-Fold Room Highlight Grid
  ROOMS.filter((r) => r.id !== 'home').forEach((room) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'room-card';
    card.addEventListener('click', () => selectRoom(room.id, true));
    const thumbHtml = room.thumb
      ? `<img src="${room.thumb}" alt="${room.title} — NammaNest luxury modern Indian interior design concept" loading="lazy" />`
      : `<div class="room-thumb-missing">Coming Soon<br/>Dedicated Bathroom footage pending</div>`;
    card.innerHTML = `
      <div class="room-thumb">${thumbHtml}</div>
      <div class="room-card-body">
        <small>${room.status}</small>
        <h3>${room.title}</h3>
        <p>${room.highlights.slice(0, 2).join(' · ')}</p>
      </div>
    `;
    roomGrid.appendChild(card);
  });

  // Canvas resize
  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    lastDrawn = -1;
    drawFrame(Math.round(currentFrame));
  }

  function drawFrame(index) {
    if (!activeFrames.length) return;
    const safe = Math.max(0, Math.min(activeFrames.length - 1, index));
    let img = activeFrames[safe];
    if (!img || !img.complete || !img.naturalWidth) {
      for (let off = 1; off < activeFrames.length; off++) {
        const l = activeFrames[safe - off];
        const r = activeFrames[safe + off];
        if (l && l.complete && l.naturalWidth) { img = l; break; }
        if (r && r.complete && r.naturalWidth) { img = r; break; }
      }
    }
    if (!img || !img.naturalWidth) return;

    const cw = window.innerWidth;
    const ch = window.innerHeight;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const scale = Math.max(cw / iw, ch / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, (cw - dw) * 0.5, (ch - dh) * 0.5, dw, dh);
    lastDrawn = safe;
  }

  function preloadRoomFrames(room) {
    const token = ++loadToken;
    activeFrames = new Array(room.frames.length);
    let done = 0;
    let errors = 0;

    if (room.missing || !room.frames.length) {
      loader.classList.add('is-done');
      return;
    }

    loaderErr.style.display = 'none';
    loaderBar.style.width = '0%';
    loaderCount.textContent = `Loading 0 / ${room.frames.length} frames · ${room.label}`;
    loader.classList.remove('is-done');

    const finish = () => {
      if (token !== loadToken) return;
      loader.classList.add('is-done');
      drawFrame(0);
    };

    room.frames.forEach((src, i) => {
      if (frameCache.has(src)) {
        const cached = frameCache.get(src);
        activeFrames[i] = cached;
        done++;
        if (i === 0) drawFrame(0);
        const pct = Math.round(((done + errors) / room.frames.length) * 100);
        loaderBar.style.width = pct + '%';
        loaderCount.textContent = `Loading ${done} / ${room.frames.length} frames · ${room.label}`;
        if (done + errors >= room.frames.length) setTimeout(finish, 80);
        return;
      }

      const img = new Image();
      img.decoding = 'async';
      img.src = src;
      img.onload = () => {
        if (token !== loadToken) return;
        frameCache.set(src, img);
        activeFrames[i] = img;
        done++;
        if (i === 0) drawFrame(0);
        const pct = Math.round(((done + errors) / room.frames.length) * 100);
        loaderBar.style.width = pct + '%';
        loaderCount.textContent = `Loading ${done} / ${room.frames.length} frames · ${room.label}`;
        if (done + errors >= room.frames.length) setTimeout(finish, 140);
      };
      img.onerror = () => {
        if (token !== loadToken) return;
        errors++;
        loaderErr.style.display = 'block';
        if (done + errors >= room.frames.length) setTimeout(finish, 320);
      };
    });
  }

  function selectRoom(roomId, scrollTop = false, pushHistory = true) {
    const idx = ROOMS.findIndex((r) => r.id === roomId);
    if (idx === -1) return;
    activeIdx = idx;
    const room = ROOMS[idx];

    // Update URL hash so browser Back / Forward navigates visited rooms
    const targetHash = '#' + room.id;
    if (window.location.hash !== targetHash) {
      if (pushHistory && history.pushState) {
        history.pushState({ roomId: room.id }, '', targetHash);
      } else if (history.replaceState) {
        history.replaceState({ roomId: room.id }, '', targetHash);
      }
    }

    // Active nav button
    document.querySelectorAll('.room-pill').forEach((btn) => {
      const isAct = btn.dataset.roomId === room.id;
      btn.classList.toggle('is-active', isAct);
      if (isAct) btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    });

    // Update overlay copy
    sceneEyebrow.textContent = room.eyebrow;
    sceneTitle.textContent = room.title;
    sceneDesc.textContent = room.desc;
    sceneHighlights.innerHTML = room.highlights.map((h) => `<li>${h}</li>`).join('');

    // Always clear leftover canvas pixels before switching rooms
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    lastDrawn = -1;
    targetFrame = 0;
    currentFrame = 0;

    // Toggle missing footage placeholder vs live canvas
    if (room.missing) {
      stage.classList.add('is-hidden');
      missingStage.classList.add('is-show');
      missingTitle.textContent = `${room.title} — Coming Soon`;
      runway.classList.add('is-short');
      hudReadout.textContent = 'COMING SOON';
      hudFill.style.width = '0%';
      loader.classList.add('is-done');
    } else {
      missingStage.classList.remove('is-show');
      stage.classList.remove('is-hidden');
      runway.classList.toggle('is-short', false);
      runway.style.height = room.id === 'home' ? '620vh' : (room.frames.length < 25 ? '220vh' : '320vh');
      preloadRoomFrames(room);
    }

    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    }
    onScroll();
  }

  function onScroll() {
    const maxScroll = Math.max(1, runway.offsetHeight - window.innerHeight);
    const p = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    const pastRunway = window.scrollY > runway.offsetHeight - window.innerHeight * 0.42;
    const pastCanvas = window.scrollY >= runway.offsetHeight;

    sceneOverlay.classList.toggle('is-hidden', pastRunway);
    hudBottom.classList.toggle('is-hidden', pastRunway);
    // Hide the fixed walkthrough canvas completely once scrolled into portfolio sections & footer
    stage.classList.toggle('is-hidden', ROOMS[activeIdx].missing || pastCanvas);
    missingStage.style.opacity = pastRunway ? '0' : '1';
    missingStage.style.pointerEvents = pastRunway ? 'none' : 'auto';

    if (!ROOMS[activeIdx].missing && activeFrames.length) {
      targetFrame = p * (activeFrames.length - 1);
      hudFill.style.width = (p * 100).toFixed(2) + '%';
      const cur = Math.round(p * (activeFrames.length - 1)) + 1;
      hudReadout.textContent = `${ROOMS[activeIdx].label.toUpperCase()} · ${String(cur).padStart(3, '0')} / ${activeFrames.length}`;
    }
  }

  function tick() {
    if (!ROOMS[activeIdx].missing && activeFrames.length) {
      const ease = reduced ? 1 : 0.14;
      currentFrame += (targetFrame - currentFrame) * ease;
      const r = Math.round(currentFrame);
      if (r !== lastDrawn) drawFrame(r);
    }
    requestAnimationFrame(tick);
  }

  // Prev / Next / Home Tour buttons
  document.getElementById('btn-prev').addEventListener('click', () => {
    selectRoom(ROOMS[(activeIdx - 1 + ROOMS.length) % ROOMS.length].id, true);
  });
  document.getElementById('btn-next').addEventListener('click', () => {
    selectRoom(ROOMS[(activeIdx + 1) % ROOMS.length].id, true);
  });
  document.getElementById('btn-home-tour').addEventListener('click', () => selectRoom('home', true));
  document.getElementById('btn-explore').addEventListener('click', () => {
    const target = Math.min(runway.offsetHeight * 0.25, 420);
    window.scrollTo({ top: target, behavior: reduced ? 'auto' : 'smooth' });
  });
  document.getElementById('btn-missing-home').addEventListener('click', () => selectRoom('home', true));

  // Demo Enquiry Form
  document.getElementById('enquiry-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = document.getElementById('form-msg');
    msg.style.display = 'block';
    msg.textContent = 'Demo submission recorded locally only. No live backend or real business email is connected.';
  });

  // Boot from URL hash if valid
  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('hashchange', () => {
    const h = window.location.hash.replace('#', '');
    if (h && ROOMS.some((r) => r.id === h) && h !== ROOMS[activeIdx].id) {
      selectRoom(h, true, false);
    }
  });

  resizeCanvas();
  const initialHash = window.location.hash.replace('#', '');
  selectRoom(ROOMS.some((r) => r.id === initialHash) ? initialHash : 'home', false, false);
  tick();
})();
