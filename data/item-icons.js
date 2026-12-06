// Původní ručně kreslené SVG ikony a jejich varianty. Kresby i barvy jsou zachovány.
export const RANDOM_CONTAINER_VARIANTS = [
      {
        key: 'cnt_crate_chestnut',
        label: 'Dřevěná bedna – kaštan',
        shape: 'crate',
        woodLight: '#9c5c30',
        woodMid: '#76411e',
        woodDark: '#4d270f',
        knot: '#3b1c09',
        trim: '#c98852',
        metal: '#94a3b8',
        nail: '#f1c46b'
      },
      {
        key: 'cnt_crate_oak',
        label: 'Dřevěná bedna – dub',
        shape: 'crate',
        woodLight: '#874f28',
        woodMid: '#633719',
        woodDark: '#3f200c',
        knot: '#2e1607',
        trim: '#b87b46',
        metal: '#cbd5e1',
        nail: '#d4a348'
      },
      {
        key: 'cnt_crate_walnut',
        label: 'Dřevěná bedna – ořech',
        shape: 'crate',
        woodLight: '#6b3d1e',
        woodMid: '#492711',
        woodDark: '#2c1507',
        knot: '#1e0d04',
        trim: '#9e6638',
        metal: '#78716c',
        nail: '#e2b058'
      },
      {
        key: 'cnt_sack_jute',
        label: 'Pytel – jutový (hnědý)',
        shape: 'sack',
        clothLight: '#8f582e',
        clothMid: '#693d1c',
        clothDark: '#43240e',
        foldShadow: '#2b1506',
        foldLight: '#b37646',
        rope: '#d4a348',
        ropeDark: '#855818'
      },
      {
        key: 'cnt_sack_earth',
        label: 'Pytel – zemitý (tmavě hnědý)',
        shape: 'sack',
        clothLight: '#734625',
        clothMid: '#522f16',
        clothDark: '#321b0b',
        foldShadow: '#1f0f05',
        foldLight: '#966139',
        rope: '#c49345',
        ropeDark: '#734b12'
      },
      {
        key: 'cnt_sack_charcoal',
        label: 'Pytel – uhlově černý',
        shape: 'sack',
        clothLight: '#43434a',
        clothMid: '#27272c',
        clothDark: '#141418',
        foldShadow: '#09090c',
        foldLight: '#646470',
        rope: '#b89f6b',
        ropeDark: '#574829'
      },
      {
        key: 'cnt_sack_soot',
        label: 'Pytel – tmavý sazový',
        shape: 'sack',
        clothLight: '#373d47',
        clothMid: '#1f242c',
        clothDark: '#0f1217',
        foldShadow: '#07090c',
        foldLight: '#566070',
        rope: '#a89f91',
        ropeDark: '#4b463f'
      },
    ];

    function makePotion(liquidTop, liquidBottom, rimColor) {
      return `
        <defs>
          <linearGradient id="${liquidTop.replace('#','')}_${liquidBottom.replace('#','')}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${liquidTop}" />
            <stop offset="100%" stop-color="${liquidBottom}" />
          </linearGradient>
        </defs>
        <rect x="16" y="5" width="8" height="4" rx="1.5" fill="#d97706" stroke="#fde68a" stroke-width="1"/>
        <path d="M17 9H23V13L29 21C31 24 31 32 27 35H13C9 32 9 24 11 21L17 13V9Z" fill="#1e293b" fill-opacity="0.45" stroke="${rimColor}" stroke-width="1.4"/>
        <path d="M12 23H28C29.5 26 29 31.5 26 34H14C11 31.5 10.5 26 12 23Z" fill="url(#${liquidTop.replace('#','')}_${liquidBottom.replace('#','')})"/>
        <circle cx="17" cy="28" r="1.5" fill="#ffffff" opacity="0.65"/>
        <circle cx="22.5" cy="26" r="1" fill="#ffffff" opacity="0.55"/>
        <path d="M13 17L11.5 22" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" opacity="0.5"/>
      `;
    }

    function makeArrow(headFill, headStroke, shaftAccent = '#fbbf24') {
      return `
        <line x1="8" y1="32" x2="29" y2="11" stroke="#d97706" stroke-width="2.4" stroke-linecap="round"/>
        <polygon points="34,6 24,9 31,16" fill="${headFill}" stroke="${headStroke}" stroke-width="1.2"/>
        <path d="M8 32L5 35M8 32L11 35M8 32L5 29" stroke="${shaftAccent}" stroke-width="1.6" stroke-linecap="round"/>
      `;
    }

    function makeRune(bgFill, borderStroke, glyphColor, kind) {
      let glyph = `<circle cx="20" cy="20" r="6" fill="none" stroke="${glyphColor}" stroke-width="2"/>`;
      if (kind === 'fire') {
        glyph = `<path d="M20 11C24 16 26 19 26 23C26 26.5 23.3 29 20 29C16.7 29 14 26.5 14 23C14 20 16 17.5 17.5 16C17.5 18 18.8 19 19.5 19C18.5 16 19 13 20 11Z" fill="${glyphColor}"/>`;
      } else if (kind === 'water') {
        glyph = `<path d="M20 11C25 17.5 27 21 27 24C27 27.8 23.9 30.5 20 30.5C16.1 30.5 13 27.8 13 24C13 21 15 17.5 20 11Z" fill="${glyphColor}" fill-opacity="0.85"/>`;
      } else if (kind === 'earth') {
        glyph = `<polygon points="20,11 30,28 10,28" fill="none" stroke="${glyphColor}" stroke-width="2.2"/><line x1="20" y1="16" x2="20" y2="28" stroke="${glyphColor}" stroke-width="1.8"/>`;
      } else if (kind === 'air') {
        glyph = `<path d="M11 16H24C26.5 16 28 14.5 28 12.5C28 10.5 26.5 9.5 25 10.5M10 21H27C29.5 21 31 22.5 31 24.5C31 26.5 29.5 27.5 28 26.5M13 26H21" fill="none" stroke="${glyphColor}" stroke-width="2" stroke-linecap="round"/>`;
      } else if (kind === 'life') {
        glyph = `<path d="M20 11V29M12 19H28" stroke="${glyphColor}" stroke-width="2.4" stroke-linecap="round"/><circle cx="20" cy="20" r="8.5" fill="none" stroke="${glyphColor}" stroke-width="1.4"/>`;
      } else if (kind === 'death') {
        glyph = `<circle cx="20" cy="17" r="5.5" fill="none" stroke="${glyphColor}" stroke-width="2"/><line x1="20" y1="22.5" x2="20" y2="30" stroke="${glyphColor}" stroke-width="2"/><line x1="15" y1="26.5" x2="25" y2="26.5" stroke="${glyphColor}" stroke-width="2"/>`;
      } else if (kind === 'lightning') {
        glyph = `<polyline points="22,10 14,21 20,21 17,30 26,18 20,18 22,10" fill="${glyphColor}"/>`;
      }
      return `
        <rect x="6" y="6" width="28" height="28" rx="6" fill="${bgFill}" stroke="${borderStroke}" stroke-width="1.6"/>
        <rect x="9.5" y="9.5" width="21" height="21" rx="4" fill="none" stroke="${borderStroke}" stroke-width="0.7" opacity="0.55"/>
        ${glyph}
      `;
    }



    export function getRandomContainerIconKey() {
      const idx = Math.floor(Math.random() * RANDOM_CONTAINER_VARIANTS.length);
      return RANDOM_CONTAINER_VARIANTS[idx].key;
    }


