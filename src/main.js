import './styles/main.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { renderDisplayText } from './utils/glyphs.js';
import {
  CITIES,
  INTRO_VERSES,
  TRAITS,
  POSTCARD_STACK_INTRO,
  RAGA_TRACKS,
  FOOD_PANELS,
  CREATORS,
  OUTRO_VERSES,
  ARCHIVE_GALLERY
} from './data/content.js';
import { RagaAudioPlayer } from './audio/ragaPlayer.js';

gsap.registerPlugin(ScrollTrigger);

const SWALLOW_SVG = `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
  <path d="M9 28 C18 23, 27 20, 34 25 C40 16, 49 11, 56 12 C49 20, 44 27, 40 31 C45 36, 48 44, 51 52 C42 46, 36 41, 31 36 C24 39, 17 44, 12 49 C15 41, 18 35, 22 31 C16 30, 12 29, 9 28 Z" fill="#161616" stroke="#e4d6be" stroke-width="2.5" stroke-linejoin="round"/>
</svg>`;

const CHAPTERS = [
  { id: 'intro', num: '01', label: 'Intro & Cities' },
  { id: 'story', num: '02', label: 'Verses & Spirit' },
  { id: 'nature', num: '03', label: 'Himalayas & Nature' },
  { id: 'flora', num: '04', label: 'Botanical Folio' },
  { id: 'rhythm', num: '05', label: 'Raga & Poetry' },
  { id: 'sound', num: '06', label: 'Language & Sound' },
  { id: 'food', num: '07', label: 'Indian Cuisine' },
  { id: 'creation', num: '08', label: 'Creators & Craft' },
  { id: 'outro', num: '09', label: 'Outro & Closing' }
];

