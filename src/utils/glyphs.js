/**
 * Expressive Obys-inspired calligraphic alternate glyphs.
 * Wrap any letter in [X] inside display headlines to render an inline SVG
 * calligraphic loop glyph that matches cap-height and stroke weight of the sans font.
 */

const GLYPH_SVGS = {
  A: `<svg class="glyph-svg glyph-a" viewBox="0 0 62 72" fill="none" aria-hidden="true">
    <path d="M9 62 C18 44, 34 10, 48 9 C54 8.5, 55 17, 51 31 L43 63" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M51 32 C39 30, 14 35, 11 50 C9 60, 21 66, 35 55 C45 47, 51 37, 54 31" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>
  </svg>`,
  E: `<svg class="glyph-svg glyph-e" viewBox="0 0 56 72" fill="none" aria-hidden="true">
    <path d="M12 43 C27 43, 49 34, 49 20 C49 11, 40 9, 30 14 C16 21, 9 39, 12 53 C15 64, 30 66, 46 56" stroke="currentColor" stroke-width="3.1" stroke-linecap="round"/>
    <path d="M11 43 L48 43" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`,
  I: `<svg class="glyph-svg glyph-i" viewBox="0 0 46 72" fill="none" aria-hidden="true">
    <path d="M11 15 C22 10, 35 12, 36 16 C37 22, 14 48, 12 57 C11 63, 22 65, 36 59" stroke="currentColor" stroke-width="3.1" stroke-linecap="round"/>
    <path d="M27 14 C23 28, 22 44, 24 61" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
  </svg>`,
  N: `<svg class="glyph-svg glyph-n" viewBox="0 0 64 72" fill="none" aria-hidden="true">
    <path d="M10 62 L21 11 C22 33, 35 58, 49 56 C57 55, 58 43, 50 36 C41 28, 26 29, 17 31" stroke="currentColor" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M47 11 L37 62" stroke="currentColor" stroke-width="3.0" stroke-linecap="round"/>
  </svg>`,
  R: `<svg class="glyph-svg glyph-r" viewBox="0 0 58 72" fill="none" aria-hidden="true">
    <path d="M11 62 L21 11" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M15 24 C24 10, 48 9, 49 23 C50 35, 32 40, 21 38 C32 42, 41 53, 47 62" stroke="currentColor" stroke-width="3.0" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  U: `<svg class="glyph-svg glyph-u" viewBox="0 0 62 72" fill="none" aria-hidden="true">
    <path d="M14 14 C26 11, 36 13, 25 22 C13 32, 9 47, 15 57 C21 65, 37 64, 46 49 L54 13" stroke="currentColor" stroke-width="3.1" stroke-linecap="round"/>
    <path d="M49 34 L44 62" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>
  </svg>`,
  O: `<svg class="glyph-svg glyph-o" viewBox="0 0 60 72" fill="none" aria-hidden="true">
    <path d="M36 11 C18 11, 8 28, 10 46 C12 60, 25 65, 39 59 C52 53, 54 34, 47 21 C41 11, 27 12, 20 22" stroke="currentColor" stroke-width="3.1" stroke-linecap="round"/>
  </svg>`,
  S: `<svg class="glyph-svg glyph-s" viewBox="0 0 52 72" fill="none" aria-hidden="true">
    <path d="M43 17 C37 9, 20 10, 16 21 C12 31, 24 35, 33 40 C44 46, 44 59, 30 63 C19 66, 10 60, 9 52" stroke="currentColor" stroke-width="3.1" stroke-linecap="round"/>
  </svg>`
};

/**
 * Parses a display string with [X] markers into mixed typographic HTML.
 * Preserves accessibility by setting aria-label on the wrapper and aria-hidden on SVGs.
 */
export function renderDisplayText(input) {
  return input
    .split('<br>')
    .map((line) =>
      line
        .split(' ')
        .map((word) => {
          const parsed = word.replace(/\[([A-Z])\]/g, (_, letter) => {
            const svg = GLYPH_SVGS[letter];
            if (!svg) return letter;
            return `<span class="glyph-alt" data-letter="${letter}">${svg}<span class="sr-only">${letter}</span></span>`;
          });
          return `<span class="display-word">${parsed}</span>`;
        })
        .join(' ')
    )
    .join('<br>');
}