let svgGradSeed = 0;
    export function getItemIconSVG(iconKey, sizeClass = 'w-9 h-9', fillPercent = null) {
      svgGradSeed += 1;
      const g = `ig_${svgGradSeed}`;
      const pct = typeof fillPercent === 'number' ? Math.max(0, Math.min(100, fillPercent)) : 85;

      const makeContainerDrawing = (shape, fillHex, strokeHex, tieHex) => {
        if (shape === 'crate') {
          return `
            <ellipse cx="20" cy="36" rx="13" ry="2.2" fill="#090706" opacity="0.55"/>
            <rect x="7" y="8" width="26" height="26" rx="2" fill="${fillHex}" stroke="${strokeHex}" stroke-width="1.4"/>
            <line x1="7" y1="8" x2="33" y2="34" stroke="${tieHex}" stroke-width="1.8"/>
            <line x1="33" y1="8" x2="7" y2="34" stroke="${tieHex}" stroke-width="1.4" opacity="0.7"/>
            <rect x="7" y="8" width="26" height="26" rx="2" fill="none" stroke="${strokeHex}" stroke-width="2"/>
          `;
        }
        if (shape === 'parcel') {
          return `
            <ellipse cx="20" cy="35.5" rx="13" ry="2.2" fill="#090706" opacity="0.55"/>
            <rect x="7" y="10" width="26" height="22" rx="2.5" fill="${fillHex}" stroke="${strokeHex}" stroke-width="1.4"/>
            <line x1="20" y1="10" x2="20" y2="32" stroke="${tieHex}" stroke-width="2.2"/>
            <line x1="7" y1="21" x2="33" y2="21" stroke="${tieHex}" stroke-width="2.2"/>
            <path d="M20 10L15 5M20 10L25 5" stroke="${tieHex}" stroke-width="1.8"/>
          `;
        }
        return `
          <ellipse cx="20" cy="36" rx="13" ry="2.2" fill="#090706" opacity="0.55"/>
          <path d="M15 10H25L32 22C33.5 26 32 34 26 35H14C8 34 6.5 26 8 22L15 10Z" fill="${fillHex}" stroke="${strokeHex}" stroke-width="1.3"/>
          <path d="M14 12L20 15.5L26 12" fill="none" stroke="${tieHex}" stroke-width="2"/>
          <circle cx="20" cy="24" r="2.6" fill="${tieHex}" opacity="0.85"/>
        `;
      };

      const renderPaintedContainerVariant = (v) => {
        const gradId = `${g}_grad`;
        const shadowId = `${g}_shd`;

        if (v.shape === 'crate') {
          return `
            <defs>
              <linearGradient id="${gradId}" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="${v.woodLight}"/>
                <stop offset="52%" stop-color="${v.woodMid}"/>
                <stop offset="100%" stop-color="${v.woodDark}"/>
              </linearGradient>
              <radialGradient id="${shadowId}" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#050403" stop-opacity="0.72"/>
                <stop offset="100%" stop-color="#050403" stop-opacity="0"/>
              </radialGradient>
            </defs>
            <ellipse cx="20" cy="36.2" rx="14.5" ry="2.8" fill="url(#${shadowId})"/>
            <rect x="6.5" y="7.5" width="27" height="27" rx="2.5" fill="url(#${gradId})" stroke="${v.trim}" stroke-width="1.4"/>
            <line x1="7.5" y1="16.5" x2="32.5" y2="16.5" stroke="${v.woodDark}" stroke-width="1.4"/>
            <line x1="7.5" y1="25.5" x2="32.5" y2="25.5" stroke="${v.woodDark}" stroke-width="1.4"/>
            <line x1="7.5" y1="15.4" x2="32.5" y2="15.4" stroke="${v.woodLight}" stroke-width="0.7" opacity="0.5"/>
            <line x1="7.5" y1="24.4" x2="32.5" y2="24.4" stroke="${v.woodLight}" stroke-width="0.7" opacity="0.45"/>
            <path d="M10 12Q16 10.8 22 12.2M11 14Q17 13.3 24 14.3" fill="none" stroke="${v.woodLight}" stroke-width="0.85" opacity="0.55"/>
            <ellipse cx="24" cy="21" rx="2.4" ry="1.2" transform="rotate(-12 24 21)" fill="none" stroke="${v.knot}" stroke-width="1.05"/>
            <circle cx="24" cy="21" r="0.7" fill="${v.knot}"/>
            <path d="M9 29.5Q16 28.2 25 30" fill="none" stroke="${v.woodLight}" stroke-width="0.85" opacity="0.5"/>
            <line x1="8" y1="8.5" x2="32" y2="32.5" stroke="${v.trim}" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M6.5 13V7.5H12" fill="none" stroke="${v.metal}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M28 7.5H33.5V13" fill="none" stroke="${v.metal}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M6.5 29V34.5H12" fill="none" stroke="${v.metal}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M28 34.5H33.5V29" fill="none" stroke="${v.metal}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
            <rect x="6.5" y="7.5" width="27" height="27" rx="2.5" fill="none" stroke="${v.trim}" stroke-width="1.35"/>
            <circle cx="9.8" cy="10.8" r="1.05" fill="${v.nail}"/>
            <circle cx="30.2" cy="10.8" r="1.05" fill="${v.nail}"/>
            <circle cx="9.8" cy="31.2" r="1.05" fill="${v.nail}"/>
            <circle cx="30.2" cy="31.2" r="1.05" fill="${v.nail}"/>
            <circle cx="20" cy="20.5" r="1.05" fill="${v.nail}"/>
          `;
        }

        if (v.shape === 'sack') {
          return `
            <defs>
              <radialGradient id="${gradId}" cx="34%" cy="32%" r="72%">
                <stop offset="0%" stop-color="${v.clothLight}"/>
                <stop offset="58%" stop-color="${v.clothMid}"/>
                <stop offset="100%" stop-color="${v.clothDark}"/>
              </radialGradient>
              <radialGradient id="${shadowId}" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#050403" stop-opacity="0.75"/>
                <stop offset="100%" stop-color="#050403" stop-opacity="0"/>
              </radialGradient>
            </defs>
            <ellipse cx="20" cy="36.4" rx="15" ry="2.8" fill="url(#${shadowId})"/>
            <path d="M15.8 10.5L14.5 7.2L18 9.2L20 6.5L22 9.2L25.5 7.2L24.2 10.5L26.8 14.5C32 18.2 33.8 26 31 32.8C29.6 35 25.2 35.7 20 35.7C14.8 35.7 10.4 35 9 32.8C6.2 26 8 18.2 13.2 14.5L15.8 10.5Z" fill="url(#${gradId})" stroke="${v.foldLight}" stroke-width="1.35"/>
            <path d="M12.5 18.5C10.5 23.5 11.2 29.5 14 34.2" fill="none" stroke="${v.foldShadow}" stroke-width="1.7" stroke-linecap="round" opacity="0.85"/>
            <path d="M14 18.5C12.2 23.5 12.8 29.2 15.2 34" fill="none" stroke="${v.foldLight}" stroke-width="0.9" stroke-linecap="round" opacity="0.5"/>
            <path d="M20 18.5C19.4 24.5 19.6 29.5 20.4 34.8" fill="none" stroke="${v.foldShadow}" stroke-width="1.5" stroke-linecap="round" opacity="0.72"/>
            <path d="M27.5 18.5C29.5 23.5 28.8 29.5 26 34.2" fill="none" stroke="${v.foldShadow}" stroke-width="1.7" stroke-linecap="round" opacity="0.85"/>
            <path d="M26 18.5C27.8 23.5 27.2 29.2 24.8 34" fill="none" stroke="${v.foldLight}" stroke-width="0.9" stroke-linecap="round" opacity="0.5"/>
            <path d="M10.5 25.5L13 26.2M29.5 25.5L27 26.2M18 30.5L22 31.2" stroke="${v.foldLight}" stroke-width="0.8" opacity="0.45"/>
            <path d="M13.5 14.2C17.2 16.6 22.8 16.6 26.5 14.2" fill="none" stroke="${v.ropeDark}" stroke-width="3.2" stroke-linecap="round"/>
            <path d="M13.5 14.2C17.2 16.6 22.8 16.6 26.5 14.2" fill="none" stroke="${v.rope}" stroke-width="2.1" stroke-linecap="round"/>
            <path d="M23.5 15.6L26.8 20.2M21.8 15.9L23.2 20.5" fill="none" stroke="${v.rope}" stroke-width="1.45" stroke-linecap="round"/>
          `;
        }

        return `
          <defs>
            <linearGradient id="${gradId}" x1="0.1" y1="0" x2="0.9" y2="1">
              <stop offset="0%" stop-color="${v.wrapLight}"/>
              <stop offset="56%" stop-color="${v.wrapMid}"/>
              <stop offset="100%" stop-color="${v.wrapDark}"/>
            </linearGradient>
            <radialGradient id="${shadowId}" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#050403" stop-opacity="0.74"/>
              <stop offset="100%" stop-color="#050403" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <ellipse cx="20" cy="35.8" rx="14.5" ry="2.7" fill="url(#${shadowId})"/>
          <path d="M8.2 11.2L20 9.2L31.8 11.2L33.2 22L31.2 32.2L20 33.8L8.8 32.2L6.8 22Z" fill="url(#${gradId})" stroke="${v.edge}" stroke-width="1.45"/>
          <path d="M9.8 13.2L20 11.4L30.2 13.2" fill="none" stroke="${v.edge}" stroke-width="1.05" stroke-dasharray="2.2 1.8" opacity="0.75"/>
          <path d="M10.2 30.2L20 31.6L29.8 30.2" fill="none" stroke="${v.weave}" stroke-width="1.15" stroke-dasharray="2.5 1.8" opacity="0.8"/>
          <path d="M10.5 16.5L13.5 17.5M26.5 17.5L29.5 16.5M11.2 26.8L14.2 25.8M25.8 25.8L28.8 26.8" stroke="${v.weave}" stroke-width="1.1" stroke-linecap="round" opacity="0.8"/>
          <path d="M19.2 9.5V33.6" fill="none" stroke="${v.ropeShade}" stroke-width="2.6"/>
          <path d="M20.8 9.5V33.6" fill="none" stroke="${v.rope}" stroke-width="1.5"/>
          <path d="M7.2 21.2H32.8" fill="none" stroke="${v.ropeShade}" stroke-width="2.6"/>
          <path d="M7.2 22.8H32.8" fill="none" stroke="${v.rope}" stroke-width="1.5"/>
          <circle cx="20" cy="22" r="2.5" fill="${v.rope}" stroke="${v.wrapDark}" stroke-width="1"/>
          <path d="M20 9.8L14.2 5.2M20 9.8L25.8 5.2M20 9.8L17.2 4.6" fill="none" stroke="${v.rope}" stroke-width="1.65" stroke-linecap="round"/>
        `;
      };

      const makeRobe = (mainFill, trimColor, accentColor) => `
        <path d="M13 6L17 9H23L27 6L33 11L30 18L27 16L29 35H11L13 16L10 18L7 11L13 6Z" fill="${mainFill}" stroke="${trimColor}" stroke-width="1.4"/>
        <path d="M17 9L20 17L23 9" fill="none" stroke="${accentColor}" stroke-width="1.6"/>
        <line x1="20" y1="17" x2="20" y2="35" stroke="${accentColor}" stroke-width="1.3" stroke-dasharray="2 2"/>
        <line x1="11" y1="31" x2="29" y2="31" stroke="${accentColor}" stroke-width="1.5"/>
      `;

      const makeSwordVariant = (bladeFill, bladeStroke, guardFill, glowHex = null) => `
        ${glowHex ? `<circle cx="26" cy="14" r="9" fill="${glowHex}" opacity="0.28"/>` : ''}
        <defs><linearGradient id="${g}_sw" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="45%" stop-color="${bladeFill}"/><stop offset="100%" stop-color="${bladeStroke}"/></linearGradient></defs>
        <path d="M27 5L35 5L35 13L17 31L13 27Z" fill="url(#${g}_sw)" stroke="${bladeStroke}" stroke-width="1.3"/>
        <path d="M9 23L21 35L19 37L7 25Z" fill="${guardFill}" stroke="#451a03" stroke-width="1.1"/>
        <path d="M12 29L6 35L9 38L15 32Z" fill="#7c2d12"/>
      `;

      const makeDaggerVariant = (bladeFill, bladeStroke, guardFill, glowHex = null) => `
        ${glowHex ? `<circle cx="25" cy="15" r="7" fill="${glowHex}" opacity="0.3"/>` : ''}
        <path d="M26 9L32 9L32 15L20 27L17 24Z" fill="${bladeFill}" stroke="${bladeStroke}" stroke-width="1.3"/>
        <path d="M14 21L22 29L20.5 30.5L12.5 22.5Z" fill="${guardFill}" stroke="#451a03" stroke-width="1.1"/>
        <path d="M15 26L9 32L11.5 34.5L17.5 28.5Z" fill="#78350f"/>
      `;

      const makePowderMound = (fillHex, strokeHex) => `
        <path d="M6 31C8 22 14 17 20 17C26 17 32 22 34 31Z" fill="${fillHex}" stroke="${strokeHex}" stroke-width="1.3"/>
        <circle cx="13" cy="26" r="1.3" fill="#ffffff" opacity="0.5"/>
        <circle cx="24" cy="24" r="1.5" fill="#ffffff" opacity="0.5"/>
        <circle cx="28" cy="28" r="1" fill="#ffffff" opacity="0.5"/>
      `;

      const makeWand = (glowHex, coreHex) => `
        <line x1="8" y1="32" x2="28" y2="12" stroke="#92400e" stroke-width="3.2" stroke-linecap="round"/>
        <line x1="8" y1="32" x2="28" y2="12" stroke="#fbbf24" stroke-width="1" stroke-linecap="round"/>
        <circle cx="30" cy="10" r="6.5" fill="${glowHex}" opacity="0.34"/>
        <polygon points="30,4 32,8 36,10 32,12 30,16 28,12 24,10 28,8" fill="${coreHex}" stroke="#ffffff" stroke-width="0.9"/>
      `;

      const makeCrystal = (mainFill, lightFill, darkFill, strokeHex) => `
        <polygon points="20,4 28,12 26,31 20,36 14,31 12,12" fill="${mainFill}" stroke="${strokeHex}" stroke-width="1.4"/>
        <polygon points="20,4 28,12 20,16 12,12" fill="${lightFill}" opacity="0.85"/>
        <polygon points="20,16 28,12 26,31 20,36" fill="${darkFill}" opacity="0.55"/>
        <line x1="20" y1="4" x2="20" y2="36" stroke="${lightFill}" stroke-width="1"/>
        <polygon points="10,21 13,17 14,31 9,29" fill="${mainFill}" stroke="${strokeHex}" stroke-width="1.1"/>
        <polygon points="30,22 27,18 26,31 31,29" fill="${darkFill}" stroke="${strokeHex}" stroke-width="1.1"/>
      `;

      const makeStone = (mainFill, highlightFill, shadowFill, strokeHex) => `
        <ellipse cx="20" cy="33.5" rx="13" ry="2.4" fill="#090706" opacity="0.55"/>
        <path d="M9 24C8 17 13 11 21 11C28 11 33 16 32 23C31 29 26 32 19 32C12 32 9.5 29 9 24Z" fill="${mainFill}" stroke="${strokeHex}" stroke-width="1.5"/>
        <path d="M13 16C16 13.5 22 13.5 26 15.5" fill="none" stroke="${highlightFill}" stroke-width="1.6" stroke-linecap="round" opacity="0.8"/>
        <path d="M12 26C16 29 24 29 28 25" fill="none" stroke="${shadowFill}" stroke-width="1.6" stroke-linecap="round" opacity="0.7"/>
      `;

      const makeFacetGem = (fillMain, fillFacet, strokeHex) => `
        <polygon points="13,9 27,9 34,17 20,34 6,17" fill="${fillMain}" stroke="${strokeHex}" stroke-width="1.5"/>
        <polygon points="13,9 27,9 24,17 16,17" fill="${fillFacet}" opacity="0.75"/>
        <polyline points="6,17 34,17" fill="none" stroke="${strokeHex}" stroke-width="1.1"/>
        <polyline points="13,9 16,17 20,34 24,17 27,9" fill="none" stroke="${strokeHex}" stroke-width="1.1"/>
      `;

      const makeEgg = (shellFill, shellStroke, spotsSvg = '') => `
        <path d="M20 5C27.5 5 31 15.5 31 23.5C31 30.5 26.5 35 20 35C13.5 35 9 30.5 9 23.5C9 15.5 12.5 5 20 5Z" fill="${shellFill}" stroke="${shellStroke}" stroke-width="1.5"/>
        ${spotsSvg}
      `;

      const randomContainerIllustrations = Object.fromEntries(
        RANDOM_CONTAINER_VARIANTS.map(v => [v.key, renderPaintedContainerVariant(v)])
      );

      const illustrations = {
        herbs_bundle: `
          <ellipse cx="20" cy="35" rx="12" ry="2.2" fill="#090706" opacity="0.5"/>
          <path d="M12 32C11 22 9 15 6 10" fill="none" stroke="#15803d" stroke-width="2.2" stroke-linecap="round"/>
          <ellipse cx="8" cy="17" rx="4.5" ry="2.2" transform="rotate(-35 8 17)" fill="#16a34a" stroke="#86efac" stroke-width="0.9"/>
          <ellipse cx="11" cy="12" rx="4" ry="2" transform="rotate(-20 11 12)" fill="#22c55e" stroke="#bbf7d0" stroke-width="0.9"/>
          <path d="M20 33C20 22 20 14 20 7" fill="none" stroke="#16a34a" stroke-width="2.3" stroke-linecap="round"/>
          <circle cx="20" cy="8" r="3.2" fill="#facc15" stroke="#fef08a" stroke-width="0.9"/>
          <ellipse cx="16.5" cy="14" rx="3.8" ry="1.8" transform="rotate(-25 16.5 14)" fill="#4ade80"/>
          <ellipse cx="23.5" cy="14" rx="3.8" ry="1.8" transform="rotate(25 23.5 14)" fill="#4ade80"/>
          <path d="M28 32C29 23 31 16 34 11" fill="none" stroke="#15803d" stroke-width="2.2" stroke-linecap="round"/>
          <ellipse cx="32" cy="18" rx="4.5" ry="2.2" transform="rotate(35 32 18)" fill="#22c55e" stroke="#86efac" stroke-width="0.9"/>
          <ellipse cx="29" cy="13" rx="4" ry="2" transform="rotate(20 29 13)" fill="#4ade80" stroke="#bbf7d0" stroke-width="0.9"/>
          <path d="M13 26L27 24" stroke="#d97706" stroke-width="2.8" stroke-linecap="round"/>
          <circle cx="20" cy="25" r="2.2" fill="#fbbf24" stroke="#78350f" stroke-width="1"/>
        `,
        herbs_bundle_1: `
          <ellipse cx="20" cy="36" rx="11" ry="2" fill="#090706" opacity="0.5"/>
          <path d="M14 33C12 24 9 17 7 11M20 34V8M26 33C28 24 31 17 33 11" fill="none" stroke="#16a34a" stroke-width="2" stroke-linecap="round"/>
          <path d="M11 21L7 19M12 16L8 14M29 21L33 19M28 16L32 14" stroke="#4ade80" stroke-width="1.5" stroke-linecap="round"/>
          <circle cx="7" cy="10" r="3.4" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/><circle cx="7" cy="10" r="1.5" fill="#facc15"/>
          <circle cx="20" cy="7.5" r="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/><circle cx="20" cy="7.5" r="1.8" fill="#eab308"/>
          <circle cx="33" cy="10.5" r="3.2" fill="#fef08a" stroke="#eab308" stroke-width="0.8"/><circle cx="33" cy="10.5" r="1.3" fill="#ca8a04"/>
          <path d="M14 27L26 25.5" stroke="#b45309" stroke-width="2.6" stroke-linecap="round"/>
        `,
        herbs_bundle_2: `
          <ellipse cx="20" cy="36" rx="11" ry="2" fill="#090706" opacity="0.5"/>
          <path d="M14 33L9 10M20 34V7M26 33L31 10" fill="none" stroke="#15803d" stroke-width="1.9" stroke-linecap="round"/>
          <ellipse cx="9" cy="11" rx="2.4" ry="4.5" transform="rotate(-15 9 11)" fill="#9333ea" stroke="#d8b4fe" stroke-width="0.8"/>
          <ellipse cx="20" cy="8.5" rx="2.6" ry="5" fill="#7e22ce" stroke="#e9d5ff" stroke-width="0.8"/>
          <ellipse cx="31" cy="11" rx="2.4" ry="4.5" transform="rotate(15 31 11)" fill="#a855f7" stroke="#f3e8ff" stroke-width="0.8"/>
          <ellipse cx="13" cy="20" rx="4.2" ry="2" transform="rotate(-30 13 20)" fill="#6ee7b7" stroke="#059669" stroke-width="0.8"/>
          <ellipse cx="27" cy="20" rx="4.2" ry="2" transform="rotate(30 27 20)" fill="#6ee7b7" stroke="#059669" stroke-width="0.8"/>
          <path d="M14 27.5L26 26.5" stroke="#d97706" stroke-width="2.5" stroke-linecap="round"/>
        `,
        herbs_bundle_3: `
          <ellipse cx="20" cy="36" rx="11" ry="2" fill="#090706" opacity="0.5"/>
          <path d="M15 33C13 23 11 16 10 9M20 34V7M25 33C27 23 29 16 30 9" fill="none" stroke="#14532d" stroke-width="2" stroke-linecap="round"/>
          <ellipse cx="9" cy="14" rx="4.8" ry="2.6" transform="rotate(-35 9 14)" fill="#10b981" stroke="#a7f3d0" stroke-width="0.9"/>
          <ellipse cx="14" cy="20" rx="4.6" ry="2.4" transform="rotate(-25 14 20)" fill="#059669" stroke="#6ee7b7" stroke-width="0.9"/>
          <ellipse cx="20" cy="9" rx="3.2" ry="4.6" fill="#34d399" stroke="#d1fae5" stroke-width="0.9"/>
          <ellipse cx="31" cy="14" rx="4.8" ry="2.6" transform="rotate(35 31 14)" fill="#10b981" stroke="#a7f3d0" stroke-width="0.9"/>
          <ellipse cx="26" cy="20" rx="4.6" ry="2.4" transform="rotate(25 26 20)" fill="#059669" stroke="#6ee7b7" stroke-width="0.9"/>
          <path d="M14.5 27.5L25.5 26" stroke="#92400e" stroke-width="2.6" stroke-linecap="round"/>
        `,
        herbs_bundle_4: `
          <ellipse cx="20" cy="36" rx="11" ry="2" fill="#090706" opacity="0.5"/>
          <path d="M16 16C14 21 15 26 12 33M20 16V34M24 16C26 21 25 26 28 33" fill="none" stroke="#92400e" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M16 23L10 26M24 23L30 26" stroke="#b45309" stroke-width="2" stroke-linecap="round"/>
          <path d="M20 16C14 14 9 10 8 6C13 7 17 10 20 14C23 10 27 7 32 6C31 10 26 14 20 16Z" fill="#15803d" stroke="#86efac" stroke-width="1"/>
          <path d="M20 15V6" stroke="#4ade80" stroke-width="2" stroke-linecap="round"/>
        `,
        herbs_bundle_5: `
          <ellipse cx="20" cy="36" rx="11" ry="2" fill="#090706" opacity="0.5"/>
          <path d="M15 33L10 12M20 34V8M25 33L30 12" fill="none" stroke="#7f1d1d" stroke-width="2" stroke-linecap="round"/>
          <path d="M10 14C6 11 7 6 11 6C13 9 12 12 10 14Z" fill="#ef4444" stroke="#fca5a5" stroke-width="0.8"/>
          <path d="M20 12C16 8 18 4 20 4C22 4 24 8 20 12Z" fill="#f97316" stroke="#fde047" stroke-width="0.9"/>
          <path d="M30 14C34 11 33 6 29 6C27 9 28 12 30 14Z" fill="#dc2626" stroke="#fca5a5" stroke-width="0.8"/>
          <ellipse cx="14" cy="21" rx="4.2" ry="1.8" transform="rotate(-35 14 21)" fill="#b91c1c"/>
          <ellipse cx="26" cy="21" rx="4.2" ry="1.8" transform="rotate(35 26 21)" fill="#b91c1c"/>
          <path d="M14 27L26 26" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round"/>
        `,
        herbs_bundle_6: `
          <ellipse cx="20" cy="36" rx="11" ry="2" fill="#090706" opacity="0.5"/>
          <path d="M15 33L9 11M20 34V7M25 33L31 11" fill="none" stroke="#0f766e" stroke-width="2" stroke-linecap="round"/>
          <ellipse cx="10" cy="14" rx="4.5" ry="2" transform="rotate(-30 10 14)" fill="#0d9488" stroke="#99f6e4" stroke-width="0.8"/>
          <ellipse cx="30" cy="14" rx="4.5" ry="2" transform="rotate(30 30 14)" fill="#0d9488" stroke="#99f6e4" stroke-width="0.8"/>
          <circle cx="15" cy="11" r="2.2" fill="#38bdf8" stroke="#e0f2fe" stroke-width="0.8"/>
          <circle cx="20" cy="8" r="2.5" fill="#0284c7" stroke="#bae6fd" stroke-width="0.8"/>
          <circle cx="25" cy="11" r="2.2" fill="#38bdf8" stroke="#e0f2fe" stroke-width="0.8"/>
          <path d="M14 27.5L26 26" stroke="#cbd5e1" stroke-width="2.5" stroke-linecap="round"/>
        `,
        herbs_bundle_7: `
          <ellipse cx="20" cy="36" rx="11" ry="2" fill="#090706" opacity="0.5"/>
          <path d="M15 33L10 12M20 34V8M25 33L30 12" fill="none" stroke="#1e1b4b" stroke-width="2" stroke-linecap="round"/>
          <ellipse cx="11" cy="18" rx="4.5" ry="2.2" transform="rotate(-30 11 18)" fill="#166534" stroke="#4ade80" stroke-width="0.8"/>
          <ellipse cx="29" cy="18" rx="4.5" ry="2.2" transform="rotate(30 29 18)" fill="#166534" stroke="#4ade80" stroke-width="0.8"/>
          <circle cx="11" cy="11" r="2.8" fill="#18181b" stroke="#a855f7" stroke-width="1"/>
          <circle cx="20" cy="8" r="3.4" fill="#09090b" stroke="#c084fc" stroke-width="1.1"/>
          <circle cx="29" cy="11" r="2.8" fill="#18181b" stroke="#a855f7" stroke-width="1"/>
          <path d="M14 27L26 26" stroke="#7e22ce" stroke-width="2.5" stroke-linecap="round"/>
        `,
        herbs_bundle_8: `
          <ellipse cx="20" cy="36" rx="11" ry="2" fill="#090706" opacity="0.5"/>
          <path d="M15 33C12 22 10 14 8 8M20 34V6M25 33C28 22 30 14 32 8" fill="none" stroke="#ca8a04" stroke-width="2" stroke-linecap="round"/>
          <path d="M10 14L6 12M11 19L7 17M30 14L34 12M29 19L33 17" stroke="#facc15" stroke-width="1.8" stroke-linecap="round"/>
          <circle cx="18.3" cy="8.5" r="2.3" fill="#4ade80" stroke="#fef08a" stroke-width="0.8"/>
          <circle cx="21.7" cy="8.5" r="2.3" fill="#4ade80" stroke="#fef08a" stroke-width="0.8"/>
          <circle cx="18.3" cy="11.7" r="2.3" fill="#22c55e" stroke="#fef08a" stroke-width="0.8"/>
          <circle cx="21.7" cy="11.7" r="2.3" fill="#22c55e" stroke="#fef08a" stroke-width="0.8"/>
          <path d="M14 27L26 26" stroke="#d97706" stroke-width="2.5" stroke-linecap="round"/>
        `,
        herbs_bundle_9: `
          <ellipse cx="20" cy="36" rx="11" ry="2" fill="#090706" opacity="0.5"/>
          <path d="M15 33L11 14M20 34V11M25 33L29 14" fill="none" stroke="#059669" stroke-width="2" stroke-linecap="round"/>
          <path d="M20 6C17 10 17 13 20 15C23 13 23 10 20 6Z" fill="#ffffff" stroke="#bae6fd" stroke-width="0.9"/>
          <path d="M15 9C13 12 15 15 19 15C18 12 17 10 15 9Z" fill="#f0f9ff" stroke="#bae6fd" stroke-width="0.8"/>
          <path d="M25 9C27 12 25 15 21 15C22 12 23 10 25 9Z" fill="#f0f9ff" stroke="#bae6fd" stroke-width="0.8"/>
          <circle cx="10" cy="12" r="2.3" fill="#e0f2fe" stroke="#38bdf8" stroke-width="0.8"/>
          <circle cx="30" cy="12" r="2.3" fill="#e0f2fe" stroke="#38bdf8" stroke-width="0.8"/>
          <path d="M14 27.5L26 26.5" stroke="#d4a348" stroke-width="2.5" stroke-linecap="round"/>
        `,
        herbs_bundle_10: `
          <ellipse cx="20" cy="36" rx="11" ry="2" fill="#090706" opacity="0.5"/>
          <path d="M14 33L9 11M20 34V7M26 33L31 11" fill="none" stroke="#3f6212" stroke-width="2" stroke-linecap="round"/>
          <ellipse cx="10" cy="15" rx="4.5" ry="2.2" transform="rotate(-35 10 15)" fill="#65a30d" stroke="#bef264" stroke-width="0.9"/>
          <ellipse cx="30" cy="15" rx="4.5" ry="2.2" transform="rotate(35 30 15)" fill="#4d7c0f" stroke="#bef264" stroke-width="0.9"/>
          <circle cx="20" cy="7.5" r="2.4" fill="#facc15" stroke="#fef08a" stroke-width="0.8"/>
          <circle cx="20" cy="12" r="2.6" fill="#eab308" stroke="#fef08a" stroke-width="0.8"/>
          <circle cx="20" cy="16.5" r="2.4" fill="#ca8a04" stroke="#fef08a" stroke-width="0.8"/>
          <path d="M14 27.5L26 26" stroke="#92400e" stroke-width="2.5" stroke-linecap="round"/>
        `,
        alch_phosphorus: `
          <circle cx="20" cy="21" r="13" fill="#4ade80" opacity="0.16"/>
          <polygon points="20,6 28,14 26,29 20,35 14,29 12,14" fill="#14532d" stroke="#86efac" stroke-width="1.4"/>
          <polygon points="20,8 26,14 20,18 14,14" fill="#4ade80" opacity="0.7"/>
          <circle cx="17" cy="22" r="2.2" fill="#bef264"/><circle cx="23" cy="25" r="1.8" fill="#fef08a"/><circle cx="20" cy="29" r="1.5" fill="#86efac"/>
        `,
        alch_saltpeter: `
          <polygon points="10,31 15,12 22,15 18,33" fill="#e2e8f0" stroke="#ffffff" stroke-width="1.2"/>
          <polygon points="18,33 22,15 31,19 27,34" fill="#cbd5e1" stroke="#f8fafc" stroke-width="1.2"/>
          <polygon points="15,12 22,15 31,19 23,10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        `,
        alch_cinnabar: `
          <polygon points="11,30 14,14 23,11 28,22 24,33 15,33" fill="#b91c1c" stroke="#fca5a5" stroke-width="1.4"/>
          <polygon points="14,14 23,11 21,21 12,22" fill="#ef4444" opacity="0.8"/>
          <line x1="17" y1="18" x2="24" y2="27" stroke="#fecaca" stroke-width="1.2"/>
        `,
        alch_sulfur: `
          <polygon points="9,28 14,13 22,16 18,32" fill="#eab308" stroke="#fef08a" stroke-width="1.3"/>
          <polygon points="19,32 23,15 32,19 28,33" fill="#ca8a04" stroke="#fde047" stroke-width="1.3"/>
          <circle cx="16" cy="20" r="1.4" fill="#fef9c3"/><circle cx="26" cy="23" r="1.3" fill="#fef9c3"/>
        `,
        alch_resin: `
          <path d="M20 6C27 15 31 21 31 26C31 32 26 35.5 20 35.5C14 35.5 9 32 9 26C9 21 13 15 20 6Z" fill="#d97706" stroke="#fde68a" stroke-width="1.4"/>
          <path d="M14 24C14 28 16.5 31 20 31" fill="none" stroke="#fef3c7" stroke-width="1.6" stroke-linecap="round" opacity="0.8"/>
          <circle cx="23" cy="21" r="1.6" fill="#78350f" opacity="0.55"/>
        `,
        liver: `
          <path d="M8 17C10 11 21 10 31 15C34 17 34 23 28 27C22 31 12 31 8 25C6.5 22 7 19 8 17Z" fill="#7f1d1d" stroke="#fca5a5" stroke-width="1.4"/>
          <path d="M13 18C18 16 24 17 28 20M14 24C19 23 23 24 26 26" fill="none" stroke="#450a0a" stroke-width="1.5" stroke-linecap="round"/>
          <circle cx="22" cy="16" r="2.2" fill="#991b1b" stroke="#fecaca" stroke-width="0.8"/>
        `,
        lungs: `
          <line x1="20" y1="6" x2="20" y2="16" stroke="#fbcfe8" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M20 14L14 18M20 14L26 18" stroke="#f9a8d4" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M17 15C11 15 7 21 7 29C7 33 11 35 15 33C18 31 18 23 17 15Z" fill="#e11d48" stroke="#fecdd3" stroke-width="1.3"/>
          <path d="M23 15C29 15 33 21 33 29C33 33 29 35 25 33C22 31 22 23 23 15Z" fill="#be123c" stroke="#fecdd3" stroke-width="1.3"/>
        `,
        tendons: `
          <path d="M10 12C15 16 18 24 12 33" fill="none" stroke="#f8fafc" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M17 10C21 17 20 25 18 34" fill="none" stroke="#e2e8f0" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M24 11C23 18 27 25 29 33" fill="none" stroke="#cbd5e1" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M12 16L25 22M11 25L27 28" stroke="#94a3b8" stroke-width="1.1"/>
        `,
        beast_blood: `
          <rect x="16.5" y="5" width="7" height="4" rx="1.2" fill="#78350f" stroke="#fde68a" stroke-width="1"/>
          <path d="M17 9H23V13L29 21C31 24 31 32 27 35H13C9 32 9 24 11 21L17 13V9Z" fill="#450a0a" fill-opacity="0.6" stroke="#f87171" stroke-width="1.4"/>
          <path d="M12 22H28C29.5 26 29 31.5 26 34H14C11 31.5 10.5 26 12 22Z" fill="#dc2626" opacity="${Math.max(0.3, pct / 100)}"/>
          <circle cx="17" cy="27" r="1.4" fill="#fca5a5" opacity="0.7"/>
        `,
        eye_night: `
          <circle cx="20" cy="20" r="13" fill="#facc15" opacity="0.18"/>
          <path d="M6 20C11 11 29 11 34 20C29 29 11 29 6 20Z" fill="#1e1b4b" stroke="#facc15" stroke-width="1.5"/>
          <circle cx="20" cy="20" r="6" fill="#eab308"/>
          <ellipse cx="20" cy="20" rx="2.1" ry="5.5" fill="#09090b"/>
          <circle cx="18" cy="17.5" r="1.2" fill="#ffffff"/>
        `,
        mush_hneda_hrz: `
          <path d="M15.5 20H24.5L26.5 34.5H13.5L15.5 20Z" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
          <path d="M6.5 20C6.5 11.5 12.5 7.5 20 7.5C27.5 7.5 33.5 11.5 33.5 20Z" fill="#451a03" stroke="#b45309" stroke-width="1.4"/>
          <path d="M12 13C16 10.5 24 10.5 28 13" fill="none" stroke="#92400e" stroke-width="1.2" stroke-linecap="round"/>
        `,
        mush_zavojenka: `
          <path d="M16.5 20H23.5L25 34H15L16.5 20Z" fill="#ddd6fe" stroke="#8b5cf6" stroke-width="1.2"/>
          <path d="M15 24C18 22.5 22 22.5 25 24" fill="none" stroke="#c4b5fd" stroke-width="1.6"/>
          <path d="M7 20C8 11 14 7 20 7C26 7 32 11 33 20C28 18 24 20 20 18.5C16 20 12 18 7 20Z" fill="#5b21b6" stroke="#c4b5fd" stroke-width="1.4"/>
        `,
        mush_halusky: `
          <path d="M11 34L12.5 24M20 34V21M29 34L27.5 25" stroke="#e2e8f0" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M7 24C8 19 16 19 17 24Z" fill="#a855f7" stroke="#e9d5ff" stroke-width="1.1"/>
          <path d="M14 21C15 14 25 14 26 21Z" fill="#7e22ce" stroke="#f3e8ff" stroke-width="1.2"/>
          <path d="M23 25C24 20 32 20 33 25Z" fill="#9333ea" stroke="#e9d5ff" stroke-width="1.1"/>
        `,
        mush_moglar: `
          <path d="M14 22H26L29 35H11L14 22Z" fill="#78350f" stroke="#d97706" stroke-width="1.4"/>
          <path d="M6 22C6 11 13 6 20 6C27 6 34 11 34 22Z" fill="#3f6212" stroke="#bef264" stroke-width="1.5"/>
          <circle cx="14" cy="14" r="2.2" fill="#a3e635"/><circle cx="23" cy="12" r="2.6" fill="#fde047"/><circle cx="27" cy="17" r="1.8" fill="#84cc16"/>
          <circle cx="9" cy="9" r="1.2" fill="#bef264"/><circle cx="31" cy="8" r="1.4" fill="#fde047"/>
        `,
        mush_prasivka: `
          <circle cx="20" cy="24" r="10.5" fill="#d6d3d1" stroke="#78716c" stroke-width="1.4"/>
          <circle cx="20" cy="14.5" r="2" fill="#44403c"/>
          <path d="M18 12C15 9 13 7 15 5M21 12C23 9 26 8 25 5M20 11V5" fill="none" stroke="#e7e5e4" stroke-width="1.3" stroke-linecap="round"/>
        `,
        ...randomContainerIllustrations,

        hammer: `
          <line x1="12" y1="34" x2="25" y2="16" stroke="#92400e" stroke-width="3.4"/>
          <path d="M16 9H31L34 13L30 18H22L18 14H15Z" fill="#64748b" stroke="#e2e8f0" stroke-width="1.3"/>
        `,
        saw: `
          <path d="M9 28L27 10L31 14L13 32Z" fill="#cbd5e1" stroke="#64748b" stroke-width="1.1"/>
          <path d="M13 32L15 30L17 32L19 30L21 32L23 30L25 32L27 30L29 32L31 30" fill="none" stroke="#94a3b8" stroke-width="1.3"/>
          <path d="M6 27C5 30 7 34 10 35L13 32L9 28Z" fill="#92400e" stroke="#fbbf24" stroke-width="1.1"/>
        `,
        pliers: `
          <path d="M11 8L19 17L24 12L21 7M19 17L28 8L31 11L22 19" fill="none" stroke="#cbd5e1" stroke-width="2.4"/>
          <circle cx="20" cy="18" r="2.2" fill="#94a3b8" stroke="#1e293b" stroke-width="1"/>
          <path d="M18 20L10 33M22 20L30 33" stroke="#b45309" stroke-width="3"/>
        `,
        screwdriver: `
          <rect x="23" y="6" width="11" height="6" rx="2" transform="rotate(45 23 6)" fill="#b45309" stroke="#fde68a" stroke-width="1.2"/>
          <line x1="22" y1="18" x2="11" y2="29" stroke="#cbd5e1" stroke-width="2.4"/>
          <path d="M11 29L7 33L9 35L13 31Z" fill="#94a3b8"/>
        `,
        file: `
          <path d="M18 15L30 7L33 10L25 22Z" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.2"/>
          <path d="M22 13L27 10M24 16L29 13" stroke="#334155" stroke-width="1.2"/>
          <path d="M18 15L8 27L13 32L25 22Z" fill="#78350f" stroke="#fbbf24" stroke-width="1.1"/>
        `,
        pulley: `
          <circle cx="20" cy="18" r="8" fill="#475569" stroke="#e2e8f0" stroke-width="1.5"/>
          <circle cx="20" cy="18" r="2.5" fill="#d4a348"/>
          <path d="M12 18V35M28 18V35M14 11L20 5L26 11" fill="none" stroke="#d97706" stroke-width="1.8"/>
        `,
        scissors: `
          <circle cx="13" cy="29" r="4.5" fill="none" stroke="#cbd5e1" stroke-width="2.2"/>
          <circle cx="27" cy="29" r="4.5" fill="none" stroke="#cbd5e1" stroke-width="2.2"/>
          <line x1="16" y1="25" x2="29" y2="8" stroke="#e2e8f0" stroke-width="2"/>
          <line x1="24" y1="25" x2="11" y2="8" stroke="#cbd5e1" stroke-width="2"/>
        `,
        nails: `
          <line x1="12" y1="11" x2="12" y2="32" stroke="#cbd5e1" stroke-width="2.2"/><line x1="8" y1="11" x2="16" y2="11" stroke="#e2e8f0" stroke-width="2.2"/>
          <line x1="21" y1="14" x2="21" y2="34" stroke="#94a3b8" stroke-width="2.2"/><line x1="17" y1="14" x2="25" y2="14" stroke="#cbd5e1" stroke-width="2.2"/>
          <line x1="30" y1="10" x2="30" y2="29" stroke="#cbd5e1" stroke-width="2.2"/><line x1="26" y1="10" x2="34" y2="10" stroke="#e2e8f0" stroke-width="2.2"/>
        `,
        glue: `
          <path d="M14 14H26L28 34H12L14 14Z" fill="#f59e0b" stroke="#fef3c7" stroke-width="1.3"/>
          <polygon points="16,14 24,14 21,5 19,5" fill="#cbd5e1" stroke="#475569" stroke-width="1.1"/>
          <rect x="14" y="21" width="12" height="7" fill="#fef3c7"/>
        `,
        rubber_ball: `
          <circle cx="20" cy="20" r="12" fill="#991b1b" stroke="#fca5a5" stroke-width="1.4"/>
          <path d="M10 15C15 12 25 12 30 15" fill="none" stroke="#f87171" stroke-width="1.5"/>
          <ellipse cx="15" cy="14" rx="3" ry="1.8" transform="rotate(-25 15 14)" fill="#ffffff" opacity="0.5"/>
        `,
        trap: `
          <ellipse cx="20" cy="25" rx="14" ry="7" fill="#475569" stroke="#cbd5e1" stroke-width="1.5"/>
          <path d="M9 23L12 16M15 21L17 14M20 20V13M25 21L23 14M31 23L28 16" stroke="#e2e8f0" stroke-width="1.8"/>
          <ellipse cx="20" cy="25" rx="5" ry="2.5" fill="#d4a348"/>
        `,
        grappling_hook: `
          <path d="M8 32L24 16" stroke="#d97706" stroke-width="2.8"/>
          <path d="M24 16L31 9M31 9H25M31 9V15M31 9C35 12 34 18 29 19" fill="none" stroke="#cbd5e1" stroke-width="2.2"/>
        `,
        harpoon: `
          <line x1="7" y1="33" x2="27" y2="13" stroke="#92400e" stroke-width="3"/>
          <polygon points="35,5 23,11 29,17" fill="#cbd5e1" stroke="#e2e8f0" stroke-width="1.2"/>
          <path d="M25 10L22 16M30 15L24 18" stroke="#94a3b8" stroke-width="1.6"/>
        `,
        device: `
          <rect x="8" y="10" width="24" height="22" rx="3" fill="#334155" stroke="#d4a348" stroke-width="1.5"/>
          <circle cx="15" cy="18" r="3.5" fill="#0f172a" stroke="#38bdf8" stroke-width="1.2"/>
          <circle cx="25" cy="18" r="3.5" fill="#0f172a" stroke="#f59e0b" stroke-width="1.2"/>
          <line x1="12" y1="26" x2="28" y2="26" stroke="#94a3b8" stroke-width="2"/>
          <path d="M20 10V5" stroke="#cbd5e1" stroke-width="2"/>
        `,
        chimney_pipe: `
          <rect x="12" y="6" width="16" height="28" rx="2" fill="#475569" stroke="#cbd5e1" stroke-width="1.4"/>
          <ellipse cx="20" cy="6.5" rx="8" ry="2.5" fill="#1e293b" stroke="#e2e8f0" stroke-width="1.2"/>
          <line x1="12" y1="16" x2="28" y2="16" stroke="#94a3b8" stroke-width="1.4"/>
          <line x1="12" y1="25" x2="28" y2="25" stroke="#94a3b8" stroke-width="1.4"/>
        `,
        metal_tube: `
          <rect x="15" y="6" width="10" height="28" rx="2" fill="#94a3b8" stroke="#f1f5f9" stroke-width="1.3"/>
          <ellipse cx="20" cy="6.5" rx="5" ry="1.8" fill="#334155" stroke="#e2e8f0" stroke-width="1"/>
        `,
        glass_flask: `
          <rect x="17" y="5" width="6" height="5" rx="1" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1"/>
          <path d="M17 10H23L31 28C32 31 30 34 26 34H14C10 34 8 31 9 28L17 10Z" fill="#38bdf8" fill-opacity="0.22" stroke="#e0f2fe" stroke-width="1.4"/>
          <path d="M12 27C11 30 12 32.5 15 32.5H25C28 32.5 29 30 28 27Z" fill="#38bdf8" opacity="0.35"/>
        `,
        empty_bottle: `
          <rect x="17" y="5" width="6" height="4" rx="1" fill="#64748b"/>
          <path d="M17 9H23V13L27 17V34C27 35.5 25.5 36.5 24 36.5H16C14.5 36.5 13 35.5 13 34V17L17 13V9Z" fill="#1e293b" fill-opacity="0.45" stroke="#cbd5e1" stroke-width="1.3"/>
          <line x1="16" y1="19" x2="16" y2="32" stroke="#f8fafc" stroke-width="1.3" opacity="0.5"/>
        `,
        potion_flakon_empty: `
          <rect x="17.5" y="6" width="5" height="3.5" rx="1" fill="#94a3b8" stroke="#cbd5e1" stroke-width="0.9"/>
          <path d="M17.5 9.5H22.5V13.5L26.5 18V33.5C26.5 35 25.2 36 23.6 36H16.4C14.8 36 13.5 35 13.5 33.5V18L17.5 13.5V9.5Z" fill="#0f172a" fill-opacity="0.55" stroke="#e2e8f0" stroke-width="1.35"/>
          <path d="M16.2 19.5V32.5" stroke="#ffffff" stroke-width="1.2" stroke-linecap="round" opacity="0.45"/>
          <circle cx="23.5" cy="28" r="1.4" fill="#94a3b8" opacity="0.45"/>
        `,
        ink_flakon: `
          <rect x="17.5" y="6" width="5" height="4" rx="1" fill="#334155" stroke="#94a3b8" stroke-width="0.9"/>
          <path d="M17.5 10H22.5V14L27 19V33.5C27 35 25.7 36 24 36H16C14.3 36 13 35 13 33.5V19L17.5 14V10Z" fill="#090d16" stroke="#64748b" stroke-width="1.35"/>
          <path d="M14 23H26V33.5C26 34.4 25.2 35 24 35H16C14.8 35 14 34.4 14 33.5Z" fill="#1e1b4b" opacity="0.9"/>
          <path d="M16.5 20L15.5 32" stroke="#818cf8" stroke-width="1.2" stroke-linecap="round" opacity="0.65"/>
        `,
        urine_bottle: `
          <rect x="17" y="5" width="6" height="4" rx="1" fill="#92400e"/>
          <path d="M17 9H23V13L27 17V34C27 35.5 25.5 36.5 24 36.5H16C14.5 36.5 13 35.5 13 34V17L17 13V9Z" fill="#1e293b" fill-opacity="0.5" stroke="#cbd5e1" stroke-width="1.3"/>
          <path d="M14 21H26V34C26 35 25 35.5 24 35.5H16C15 35.5 14 35 14 34Z" fill="#eab308" opacity="${Math.max(0.25, pct / 100)}"/>
        `,
        whetstone: `
          <polygon points="8,24 25,9 33,17 16,32" fill="#64748b" stroke="#cbd5e1" stroke-width="1.4"/>
          <polygon points="8,24 16,32 16,35 8,27" fill="#334155" stroke="#94a3b8" stroke-width="1.1"/>
        `,
        lockpick: `
          <line x1="9" y1="31" x2="26" y2="14" stroke="#cbd5e1" stroke-width="2.2"/>
          <path d="M26 14L32 8L28 6L25 10" fill="none" stroke="#e2e8f0" stroke-width="2"/>
          <circle cx="8" cy="32" r="2.5" fill="none" stroke="#d4a348" stroke-width="1.5"/>
        `,
        crowbar: `
          <path d="M10 31L29 12" stroke="#64748b" stroke-width="3.6"/>
          <path d="M29 12C32 9 34 6 31 5C29 4 27 7 26 10" fill="none" stroke="#cbd5e1" stroke-width="2.4"/>
          <path d="M10 31L6 34L9 36L12 33" fill="#475569"/>
        `,
        metal_rod: `
          <line x1="8" y1="32" x2="32" y2="8" stroke="#94a3b8" stroke-width="4.2"/>
          <line x1="7" y1="31" x2="31" y2="7" stroke="#f1f5f9" stroke-width="1.3"/>
        `,
        metal_ball: `
          <circle cx="20" cy="20" r="12" fill="#475569" stroke="#cbd5e1" stroke-width="1.5"/>
          <circle cx="15" cy="15" r="3.5" fill="#94a3b8" opacity="0.6"/>
        `,
        gear_wheel: `
          <circle cx="20" cy="20" r="9" fill="#475569" stroke="#cbd5e1" stroke-width="2.2"/>
          <circle cx="20" cy="20" r="3.5" fill="#1b1613" stroke="#d4a348" stroke-width="1.2"/>
          <path d="M20 5V9M20 31V35M5 20H9M31 20H35M9.5 9.5L12.3 12.3M27.7 27.7L30.5 30.5M30.5 9.5L27.7 12.3M12.3 27.7L9.5 30.5" stroke="#cbd5e1" stroke-width="2.4"/>
        `,
        chain: `
          <ellipse cx="14" cy="26" rx="6" ry="3.8" transform="rotate(-35 14 26)" fill="none" stroke="#cbd5e1" stroke-width="2.4"/>
          <ellipse cx="20" cy="20" rx="6" ry="3.8" transform="rotate(-35 20 20)" fill="none" stroke="#94a3b8" stroke-width="2.4"/>
          <ellipse cx="26" cy="14" rx="6" ry="3.8" transform="rotate(-35 26 14)" fill="none" stroke="#cbd5e1" stroke-width="2.4"/>
        `,
        wire: `
          <rect x="11" y="10" width="18" height="20" rx="2" fill="#78350f" stroke="#d97706" stroke-width="1.3"/>
          <line x1="11" y1="15" x2="29" y2="15" stroke="#cbd5e1" stroke-width="1.5"/>
          <line x1="11" y1="20" x2="29" y2="20" stroke="#cbd5e1" stroke-width="1.5"/>
          <line x1="11" y1="25" x2="29" y2="25" stroke="#cbd5e1" stroke-width="1.5"/>
          <path d="M29 24C34 24 35 31 28 32" fill="none" stroke="#e2e8f0" stroke-width="1.4"/>
        `,
        key_ring: `
          <circle cx="14" cy="20" r="8" fill="none" stroke="#cbd5e1" stroke-width="2.4"/>
          <line x1="22" y1="16" x2="34" y2="16" stroke="#d4a348" stroke-width="2.2"/><line x1="30" y1="16" x2="30" y2="21" stroke="#d4a348" stroke-width="2"/>
          <line x1="22" y1="24" x2="33" y2="24" stroke="#d4a348" stroke-width="2.2"/><line x1="29" y1="24" x2="29" y2="29" stroke="#d4a348" stroke-width="2"/>
        `,
        padlock: `
          <path d="M13 18V12C13 7.5 27 7.5 27 12V18" fill="none" stroke="#cbd5e1" stroke-width="2.6"/>
          <rect x="10" y="18" width="20" height="16" rx="2.5" fill="#92400e" stroke="#fbbf24" stroke-width="1.4"/>
          <circle cx="20" cy="25" r="2" fill="#1b1613"/><line x1="20" y1="27" x2="20" y2="30" stroke="#1b1613" stroke-width="2"/>
        `,

        powder_red: makePowderMound('#991b1b', '#f87171'),
        powder_green: makePowderMound('#166534', '#4ade80'),
        powder_blue: makePowderMound('#1e40af', '#60a5fa'),
        powder_gold: makePowderMound('#b45309', '#fbbf24'),
        powder_ash: `
          <path d="M15 11H25L31 22C32.5 26 31 34 25 35H15C9 34 7.5 26 9 22L15 11Z" fill="#52525b" stroke="#a1a1aa" stroke-width="1.3"/>
          <circle cx="20" cy="25" r="3" fill="#a1a1aa" opacity="0.6"/>
        `,
        flammable_oil: `
          <rect x="12" y="12" width="16" height="22" rx="3" fill="#7f1d1d" stroke="#f87171" stroke-width="1.4"/>
          <path d="M16 12V8H24V12" fill="none" stroke="#cbd5e1" stroke-width="1.8"/>
          <path d="M20 18C22 21 23 23 23 25C23 27 21.5 28.5 20 28.5C18.5 28.5 17 27 17 25C17 23 18 21 20 18Z" fill="#f97316"/>
        `,
        gunpowder_pouch: `
          <path d="M15 11H25L32 22C33.5 26 32 34 26 35H14C8 34 6.5 26 8 22L15 11Z" fill="#27272a" stroke="#a1a1aa" stroke-width="1.4"/>
          <path d="M14 13L20 16L26 13" fill="none" stroke="#d4a348" stroke-width="1.8"/>
          <circle cx="17" cy="25" r="1.2" fill="#71717a"/><circle cx="23" cy="27" r="1.2" fill="#71717a"/><circle cx="20" cy="22" r="1.2" fill="#71717a"/>
        `,
        gunpowder_barrel: `
          <path d="M11 9H29C31 15 31 25 29 31H11C9 25 9 15 11 9Z" fill="#5c3419" stroke="#d4a348" stroke-width="1.4"/>
          <line x1="10" y1="15" x2="30" y2="15" stroke="#334155" stroke-width="2.2"/>
          <line x1="10" y1="25" x2="30" y2="25" stroke="#334155" stroke-width="2.2"/>
          <circle cx="20" cy="20" r="2.2" fill="#ef4444"/>
        `,
        stealth_clothes: `
          <path d="M13 7L17 10H23L27 7L33 12L30 19L27 17L29 35H11L13 17L10 19L7 12L13 7Z" fill="#27272a" stroke="#71717a" stroke-width="1.4"/>
          <path d="M16 10L20 16L24 10" fill="none" stroke="#52525b" stroke-width="1.5"/>
        `,
        wand_generic: `
          <line x1="7" y1="33" x2="31" y2="9" stroke="#78350f" stroke-width="3.6" stroke-linecap="round"/>
          <line x1="9" y1="31" x2="29" y2="11" stroke="#d97706" stroke-width="1.2" stroke-linecap="round"/>
          <circle cx="31.5" cy="8.5" r="3.2" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.1"/>
          <path d="M14 26L16 24M20 20L22 18" stroke="#fde68a" stroke-width="1.3"/>
        `,
        wand_fire: makeWand('#f97316', '#facc15'),
        wand_water: makeWand('#38bdf8', '#e0f2fe'),
        wand_earth: makeWand('#4ade80', '#bef264'),
        wand_air: makeWand('#facc15', '#ffffff'),
        sacred_symbol: `
          <circle cx="20" cy="20" r="12" fill="#451a03" fill-opacity="0.45" stroke="#fbbf24" stroke-width="1.6"/>
          <line x1="20" y1="10" x2="20" y2="30" stroke="#fde047" stroke-width="2.4"/>
          <line x1="12" y1="17" x2="28" y2="17" stroke="#fde047" stroke-width="2.4"/>
        `,
        old_coins: `
          <circle cx="15" cy="24" r="7.5" fill="#78350f" stroke="#d97706" stroke-width="1.4"/>
          <circle cx="25" cy="21" r="7.5" fill="#52525b" stroke="#a1a1aa" stroke-width="1.4"/>
          <line x1="21" y1="17" x2="29" y2="25" stroke="#52525b" stroke-width="1.5"/>
        `,
        cigar: `
          <path d="M8 29L29 11L32 14L11 32Z" fill="#78350f" stroke="#d97706" stroke-width="1.2"/>
          <path d="M31 9C32 6 35 6 35 9" fill="none" stroke="#cbd5e1" stroke-width="1.4"/>
          <circle cx="31" cy="12.5" r="1.8" fill="#ef4444"/>
        `,
        smoking_pipe: `
          <path d="M7 29L22 21" stroke="#92400e" stroke-width="3"/>
          <path d="M21 15H31L29 25C28.5 27 23.5 27 23 25L21 15Z" fill="#5c3419" stroke="#d4a348" stroke-width="1.3"/>
          <path d="M26 11C25 7 28 6 28 6" fill="none" stroke="#cbd5e1" stroke-width="1.3"/>
        `,
        swamp_weed: `
          <path d="M20 34C18 24 12 18 9 11M20 34C20 23 20 16 20 8M20 34C22 24 28 18 31 11" fill="none" stroke="#15803d" stroke-width="2.2"/>
          <ellipse cx="13" cy="18" rx="4" ry="2" transform="rotate(-30 13 18)" fill="#22c55e"/>
          <ellipse cx="27" cy="18" rx="4" ry="2" transform="rotate(30 27 18)" fill="#16a34a"/>
        `,
        stone_tablet: `
          <rect x="8" y="6" width="24" height="28" rx="3" fill="#57534e" stroke="#a8a29e" stroke-width="1.5"/>
          <line x1="12" y1="13" x2="28" y2="13" stroke="#d6d3d1" stroke-width="1.6"/>
          <line x1="12" y1="19" x2="26" y2="19" stroke="#d6d3d1" stroke-width="1.6"/>
          <line x1="12" y1="25" x2="22" y2="25" stroke="#d6d3d1" stroke-width="1.6"/>
        `,
        leather_scroll: `
          <path d="M10 9H30V31H10Z" fill="#92400e" stroke="#fde68a" stroke-width="1.3"/>
          <line x1="13" y1="15" x2="27" y2="15" stroke="#fef3c7" stroke-width="1.3"/>
          <line x1="13" y1="20" x2="25" y2="20" stroke="#fef3c7" stroke-width="1.3"/>
          <line x1="13" y1="25" x2="22" y2="25" stroke="#fef3c7" stroke-width="1.3"/>
        `,
        bell: `
          <path d="M20 7C14 7 11 13 11 21L8 27H32L29 21C29 13 26 7 20 7Z" fill="#d97706" stroke="#fde68a" stroke-width="1.3"/>
          <circle cx="20" cy="30" r="2.8" fill="#fbbf24"/>
        `,
        quill: `
          <path d="M9 33C13 20 22 10 34 6C31 16 25 23 15 27Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/>
          <line x1="8" y1="34" x2="24" y2="16" stroke="#475569" stroke-width="1.4"/>
        `,
        inkwell: `
          <path d="M12 21H28L30 34H10L12 21Z" fill="#1e293b" stroke="#94a3b8" stroke-width="1.3"/>
          <rect x="16" y="15" width="8" height="6" rx="1" fill="#334155" stroke="#cbd5e1" stroke-width="1.1"/>
          <rect x="17" y="11" width="6" height="4" rx="1" fill="#78350f"/>
        `,
        fletching: `
          <path d="M11 29C12 18 19 10 30 8C27 17 22 24 14 28Z" fill="#cbd5e1" stroke="#64748b" stroke-width="1.2"/>
          <path d="M15 32C19 23 25 17 34 15C30 22 25 28 18 31Z" fill="#b91c1c" stroke="#fca5a5" stroke-width="1.1"/>
        `,

        cage_empty: `
          <rect x="9" y="10" width="22" height="23" rx="2" fill="none" stroke="#d4a348" stroke-width="1.6"/>
          <line x1="14" y1="10" x2="14" y2="33" stroke="#cbd5e1" stroke-width="1.4"/>
          <line x1="20" y1="10" x2="20" y2="33" stroke="#cbd5e1" stroke-width="1.4"/>
          <line x1="26" y1="10" x2="26" y2="33" stroke="#cbd5e1" stroke-width="1.4"/>
          <path d="M17 10C17 6 23 6 23 10" fill="none" stroke="#d4a348" stroke-width="1.5"/>
        `,
        cage_bird: `
          <rect x="9" y="10" width="22" height="23" rx="2" fill="none" stroke="#d4a348" stroke-width="1.5"/>
          <ellipse cx="20" cy="22" rx="4.5" ry="3.2" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1"/>
          <polygon points="24.5,21.5 27.5,22 24.5,23" fill="#f59e0b"/>
          <line x1="14" y1="10" x2="14" y2="33" stroke="#cbd5e1" stroke-width="1.2"/>
          <line x1="26" y1="10" x2="26" y2="33" stroke="#cbd5e1" stroke-width="1.2"/>
        `,
        cage_rodent: `
          <rect x="9" y="10" width="22" height="23" rx="2" fill="none" stroke="#d4a348" stroke-width="1.5"/>
          <ellipse cx="20" cy="26" rx="5.5" ry="3.5" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1"/>
          <circle cx="24" cy="24.5" r="1" fill="#0f172a"/>
          <line x1="14" y1="10" x2="14" y2="33" stroke="#cbd5e1" stroke-width="1.2"/>
          <line x1="26" y1="10" x2="26" y2="33" stroke="#cbd5e1" stroke-width="1.2"/>
        `,
        cage_hare: `
          <rect x="9" y="10" width="22" height="23" rx="2" fill="none" stroke="#d4a348" stroke-width="1.5"/>
          <ellipse cx="20" cy="26" rx="5.5" ry="4" fill="#b45309" stroke="#fde68a" stroke-width="1"/>
          <path d="M22 22L23 15M24.5 22.5L26 16" stroke="#fde68a" stroke-width="1.5"/>
          <line x1="14" y1="10" x2="14" y2="33" stroke="#cbd5e1" stroke-width="1.2"/>
          <line x1="26" y1="10" x2="26" y2="33" stroke="#cbd5e1" stroke-width="1.2"/>
        `,
        bundle_bird: `
          <path d="M14 14H26L32 23C33 27 31 34 25 35H15C9 34 7 27 8 23L14 14Z" fill="#5c3419" stroke="#d4a348" stroke-width="1.3"/>
          <circle cx="20" cy="11" r="3" fill="#38bdf8"/><polygon points="23,11 26,11.5 23,12.5" fill="#f59e0b"/>
        `,
        bundle_rodent: `
          <path d="M14 14H26L32 23C33 27 31 34 25 35H15C9 34 7 27 8 23L14 14Z" fill="#3f3f46" stroke="#a1a1aa" stroke-width="1.3"/>
          <circle cx="24" cy="13" r="2.5" fill="#94a3b8"/><path d="M13 13C9 12 8 15 10 16" fill="none" stroke="#cbd5e1" stroke-width="1.3"/>
        `,
        bundle_hare: `
          <path d="M14 14H26L32 23C33 27 31 34 25 35H15C9 34 7 27 8 23L14 14Z" fill="#4e2d18" stroke="#c88d55" stroke-width="1.3"/>
          <path d="M18 14L17 6M22 14L23 6" stroke="#fde68a" stroke-width="2"/>
        `,

        egg_generic: makeEgg('#fef3c7', '#d97706'),
        egg_dragon: makeEgg('#7f1d1d', '#f87171', `<path d="M13 19L18 23L23 18L27 22M14 27L20 24L26 28" fill="none" stroke="#fbbf24" stroke-width="1.6"/>`),
        egg_wyvern: makeEgg('#14532d', '#4ade80', `<circle cx="16" cy="17" r="2.2" fill="#fde047"/><circle cx="24" cy="22" r="2.5" fill="#bef264"/><circle cx="17" cy="27" r="2" fill="#86efac"/>`),
        egg_harpy: makeEgg('#334155', '#cbd5e1', `<path d="M12 21Q20 17 28 21M13 26Q20 23 27 26" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`),

        pantry_oil: `
          <rect x="16" y="5" width="8" height="4" rx="1" fill="#92400e"/>
          <path d="M16 9H24L28 16V34C28 35.5 26.5 36.5 25 36.5H15C13.5 36.5 12 35.5 12 34V16L16 9Z" fill="#ca8a04" fill-opacity="0.7" stroke="#fde047" stroke-width="1.3"/>
          <path d="M13 22H27V34C27 34.8 26.2 35.5 25 35.5H15C13.8 35.5 13 34.8 13 34Z" fill="#eab308" opacity="${Math.max(0.25, pct / 100)}"/>
        `,
        pantry_flour: `
          <path d="M14 11H26L32 23C33 27 31 34 25 35H15C9 34 7 27 8 23L14 11Z" fill="#d6d3d1" stroke="#78716c" stroke-width="1.3"/>
          <ellipse cx="20" cy="11.5" rx="6" ry="2.2" fill="#fafaf9" stroke="#a8a29e" stroke-width="1"/>
        `,
        pantry_salt: `
          <path d="M10 32C11 22 15 16 20 16C25 16 29 22 30 32Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
          <rect x="12" y="10" width="3" height="3" fill="#ffffff"/><rect x="24" y="11" width="3" height="3" fill="#e2e8f0"/><rect x="19" y="8" width="2.5" height="2.5" fill="#ffffff"/>
        `,
        pantry_pepper: `
          <circle cx="14" cy="24" r="4.5" fill="#27272a" stroke="#71717a" stroke-width="1.2"/>
          <circle cx="24" cy="26" r="5" fill="#18181b" stroke="#52525b" stroke-width="1.2"/>
          <circle cx="21" cy="17" r="4" fill="#3f3f46" stroke="#a1a1aa" stroke-width="1.2"/>
        `,
        pantry_butter: `
          <polygon points="8,24 22,13 33,19 19,30" fill="#fde047" stroke="#ca8a04" stroke-width="1.3"/>
          <polygon points="8,24 19,30 19,34 8,28" fill="#eab308" stroke="#a16207" stroke-width="1.1"/>
          <polygon points="19,30 33,19 33,23 19,34" fill="#ca8a04" stroke="#854d0e" stroke-width="1.1"/>
        `,
        pantry_sugar: `
          <polygon points="10,27 16,15 24,18 20,31" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <polygon points="22,29 26,20 32,23 29,32" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        `,
        pantry_honey: `
          <path d="M16 7H24V11C29 14 31 20 29 31C28.5 33.5 11.5 33.5 11 31C9 20 11 14 16 11V7Z" fill="#d97706" stroke="#fde68a" stroke-width="1.3"/>
          <rect x="15" y="18" width="10" height="8" rx="1.5" fill="#fef3c7"/>
        `,
        pantry_water: `
          <path d="M20 5C28 15 31 21 31 26C31 32 26 35.5 20 35.5C14 35.5 9 32 9 26C9 21 12 15 20 5Z" fill="#0284c7" stroke="#bae6fd" stroke-width="1.4" opacity="${Math.max(0.25, pct / 100)}"/>
          <path d="M14 25C14 28 16 31 19 31" fill="none" stroke="#e0f2fe" stroke-width="1.5"/>
        `,
        pantry_milk: `
          <path d="M15 7H25L28 14V34H12V14L15 7Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
          <rect x="12" y="18" width="16" height="8" fill="#60a5fa" opacity="0.35"/>
        `,
        pantry_vinegar: `
          <rect x="17" y="5" width="6" height="4" rx="1" fill="#78350f"/>
          <path d="M16 9H24V13L28 17V34C28 35.5 26.5 36.5 25 36.5H15C13.5 36.5 12 35.5 12 34V17L16 13V9Z" fill="#a16207" fill-opacity="0.55" stroke="#fde047" stroke-width="1.3"/>
        `,
        pantry_yeast: `
          <rect x="9" y="13" width="22" height="15" rx="3" fill="#d6d3d1" stroke="#78716c" stroke-width="1.3"/>
          <line x1="9" y1="20" x2="31" y2="20" stroke="#a8a29e" stroke-width="1.2"/>
        `,
        pantry_rice: `
          <path d="M7 20H33C33 28 27 33 20 33C13 33 7 28 7 20Z" fill="#92400e" stroke="#fbbf24" stroke-width="1.3"/>
          <ellipse cx="20" cy="19.5" rx="12" ry="3" fill="#fef3c7" stroke="#d6d3d1" stroke-width="1"/>
        `,
        potato: `
          <ellipse cx="20" cy="21" rx="12" ry="9" transform="rotate(-12 20 21)" fill="#b45309" stroke="#fde68a" stroke-width="1.3"/>
          <circle cx="15" cy="19" r="1" fill="#78350f"/><circle cx="23" cy="23" r="1" fill="#78350f"/><circle cx="20" cy="17" r="1" fill="#78350f"/>
        `,
        onion: `
          <path d="M20 7C26 14 31 19 31 25C31 30.5 26 34 20 34C14 34 9 30.5 9 25C9 19 14 14 20 7Z" fill="#b45309" stroke="#fde68a" stroke-width="1.3"/>
          <path d="M20 8C23 15 24 20 24 33.5M20 8C17 15 16 20 16 33.5" fill="none" stroke="#d97706" stroke-width="1.1"/>
        `,
        garlic: `
          <path d="M20 8C25 14 30 19 30 25C30 30 25.5 33.5 20 33.5C14.5 33.5 10 30 10 25C10 19 15 14 20 8Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
          <path d="M20 9V33M15 16C14 22 14 28 16 32M25 16C26 22 26 28 24 32" fill="none" stroke="#cbd5e1" stroke-width="1.2"/>
        `,

        fruit_apple: `
          <path d="M20 13C15 11 8 14 8 22C8 29 13 34 17.5 34C19 34 19.5 33 20 33C20.5 33 21 34 22.5 34C27 34 32 29 32 22C32 14 25 11 20 13Z" fill="#dc2626" stroke="#fca5a5" stroke-width="1.3"/>
          <path d="M20 13V8M20 10C24 7 28 8 29 11" fill="none" stroke="#22c55e" stroke-width="1.8"/>
        `,
        fruit_pear: `
          <path d="M20 9C23 9 24 14 26 18C29 22 30 26 28 30C26 33.5 23 35 20 35C17 35 14 33.5 12 30C10 26 11 22 14 18C16 14 17 9 20 9Z" fill="#84cc16" stroke="#ecfccb" stroke-width="1.3"/>
          <path d="M20 9V5" stroke="#78350f" stroke-width="2"/>
        `,
        fruit_plum: `
          <ellipse cx="20" cy="22" rx="10" ry="12" fill="#4c1d95" stroke="#a78bfa" stroke-width="1.3"/>
          <path d="M20 11V6" stroke="#78350f" stroke-width="1.8"/>
        `,
        fruit_cherry: `
          <path d="M14 25C15 17 20 11 26 9M20 26C21 18 24 13 26 9" fill="none" stroke="#22c55e" stroke-width="1.8"/>
          <circle cx="13" cy="27" r="5.5" fill="#dc2626" stroke="#fca5a5" stroke-width="1.1"/>
          <circle cx="24" cy="29" r="5.5" fill="#b91c1c" stroke="#fca5a5" stroke-width="1.1"/>
        `,
        fruit_peach: `
          <circle cx="20" cy="22" r="11" fill="#f97316" stroke="#fed7aa" stroke-width="1.3"/>
          <path d="M20 11V33" fill="none" stroke="#ea580c" stroke-width="1.1"/>
          <path d="M20 11C23 7 27 8 28 11" fill="none" stroke="#22c55e" stroke-width="1.8"/>
        `,
        fruit_grapes: `
          <path d="M20 6V11" stroke="#78350f" stroke-width="2"/><path d="M20 8C24 6 27 8 27 10" fill="none" stroke="#22c55e" stroke-width="1.6"/>
          <circle cx="15" cy="15" r="3.5" fill="#7e22ce" stroke="#d8b4fe" stroke-width="0.9"/><circle cx="20" cy="15" r="3.5" fill="#6b21a8" stroke="#d8b4fe" stroke-width="0.9"/><circle cx="25" cy="15" r="3.5" fill="#7e22ce" stroke="#d8b4fe" stroke-width="0.9"/>
          <circle cx="17.5" cy="21" r="3.5" fill="#6b21a8" stroke="#d8b4fe" stroke-width="0.9"/><circle cx="22.5" cy="21" r="3.5" fill="#7e22ce" stroke="#d8b4fe" stroke-width="0.9"/>
          <circle cx="20" cy="27" r="3.5" fill="#581c87" stroke="#d8b4fe" stroke-width="0.9"/>
        `,
        fruit_citrus: `
          <ellipse cx="20" cy="21" rx="12" ry="10" fill="#eab308" stroke="#fef08a" stroke-width="1.3"/>
          <circle cx="15" cy="19" r="0.9" fill="#ca8a04"/><circle cx="22" cy="18" r="0.9" fill="#ca8a04"/><circle cx="19" cy="24" r="0.9" fill="#ca8a04"/>
        `,
        fruit_melon: `
          <ellipse cx="20" cy="21" rx="13" ry="10" fill="#15803d" stroke="#86efac" stroke-width="1.4"/>
          <path d="M13 12C15 18 15 24 13 30M20 11V31M27 12C25 18 25 24 27 30" fill="none" stroke="#14532d" stroke-width="1.5"/>
        `,
        fruit_exotic: `
          <circle cx="20" cy="22" r="10.5" fill="#9f1239" stroke="#fda4af" stroke-width="1.3"/>
          <polygon points="17,12 20,7 23,12" fill="#be123c" stroke="#fda4af" stroke-width="1"/>
        `,
        fruit_olives: `
          <ellipse cx="14" cy="22" rx="5" ry="7.5" transform="rotate(-20 14 22)" fill="#3f6212" stroke="#bef264" stroke-width="1.2"/>
          <ellipse cx="25" cy="24" rx="5" ry="7.5" transform="rotate(20 25 24)" fill="#365314" stroke="#bef264" stroke-width="1.2"/>
        `,
        berry_blackberry: `
          <circle cx="14" cy="22" r="6" fill="#27272a" stroke="#a1a1aa" stroke-width="1.2"/>
          <circle cx="25" cy="24" r="6" fill="#18181b" stroke="#a1a1aa" stroke-width="1.2"/>
          <path d="M14 16V11M25 18V13" stroke="#22c55e" stroke-width="1.6"/>
        `,
        berry_currant: `
          <circle cx="13" cy="22" r="4.5" fill="#dc2626" stroke="#fca5a5" stroke-width="1"/>
          <circle cx="20" cy="26" r="4.5" fill="#ef4444" stroke="#fca5a5" stroke-width="1"/>
          <circle cx="27" cy="21" r="4.5" fill="#b91c1c" stroke="#fca5a5" stroke-width="1"/>
        `,
        veg_carrot: `
          <polygon points="11,28 29,12 32,16 14,32" fill="#ea580c" stroke="#fed7aa" stroke-width="1.2"/>
          <path d="M30 14L35 9M31 15L36 14M29 13L31 8" stroke="#22c55e" stroke-width="1.6"/>
        `,
        veg_beetroot: `
          <path d="M20 12C26 12 30 17 30 23C30 28 24 32 20 35C16 32 10 28 10 23C10 17 14 12 20 12Z" fill="#881337" stroke="#fda4af" stroke-width="1.3"/>
          <path d="M20 12V6M17 12L14 7M23 12L26 7" stroke="#22c55e" stroke-width="1.6"/>
        `,
        veg_cabbage: `
          <circle cx="20" cy="22" r="11" fill="#22c55e" stroke="#bbf7d0" stroke-width="1.4"/>
          <path d="M11 18C15 21 25 21 29 18M12 26C16 23 24 23 28 26" fill="none" stroke="#15803d" stroke-width="1.4"/>
        `,
        veg_brassica: `
          <circle cx="15" cy="18" r="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <circle cx="25" cy="18" r="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.2"/>
          <circle cx="20" cy="14" r="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          <path d="M17 24L20 34L23 24Z" fill="#22c55e"/>
        `,
        veg_leafy: `
          <path d="M20 34C11 30 8 18 14 10C18 14 20 18 20 24C20 18 22 14 26 10C32 18 29 30 20 34Z" fill="#16a34a" stroke="#86efac" stroke-width="1.3"/>
          <line x1="20" y1="15" x2="20" y2="34" stroke="#bbf7d0" stroke-width="1.2"/>
        `,
        veg_tomato: `
          <circle cx="20" cy="22" r="11" fill="#ef4444" stroke="#fca5a5" stroke-width="1.3"/>
          <path d="M20 11L16 8M20 11L24 8M20 11V7" stroke="#22c55e" stroke-width="1.8"/>
        `,
        veg_cucumber: `
          <rect x="8" y="16" width="24" height="9" rx="4.5" transform="rotate(-25 20 20.5)" fill="#15803d" stroke="#86efac" stroke-width="1.3"/>
        `,
        veg_pepper: `
          <path d="M14 13H26C28 19 26 30 22 33C20 34 19 32 18 33C14 30 12 19 14 13Z" fill="#dc2626" stroke="#fca5a5" stroke-width="1.3"/>
          <path d="M20 13V8" stroke="#22c55e" stroke-width="2"/>
        `,
        veg_pumpkin: `
          <ellipse cx="20" cy="23" rx="13" ry="10" fill="#ea580c" stroke="#fed7aa" stroke-width="1.3"/>
          <path d="M15 13C13 19 13 27 15 33M25 13C27 19 27 27 25 33M20 13V33" fill="none" stroke="#9a3412" stroke-width="1.3"/>
          <path d="M20 13L22 8" stroke="#16a34a" stroke-width="2.2"/>
        `,
        veg_stalk: `
          <line x1="15" y1="33" x2="15" y2="11" stroke="#65a30d" stroke-width="3"/><polygon points="13,11 15,7 17,11" fill="#3f6212"/>
          <line x1="21" y1="33" x2="21" y2="9" stroke="#84cc16" stroke-width="3"/><polygon points="19,9 21,5 23,9" fill="#3f6212"/>
          <line x1="26" y1="33" x2="26" y2="13" stroke="#65a30d" stroke-width="3"/><polygon points="24,13 26,9 28,13" fill="#3f6212"/>
        `,
        veg_artichoke: `
          <path d="M20 9L28 19L25 31H15L12 19L20 9Z" fill="#4d7c0f" stroke="#bef264" stroke-width="1.3"/>
          <path d="M12 19L20 24L28 19M14 25L20 29L26 25" fill="none" stroke="#bef264" stroke-width="1.2"/>
        `,
        nut_chestnut: `
          <path d="M20 9C27 9 31 15 31 22C31 28 26 32 20 32C14 32 9 28 9 22C9 15 13 9 20 9Z" fill="#78350f" stroke="#d97706" stroke-width="1.3"/>
          <ellipse cx="20" cy="28" rx="7" ry="3" fill="#d6d3d1"/>
        `,
        nut_walnut: `
          <ellipse cx="20" cy="21" rx="10" ry="12" fill="#b45309" stroke="#fde68a" stroke-width="1.3"/>
          <line x1="20" y1="9" x2="20" y2="33" stroke="#78350f" stroke-width="1.4"/>
        `,

        mushroom_bolete: `
          <path d="M16 20H24L26 34H14L16 20Z" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
          <path d="M7 20C7 11 13 7 20 7C27 7 33 11 33 20Z" fill="#78350f" stroke="#fde68a" stroke-width="1.4"/>
        `,
        mushroom_chanterelle: `
          <path d="M17 19H23L22 34H18L17 19Z" fill="#f59e0b"/>
          <path d="M9 12C13 15 27 15 31 12L25 21H15L9 12Z" fill="#fbbf24" stroke="#fef08a" stroke-width="1.2"/>
        `,
        mushroom_parasol: `
          <line x1="20" y1="15" x2="20" y2="35" stroke="#fef3c7" stroke-width="2.6"/>
          <ellipse cx="20" cy="23" rx="3.5" ry="1.2" fill="#d6d3d1"/>
          <path d="M6 15C10 9 30 9 34 15Z" fill="#d6d3d1" stroke="#78716c" stroke-width="1.3"/>
        `,
        mushroom_button: `
          <path d="M17 21H23L24 33H16L17 21Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.1"/>
          <path d="M10 21C10 13 14 10 20 10C26 10 30 13 30 21Z" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.3"/>
        `,
        mushroom_morel: `
          <path d="M17 22H23L24 34H16L17 22Z" fill="#fef3c7"/>
          <ellipse cx="20" cy="14" rx="7.5" ry="9" fill="#57534e" stroke="#d6d3d1" stroke-width="1.3"/>
          <circle cx="18" cy="12" r="1.4" fill="#292524"/><circle cx="22" cy="15" r="1.5" fill="#292524"/><circle cx="19" cy="18" r="1.3" fill="#292524"/>
        `,
        mushroom_fly_agaric: `
          <path d="M17 20H23L25 34H15L17 20Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.1"/>
          <path d="M7 20C7 11 13 7 20 7C27 7 33 11 33 20Z" fill="#dc2626" stroke="#fca5a5" stroke-width="1.3"/>
          <circle cx="14" cy="14" r="1.6" fill="#ffffff"/><circle cx="20" cy="11" r="1.8" fill="#ffffff"/><circle cx="26" cy="15" r="1.6" fill="#ffffff"/>
        `,

        rune_fire: makeRune('#451a03', '#f97316', '#facc15', 'fire'),
        rune_water: makeRune('#082f49', '#38bdf8', '#bae6fd', 'water'),
        rune_earth: makeRune('#14532d', '#4ade80', '#bef264', 'earth'),
        rune_air: makeRune('#1e293b', '#94a3b8', '#f8fafc', 'air'),
        rune_life: makeRune('#422006', '#facc15', '#fef08a', 'life'),
        rune_death: makeRune('#2e1065', '#a855f7', '#e9d5ff', 'death'),
        rune_lightning: makeRune('#172554', '#60a5fa', '#fde047', 'lightning'),
        rune_generic: makeRune('#292524', '#d4a348', '#f1c46b', 'generic'),

        armor_leather: `
          <path d="M12 7L17 10H23L28 7L33 12L30 18L27 16L26 33H14L13 16L10 18L7 12L12 7Z" fill="#7c2d12" stroke="#d97706" stroke-width="1.4"/>
          <path d="M16 11L20 17L24 11" fill="none" stroke="#fbbf24" stroke-width="1.4"/>
          <line x1="14" y1="24" x2="26" y2="24" stroke="#451a03" stroke-width="2"/>
          <rect x="18.5" y="22.5" width="3" height="3" fill="#fbbf24"/>
        `,
        armor_iron: `
          <path d="M11 7L16 10H24L29 7L34 12L31 19L27 17L26 34H14L13 17L9 19L6 12L11 7Z" fill="#64748b" stroke="#e2e8f0" stroke-width="1.5"/>
          <line x1="20" y1="10" x2="20" y2="34" stroke="#cbd5e1" stroke-width="1.4"/>
          <path d="M14 16H26M14 23H26" stroke="#334155" stroke-width="1.3"/>
        `,
        armor_magic: `
          <circle cx="20" cy="20" r="14" fill="#6366f1" opacity="0.22"/>
          <path d="M11 7L16 10H24L29 7L34 12L31 19L27 17L26 34H14L13 17L9 19L6 12L11 7Z" fill="#312e81" stroke="#a5b4fc" stroke-width="1.5"/>
          <polygon points="20,14 23,20 20,26 17,20" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1"/>
        `,

        robe_fire: makeRobe('#7f1d1d', '#f97316', '#facc15'),
        robe_water: makeRobe('#0c4a6e', '#38bdf8', '#bae6fd'),
        robe_earth: makeRobe('#14532d', '#4ade80', '#bef264'),
        robe_air: makeRobe('#334155', '#cbd5e1', '#e0f2fe'),
        robe_shadow: makeRobe('#1e1b4b', '#7c3aed', '#c084fc'),
        robe_magic: makeRobe('#4c1d95', '#d4a348', '#f1c46b'),

        sword_fire: makeSwordVariant('#fb923c', '#ea580c', '#facc15', '#f97316'),
        sword_ice: makeSwordVariant('#7dd3fc', '#0284c7', '#e0f2fe', '#38bdf8'),
        sword_poison: makeSwordVariant('#4ade80', '#15803d', '#bef264', '#22c55e'),
        sword_epic: makeSwordVariant('#c084fc', '#7e22ce', '#facc15', '#a855f7'),

        dagger_fire: makeDaggerVariant('#fb923c', '#ea580c', '#facc15', '#f97316'),
        dagger_ice: makeDaggerVariant('#7dd3fc', '#0284c7', '#e0f2fe', '#38bdf8'),
        dagger_poison: makeDaggerVariant('#4ade80', '#15803d', '#bef264', '#22c55e'),
        dagger_epic: makeDaggerVariant('#c084fc', '#7e22ce', '#facc15', '#a855f7'),
        dagger: `
          <polygon points="33,7 29,17 19,25 15,21 23,11" fill="#e2e8f0" stroke="#64748b" stroke-width="1.3"/>
          <line x1="31" y1="9" x2="18" y2="22" stroke="#ffffff" stroke-width="1"/>
          <path d="M12 19L21 28L19.5 29.5L10.5 20.5Z" fill="#d97706" stroke="#451a03" stroke-width="1.1"/>
          <path d="M14 24L8 30L10.5 32.5L16.5 26.5Z" fill="#78350f"/>
          <circle cx="8.5" cy="31.5" r="1.8" fill="#d97706"/>
        `,
        knife: `
          <path d="M32 9C30 15 26 20 20 24L17 21C21 15 26 11 32 9Z" fill="#cbd5e1" stroke="#475569" stroke-width="1.3"/>
          <rect x="15" y="20" width="2.2" height="5" transform="rotate(-45 15 20)" fill="#d4a348"/>
          <path d="M16 23L8 31C7 32 9 34 10 33L18 25Z" fill="#7c2d12" stroke="#d97706" stroke-width="1.1"/>
        `,

        torch: `
          <polygon points="17,18 23,18 21.5,36 18.5,36" fill="#78350f" stroke="#d97706" stroke-width="1.2"/>
          <rect x="16" y="16" width="8" height="3" rx="1" fill="#451a03"/>
          <path d="M20 4C25 9 26 13 23 16C21.5 17.5 18.5 17.5 17 16C14 13 15 9 20 4Z" fill="#f97316"/>
          <path d="M20 8C22.5 11 23 13.5 20 15.5C17 13.5 17.5 11 20 8Z" fill="#fde047"/>
        `,
        candle: `
          <ellipse cx="20" cy="34" rx="9" ry="2.5" fill="#d97706" stroke="#fde68a" stroke-width="1.1"/>
          <rect x="16.5" y="16" width="7" height="17" rx="1.5" fill="#fef3c7" stroke="#d97706" stroke-width="1.1"/>
          <path d="M20 6C22.5 9.5 23 12 20 14C17 12 17.5 9.5 20 6Z" fill="#f97316"/>
          <circle cx="20" cy="11.5" r="1.4" fill="#fef08a"/>
        `,
        flint: `
          <polygon points="9,24 14,15 22,17 20,28 11,29" fill="#475569" stroke="#cbd5e1" stroke-width="1.3"/>
          <path d="M24 14C30 14 32 18 32 21C32 24 30 28 24 28" fill="none" stroke="#94a3b8" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M22 10L25 7M26 12L30 10M21 21L25 21" stroke="#facc15" stroke-width="1.5" stroke-linecap="round"/>
        `,
        arrow_fire: makeArrow('#fb923c', '#ea580c', '#facc15'),
        arrow_ice: makeArrow('#7dd3fc', '#0284c7', '#e0f2fe'),
        arrow_poison: makeArrow('#4ade80', '#15803d', '#bef264'),
        arrow_magic: makeArrow('#c084fc', '#7e22ce', '#38bdf8'),
        arrow_explosive: makeArrow('#ef4444', '#991b1b', '#f97316'),

        bandage: `
          <circle cx="15" cy="21" r="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.4"/>
          <circle cx="15" cy="21" r="3" fill="#cbd5e1"/>
          <path d="M19 27H33V31H15" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.2"/>
        `,
        healer: `
          <rect x="7" y="13" width="26" height="19" rx="3" fill="#7f1d1d" stroke="#fca5a5" stroke-width="1.4"/>
          <path d="M15 13V10C15 8.5 25 8.5 25 10V13" fill="none" stroke="#d4a348" stroke-width="1.8"/>
          <rect x="18.3" y="17.5" width="3.4" height="10" rx="0.8" fill="#ffffff"/>
          <rect x="15" y="20.8" width="10" height="3.4" rx="0.8" fill="#ffffff"/>
        `,
        blanket: `
          <rect x="8" y="12" width="24" height="16" rx="6" fill="#7c2d12" stroke="#fdba74" stroke-width="1.4"/>
          <path d="M13 12V28M27 12V28" stroke="#451a03" stroke-width="1.8"/>
          <ellipse cx="30" cy="20" rx="2.5" ry="7.5" fill="#9a3412" stroke="#fdba74" stroke-width="1.2"/>
        `,
        waterskin: `
          <rect x="17" y="5" width="6" height="4" rx="1" fill="#78350f" stroke="#d97706" stroke-width="1"/>
          <path d="M16 9H24L29 18C31 24 29 33 22 34H18C11 33 9 24 11 18L16 9Z" fill="#7c2d12" stroke="#d97706" stroke-width="1.4"/>
          <path d="M12 22H28C28.5 27 26.5 32.5 22 33H18C13.5 32.5 11.5 27 12 22Z" fill="#0284c7" opacity="${Math.max(0.2, pct / 100)}"/>
        `,
        chalk: `
          <polygon points="10,27 25,11 30,16 15,32" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.3"/>
          <line x1="9" y1="33" x2="29" y2="33" stroke="#e2e8f0" stroke-width="1.6" stroke-dasharray="3 2"/>
        `,
        needle_thread: `
          <rect x="13" y="10" width="12" height="20" rx="2" fill="#92400e" stroke="#fbbf24" stroke-width="1.2"/>
          <line x1="13" y1="15" x2="25" y2="15" stroke="#ef4444" stroke-width="2.2"/>
          <line x1="13" y1="20" x2="25" y2="20" stroke="#ef4444" stroke-width="2.2"/>
          <line x1="13" y1="25" x2="25" y2="25" stroke="#ef4444" stroke-width="2.2"/>
          <line x1="29" y1="8" x2="29" y2="31" stroke="#e2e8f0" stroke-width="1.5"/>
          <path d="M25 22C33 22 35 30 29 33" fill="none" stroke="#f87171" stroke-width="1.3"/>
        `,
        claws: `
          <path d="M10 30C11 19 14 12 18 7C16 14 15 21 15 30Z" fill="#f8fafc" stroke="#64748b" stroke-width="1.2"/>
          <path d="M18 32C19 20 22 13 26 8C24 15 23 22 23 32Z" fill="#f1f5f9" stroke="#64748b" stroke-width="1.2"/>
          <path d="M26 30C27 21 29 15 33 11C31 17 30 23 30 30Z" fill="#e2e8f0" stroke="#64748b" stroke-width="1.2"/>
        `,
        wolf_tooth: `
          <path d="M14 9H24L21 23C19.5 29 17 33 15 35C14.5 30 14.2 24 14 9Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.3"/>
          <path d="M14 9H24L23 14H14.2Z" fill="#cbd5e1"/>
        `,
        boar_tusk: `
          <path d="M11 29C10 21 15 12 29 9C24 16 21 23 19 31Z" fill="#fef3c7" stroke="#b45309" stroke-width="1.4"/>
          <path d="M11 29L15 24L19 31Z" fill="#d97706"/>
        `,
        mammoth_tusk: `
          <path d="M8 29C8 16 17 8 33 8C27 13 22 19 19 31C16 34 9 33 8 29Z" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
          <path d="M12 24C14 17 19 13 26 11" fill="none" stroke="#ffffff" stroke-width="1.3" opacity="0.65"/>
        `,
        spider_fangs: `
          <path d="M11 10H17L16 22C15 27 13 30 11 32C11 25 11 18 11 10Z" fill="#1e293b" stroke="#94a3b8" stroke-width="1.2"/>
          <path d="M23 10H29C29 18 29 25 29 32C27 30 25 27 24 22L23 10Z" fill="#1e293b" stroke="#94a3b8" stroke-width="1.2"/>
          <circle cx="12" cy="34" r="1.3" fill="#4ade80"/><circle cx="28" cy="34" r="1.3" fill="#4ade80"/>
        `,
        cobweb: `
          <circle cx="20" cy="20" r="13" fill="none" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="3 2"/>
          <circle cx="20" cy="20" r="8" fill="none" stroke="#e2e8f0" stroke-width="1.1"/>
          <circle cx="20" cy="20" r="3.5" fill="none" stroke="#f8fafc" stroke-width="1"/>
          <line x1="20" y1="6" x2="20" y2="34" stroke="#cbd5e1" stroke-width="1.1"/>
          <line x1="6" y1="20" x2="34" y2="20" stroke="#cbd5e1" stroke-width="1.1"/>
          <line x1="10" y1="10" x2="30" y2="30" stroke="#cbd5e1" stroke-width="1.1"/>
          <line x1="30" y1="10" x2="10" y2="30" stroke="#cbd5e1" stroke-width="1.1"/>
        `,
        bat_wings: `
          <path d="M20 18C15 11 8 11 5 16C8 18 9 21 8 24C12 22 15 23 17 26L20 21L23 26C25 23 28 22 32 24C31 21 32 18 35 16C32 11 25 11 20 18Z" fill="#312e81" stroke="#a5b4fc" stroke-width="1.3"/>
        `,
        antlers: `
          <path d="M18 33C16 25 11 21 9 11M13 21L8 18M12 16L15 12" fill="none" stroke="#d97706" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M22 33C24 25 29 21 31 11M27 21L32 18M28 16L25 12" fill="none" stroke="#d97706" stroke-width="2.2" stroke-linecap="round"/>
        `,
        skin_wolf: `
          <path d="M12 8H28L32 15L29 22L31 32L20 35L9 32L11 22L8 15L12 8Z" fill="#475569" stroke="#cbd5e1" stroke-width="1.4"/>
          <path d="M15 15L20 24L25 15" fill="none" stroke="#94a3b8" stroke-width="1.4"/>
        `,
        skin_bear: `
          <circle cx="14" cy="8.5" r="2.6" fill="#451a03" stroke="#b45309" stroke-width="1.3"/>
          <circle cx="26" cy="8.5" r="2.6" fill="#451a03" stroke="#b45309" stroke-width="1.3"/>
          <path d="M14 8H26L34 14L31 21L33 32L24 35L20 32L16 35L7 32L9 21L6 14L14 8Z" fill="#451a03" stroke="#d97706" stroke-width="1.5"/>
          <ellipse cx="20" cy="12" rx="4" ry="2.8" fill="#78350f" stroke="#d97706" stroke-width="1"/>
          <circle cx="20" cy="11.5" r="1.1" fill="#1c1917"/>
          <path d="M13 18C16 21 24 21 27 18M14 25C17 27 23 27 26 25" fill="none" stroke="#92400e" stroke-width="1.5" stroke-linecap="round"/>
        `,
        spider_ichor: `
          <rect x="16.5" y="5" width="7" height="4" rx="1.2" fill="#475569" stroke="#cbd5e1" stroke-width="1"/>
          <path d="M17 9H23V13L29 21C31 24 31 32 27 35H13C9 32 9 24 11 21L17 13V9Z" fill="#1e293b" fill-opacity="0.55" stroke="#a3e635" stroke-width="1.4"/>
          <path d="M12 22H28C29.5 26 29 31.5 26 34H14C11 31.5 10.5 26 12 22Z" fill="#65a30d" opacity="${Math.max(0.25, pct / 100)}"/>
          <circle cx="20" cy="27" r="2.2" fill="#1a2e05"/>
          <path d="M17 25L15 23M23 25L25 23M17 29L15 31M23 29L25 31" stroke="#1a2e05" stroke-width="1.2"/>
        `,
        dried_meat: `
          <path d="M9 18C12 12 21 10 27 13C31 15 32 21 29 25C25 29 15 29 10 25C8 23 8 20 9 18Z" fill="#7f1d1d" stroke="#dc2626" stroke-width="1.4"/>
          <path d="M12 19C16 16 22 16 26 19M13 23C17 21 21 21 25 23" fill="none" stroke="#450a0a" stroke-width="1.6" stroke-linecap="round"/>
          <path d="M15 15L17 17M22 15L24 17" stroke="#fca5a5" stroke-width="1" opacity="0.6"/>
        `,
        money_pouch: `
          <path d="M15 10L14 7L20 9L26 7L25 10L31 21C32.5 26 31 34 25 35H15C9 34 7.5 26 9 21L15 10Z" fill="#78350f" stroke="#fbbf24" stroke-width="1.5"/>
          <path d="M14 13C18 15 22 15 26 13" fill="none" stroke="#facc15" stroke-width="2"/>
          <circle cx="20" cy="24" r="4.5" fill="#facc15" stroke="#b45309" stroke-width="1.2"/>
          <text x="20" y="26.5" text-anchor="middle" font-size="6.5" font-weight="bold" fill="#78350f">Z</text>
        `,
        treasure: `
          <rect x="7" y="16" width="26" height="17" rx="2" fill="#78350f" stroke="#facc15" stroke-width="1.5"/>
          <path d="M7 16L10 9H30L33 16Z" fill="#92400e" stroke="#fde047" stroke-width="1.4"/>
          <circle cx="14" cy="15" r="2.2" fill="#facc15"/><circle cx="19" cy="14" r="2.4" fill="#fde047"/><circle cx="25" cy="15" r="2.2" fill="#facc15"/>
          <polygon points="22,12 24,15 22,17 20,15" fill="#38bdf8"/>
          <rect x="18" y="20" width="4" height="5" rx="1" fill="#fde047"/>
        `,
        travel_clothes: `
          <path d="M12 7L17 10H23L28 7L34 13L30 19L27 17L28 34H12L13 17L10 19L6 13L12 7Z" fill="#3f6212" stroke="#bef264" stroke-width="1.4"/>
          <path d="M16 10L20 17L24 10" fill="none" stroke="#fde68a" stroke-width="1.5"/>
          <line x1="12.5" y1="23" x2="27.5" y2="23" stroke="#78350f" stroke-width="2.4"/>
          <rect x="18.5" y="21.5" width="3" height="3" fill="#facc15"/>
        `,
        clothes_generic: `
          <path d="M12 7L17 10H23L28 7L34 13L30 19L27 17L27 33H13L13 17L10 19L6 13L12 7Z" fill="#475569" stroke="#cbd5e1" stroke-width="1.4"/>
          <path d="M16 10L20 16L24 10" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
          <line x1="20" y1="16" x2="20" y2="33" stroke="#94a3b8" stroke-width="1.2"/>
        `,
        coal: `
          <polygon points="10,27 13,17 21,15 25,23 20,31 12,31" fill="#18181b" stroke="#71717a" stroke-width="1.3"/>
          <polygon points="21,25 25,16 32,19 33,28 26,32" fill="#27272a" stroke="#a1a1aa" stroke-width="1.3"/>
          <polyline points="14,20 19,22 22,18" fill="none" stroke="#52525b" stroke-width="1.2"/>
        `,
        knapsack: `
          <path d="M13 11C13 6 27 6 27 11" fill="none" stroke="#b45309" stroke-width="2.2"/>
          <rect x="9" y="11" width="22" height="23" rx="4" fill="#5c3419" stroke="#d4a348" stroke-width="1.5"/>
          <path d="M9 13L20 21L31 13" fill="none" stroke="#d4a348" stroke-width="1.5"/>
          <line x1="14" y1="11" x2="14" y2="34" stroke="#92400e" stroke-width="2"/>
          <line x1="26" y1="11" x2="26" y2="34" stroke="#92400e" stroke-width="2"/>
          <rect x="18.5" y="19.5" width="3" height="4" rx="0.8" fill="#facc15"/>
        `,
        material_bundle: `
          <ellipse cx="20" cy="36" rx="14.5" ry="2.4" fill="#090706" opacity="0.6"/>
          <g transform="rotate(-24 24 20)">
            <rect x="13" y="15" width="22" height="7.5" rx="3" fill="#78350f" stroke="#d97706" stroke-width="1.2"/>
            <line x1="16" y1="17.5" x2="29" y2="17.5" stroke="#451a03" stroke-width="0.9"/>
            <ellipse cx="33.5" cy="18.7" rx="2.3" ry="3.6" fill="#fde68a" stroke="#92400e" stroke-width="1"/>
          </g>
          <path d="M5 29C4.5 23 8.5 19 14.5 19.5C19.5 20 22 23.5 21 28.5C20 32.5 15.5 34 10.5 33.5C6.5 33 5.2 31 5 29Z" fill="#64748b" stroke="#cbd5e1" stroke-width="1.3"/>
          <path d="M8.5 23.5C11 21.5 15 21.5 17.5 23" fill="none" stroke="#e2e8f0" stroke-width="1.2" stroke-linecap="round" opacity="0.75"/>
          <path d="M16 25C15 17 16.5 10 20 5" fill="none" stroke="#16a34a" stroke-width="2" stroke-linecap="round"/>
          <ellipse cx="12.5" cy="14" rx="4.2" ry="2" transform="rotate(-35 12.5 14)" fill="#22c55e" stroke="#86efac" stroke-width="0.8"/>
          <ellipse cx="21" cy="11" rx="4.2" ry="2" transform="rotate(30 21 11)" fill="#4ade80" stroke="#bbf7d0" stroke-width="0.8"/>
          <path d="M23 26C25 23 29 23 32 25" fill="none" stroke="#22c55e" stroke-width="1.5" stroke-linecap="round"/>
          <circle cx="24.5" cy="29.5" r="4.2" fill="#1d4ed8" stroke="#93c5fd" stroke-width="1.1"/>
          <circle cx="31.5" cy="28.5" r="4" fill="#1e40af" stroke="#93c5fd" stroke-width="1.1"/>
          <circle cx="28" cy="32.5" r="3.8" fill="#2563eb" stroke="#bfdbfe" stroke-width="1.1"/>
          <circle cx="23.5" cy="28.3" r="0.9" fill="#dbeafe"/>
          <circle cx="30.5" cy="27.3" r="0.9" fill="#dbeafe"/>
        `,
        creature_part: `
          <ellipse cx="20" cy="36" rx="14.5" ry="2.4" fill="#090706" opacity="0.6"/>
          <path d="M7 22C7 15 11.5 11 16 11C20.5 11 23 15 23 22C19 25 11 25 7 22Z" fill="#065f46" stroke="#34d399" stroke-width="1.2"/>
          <path d="M9 17C12 19 17 19 20 17M10 13.5C13 15 16 15 19 13.5" fill="none" stroke="#6ee7b7" stroke-width="1"/>
          <path d="M6 27C6 21 10 18 14 18C18 18 20.5 21 20.5 27C17 29.5 9.5 29.5 6 27Z" fill="#047857" stroke="#6ee7b7" stroke-width="1.2"/>
          <rect x="24" y="6" width="5.5" height="3.5" rx="1" fill="#92400e" stroke="#fde68a" stroke-width="0.9"/>
          <path d="M24.5 9.5H29V13L33.5 19.5C35 22 34.5 29.5 31.5 32H22C19 29.5 18.5 22 20 19.5L24.5 13V9.5Z" fill="#1e1b4b" fill-opacity="0.65" stroke="#e9d5ff" stroke-width="1.2"/>
          <path d="M20.3 21.5H33.2C34.2 24.5 33.7 29.2 31.2 31.3H22.3C19.8 29.2 19.3 24.5 20.3 21.5Z" fill="#9333ea"/>
          <circle cx="25" cy="25.5" r="1.2" fill="#f3e8ff" opacity="0.8"/>
          <circle cx="29" cy="27.5" r="0.9" fill="#e9d5ff" opacity="0.75"/>
          <path d="M12 32C14 27 16 24 18 22" fill="none" stroke="#b45309" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M18 22C14 20 10 21 8 24" fill="none" stroke="#d97706" stroke-width="2" stroke-linecap="round"/>
          <path d="M18 22C17 17 19 13 22 11" fill="none" stroke="#d97706" stroke-width="2" stroke-linecap="round"/>
          <path d="M18 22C22 20 25 22 27 25" fill="none" stroke="#d97706" stroke-width="2" stroke-linecap="round"/>
          <path d="M8 24L6.5 27M22 11L24 8.5M27 25L29 27.5" fill="none" stroke="#f8fafc" stroke-width="1.6" stroke-linecap="round"/>
        `,
        wood: `
          <rect x="8" y="19" width="24" height="7" rx="3" fill="#78350f" stroke="#d97706" stroke-width="1.3"/>
          <ellipse cx="31" cy="22.5" rx="2.5" ry="3.5" fill="#fde68a" stroke="#92400e" stroke-width="1.1"/>
          <rect x="11" y="12" width="21" height="6.5" rx="3" fill="#92400e" stroke="#fbbf24" stroke-width="1.3"/>
          <ellipse cx="31" cy="15.2" rx="2.2" ry="3.2" fill="#fef3c7" stroke="#92400e" stroke-width="1.1"/>
        `,
        kindling: `
          <line x1="8" y1="29" x2="31" y2="13" stroke="#92400e" stroke-width="2.8" stroke-linecap="round"/>
          <line x1="9" y1="14" x2="31" y2="28" stroke="#b45309" stroke-width="2.8" stroke-linecap="round"/>
          <line x1="12" y1="32" x2="28" y2="10" stroke="#d97706" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="7" y1="22" x2="33" y2="21" stroke="#fde68a" stroke-width="1.8" stroke-linecap="round"/>
        `,
        tent: `
          <polygon points="20,8 34,31 6,31" fill="#5c3419" stroke="#d4a348" stroke-width="1.5"/>
          <polygon points="20,16 25,31 15,31" fill="#1c1917" stroke="#b45309" stroke-width="1.2"/>
          <line x1="20" y1="5" x2="20" y2="8" stroke="#fde68a" stroke-width="1.8"/>
          <line x1="6" y1="31" x2="3" y2="34" stroke="#cbd5e1" stroke-width="1.4"/>
          <line x1="34" y1="31" x2="37" y2="34" stroke="#cbd5e1" stroke-width="1.4"/>
        `,
        tarp: `
          <polygon points="9,12 29,9 33,27 11,31" fill="#3f6212" stroke="#bef264" stroke-width="1.4"/>
          <path d="M11 18C18 16 24 17 31 15M12 24C19 22 25 23 32 21" fill="none" stroke="#1a2e05" stroke-width="1.3"/>
          <circle cx="11" cy="14" r="1.2" fill="#facc15"/><circle cx="27" cy="11.5" r="1.2" fill="#facc15"/>
          <circle cx="13" cy="28.5" r="1.2" fill="#facc15"/><circle cx="30.5" cy="25" r="1.2" fill="#facc15"/>
        `,
        skin_deer: `
          <path d="M12 8H28L32 15L29 22L31 32L20 35L9 32L11 22L8 15L12 8Z" fill="#b45309" stroke="#fde68a" stroke-width="1.4"/>
          <circle cx="16" cy="18" r="1.2" fill="#fef3c7"/><circle cx="24" cy="19" r="1.2" fill="#fef3c7"/><circle cx="20" cy="25" r="1.2" fill="#fef3c7"/>
        `,
        skin_boar: `
          <path d="M12 8H28L32 15L29 22L31 32L20 35L9 32L11 22L8 15L12 8Z" fill="#57534e" stroke="#d6d3d1" stroke-width="1.4"/>
          <path d="M14 14L17 17M23 16L26 19M16 24L19 27" stroke="#292524" stroke-width="1.5"/>
        `,
        skin_generic: `
          <path d="M12 8H28L32 15L29 22L31 32L20 35L9 32L11 22L8 15L12 8Z" fill="#78350f" stroke="#d97706" stroke-width="1.4"/>
        `,
        flute: `
          <line x1="8" y1="31" x2="31" y2="8" stroke="#d97706" stroke-width="4.2" stroke-linecap="round"/>
          <circle cx="15" cy="24" r="1.1" fill="#1b1613"/><circle cx="19" cy="20" r="1.1" fill="#1b1613"/><circle cx="23" cy="16" r="1.1" fill="#1b1613"/>
        `,
        lute: `
          <ellipse cx="16" cy="25" rx="8" ry="9" transform="rotate(-35 16 25)" fill="#92400e" stroke="#fbbf24" stroke-width="1.4"/>
          <circle cx="16" cy="25" r="2.6" fill="#451a03" stroke="#fde68a" stroke-width="1"/>
          <line x1="21" y1="20" x2="33" y2="8" stroke="#78350f" stroke-width="3.2"/>
        `,
        drum: `
          <ellipse cx="20" cy="14" rx="11" ry="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
          <path d="M9 14V28C9 30.5 31 30.5 31 28V14" fill="#7c2d12" stroke="#d97706" stroke-width="1.4"/>
          <path d="M11 16L16 29L20 17L24 29L29 16" fill="none" stroke="#fde68a" stroke-width="1.2"/>
        `,
        bomb: `
          <circle cx="19" cy="23" r="10.5" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/>
          <rect x="17" y="10" width="4" height="3.5" fill="#475569"/>
          <path d="M19 10C19 7 23 6 26 8" fill="none" stroke="#d97706" stroke-width="1.6"/>
          <circle cx="27.5" cy="8.5" r="2" fill="#f97316"/><circle cx="27.5" cy="8.5" r="1" fill="#fef08a"/>
        `,
        grenade: `
          <ellipse cx="20" cy="23" rx="8.5" ry="10.5" fill="#365314" stroke="#a3e635" stroke-width="1.4"/>
          <line x1="12" y1="20" x2="28" y2="20" stroke="#1a2e05" stroke-width="1.3"/>
          <line x1="12" y1="26" x2="28" y2="26" stroke="#1a2e05" stroke-width="1.3"/>
          <line x1="20" y1="13" x2="20" y2="33" stroke="#1a2e05" stroke-width="1.3"/>
          <rect x="17" y="9" width="6" height="4" rx="1" fill="#94a3b8"/>
          <circle cx="26" cy="11" r="2.2" fill="none" stroke="#fbbf24" stroke-width="1.4"/>
        `,
        herb: `
          <path d="M20 34C20 24 21 15 26 8" fill="none" stroke="#22c55e" stroke-width="2" stroke-linecap="round"/>
          <ellipse cx="15" cy="23" rx="5" ry="2.6" transform="rotate(-35 15 23)" fill="#16a34a" stroke="#86efac" stroke-width="1"/>
          <ellipse cx="25" cy="19" rx="5" ry="2.6" transform="rotate(35 25 19)" fill="#22c55e" stroke="#86efac" stroke-width="1"/>
          <ellipse cx="17" cy="14" rx="4.5" ry="2.3" transform="rotate(-40 17 14)" fill="#4ade80" stroke="#bbf7d0" stroke-width="1"/>
        `,
        raspberries: `
          <path d="M15 11L20 14L25 11M20 14V8" fill="none" stroke="#22c55e" stroke-width="1.8" stroke-linecap="round"/>
          <circle cx="17" cy="18" r="3.2" fill="#e11d48"/><circle cx="23" cy="18" r="3.2" fill="#be123c"/>
          <circle cx="15" cy="23" r="3.2" fill="#be123c"/><circle cx="20" cy="23" r="3.4" fill="#f43f5e"/><circle cx="25" cy="23" r="3.2" fill="#e11d48"/>
          <circle cx="17.5" cy="28" r="3.1" fill="#e11d48"/><circle cx="22.5" cy="28" r="3.1" fill="#be123c"/>
          <circle cx="20" cy="32" r="2.8" fill="#9f1239"/>
        `,
        blueberries: `
          <path d="M14 14C18 11 23 11 27 14" fill="none" stroke="#22c55e" stroke-width="1.8"/>
          <circle cx="14" cy="22" r="5.5" fill="#1d4ed8" stroke="#93c5fd" stroke-width="1.2"/>
          <circle cx="25" cy="20" r="5.5" fill="#1e40af" stroke="#93c5fd" stroke-width="1.2"/>
          <circle cx="20" cy="29" r="5.5" fill="#2563eb" stroke="#bfdbfe" stroke-width="1.2"/>
        `,
        strawberries: `
          <path d="M13 12L20 14L27 12L23 9L20 12L17 9Z" fill="#22c55e"/>
          <path d="M12 14H28C29 22 24 31 20 34C16 31 11 22 12 14Z" fill="#dc2626" stroke="#fca5a5" stroke-width="1.2"/>
          <circle cx="17" cy="19" r="0.9" fill="#fef08a"/><circle cx="23" cy="19" r="0.9" fill="#fef08a"/>
          <circle cx="20" cy="24" r="0.9" fill="#fef08a"/><circle cx="18" cy="28" r="0.9" fill="#fef08a"/><circle cx="22" cy="28" r="0.9" fill="#fef08a"/>
        `,

        food_grilled: `
          <path d="M9 21C11 14 27 13 31 20C32 25 27 30 19 30C12 30 8 26 9 21Z" fill="#7c2d12" stroke="#fdba74" stroke-width="1.4"/>
          <line x1="14" y1="16" x2="17" y2="28" stroke="#290d06" stroke-width="2"/>
          <line x1="20" y1="15" x2="23" y2="28" stroke="#290d06" stroke-width="2"/>
          <line x1="26" y1="16" x2="28" y2="26" stroke="#290d06" stroke-width="2"/>
        `,
        food_boiled: `
          <path d="M7 19H33C32 28 27 33 20 33C13 33 8 28 7 19Z" fill="#92400e" stroke="#fbbf24" stroke-width="1.4"/>
          <ellipse cx="20" cy="19" rx="12" ry="3" fill="#f59e0b"/>
          <path d="M15 14C14 11 16 9 15 6M21 13C20 10 22 8 21 5M26 14C25 11 27 9 26 6" fill="none" stroke="#cbd5e1" stroke-width="1.4" stroke-linecap="round"/>
        `,
        boiled_veggies: `
          <path d="M7 20H33C32 29 27 33 20 33C13 33 8 29 7 20Z" fill="#78350f" stroke="#d4a348" stroke-width="1.4"/>
          <circle cx="15" cy="18" r="3.5" fill="#f97316"/><circle cx="21" cy="17" r="3.8" fill="#22c55e"/><circle cx="26" cy="19" r="3.2" fill="#eab308"/>
        `,
        pot: `
          <rect x="10" y="15" width="20" height="17" rx="3" fill="#475569" stroke="#cbd5e1" stroke-width="1.5"/>
          <path d="M6 18H10M30 18H34" stroke="#cbd5e1" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="9" y1="15" x2="31" y2="15" stroke="#f8fafc" stroke-width="1.6"/>
        `,
        pot_water: `
          <rect x="10" y="15" width="20" height="17" rx="3" fill="#475569" stroke="#cbd5e1" stroke-width="1.5"/>
          <path d="M6 18H10M30 18H34" stroke="#cbd5e1" stroke-width="2.2" stroke-linecap="round"/>
          <ellipse cx="20" cy="15.5" rx="9.5" ry="2.6" fill="#0284c7" stroke="#bae6fd" stroke-width="1"/>
          <path d="M15 11C15 9 17 8 16 6M24 11C24 9 26 8 25 6" fill="none" stroke="#bae6fd" stroke-width="1.2" stroke-linecap="round"/>
        `,
        pot_food: `
          <rect x="10" y="15" width="20" height="17" rx="3" fill="#475569" stroke="#cbd5e1" stroke-width="1.5"/>
          <path d="M6 18H10M30 18H34" stroke="#cbd5e1" stroke-width="2.2" stroke-linecap="round"/>
          <ellipse cx="20" cy="15.5" rx="9.5" ry="2.8" fill="#d97706" stroke="#fde68a" stroke-width="1"/>
          <circle cx="17" cy="15.2" r="1.4" fill="#dc2626"/><circle cx="22.5" cy="15.5" r="1.4" fill="#22c55e"/>
          <path d="M16 10C15 8 17 6 16 4M23 10C22 8 24 6 23 4" fill="none" stroke="#e2e8f0" stroke-width="1.3" stroke-linecap="round"/>
        `,
        pan: `
          <ellipse cx="16" cy="21" rx="10" ry="7" fill="#334155" stroke="#cbd5e1" stroke-width="1.5"/>
          <ellipse cx="16" cy="21" rx="7" ry="4.5" fill="#1e293b"/>
          <line x1="25" y1="19" x2="36" y2="14" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
        `,
        cauldron: `
          <path d="M10 15H30C32 22 30 30 24 32H16C10 30 8 22 10 15Z" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/>
          <path d="M11 15C11 9 29 9 29 15" fill="none" stroke="#cbd5e1" stroke-width="1.6"/>
          <line x1="13" y1="32" x2="11" y2="36" stroke="#94a3b8" stroke-width="2"/><line x1="27" y1="32" x2="29" y2="36" stroke="#94a3b8" stroke-width="2"/>
        `,
        cauldron_water: `
          <path d="M10 15H30C32 22 30 30 24 32H16C10 30 8 22 10 15Z" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/>
          <path d="M11 15C11 9 29 9 29 15" fill="none" stroke="#cbd5e1" stroke-width="1.6"/>
          <ellipse cx="20" cy="15.2" rx="9.5" ry="2.5" fill="#0284c7" stroke="#bae6fd" stroke-width="1"/>
          <line x1="13" y1="32" x2="11" y2="36" stroke="#94a3b8" stroke-width="2"/><line x1="27" y1="32" x2="29" y2="36" stroke="#94a3b8" stroke-width="2"/>
        `,
        cauldron_food: `
          <path d="M10 15H30C32 22 30 30 24 32H16C10 30 8 22 10 15Z" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/>
          <path d="M11 15C11 9 29 9 29 15" fill="none" stroke="#cbd5e1" stroke-width="1.6"/>
          <ellipse cx="20" cy="15.2" rx="9.5" ry="2.6" fill="#d97706" stroke="#fde68a" stroke-width="1"/>
          <circle cx="17" cy="15" r="1.3" fill="#ef4444"/><circle cx="22.5" cy="15.2" r="1.3" fill="#4ade80"/>
          <line x1="13" y1="32" x2="11" y2="36" stroke="#94a3b8" stroke-width="2"/><line x1="27" y1="32" x2="29" y2="36" stroke="#94a3b8" stroke-width="2"/>
        `,
        cauldron_potion: `
          <path d="M10 15H30C32 22 30 30 24 32H16C10 30 8 22 10 15Z" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/>
          <path d="M11 15C11 9 29 9 29 15" fill="none" stroke="#cbd5e1" stroke-width="1.6"/>
          <ellipse cx="20" cy="15.2" rx="9.5" ry="2.6" fill="#16a34a" stroke="#86efac" stroke-width="1"/>
          <circle cx="16" cy="9" r="1.8" fill="#4ade80"/><circle cx="23" cy="7" r="1.4" fill="#a855f7"/><circle cx="20" cy="11" r="1.2" fill="#bef264"/>
          <line x1="13" y1="32" x2="11" y2="36" stroke="#94a3b8" stroke-width="2"/><line x1="27" y1="32" x2="29" y2="36" stroke="#94a3b8" stroke-width="2"/>
        `,
        food_exquisite: `
          <ellipse cx="20" cy="28" rx="14" ry="4" fill="#facc15" stroke="#fef08a" stroke-width="1.2"/>
          <path d="M11 26C11 18 16 14 23 15C28 16 30 21 29 26Z" fill="#b45309" stroke="#fde68a" stroke-width="1.3"/>
          <line x1="27" y1="19" x2="34" y2="15" stroke="#f8fafc" stroke-width="2.5"/><circle cx="34.5" cy="14.5" r="1.8" fill="#f8fafc"/>
          <polygon points="14,7 15,10 18,11 15,12 14,15 13,12 10,11 13,10" fill="#fde047"/>
        `,
        hardtack: `
          <rect x="9" y="12" width="22" height="17" rx="3" fill="#a16207" stroke="#fde68a" stroke-width="1.4"/>
          <circle cx="15" cy="17" r="1.2" fill="#451a03"/><circle cx="20" cy="17" r="1.2" fill="#451a03"/><circle cx="25" cy="17" r="1.2" fill="#451a03"/>
          <circle cx="15" cy="24" r="1.2" fill="#451a03"/><circle cx="20" cy="24" r="1.2" fill="#451a03"/><circle cx="25" cy="24" r="1.2" fill="#451a03"/>
        `,

        meat_raw_chicken: `
          <path d="M13 13C19 10 26 14 26 21C26 25 22 27 18 26L13 31" fill="#fca5a5" stroke="#f87171" stroke-width="1.4"/>
          <line x1="15" y1="27" x2="9" y2="33" stroke="#f8fafc" stroke-width="3"/><circle cx="8.5" cy="33.5" r="2" fill="#f8fafc"/>
        `,
        meat_raw_wolf: `
          <path d="M9 17C14 11 26 11 31 18C32 24 27 29 19 29C12 29 8 23 9 17Z" fill="#b91c1c" stroke="#fca5a5" stroke-width="1.4"/>
          <path d="M13 18C17 20 22 19 27 17" fill="none" stroke="#fecaca" stroke-width="1.6"/>
        `,
        meat_raw_bear: `
          <path d="M8 15C13 9 27 9 32 16C34 24 28 31 19 31C11 31 6 23 8 15Z" fill="#7f1d1d" stroke="#f87171" stroke-width="1.5"/>
          <circle cx="17" cy="21" r="2.8" fill="#fef2f2" stroke="#fca5a5" stroke-width="1"/>
        `,
        meat_raw_other: `
          <path d="M10 16C14 11 26 11 30 17C31 23 26 29 19 29C13 29 9 22 10 16Z" fill="#dc2626" stroke="#fecaca" stroke-width="1.4"/>
          <path d="M14 22C18 20 22 21 26 23" fill="none" stroke="#fee2e2" stroke-width="1.4"/>
        `,

        fish_pike: `
          <path d="M7 20C13 15 24 15 32 20C24 25 13 25 7 20Z" fill="#15803d" stroke="#86efac" stroke-width="1.3"/>
          <polygon points="7,20 3,15 3,25" fill="#166534" stroke="#86efac" stroke-width="1.1"/>
          <circle cx="27" cy="19" r="1.2" fill="#fef08a"/>
        `,
        fish_carp: `
          <path d="M9 20C14 12 24 12 31 20C24 28 14 28 9 20Z" fill="#b45309" stroke="#fde68a" stroke-width="1.4"/>
          <polygon points="9,20 4,14 4,26" fill="#92400e" stroke="#fde68a" stroke-width="1.1"/>
          <circle cx="26" cy="18.5" r="1.3" fill="#fef3c7"/>
        `,
        fish_catfish: `
          <path d="M8 21C14 14 25 14 31 21C25 27 14 27 8 21Z" fill="#334155" stroke="#94a3b8" stroke-width="1.4"/>
          <polygon points="8,21 3,16 3,26" fill="#1e293b"/>
          <path d="M30 22L36 26M30 20L36 18" stroke="#cbd5e1" stroke-width="1.3"/>
        `,
        fish_tuna: `
          <path d="M8 20C14 11 25 11 32 20C25 29 14 29 8 20Z" fill="#1d4ed8" stroke="#93c5fd" stroke-width="1.4"/>
          <polygon points="8,20 3,13 5,20 3,27" fill="#1e40af" stroke="#93c5fd" stroke-width="1.1"/>
          <polygon points="18,13 21,8 23,13" fill="#60a5fa"/>
        `,
        fish_generic: `
          <path d="M9 20C14 13 24 13 31 20C24 27 14 27 9 20Z" fill="#0284c7" stroke="#bae6fd" stroke-width="1.4"/>
          <polygon points="9,20 4,15 4,25" fill="#0369a1" stroke="#bae6fd" stroke-width="1.1"/>
          <circle cx="26" cy="19" r="1.2" fill="#f8fafc"/>
        `,

        potion_green: makePotion('#4ade80', '#15803d', '#86efac'),
        potion_blue: makePotion('#38bdf8', '#1d4ed8', '#93c5fd'),
        potion_purple: makePotion('#c084fc', '#6b21a8', '#e9d5ff'),
        potion_red: makePotion('#f87171', '#b91c1c', '#fecaca'),

        ring: `
          <circle cx="20" cy="23" r="9.5" fill="none" stroke="#facc15" stroke-width="3.2"/>
          <polygon points="20,7 24.5,12 20,16 15.5,12" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.1"/>
        `,
        necklace: `
          <path d="M11 10C11 21 15 27 20 27C25 27 29 21 29 10" fill="none" stroke="#facc15" stroke-width="2" stroke-dasharray="2.5 1.5"/>
          <polygon points="20,25 24,30 20,35 16,30" fill="#e11d48" stroke="#fecdd3" stroke-width="1.1"/>
        `,

        entrails: `
          <path d="M11 15C11 11 28 11 28 16C28 20 12 19 12 24C12 29 28 28 28 32" fill="none" stroke="#f43f5e" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M11 15C11 11 28 11 28 16C28 20 12 19 12 24C12 29 28 28 28 32" fill="none" stroke="#fecdd3" stroke-width="1.1" stroke-linecap="round"/>
        `,
        eye: `
          <path d="M6 20C11 12 29 12 34 20C29 28 11 28 6 20Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.4"/>
          <circle cx="20" cy="20" r="5.5" fill="#0284c7"/>
          <circle cx="20" cy="20" r="2.4" fill="#090d16"/>
          <circle cx="18" cy="18" r="1.1" fill="#ffffff"/>
        `,
        ear: `
          <path d="M15 10C23 8 29 13 28 22C27 29 22 33 17 31C14 30 14 26 17 25" fill="none" stroke="#fdba74" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M18 15C22 15 24 18 23 22" fill="none" stroke="#fb923c" stroke-width="1.6" stroke-linecap="round"/>
        `,
        hand: `
          <path d="M14 21V11M18 20V8M22 20V9M26 22V12" stroke="#fdba74" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M11 21L9 17" stroke="#fdba74" stroke-width="2.6" stroke-linecap="round"/>
          <rect x="13" y="19" width="14" height="12" rx="4" fill="#fb923c" stroke="#fed7aa" stroke-width="1.1"/>
        `,
        leg: `
          <path d="M17 8H23L22 26L29 29V33H16V26Z" fill="#fb923c" stroke="#fed7aa" stroke-width="1.3"/>
        `,
        brain: `
          <path d="M19 11C13 11 9 15 10 21C9 26 13 30 19 30V11Z" fill="#f472b6" stroke="#fbcfe8" stroke-width="1.2"/>
          <path d="M21 11C27 11 31 15 30 21C31 26 27 30 21 30V11Z" fill="#ec4899" stroke="#fbcfe8" stroke-width="1.2"/>
        `,
        heart: `
          <ellipse cx="20" cy="36" rx="11" ry="2.1" fill="#090706" opacity="0.55"/>
          <path d="M14 13V6.5H17.5V12" fill="#1d4ed8" stroke="#93c5fd" stroke-width="1.1"/>
          <path d="M23.5 13L27.5 7.5L30.5 9.5L26.5 15" fill="#2563eb" stroke="#93c5fd" stroke-width="1.1"/>
          <path d="M17.5 13C17.5 7.5 24.5 6.5 25.5 13.5" fill="none" stroke="#dc2626" stroke-width="3.6" stroke-linecap="round"/>
          <path d="M17.5 13C17.5 7.5 24.5 6.5 25.5 13.5" fill="none" stroke="#fca5a5" stroke-width="1.1" stroke-linecap="round"/>
          <line x1="19.5" y1="7.5" x2="19.5" y2="4.5" stroke="#ef4444" stroke-width="1.6" stroke-linecap="round"/>
          <line x1="22" y1="7.2" x2="22.5" y2="4.2" stroke="#ef4444" stroke-width="1.6" stroke-linecap="round"/>
          <path d="M12.5 14C9.5 16.5 9.5 22.5 13 27.5C15.5 31 19.5 33.5 22.5 34C25.5 33 29.5 28 30.5 22C31.5 16.5 28.5 13 24 12.5C20 12 15.5 12 12.5 14Z" fill="#991b1b" stroke="#f87171" stroke-width="1.3"/>
          <path d="M11.5 15.5C9.5 17 9.5 20 12 21.5C14 20 14.5 17 11.5 15.5Z" fill="#7f1d1d" stroke="#fca5a5" stroke-width="0.9"/>
          <path d="M19.5 14.5C19 20 20 25.5 22 32.5M19.5 20.5C16.5 22 14.5 24 13.5 26M20 22C23.5 23 26.5 24.5 28 26.5" fill="none" stroke="#ef4444" stroke-width="1.3" stroke-linecap="round"/>
          <path d="M21 15C21.5 20 22.5 25 23.5 31" fill="none" stroke="#3b82f6" stroke-width="0.9" stroke-linecap="round" opacity="0.85"/>
          <path d="M25.5 16C27.5 17.5 28 20.5 27 23.5" fill="none" stroke="#fecaca" stroke-width="1.2" stroke-linecap="round" opacity="0.55"/>
        `,
        skull_head: `
          <path d="M11 18C11 11 15 7 20 7C25 7 29 11 29 18C29 22 27 25 25 26V31H15V26C13 25 11 22 11 18Z" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.4"/>
          <circle cx="16.5" cy="18.5" r="2.4" fill="#1e293b"/><circle cx="23.5" cy="18.5" r="2.4" fill="#1e293b"/>
          <line x1="18" y1="27" x2="18" y2="31" stroke="#475569" stroke-width="1.2"/><line x1="22" y1="27" x2="22" y2="31" stroke="#475569" stroke-width="1.2"/>
        `,

        pouch_bag: `
          <path d="M15 12C15 8 25 8 25 12" fill="none" stroke="#d4a348" stroke-width="2.2"/>
          <path d="M9 13H31L33 32C33 34 31 35 29 35H11C9 35 7 34 7 32L9 13Z" fill="#7c2d12" stroke="#fdba74" stroke-width="1.4"/>
          <path d="M9 18H31" stroke="#d4a348" stroke-width="1.4"/>
        `,
        satchel: `
          <path d="M12 13C14 6 26 6 28 13" fill="none" stroke="#d97706" stroke-width="2"/>
          <rect x="8" y="13" width="24" height="20" rx="3" fill="#78350f" stroke="#fbbf24" stroke-width="1.4"/>
          <path d="M8 14L20 24L32 14" fill="none" stroke="#fbbf24" stroke-width="1.4"/>
          <rect x="18" y="22" width="4" height="5" rx="1" fill="#facc15"/>
        `,
        backpack: `
          <path d="M14 10C14 6 26 6 26 10" fill="none" stroke="#d97706" stroke-width="2.2"/>
          <rect x="10" y="10" width="20" height="24" rx="5" fill="#7c2d12" stroke="#fdba74" stroke-width="1.4"/>
          <rect x="13" y="21" width="14" height="10" rx="2" fill="#9a3412" stroke="#fdba74" stroke-width="1.1"/>
          <line x1="15" y1="10" x2="15" y2="34" stroke="#d4a348" stroke-width="1.4"/>
          <line x1="25" y1="10" x2="25" y2="34" stroke="#d4a348" stroke-width="1.4"/>
        `,
        sack: makeContainerDrawing('sack', '#6b4226', '#c88d55', '#f1c46b'),
        crate: makeContainerDrawing('crate', '#783f1d', '#d4a348', '#451a03'),
        parcel: makeContainerDrawing('parcel', '#92400e', '#fde68a', '#f59e0b'),
        chest: `
          <rect x="7" y="13" width="26" height="20" rx="2.5" fill="#78350f" stroke="#facc15" stroke-width="1.5"/>
          <line x1="7" y1="20" x2="33" y2="20" stroke="#facc15" stroke-width="1.6"/>
          <rect x="17.5" y="17.5" width="5" height="6" rx="1" fill="#fde047" stroke="#78350f" stroke-width="1"/>
        `,
        vase: `
          <path d="M15 7H25L23 12C28 16 29 24 25 33H15C11 24 12 16 17 12L15 7Z" fill="#0369a1" stroke="#7dd3fc" stroke-width="1.4"/>
          <line x1="13" y1="20" x2="27" y2="20" stroke="#fde047" stroke-width="1.4"/>
        `,
        statue: `
          <rect x="11" y="30" width="18" height="5" rx="1" fill="#64748b" stroke="#cbd5e1" stroke-width="1.2"/>
          <circle cx="20" cy="11" r="4.5" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.2"/>
          <path d="M14 17H26L24 30H16L14 17Z" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.2"/>
        `,
        painting: `
          <rect x="7" y="8" width="26" height="24" rx="2" fill="#1e3a8a" stroke="#facc15" stroke-width="2.2"/>
          <polygon points="9,30 17,18 24,26 28,21 31,30" fill="#15803d"/>
          <circle cx="25" cy="14" r="2.5" fill="#fde047"/>
        `,
        key: `
          <circle cx="13" cy="20" r="6" fill="none" stroke="#facc15" stroke-width="2.6"/>
          <line x1="19" y1="20" x2="34" y2="20" stroke="#facc15" stroke-width="2.6" stroke-linecap="round"/>
          <line x1="28" y1="20" x2="28" y2="26" stroke="#facc15" stroke-width="2.4"/>
          <line x1="33" y1="20" x2="33" y2="27" stroke="#facc15" stroke-width="2.4"/>
        `,

        sword: makeSwordVariant('#e2e8f0', '#64748b', '#d97706'),
        bow: `
          <path d="M13 6C28 11 28 29 13 34" fill="none" stroke="#b45309" stroke-width="3.2" stroke-linecap="round"/>
          <line x1="13" y1="6" x2="13" y2="34" stroke="#f8fafc" stroke-width="1.2"/>
          <line x1="9" y1="20" x2="33" y2="20" stroke="#fbbf24" stroke-width="1.8"/>
          <polygon points="35,20 29,17 29,23" fill="#e2e8f0"/>
        `,
        arrows: makeArrow('#cbd5e1', '#64748b', '#f8fafc'),
        shield: `
          <defs><linearGradient id="${g}_sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#475569"/><stop offset="100%" stop-color="#1e293b"/></linearGradient></defs>
          <path d="M9 7H31V19C31 27.5 20 34 20 34C20 34 9 27.5 9 19V7Z" fill="url(#${g}_sh)" stroke="#f59e0b" stroke-width="2"/>
          <circle cx="20" cy="19" r="4.5" fill="#fbbf24" stroke="#78350f" stroke-width="1.2"/>
        `,
        armor: `
          <path d="M12 7L17 10H23L28 7L33 12L30 18L27 16L26 33H14L13 16L10 18L7 12L12 7Z" fill="#64748b" stroke="#cbd5e1" stroke-width="1.5"/>
          <path d="M16 10L20 16L24 10" fill="none" stroke="#f59e0b" stroke-width="1.6"/>
        `,
        head: `
          <path d="M9 24C9 14 14 8 20 8C26 8 31 14 31 24L33 28H7L9 24Z" fill="#7c2d12" stroke="#f59e0b" stroke-width="1.5"/>
          <path d="M14 23H26" stroke="#fde68a" stroke-width="1.8" stroke-linecap="round"/>
        `,
        gloves: `
          <path d="M11 15V26C11 29 14 32 18 32H24C27 32 29 29 29 26V17C29 15 26 15 26 17V21H24V13C24 11 21 11 21 13V20H19V12C19 10 16 10 16 12V20H14V15C14 13 11 13 11 15Z" fill="#9a3412" stroke="#fdba74" stroke-width="1.3"/>
        `,
        pants: `
          <path d="M12 8H28L30 34H22L20 19L18 34H10L12 8Z" fill="#475569" stroke="#94a3b8" stroke-width="1.4"/>
          <line x1="12" y1="12" x2="28" y2="12" stroke="#d97706" stroke-width="2"/>
        `,
        boots: `
          <path d="M14 8H23V24L31 27V33H13V8Z" fill="#78350f" stroke="#fbbf24" stroke-width="1.4"/>
          <line x1="13" y1="13" x2="23" y2="13" stroke="#d97706" stroke-width="2"/>
        `,
        cloak: `
          <path d="M14 7Q20 5 26 7L33 33Q20 36 7 33Z" fill="#991b1b" stroke="#fca5a5" stroke-width="1.4"/>
          <circle cx="20" cy="11" r="2.2" fill="#facc15"/>
        `,
        potion: makePotion('#ef4444', '#991b1b', '#fca5a5'),
        wine: `
          <rect x="17" y="4" width="6" height="4" rx="1" fill="#b45309"/>
          <path d="M17 8H23V12L27 16V34C27 35.5 25.5 36.5 24 36.5H16C14.5 36.5 13 35.5 13 34V16L17 12V8Z" fill="#1e293b" stroke="#94a3b8" stroke-width="1.3"/>
          <path d="M14 ${35 - Math.round(pct * 0.17)}H26V34C26 35 25 35.5 24 35.5H16C15 35.5 14 35 14 34Z" fill="#be123c"/>
          <rect x="15" y="21" width="10" height="6" rx="1" fill="#fef3c7" opacity="0.9"/>
        `,
        lantern: `
          <path d="M16 8H24M20 5V8" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/>
          <rect x="12" y="11" width="16" height="20" rx="3" fill="#f59e0b" fill-opacity="0.22" stroke="#fbbf24" stroke-width="1.5"/>
          <circle cx="20" cy="21" r="${3.5 + (pct / 100) * 3.5}" fill="#facc15" opacity="${Math.max(0.15, pct / 100)}"/>
          <path d="M10 31H30L28 35H12L10 31Z" fill="#78350f" stroke="#d97706" stroke-width="1.2"/>
        `,
        food: `
          <ellipse cx="20" cy="24" rx="13" ry="7.5" fill="#d97706" stroke="#fde68a" stroke-width="1.4"/>
          <path d="M13 20C15 17 17 17 19 20M21 20C23 17 25 17 27 20" fill="none" stroke="#fef3c7" stroke-width="1.5" stroke-linecap="round"/>
        `,
        rope: `
          <ellipse cx="20" cy="20" rx="11" ry="8" fill="none" stroke="#d97706" stroke-width="4.2"/>
          <ellipse cx="20" cy="20" rx="11" ry="8" fill="none" stroke="#fde68a" stroke-width="1.2" stroke-dasharray="3 3"/>
        `,
        book: `
          <rect x="9" y="7" width="22" height="26" rx="2.5" fill="#7c2d12" stroke="#fbbf24" stroke-width="1.5"/>
          <line x1="13" y1="7" x2="13" y2="33" stroke="#451a03" stroke-width="2.2"/>
          <polygon points="22,14 24,18 28,20 24,22 22,26 20,22 16,20 20,18" fill="#facc15"/>
        `,
        gem: `
          <polygon points="13,10 27,10 34,18 20,33 6,18" fill="#06b6d4" stroke="#cffafe" stroke-width="1.5"/>
          <polyline points="6,18 34,18" fill="none" stroke="#ecfeff" stroke-width="1.1"/>
          <polyline points="13,10 20,18 27,10" fill="none" stroke="#ecfeff" stroke-width="1.1"/>
          <line x1="20" y1="18" x2="20" y2="33" stroke="#ecfeff" stroke-width="1.1"/>
        `,
        crystal_generic: makeCrystal('#cbd5e1', '#ffffff', '#64748b', '#f8fafc'),
        crystal_red: makeCrystal('#dc2626', '#fca5a5', '#7f1d1d', '#fecaca'),
        crystal_blue: makeCrystal('#2563eb', '#93c5fd', '#1e3a8a', '#bfdbfe'),
        crystal_green: makeCrystal('#16a34a', '#86efac', '#14532d', '#bbf7d0'),
        crystal_yellow: makeCrystal('#eab308', '#fef08a', '#854d0e', '#fef9c3'),
        crystal_purple: makeCrystal('#9333ea', '#d8b4fe', '#581c87', '#f3e8ff'),
        crystal_black: makeCrystal('#27272a', '#71717a', '#09090b', '#a1a1aa'),
        stone_generic: makeStone('#64748b', '#cbd5e1', '#334155', '#94a3b8'),
        stone_red: makeStone('#991b1b', '#f87171', '#450a0a', '#fca5a5'),
        stone_blue: makeStone('#1e40af', '#60a5fa', '#172554', '#93c5fd'),
        stone_green: makeStone('#166534', '#4ade80', '#052e16', '#86efac'),
        stone_yellow: makeStone('#ca8a04', '#fde047', '#713f12', '#fef08a'),
        stone_purple: makeStone('#6b21a8', '#c084fc', '#3b0764', '#e9d5ff'),
        stone_white: makeStone('#e2e8f0', '#ffffff', '#94a3b8', '#f8fafc'),
        stone_black: makeStone('#18181b', '#52525b', '#09090b', '#71717a'),
        gem_sapphire: makeFacetGem('#1d4ed8', '#60a5fa', '#bfdbfe'),
        gem_diamond: makeFacetGem('#e0f2fe', '#ffffff', '#bae6fd'),
        gem_ruby: makeFacetGem('#be123c', '#fb7185', '#fecdd3'),
        gem_emerald: makeFacetGem('#047857', '#34d399', '#a7f3d0'),
        gem_opal: makeFacetGem('#c4b5fd', '#67e8f9', '#fbcfe8'),
        gem_aquamarine: makeFacetGem('#0891b2', '#67e8f9', '#cffafe'),
        gem_topaz: makeFacetGem('#d97706', '#fbbf24', '#fef3c7'),
        gem_amethyst: makeFacetGem('#7e22ce', '#c084fc', '#f3e8ff'),
        bag: `
          <path d="M15 10H25L32 22C33.5 26 32 34 26 35H14C8 34 6.5 26 8 22L15 10Z" fill="#92400e" stroke="#fbbf24" stroke-width="1.5"/>
          <path d="M14 12L20 15L26 12" fill="none" stroke="#fde047" stroke-width="2"/>
          <circle cx="20" cy="24" r="3.5" fill="#facc15"/>
        `
      };

      const inner = illustrations[iconKey] || illustrations.bag;
      return `<svg class="${sizeClass}" viewBox="0 0 40 40" fill="none">${inner}</svg>`;
    }