function formatNumber(n) {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function buildAppHTML() {
  const firstCity = CITIES[0];
  const outroCity = CITIES[1];

  return `
    <!-- SECTION 1: INTRO SPLIT GRID (REVERSED: INTERACTIVE CITY CARD LEFT, MONUMENTAL TYPE RIGHT) -->
    <section id="intro" class="split-section split-section--reverse">
      <div class="split-panel-editorial">
        <div>
          <h1 class="display-heading display-xl" aria-label="MY LITTLE LETTER TO INDIA">
            ${renderDisplayText('MY L[I]TTLE<br>L[E]TT[E]R TO<br>[I]ND[I][A]')}
          </h1>
        </div>
        <div>
          <p class="display-heading display-lg" aria-label="JUST READ">
            ${renderDisplayText('J[U]ST R[E][A]D')}
          </p>
        </div>
      </div>

      <div class="split-panel-grid">
        <div class="grid-box grid-box--bar">
          <span>Intro:</span>
          <span class="bar-meta">01 / 09 — Republic of India</span>
        </div>

        <div class="grid-box grid-box--grow" id="intro-city-box">
          <div>
            <div class="city-tabs" role="tablist" aria-label="Indian Cities">
              ${CITIES.map(
                (city, idx) => `
                <button
                  class="city-tab ${idx === 0 ? 'is-active' : ''}"
                  type="button"
                  role="tab"
                  aria-selected="${idx === 0}"
                  data-city-scope="intro"
                  data-city-index="${idx}"
                >${city.name}</button>`
              ).join('')}
            </div>

            <div class="city-stage">
              <div class="torn-frame city-frame" id="intro-city-frame">
                <img src="${firstCity.image}" alt="${firstCity.name}" id="intro-city-img" />
                <span class="torn-frame-tag" id="intro-city-tag">${firstCity.name}</span>
              </div>

              <div class="city-meta-col">
                <div class="city-coords" id="intro-city-coords">${firstCity.coords}</div>
                <p class="city-caption" id="intro-city-caption">${firstCity.caption}</p>
                <div class="city-thumbs">
                  ${CITIES.slice(0, 4)
                    .map(
                      (c, i) => `
                    <button
                      type="button"
                      class="city-mini-thumb ${i === 0 ? 'is-active' : ''}"
                      data-city-scope="intro"
                      data-city-index="${i}"
                      aria-label="View ${c.name}"
                    >
                      <img src="${c.image}" alt="${c.name} thumbnail" />
                    </button>`
                    )
                    .join('')}
                </div>
              </div>
            </div>
          </div>

          <div class="population-footer">
            <div>
              <div class="population-label">Population:</div>
              <div class="population-number" id="intro-city-pop">${formatNumber(firstCity.population)}</div>
            </div>
            <span class="region-pill" id="intro-city-region">${firstCity.region}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 2: POETIC VERSES + 2x2 TRAITS GRID LEFT, FANNED POSTCARDS RIGHT -->
    <section id="story" class="story-split">
      <div class="story-left-grid">
        <div class="grid-box grid-box--bar">
          <span>India:</span>
          <span class="bar-meta">02 / 09 — Living Verse</span>
        </div>

        <div class="grid-box verse-box" id="intro-verses">
          ${INTRO_VERSES.map(
            (v, i) => `
            <article class="verse-item ${i === 0 ? 'is-active' : ''}">
              <p class="verse-native">${v.native}</p>
              <p class="verse-english">${v.english}</p>
            </article>`
          ).join('')}
        </div>

        <div class="traits-grid">
          ${TRAITS.map(
            (t, i) => `
            <button type="button" class="trait-card ${i === 1 ? 'is-selected' : ''}" data-trait-index="${i}">
              <span class="trait-en">${t.english}</span>
              <span class="trait-native">${t.native}</span>
              <span class="trait-note">${t.note}</span>
            </button>`
          ).join('')}
        </div>
      </div>

      <div class="story-right-stage">
        <div class="display-heading display-lg" aria-label="INDIA">
          ${renderDisplayText('[I]ND[I][A]')}
        </div>

        <div class="postcard-stack-wrap" id="intro-stack">
          ${POSTCARD_STACK_INTRO.map(
            (card, i) => `
            <div
              class="torn-frame stacked-card"
              data-stack-card="${i}"
              style="transform: rotate(${card.rotate}deg); z-index: ${i + 1};"
            >
              <img src="${card.image}" alt="${card.label}" />
              <span class="torn-frame-tag">${card.label}</span>
            </div>`
          ).join('')}
        </div>

        <div class="display-heading display-lg" aria-label="AND YOU WILL UNDERSTAND ME">
          ${renderDisplayText('[A]ND YO[U] W[I]LL<br>[U]ND[E]RST[A]ND M[E]')}
        </div>
      </div>
    </section>

    <!-- SECTION 3: DARK FULL-BLEED PARALLAX CHAPTER — NATURE -->
    <section id="nature" class="nature-chapter">
      <div class="swallow-motif swallow-motif--1">${SWALLOW_SVG}</div>
      <div class="swallow-motif swallow-motif--2">${SWALLOW_SVG}</div>
      <div class="swallow-motif swallow-motif--3">${SWALLOW_SVG}</div>

      <div class="nature-title-wrap" id="nature-title-wrap">
        <h2 class="display-heading nature-title" aria-label="NATURE">
          ${renderDisplayText('[N][A]T[U]R[E]')}
        </h2>
      </div>

      <div class="nature-ridge-layer" id="nature-ridge-layer">
        <div class="hand-note nature-note-pin">
          It's all about Indian monsoon &amp; earth.
        </div>
        <img
          src="./assets/himalayas-ridge.jpg"
          alt="Engraved Himalayan mountain contours"
          class="nature-ridge-img"
        />
      </div>
    </section>

    <!-- SECTION 4: BOTANICAL FOLIO SPLIT (BOOKS LEFT, TYPOGRAPHY RIGHT) -->
    <section id="flora" class="split-section split-section--reverse">
      <div class="split-panel-editorial">
        <h2 class="display-heading display-lg" aria-label="EVERYDAY I LOOK, BREATHE AND FEEL">
          ${renderDisplayText('[E]V[E]RYD[A]Y [I] LOOK,<br>BR[E][A]TH[E] [A]ND<br>F[E][E]L')}
        </h2>

        <p class="display-heading display-lg" aria-label="IT'S ALL ABOUT INDIAN NATURE">
          ${renderDisplayText('[I]T\'S [A]LL [A]BO[U]T<br>[I]ND[I][A]N<br>[N][A]T[U]R[E].')}
        </p>
      </div>

      <div class="split-panel-grid">
        <div class="grid-box grid-box--bar">
          <span>Flora &amp; Fauna:</span>
          <span class="bar-meta">04 / 09 — Botanical Archive</span>
        </div>

        <div class="grid-box grid-box--grow">
          <div class="folio-collage">
            <div class="torn-frame folio-book folio-book--back">
              <img src="./assets/botanical-folio.jpg" alt="Indian Botanical Folio Back" />
            </div>
            <div class="torn-frame folio-book folio-book--front">
              <img src="./assets/botanical-folio.jpg" alt="Indian Botanical Folio Front" />
              <span class="torn-frame-tag">VANASPATI FOLIO</span>
            </div>
            <div class="hand-note folio-note">
              How not to love it?<br>♡
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 5: DARK RHYTHM & POETRY CHAPTER -->
    <section id="rhythm" class="soul-chapter">
      <div class="swallow-motif swallow-motif--1">${SWALLOW_SVG}</div>
      <div class="swallow-motif swallow-motif--2">${SWALLOW_SVG}</div>

      <h2 class="display-heading display-xl soul-heading" aria-label="EVERY LINE OF A RAGA OR A POEM GOES STRAIGHT TO MY SOUL">
        ${renderDisplayText('[E]V[E]RY L[I]N[E]<br>OF [A] R[A]G[A] OR [A] PO[E]M<br>GO[E]S STR[A][I]GHT<br>TO MY SO[U]L.')}
      </h2>

      <div class="soul-collage-wrap" id="soul-collage">
        <img
          src="./assets/sitar-collage.jpg"
          alt="Engraved classical sitar and lotus collage"
          class="soul-collage-img"
        />
      </div>
    </section>

    <!-- SECTION 6: LANGUAGE & SOUND INTERACTIVE RAGA PLAYER -->
    <section id="sound" class="split-section">
      <div class="split-panel-editorial">
        <h2 class="display-heading display-lg" aria-label="JUST SEARCH, TURN ON AND LISTEN TO">
          ${renderDisplayText('J[U]ST S[E][A]RCH,<br>T[U]R[N] O[N] [A]ND<br>L[I]ST[E]N TO.')}
        </h2>

        <p class="display-heading display-lg" aria-label="YOU WILL FEEL THIS MAGIC">
          ${renderDisplayText('YO[U] W[I]LL F[E][E]L<br>TH[I]S M[A]G[I]C.')}
        </p>
      </div>

      <div class="split-panel-grid">
        <div class="grid-box grid-box--bar">
          <span>Language &amp; Raga:</span>
          <span class="bar-meta">06 / 09 — Interactive Web Audio</span>
        </div>

        <div class="grid-box grid-box--grow">
          <div class="raga-stage">
            <div class="raga-composition">
              <div class="raga-player-card" id="raga-card">
                <div class="raga-player-inner">
                  <div class="raga-top-row">
                    <button
                      type="button"
                      id="raga-play-btn"
                      class="raga-play-btn"
                      aria-label="Play Indian Raga audio"
                    >
                      <svg id="raga-play-icon" viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </button>
                    <div>
                      <div class="raga-title" id="raga-title">${RAGA_TRACKS[0].title}</div>
                      <div class="raga-sub" id="raga-sub">${RAGA_TRACKS[0].composer} · ${RAGA_TRACKS[0].duration}</div>
                    </div>
                  </div>

                  <div class="raga-wave" id="raga-wave">
                    ${Array.from({ length: 24 })
                      .map((_, i) => {
                        const h = 18 + ((i * 19) % 72);
                        return `<span class="raga-bar" style="height:${h}%"></span>`;
                      })
                      .join('')}
                  </div>

                  <div class="raga-track-pills">
                    ${RAGA_TRACKS.map(
                      (t, i) => `
                      <button type="button" class="raga-pill ${i === 0 ? 'is-active' : ''}" data-track-index="${i}">
                        ${t.id === 'yaman' ? 'Raga Yaman' : 'Raga Bhairavi'}
                      </button>`
                    ).join('')}
                  </div>
                </div>
              </div>

              <div class="torn-frame tagore-frame">
                <img src="./assets/tagore-portrait.jpg" alt="Engraved portrait of Rabindranath Tagore" />
                <span class="torn-frame-tag">TAGORE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 7: CUISINE — SUNLIT SAFFRON-YELLOW HORIZONTAL SHOWCASE -->
    <section id="food" class="food-chapter">
      <div class="food-header-bar">
        <span>07 / 09 — Culinary Heritage</span>
        <div class="food-controls">
          <button type="button" class="food-nav-btn" id="food-prev" aria-label="Previous dish">←</button>
          <button type="button" class="food-nav-btn" id="food-next" aria-label="Next dish">→</button>
        </div>
      </div>

      <div class="food-track" id="food-track">
        ${FOOD_PANELS.map(
          (panel) => `
          <div class="food-slide">
            <h2 class="display-heading display-giant food-word">
              ${renderDisplayText(panel.word)}
            </h2>
            <img src="${panel.image}" alt="${panel.caption}" class="food-cutout" />
            <div class="hand-note food-slide-note">${panel.note}</div>
            <p class="food-slide-caption">${panel.caption}</p>
          </div>`
        ).join('')}
      </div>
    </section>

    <!-- SECTION 8: CREATION — MODULAR CIRCLE GRID -->
    <section id="creation" class="split-section">
      <div class="split-panel-editorial">
        <h2 class="display-heading display-lg" aria-label="THERE ARE SO MANY TALENTED PEOPLE HERE IN INDIA">
          ${renderDisplayText('TH[E]R[E] [A]R[E] SO<br>M[A][N]Y T[A]L[E][N]T[E]D<br>P[E]OPL[E] H[E][R][E]<br>[I]N [I]ND[I][A]')}
        </h2>

        <p class="display-heading display-lg" aria-label="CREATION SURROUNDS ME IN EVERYDAY LIFE">
          ${renderDisplayText('CR[E][A]T[I]ON<br>S[U]RRO[U][N]DS M[E]<br>[I]N [E]V[E]RYD[A]Y L[I]F[E]')}
        </p>
      </div>

      <div class="split-panel-grid">
        <div class="grid-box grid-box--bar">
          <span>Creation:</span>
          <span class="bar-meta">08 / 09 — Pioneers &amp; Studios</span>
        </div>

        ${CREATORS.map(
          (group, gIdx) => `
          <div class="grid-box creation-tray">
            <div class="creation-tray-title">${group.category}</div>
            <div class="circle-row">
              ${group.items
                .map(
                  (item, idx) => `
                <div class="creator-circle ${gIdx === 1 && idx === 2 ? 'is-featured' : ''}" tabindex="0">
                  <span class="creator-name">${item.name}</span>
                  <span class="creator-role">${item.role}<br>${item.location}</span>
                </div>`
                )
                .join('')}
            </div>
          </div>`
        ).join('')}
      </div>
    </section>

    <!-- SECTION 9: OUTRO MIRROR GRID & CLOSING VERSES -->
    <section id="outro" class="split-section">
      <div class="split-panel-editorial">
        <div>
          <h2 class="display-heading display-xl" aria-label="MY LITTLE LETTER TO INDIA">
            ${renderDisplayText('MY L[I]TTLE<br>L[E]TT[E]R TO<br>[I]ND[I][A]')}
          </h2>
        </div>

        <div class="postcard-stack-wrap" style="margin: 2rem 0; width: min(350px, 82%);">
          <div class="torn-frame stacked-card" style="transform: rotate(-6deg); z-index: 1;">
            <img src="./assets/hampi-chariot.jpg" alt="Hampi Stone Chariot" />
          </div>
          <div class="torn-frame stacked-card" style="transform: rotate(4deg); z-index: 2;">
            <img src="./assets/udaipur-palace.jpg" alt="Udaipur Lake Palace" />
            <span class="torn-frame-tag">UDAIPUR</span>
          </div>
        </div>

        <div>
          <p class="display-heading display-lg" aria-label="HOW NOT TO LOVE YOU?">
            ${renderDisplayText('HOW [N]OT<br>TO LOV[E] YO[U]?')}
          </p>
        </div>
      </div>

      <div class="split-panel-grid">
        <div class="grid-box grid-box--bar">
          <span>Outro:</span>
          <span class="bar-meta">09 / 09 — 1947 — 2026</span>
        </div>

        <div class="grid-box">
          <div class="city-tabs" role="tablist" aria-label="Outro Indian Cities">
            ${CITIES.map(
              (city, idx) => `
              <button
                class="city-tab ${idx === 1 ? 'is-active' : ''}"
                type="button"
                role="tab"
                aria-selected="${idx === 1}"
                data-city-scope="outro"
                data-city-index="${idx}"
              >${city.name}</button>`
            ).join('')}
          </div>

          <div class="city-stage">
            <div class="torn-frame city-frame">
              <img src="${outroCity.image}" alt="${outroCity.name}" id="outro-city-img" />
              <span class="torn-frame-tag" id="outro-city-tag">${outroCity.name}</span>
            </div>

            <div class="city-meta-col">
              <div class="city-coords" id="outro-city-coords">${outroCity.coords}</div>
              <p class="city-caption" id="outro-city-caption">${outroCity.caption}</p>
            </div>
          </div>

          <div class="population-footer">
            <div>
              <div class="population-label">Population:</div>
              <div class="population-number" id="outro-city-pop">${formatNumber(outroCity.population)}</div>
            </div>
            <span class="region-pill" id="outro-city-region">${outroCity.region}</span>
          </div>
        </div>

        <div class="grid-box verse-box" id="outro-verses">
          ${OUTRO_VERSES.map(
            (v, i) => `
            <article class="verse-item ${i === 1 ? 'is-active' : ''}">
              <p class="verse-native">${v.native}</p>
              <p class="verse-english">${v.english}</p>
            </article>`
          ).join('')}
        </div>
      </div>
    </section>

    <footer class="colophon-bar">
      <span>My Little Letter to India — Editorial Grid Edition</span>
      <span>1947 — 2026 · Built with bespoke woodcut engravings &amp; Web Audio Raga</span>
    </footer>
  `;
}

function initCitySwitchers() {
  const popAnimState = { intro: CITIES[0].population, outro: CITIES[1].population };

  document.querySelectorAll('[data-city-scope]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const scope = btn.dataset.cityScope;
      const idx = Number(btn.dataset.cityIndex);
      const city = CITIES[idx];
      if (!city) return;

      document.querySelectorAll(`[data-city-scope="${scope}"]`).forEach((el) => {
        const isMatch = Number(el.dataset.cityIndex) === idx;
        el.classList.toggle('is-active', isMatch);
        if (el.getAttribute('role') === 'tab') {
          el.setAttribute('aria-selected', String(isMatch));
        }
      });

      const img = document.getElementById(`${scope}-city-img`);
      const tag = document.getElementById(`${scope}-city-tag`);
      const coords = document.getElementById(`${scope}-city-coords`);
      const caption = document.getElementById(`${scope}-city-caption`);
      const region = document.getElementById(`${scope}-city-region`);
      const popEl = document.getElementById(`${scope}-city-pop`);

      gsap.fromTo(
        img,
        { opacity: 0.35, scale: 1.05 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.45,
          ease: 'power2.out',
          onStart: () => {
            img.src = city.image;
            img.alt = city.name;
            tag.textContent = city.name;
            coords.textContent = city.coords;
            caption.textContent = city.caption;
            region.textContent = city.region;
          }
        }
      );

      const counterObj = { val: popAnimState[scope] };
      gsap.to(counterObj, {
        val: city.population,
        duration: 0.65,
        ease: 'power2.out',
        onUpdate: () => {
          popEl.textContent = formatNumber(Math.round(counterObj.val));
        },
        onComplete: () => {
          popAnimState[scope] = city.population;
        }
      });
    });
  });
}

function initTraitCards() {
  const cards = document.querySelectorAll('.trait-card');
  cards.forEach((card) => {
    card.addEventListener('click', () => {
      cards.forEach((c) => c.classList.remove('is-selected'));
      card.classList.add('is-selected');
    });
  });
}

function initPostcardStack() {
  const cards = Array.from(document.querySelectorAll('#intro-stack [data-stack-card]'));
  let topZ = cards.length + 2;

  cards.forEach((card) => {
    card.addEventListener('click', () => {
      topZ += 1;
      card.style.zIndex = String(topZ);
      gsap.fromTo(
        card,
        { scale: 0.94 },
        { scale: 1, duration: 0.35, ease: 'back.out(1.7)' }
      );
    });
  });
}

function initRagaPlayer() {
  const card = document.getElementById('raga-card');
  const playBtn = document.getElementById('raga-play-btn');
  const playIcon = document.getElementById('raga-play-icon');
  const titleEl = document.getElementById('raga-title');
  const subEl = document.getElementById('raga-sub');
  const bars = Array.from(document.querySelectorAll('#raga-wave .raga-bar'));
  const pills = Array.from(document.querySelectorAll('.raga-pill'));

  let activeTrackIdx = 0;

  const player = new RagaAudioPlayer((step) => {
    bars.forEach((bar, i) => {
      const lit = i <= (step * 2) % bars.length;
      bar.classList.toggle('is-lit', lit);
      const dynamicH = 18 + Math.round((Math.sin(step * 0.9 + i * 0.7) * 0.5 + 0.5) * 76);
      bar.style.height = `${dynamicH}%`;
    });
  });

  function setPlayingUI(playing) {
    card.classList.toggle('is-playing', playing);
    playIcon.innerHTML = playing
      ? '<path d="M6 5h4v14H6zm8 0h4v14h-4z"/>'
      : '<path d="M8 5v14l11-7z"/>';
  }

  playBtn.addEventListener('click', () => {
    const playing = player.toggle(RAGA_TRACKS[activeTrackIdx]);
    setPlayingUI(playing);
  });

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      activeTrackIdx = Number(pill.dataset.trackIndex);
      const track = RAGA_TRACKS[activeTrackIdx];
      pills.forEach((p) => p.classList.toggle('is-active', p === pill));
      titleEl.textContent = track.title;
      subEl.textContent = `${track.composer} · ${track.duration}`;
      if (player.isPlaying) {
        player.stop();
        player.play(track);
      }
    });
  });
}

function initFoodShowcase() {
  const track = document.getElementById('food-track');
  const prevBtn = document.getElementById('food-prev');
  const nextBtn = document.getElementById('food-next');
  let slideIdx = 0;

  function goTo(idx) {
    slideIdx = (idx + FOOD_PANELS.length) % FOOD_PANELS.length;
    track.style.transform = `translateX(-${slideIdx * 100}%)`;
  }

  prevBtn.addEventListener('click', () => goTo(slideIdx - 1));
  nextBtn.addEventListener('click', () => goTo(slideIdx + 1));
}

function initOverlayNav(lenis) {
  const overlay = document.getElementById('nav-overlay');
  const openBtn = document.getElementById('menu-toggle');
  const closeBtn = document.getElementById('menu-close');
  const panel = document.getElementById('nav-panel');
  const tabs = Array.from(document.querySelectorAll('.nav-tab'));

  function renderView(view) {
    tabs.forEach((t) => t.classList.toggle('is-active', t.dataset.view === view));

    if (view === 'index') {
      panel.innerHTML = `
        <div class="nav-index-list">
          ${CHAPTERS.map(
            (ch) => `
            <button type="button" class="nav-jump-btn" data-jump="#${ch.id}">
              <span>${ch.label}</span>
              <span>${ch.num}</span>
            </button>`
          ).join('')}
        </div>
      `;
      panel.querySelectorAll('[data-jump]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = document.querySelector(btn.dataset.jump);
          closeOverlay();
          if (target) {
            if (lenis) {
              lenis.scrollTo(target, { duration: 1.1 });
            } else {
              target.scrollIntoView({ behavior: 'smooth' });
            }
          }
        });
      });
    } else if (view === 'archive') {
      panel.innerHTML = `
        <div class="nav-archive-grid">
          ${ARCHIVE_GALLERY.map(
            (item) => `
            <figure class="nav-archive-card">
              <img src="${item.image}" alt="${item.title}" />
              <figcaption><strong>${item.title}</strong><br>${item.year}</figcaption>
            </figure>`
          ).join('')}
        </div>
      `;
    } else {
      panel.innerHTML = `
        <p class="nav-story-copy">
          <strong>My Little Letter to India (1947 — 2026)</strong> is an editorial grid tribute celebrating
          the architecture, monsoon landscapes, classical ragas, cuisine, and creative minds of India.
          Crafted with stark hairline grids, bespoke woodcut halftone engravings on torn parchment,
          calligraphic display alternates, and live Web Audio raga synthesis.
        </p>
      `;
    }
  }

  function openOverlay() {
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    openBtn.setAttribute('aria-expanded', 'true');
    if (lenis) lenis.stop();
  }

  function closeOverlay() {
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    openBtn.setAttribute('aria-expanded', 'false');
    if (lenis) lenis.start();
  }

  openBtn.addEventListener('click', openOverlay);
  closeBtn.addEventListener('click', closeOverlay);
  tabs.forEach((tab) => tab.addEventListener('click', () => renderView(tab.dataset.view)));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
      closeOverlay();
    }
  });

  renderView('index');
}

function initScrollChoreography() {
  const lenis = new Lenis({
    duration: 1.15,
    smoothWheel: true
  });

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // Parallax Himalayan NATURE title rising from behind ridge
  gsap.fromTo(
    '#nature-title-wrap',
    { yPercent: 28 },
    {
      yPercent: -12,
      ease: 'none',
      scrollTrigger: {
        trigger: '#nature',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    }
  );

  // Postcard stack gentle fan on scroll
  gsap.to('#intro-stack [data-stack-card]', {
    rotation: (i) => [-12, 8, -5, 3][i] || 0,
    y: (i) => (i - 1.5) * 14,
    ease: 'none',
    scrollTrigger: {
      trigger: '#story',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    }
  });

  // Active verse highlight as user scrolls
  document.querySelectorAll('.verse-item').forEach((item) => {
    ScrollTrigger.create({
      trigger: item,
      start: 'top 68%',
      end: 'bottom 32%',
      onEnter: () => item.classList.add('is-active'),
      onEnterBack: () => item.classList.add('is-active'),
      onLeave: () => item.classList.remove('is-active'),
      onLeaveBack: () => item.classList.remove('is-active')
    });
  });

  // Subtle parallax on dark sitar collage
  gsap.fromTo(
    '#soul-collage',
    { y: 40 },
    {
      y: -25,
      ease: 'none',
      scrollTrigger: {
        trigger: '#rhythm',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    }
  );

  return lenis;
}

// Mount application
document.getElementById('app').innerHTML = buildAppHTML();

initCitySwitchers();
initTraitCards();
initPostcardStack();
initRagaPlayer();
initFoodShowcase();
const lenis = initScrollChoreography();
initOverlayNav(lenis);
