import fs from 'node:fs';
import path from 'node:path';
import PptxGenJS from 'pptxgenjs';
import JSZip from 'jszip';
import {
  SLIDE_1,
  SLIDE_2,
  SLIDE_3,
  SLIDE_4,
  SLIDE_5,
  SLIDE_6,
  SLIDE_7,
  SLIDE_8,
  SLIDE_9,
  SLIDE_10,
  SLIDE_11,
  SLIDE_12,
} from '../src/data/slides.ts';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'public', 'downloads');
const OUT_FILE = path.join(OUT_DIR, 'LiFi_Internet_Technology_3D_Full_Animated.pptx');

// Embedded high-res 3D assets (stored offline inside ppt/media/)
const IMG = {
  heroBulb: path.join(ROOT, 'src/assets/images/lifi_hero_3d_bulb_1797957691465.jpg'),
  spectrumBeam: path.join(ROOT, 'src/assets/images/lifi_spectrum_beam_3d_1797957692631.jpg'),
  opticalSystem: path.join(ROOT, 'src/assets/images/lifi_optical_system_3d_1797957691611.jpg'),
  applications: path.join(ROOT, 'src/assets/images/lifi_applications_3d_1797957691025.jpg'),
  securityShield: path.join(ROOT, 'src/assets/images/lifi_security_shield_3d_1797957691410.jpg'),
  smartCity: path.join(ROOT, 'src/assets/images/lifi_smart_city_6g_3d_1797957693012.jpg'),
};

// Palette (matching the presentation specification)
const C = {
  bg: '071426',
  bgDeep: '040B16',
  card: '0B1F38',
  cardAlt: '102A4C',
  cardBorder: '1B4B7E',
  cyan: '00E5FF',
  electric: '168BFF',
  lightBlue: '74CAFF',
  muted: 'A6C4E4',
  white: 'FFFFFF',
};

const FONT_HEAD = 'Segoe UI';
const FONT_BODY = 'Segoe UI';
const FONT_MONO = 'Consolas';

// Slide Widescreen 16:9 Dimensions: 13.333 × 7.5 in
const W = 13.333;
const H = 7.5;

function addHeaderFooter(
  slide: PptxGenJS.Slide,
  kicker: string,
  title: string,
  slideNum: number
) {
  // Subtle top accent bar
  slide.addShape('rect', {
    x: 0,
    y: 0,
    w: W,
    h: 0.045,
    fill: { color: C.cyan },
    line: { color: C.cyan, width: 0 },
  });

  // Kicker accent bar + text
  slide.addShape('rect', {
    x: 0.65,
    y: 0.48,
    w: 0.36,
    h: 0.04,
    fill: { color: C.cyan },
    line: { color: C.cyan, width: 0 },
  });
  slide.addText(kicker, {
    x: 1.12,
    y: 0.34,
    w: 10.0,
    h: 0.32,
    fontFace: FONT_MONO,
    fontSize: 11,
    bold: true,
    color: C.cyan,
    charSpacing: 3,
    valign: 'middle',
  });

  // Main slide title
  slide.addText(title, {
    x: 0.65,
    y: 0.66,
    w: 11.8,
    h: 0.72,
    fontFace: FONT_HEAD,
    fontSize: 34,
    bold: true,
    color: C.white,
    valign: 'middle',
  });

  // Footer hairline
  slide.addShape('rect', {
    x: 0.65,
    y: 6.96,
    w: W - 1.3,
    h: 0.015,
    fill: { color: '1D3A5C' },
    line: { width: 0 },
  });
  slide.addText('Li-Fi Internet Technology', {
    x: 0.65,
    y: 7.02,
    w: 5,
    h: 0.32,
    fontFace: FONT_BODY,
    fontSize: 10.5,
    color: C.muted,
    valign: 'middle',
  });
  slide.addText(String(slideNum), {
    x: W - 1.65,
    y: 7.02,
    w: 1.0,
    h: 0.32,
    fontFace: FONT_MONO,
    fontSize: 11,
    bold: true,
    color: C.cyan,
    align: 'right',
    valign: 'middle',
  });
}

function addGlassCard(
  slide: PptxGenJS.Slide,
  opts: { x: number; y: number; w: number; h: number; fill?: string; border?: string; radius?: number }
) {
  slide.addShape('roundRect', {
    x: opts.x,
    y: opts.y,
    w: opts.w,
    h: opts.h,
    rectRadius: opts.radius ?? 0.14,
    fill: { color: opts.fill ?? C.card, transparency: 14 },
    line: { color: opts.border ?? '00E5FF', width: 1.1, transparency: 55 },
    shadow: {
      type: 'outer',
      color: '000814',
      blur: 14,
      offset: 4,
      angle: 90,
      opacity: 0.45,
    },
  });
}

async function createPresentation() {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE';
  pptx.author = 'Muhammad Qais';
  pptx.title = 'Li-Fi Internet Technology';
  pptx.subject = 'Light Fidelity: Wireless Internet Through Light';

  // ==================== SLIDE 1: TITLE ====================
  {
    const s = pptx.addSlide();
    s.background = { color: C.bgDeep };
    // Full-bleed 3D crystal LED bulb artwork on right
    s.addImage({ path: IMG.heroBulb, x: 0, y: 0, w: W, h: H });
    // Dark left scrim for effortless projector contrast
    s.addShape('rect', {
      x: 0,
      y: 0,
      w: 7.4,
      h: H,
      fill: { color: C.bgDeep, transparency: 28 },
      line: { width: 0 },
    });
    // Top cyan horizon line
    s.addShape('rect', {
      x: 0,
      y: 0,
      w: W,
      h: 0.05,
      fill: { color: C.cyan },
      line: { width: 0 },
    });

    // Kicker
    s.addShape('rect', {
      x: 0.85,
      y: 1.62,
      w: 0.55,
      h: 0.045,
      fill: { color: C.cyan },
      line: { width: 0 },
    });
    s.addText(SLIDE_1.kicker, {
      x: 1.54,
      y: 1.46,
      w: 7.0,
      h: 0.36,
      fontFace: FONT_MONO,
      fontSize: 12,
      bold: true,
      color: C.cyan,
      charSpacing: 3,
      valign: 'middle',
    });

    // Main title
    s.addText(SLIDE_1.titleLine1, {
      x: 0.85,
      y: 1.98,
      w: 7.8,
      h: 1.0,
      fontFace: FONT_HEAD,
      fontSize: 60,
      bold: true,
      color: C.white,
    });
    s.addText(SLIDE_1.titleLine2, {
      x: 0.85,
      y: 2.86,
      w: 7.8,
      h: 1.0,
      fontFace: FONT_HEAD,
      fontSize: 60,
      bold: true,
      color: C.cyan,
      shadow: {
        type: 'outer',
        color: C.cyan,
        blur: 14,
        offset: 0,
        angle: 0,
        opacity: 0.35,
      },
    });

    // Subtitle
    s.addText(SLIDE_1.subtitle, {
      x: 0.85,
      y: 4.02,
      w: 7.2,
      h: 0.55,
      fontFace: FONT_BODY,
      fontSize: 20,
      color: C.lightBlue,
    });

    // Group Members glass box (2×2 balanced layout)
    addGlassCard(s, { x: 0.85, y: 4.78, w: 6.2, h: 1.98, radius: 0.16, fill: '0E2C52', border: C.cyan });
    s.addText(SLIDE_1.groupMembersTitle, {
      x: 1.15,
      y: 4.94,
      w: 5.6,
      h: 0.3,
      fontFace: FONT_MONO,
      fontSize: 11.5,
      bold: true,
      color: C.cyan,
      charSpacing: 2.2,
    });

    SLIDE_1.groupMembers.forEach((member, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const cellX = 1.15 + col * 2.86;
      const cellY = 5.32 + row * 0.46;
      s.addShape('roundRect', {
        x: cellX,
        y: cellY,
        w: 2.72,
        h: 0.38,
        rectRadius: 0.08,
        fill: { color: '071426', transparency: 18 },
        line: { color: C.cyan, width: 0.75, transparency: 55 },
      });
      s.addText(
        [
          { text: `${String(idx + 1).padStart(2, '0')}  `, options: { color: C.cyan, bold: true, fontFace: FONT_MONO, fontSize: 10.5 } },
          { text: member, options: { color: C.white, bold: true, fontFace: FONT_HEAD, fontSize: 13.5 } },
        ],
        {
          x: cellX + 0.14,
          y: cellY + 0.02,
          w: 2.48,
          h: 0.34,
          valign: 'middle',
        }
      );
    });

    s.addShape('line', {
      x: 1.15,
      y: 6.26,
      w: 5.6,
      h: 0,
      line: { color: C.white, width: 0.6, transparency: 82 },
    });
    s.addText(SLIDE_1.meta, {
      x: 1.15,
      y: 6.32,
      w: 5.6,
      h: 0.34,
      fontFace: FONT_MONO,
      fontSize: 12.5,
      bold: true,
      color: C.lightBlue,
    });
  }

  // ==================== SLIDE 2: WHAT IS LI-FI? ====================
  {
    const s = pptx.addSlide();
    s.background = { color: C.bg };
    addHeaderFooter(s, SLIDE_2.kicker, SLIDE_2.title, 2);

    // Definition card
    addGlassCard(s, { x: 0.65, y: 1.62, w: 6.95, h: 1.56, fill: '0E2C52', border: C.cyan });
    s.addText(SLIDE_2.definitionTitle, {
      x: 0.98,
      y: 1.84,
      w: 6.3,
      h: 0.48,
      fontFace: FONT_HEAD,
      fontSize: 23,
      bold: true,
      color: C.cyan,
    });
    s.addText(SLIDE_2.definitionBody, {
      x: 0.98,
      y: 2.36,
      w: 6.3,
      h: 0.68,
      fontFace: FONT_BODY,
      fontSize: 16,
      color: C.white,
    });

    // Subheading
    s.addText(SLIDE_2.subHeading, {
      x: 0.65,
      y: 3.48,
      w: 6.5,
      h: 0.45,
      fontFace: FONT_HEAD,
      fontSize: 21,
      bold: true,
      color: C.white,
    });

    // 3 importance rows
    SLIDE_2.points.forEach((pt, idx) => {
      const y = 4.08 + idx * 0.94;
      s.addShape('ellipse', {
        x: 0.65,
        y: y + 0.05,
        w: 0.66,
        h: 0.66,
        fill: { color: C.electric },
        line: { color: C.cyan, width: 1.2 },
      });
      s.addText(String(idx + 1), {
        x: 0.65,
        y: y + 0.05,
        w: 0.66,
        h: 0.66,
        fontFace: FONT_MONO,
        fontSize: 16,
        bold: true,
        color: C.white,
        align: 'center',
        valign: 'middle',
      });
      s.addText(pt.title, {
        x: 1.5,
        y,
        w: 6.1,
        h: 0.36,
        fontFace: FONT_HEAD,
        fontSize: 16.5,
        bold: true,
        color: C.white,
      });
      s.addText(pt.description, {
        x: 1.5,
        y: y + 0.36,
        w: 6.1,
        h: 0.42,
        fontFace: FONT_BODY,
        fontSize: 13.5,
        color: C.muted,
      });
    });

    // Right 3D LED bulb beam diagram container
    addGlassCard(s, { x: 7.95, y: 1.62, w: 4.73, h: 5.06, fill: '050E1C' });
    s.addImage({
      path: IMG.spectrumBeam,
      x: 8.15,
      y: 1.78,
      w: 4.33,
      h: 4.05,
    });
    // Binary overlay floating inside the 3D light cone
    s.addShape('roundRect', {
      x: 9.05,
      y: 3.88,
      w: 2.52,
      h: 0.56,
      rectRadius: 0.25,
      fill: { color: C.bgDeep, transparency: 25 },
      line: { color: C.cyan, width: 1.2 },
    });
    s.addText(SLIDE_2.binaryString.join('  '), {
      x: 9.05,
      y: 3.88,
      w: 2.52,
      h: 0.56,
      fontFace: FONT_MONO,
      fontSize: 18,
      bold: true,
      color: C.cyan,
      align: 'center',
      valign: 'middle',
    });
    // Caption below 3D visual
    s.addText(SLIDE_2.diagramCaption, {
      x: 8.15,
      y: 6.02,
      w: 4.33,
      h: 0.42,
      fontFace: FONT_BODY,
      fontSize: 13.5,
      italic: true,
      color: C.lightBlue,
      align: 'center',
      valign: 'middle',
    });
  }

  // ==================== SLIDE 3: HISTORY OF LI-FI ====================
  {
    const s = pptx.addSlide();
    s.background = { color: C.bg };
    // Subtle dark optical grid background image
    s.addImage({
      path: IMG.opticalSystem,
      x: 0,
      y: 0,
      w: W,
      h: H,
      transparency: 88,
    });
    addHeaderFooter(s, SLIDE_3.kicker, SLIDE_3.title, 3);

    // Left Prof. Harald Haas pioneer card
    addGlassCard(s, { x: 0.65, y: 1.62, w: 3.85, h: 5.04, fill: '081930', border: C.cyan });
    s.addShape('ellipse', {
      x: 1.75,
      y: 2.02,
      w: 1.65,
      h: 1.65,
      fill: { color: C.electric },
      line: { color: C.white, width: 2.5 },
      shadow: { type: 'outer', color: C.cyan, blur: 16, offset: 0, angle: 0, opacity: 0.45 },
    });
    s.addText('HH', {
      x: 1.75,
      y: 2.02,
      w: 1.65,
      h: 1.65,
      fontFace: FONT_HEAD,
      fontSize: 40,
      bold: true,
      color: C.white,
      align: 'center',
      valign: 'middle',
    });
    s.addText(SLIDE_3.pioneer.label, {
      x: 0.9,
      y: 3.88,
      w: 3.35,
      h: 0.34,
      fontFace: FONT_MONO,
      fontSize: 11,
      bold: true,
      color: C.cyan,
      charSpacing: 3,
      align: 'center',
    });
    s.addText(SLIDE_3.pioneer.name, {
      x: 0.85,
      y: 4.2,
      w: 3.45,
      h: 0.48,
      fontFace: FONT_HEAD,
      fontSize: 22,
      bold: true,
      color: C.white,
      align: 'center',
    });
    s.addText(SLIDE_3.pioneer.affiliation, {
      x: 0.85,
      y: 4.66,
      w: 3.45,
      h: 0.34,
      fontFace: FONT_BODY,
      fontSize: 13.5,
      color: C.lightBlue,
      align: 'center',
    });
    s.addShape('rect', {
      x: 2.08,
      y: 5.1,
      w: 1.0,
      h: 0.025,
      fill: { color: C.cyan },
      line: { width: 0 },
    });
    s.addText(SLIDE_3.pioneer.bio, {
      x: 0.95,
      y: 5.26,
      w: 3.25,
      h: 1.18,
      fontFace: FONT_BODY,
      fontSize: 13,
      color: C.white,
      align: 'center',
      valign: 'top',
    });

    // Right Horizontal Timeline Axis
    const axisY = 4.18;
    s.addShape('rect', {
      x: 4.88,
      y: axisY - 0.04,
      w: 7.78,
      h: 0.08,
      fill: { color: C.cyan },
      line: { width: 0 },
      shadow: { type: 'outer', color: C.cyan, blur: 10, offset: 0, angle: 0, opacity: 0.5 },
    });

    const startX = 5.45;
    const stepX = 1.32;
    SLIDE_3.milestones.forEach((m, idx) => {
      const cx = startX + idx * stepX;
      const isTop = m.position === 'top';
      // Stem
      s.addShape('rect', {
        x: cx - 0.015,
        y: isTop ? axisY - 0.72 : axisY + 0.24,
        w: 0.03,
        h: 0.48,
        fill: { color: C.cyan },
        line: { width: 0 },
      });
      // Node circle
      s.addShape('ellipse', {
        x: cx - 0.26,
        y: axisY - 0.26,
        w: 0.52,
        h: 0.52,
        fill: { color: m.highlight ? C.cyan : C.bg },
        line: { color: m.highlight ? C.white : C.cyan, width: 3 },
      });
      if (!m.highlight) {
        s.addShape('ellipse', {
          x: cx - 0.09,
          y: axisY - 0.09,
          w: 0.18,
          h: 0.18,
          fill: { color: C.electric },
          line: { width: 0 },
        });
      }
      // Year + Description
      const textY = isTop ? 2.16 : 4.78;
      s.addText(m.year, {
        x: cx - 0.74,
        y: textY,
        w: 1.48,
        h: 0.42,
        fontFace: FONT_MONO,
        fontSize: 20,
        bold: true,
        color: C.cyan,
        align: 'center',
      });
      s.addText(m.text, {
        x: cx - 0.78,
        y: textY + 0.42,
        w: 1.56,
        h: 0.9,
        fontFace: FONT_BODY,
        fontSize: 11.5,
        color: C.white,
        align: 'center',
        valign: 'top',
      });
    });
  }

  // ==================== SLIDE 4: HOW LI-FI WORKS ====================
  {
    const s = pptx.addSlide();
    s.background = { color: C.bg };
    s.addImage({
      path: IMG.opticalSystem,
      x: 0,
      y: 0,
      w: W,
      h: H,
      transparency: 87,
    });
    addHeaderFooter(s, SLIDE_4.kicker, SLIDE_4.title, 4);

    // 5-Step Animated Pipeline
    const cardW = 2.16;
    const gap = 0.29;
    const startX = 0.65;
    SLIDE_4.steps.forEach((step, idx) => {
      const x = startX + idx * (cardW + gap);
      addGlassCard(s, {
        x,
        y: 1.72,
        w: cardW,
        h: 3.12,
        fill: idx === 2 ? '0D2D56' : C.card,
        border: idx === 2 ? C.cyan : C.cardBorder,
      });

      // Step number badge
      s.addShape('ellipse', {
        x: x + 0.16,
        y: 1.88,
        w: 0.42,
        h: 0.42,
        fill: { color: idx === 2 ? C.cyan : C.electric },
        line: { width: 0 },
      });
      s.addText(step.number, {
        x: x + 0.16,
        y: 1.88,
        w: 0.42,
        h: 0.42,
        fontFace: FONT_MONO,
        fontSize: 13,
        bold: true,
        color: idx === 2 ? C.bgDeep : C.white,
        align: 'center',
        valign: 'middle',
      });

      // Central circular node icon emblem
      s.addShape('ellipse', {
        x: x + (cardW - 0.94) / 2,
        y: 2.38,
        w: 0.94,
        h: 0.94,
        fill: { color: idx === 2 ? C.cyan : C.electric },
        line: { color: C.white, width: 1.6 },
        shadow: { type: 'outer', color: C.cyan, blur: 12, offset: 0, angle: 0, opacity: 0.38 },
      });
      const shortGlyph = ['SRV', 'ENC', 'LED', 'PD', 'DEC'][idx];
      s.addText(shortGlyph, {
        x: x + (cardW - 0.94) / 2,
        y: 2.38,
        w: 0.94,
        h: 0.94,
        fontFace: FONT_MONO,
        fontSize: 15,
        bold: true,
        color: idx === 2 ? C.bgDeep : C.white,
        align: 'center',
        valign: 'middle',
      });

      // Title + Description
      s.addText(step.title, {
        x: x + 0.12,
        y: 3.48,
        w: cardW - 0.24,
        h: 0.42,
        fontFace: FONT_HEAD,
        fontSize: 15.5,
        bold: true,
        color: C.white,
        align: 'center',
      });
      s.addText(step.description, {
        x: x + 0.14,
        y: 3.92,
        w: cardW - 0.28,
        h: 0.78,
        fontFace: FONT_BODY,
        fontSize: 11.8,
        color: C.muted,
        align: 'center',
        valign: 'top',
      });

      // Arrow connector between cards
      if (idx < 4) {
        s.addShape('rightArrow', {
          x: x + cardW + 0.04,
          y: 3.09,
          w: 0.21,
          h: 0.28,
          fill: { color: C.cyan },
          line: { width: 0 },
        });
      }
    });

    // Bottom Left: Binary light encoding sequence
    s.addText(
      [
        { text: SLIDE_4.binaryLabelPrefix, options: { underline: { style: 'sng' } } },
        { text: SLIDE_4.binaryLabelRest },
      ],
      {
        x: 0.65,
        y: 5.18,
        w: 6.5,
        h: 0.36,
        fontFace: FONT_HEAD,
        fontSize: 15.5,
        bold: true,
        color: C.white,
      }
    );
    SLIDE_4.bits.forEach((bit, i) => {
      const bx = 0.65 + i * 0.64;
      s.addShape('roundRect', {
        x: bx,
        y: 5.64,
        w: 0.56,
        h: 0.86,
        rectRadius: 0.1,
        fill: { color: bit === 1 ? C.cyan : '09192D' },
        line: { color: bit === 1 ? C.white : '1F4876', width: 1.2 },
      });
      s.addText(String(bit), {
        x: bx,
        y: 5.64,
        w: 0.56,
        h: 0.86,
        fontFace: FONT_MONO,
        fontSize: 22,
        bold: true,
        color: bit === 1 ? C.bgDeep : C.white,
        align: 'center',
        valign: 'middle',
      });
    });

    // Bottom Right: Eye Callout Box
    addGlassCard(s, { x: 7.45, y: 5.34, w: 5.23, h: 1.18, fill: '0C2240', border: C.cyan });
    s.addShape('ellipse', {
      x: 7.72,
      y: 5.58,
      w: 0.7,
      h: 0.7,
      fill: { color: C.cyan },
      line: { width: 0 },
    });
    s.addText('1/0', {
      x: 7.72,
      y: 5.58,
      w: 0.7,
      h: 0.7,
      fontFace: FONT_MONO,
      fontSize: 13,
      bold: true,
      color: C.bgDeep,
      align: 'center',
      valign: 'middle',
    });
    s.addText(
      [
        { text: SLIDE_4.calloutBold, options: { bold: true, color: C.cyan } },
        { text: SLIDE_4.calloutRest, options: { color: C.white } },
      ],
      {
        x: 8.62,
        y: 5.5,
        w: 3.88,
        h: 0.88,
        fontFace: FONT_BODY,
        fontSize: 13.5,
        valign: 'middle',
      }
    );
  }

  // ==================== SLIDE 5: MAIN COMPONENTS ====================
  {
    const s = pptx.addSlide();
    s.background = { color: C.bg };
    s.addImage({
      path: IMG.opticalSystem,
      x: 0,
      y: 0,
      w: W,
      h: H,
      transparency: 86,
    });
    addHeaderFooter(s, SLIDE_5.kicker, SLIDE_5.title, 5);

    // Left vertical signal flow tower
    addGlassCard(s, { x: 0.65, y: 1.62, w: 3.85, h: 5.04, fill: '091D38', border: C.cyan });
    s.addText(SLIDE_5.signalPathTitle, {
      x: 0.9,
      y: 1.84,
      w: 3.35,
      h: 0.4,
      fontFace: FONT_HEAD,
      fontSize: 17,
      bold: true,
      color: C.cyan,
      align: 'center',
    });

    const nodeYs = [2.42, 3.48, 4.78, 5.82];
    SLIDE_5.signalNodes.forEach((node, idx) => {
      s.addShape('roundRect', {
        x: 1.05,
        y: nodeYs[idx],
        w: 3.05,
        h: 0.66,
        rectRadius: 0.33,
        fill: { color: idx === 1 || idx === 2 ? C.electric : '0F3F82' },
        line: { color: C.cyan, width: 1.4 },
      });
      s.addText(node, {
        x: 1.05,
        y: nodeYs[idx],
        w: 3.05,
        h: 0.66,
        fontFace: FONT_HEAD,
        fontSize: 16.5,
        bold: true,
        color: C.white,
        align: 'center',
        valign: 'middle',
      });

      if (idx === 0 || idx === 2) {
        s.addShape('downArrow', {
          x: 2.42,
          y: nodeYs[idx] + 0.72,
          w: 0.3,
          h: 0.28,
          fill: { color: C.cyan },
          line: { width: 0 },
        });
      } else if (idx === 1) {
        // Dashed vertical optical light signal
        s.addShape('line', {
          x: 2.57,
          y: 4.18,
          w: 0,
          h: 0.56,
          line: { color: C.cyan, width: 3, dashType: 'dash' },
        });
        s.addText(SLIDE_5.signalLinkLabel, {
          x: 2.74,
          y: 4.26,
          w: 1.5,
          h: 0.36,
          fontFace: FONT_BODY,
          fontSize: 12.5,
          italic: true,
          color: C.cyan,
          valign: 'middle',
        });
      }
    });

    // Right 2×2 component cards
    const gridPos = [
      { x: 4.86, y: 1.62 },
      { x: 8.96, y: 1.62 },
      { x: 4.86, y: 4.26 },
      { x: 8.96, y: 4.26 },
    ];
    const badges = ['LED', 'TX', 'PD', 'RX'];
    SLIDE_5.components.forEach((comp, idx) => {
      const p = gridPos[idx];
      addGlassCard(s, { x: p.x, y: p.y, w: 3.72, h: 2.4, fill: C.card, border: C.cyan });
      s.addShape('ellipse', {
        x: p.x + 0.3,
        y: p.y + 0.3,
        w: 0.78,
        h: 0.78,
        fill: { color: idx === 0 ? C.cyan : C.electric },
        line: { color: C.white, width: 1.5 },
      });
      s.addText(badges[idx], {
        x: p.x + 0.3,
        y: p.y + 0.3,
        w: 0.78,
        h: 0.78,
        fontFace: FONT_MONO,
        fontSize: 14,
        bold: true,
        color: idx === 0 ? C.bgDeep : C.white,
        align: 'center',
        valign: 'middle',
      });
      s.addText(comp.title, {
        x: p.x + 1.24,
        y: p.y + 0.44,
        w: 2.24,
        h: 0.48,
        fontFace: FONT_HEAD,
        fontSize: 20,
        bold: true,
        color: C.white,
      });
      s.addText(comp.description, {
        x: p.x + 0.3,
        y: p.y + 1.26,
        w: 3.12,
        h: 0.96,
        fontFace: FONT_BODY,
        fontSize: 13.5,
        color: C.muted,
        valign: 'top',
      });
    });
  }

  // ==================== SLIDE 6: LI-FI VS WI-FI ====================
  {
    const s = pptx.addSlide();
    s.background = { color: C.bg };
    addHeaderFooter(s, SLIDE_6.kicker, SLIDE_6.title, 6);

    const headerRow: PptxGenJS.TableRow = [
      {
        text: SLIDE_6.headers[0],
        options: {
          fill: { color: '040D1A' },
          color: C.white,
          bold: true,
          fontFace: FONT_HEAD,
          fontSize: 16,
          align: 'left',
          valign: 'middle',
          margin: [8, 16, 8, 16],
        },
      },
      {
        text: SLIDE_6.headers[1],
        options: {
          fill: { color: C.electric },
          color: C.white,
          bold: true,
          fontFace: FONT_HEAD,
          fontSize: 17,
          align: 'center',
          valign: 'middle',
          margin: [8, 16, 8, 16],
        },
      },
      {
        text: SLIDE_6.headers[2],
        options: {
          fill: { color: '040D1A' },
          color: 'DCEBFF',
          bold: true,
          fontFace: FONT_HEAD,
          fontSize: 16,
          align: 'center',
          valign: 'middle',
          margin: [8, 16, 8, 16],
        },
      },
    ];

    const bodyRows: PptxGenJS.TableRow[] = SLIDE_6.rows.map((row, idx) => {
      const bg = idx % 2 === 1 ? '0F2848' : '0A1B33';
      return [
        {
          text: row.feature,
          options: {
            fill: { color: bg },
            color: C.white,
            bold: true,
            fontFace: FONT_HEAD,
            fontSize: 13.5,
            align: 'left',
            valign: 'middle',
            margin: [6, 16, 6, 16],
          },
        },
        {
          text: row.lifi,
          options: {
            fill: { color: idx % 2 === 1 ? '103A6E' : '0D315E' },
            color: '66EEFF',
            bold: true,
            fontFace: FONT_BODY,
            fontSize: 13.5,
            align: 'center',
            valign: 'middle',
            margin: [6, 14, 6, 14],
          },
        },
        {
          text: row.wifi,
          options: {
            fill: { color: bg },
            color: 'C8DAF0',
            fontFace: FONT_BODY,
            fontSize: 13.5,
            align: 'center',
            valign: 'middle',
            margin: [6, 14, 6, 14],
          },
        },
      ];
    });

    s.addTable([headerRow, ...bodyRows], {
      x: 0.65,
      y: 1.62,
      w: W - 1.3,
      rowH: [0.58, 0.52, 0.52, 0.52, 0.52, 0.52, 0.52, 0.52, 0.52],
      colW: [2.85, 4.7, 4.48],
      border: { pt: 0.75, color: '1F4A7B' },
    });

    s.addText(SLIDE_6.footnote, {
      x: 0.65,
      y: 6.46,
      w: 11.8,
      h: 0.36,
      fontFace: FONT_BODY,
      fontSize: 12,
      italic: true,
      color: C.muted,
    });
  }

  // ==================== SLIDE 7: ADVANTAGES ====================
  {
    const s = pptx.addSlide();
    s.background = { color: C.bg };
    addHeaderFooter(s, SLIDE_7.kicker, SLIDE_7.title, 7);

    const cardW = 2.82;
    const gap = 0.25;
    const glyphs = ['FAST', 'LOCK', 'ECO', 'ZERO'];
    SLIDE_7.cards.forEach((card, idx) => {
      const x = 0.65 + idx * (cardW + gap);
      addGlassCard(s, { x, y: 1.78, w: cardW, h: 4.76, fill: C.card, border: C.cyan });

      // 3D glowing icon sphere
      s.addShape('ellipse', {
        x: x + (cardW - 1.18) / 2,
        y: 2.24,
        w: 1.18,
        h: 1.18,
        fill: { color: C.electric },
        line: { color: C.white, width: 2.2 },
        shadow: { type: 'outer', color: C.cyan, blur: 16, offset: 0, angle: 0, opacity: 0.45 },
      });
      s.addText(glyphs[idx], {
        x: x + (cardW - 1.18) / 2,
        y: 2.24,
        w: 1.18,
        h: 1.18,
        fontFace: FONT_MONO,
        fontSize: 15,
        bold: true,
        color: C.white,
        align: 'center',
        valign: 'middle',
      });

      s.addText(card.title, {
        x: x + 0.16,
        y: 3.68,
        w: cardW - 0.32,
        h: 0.46,
        fontFace: FONT_HEAD,
        fontSize: 21,
        bold: true,
        color: C.white,
        align: 'center',
      });

      s.addShape('roundRect', {
        x: x + 0.2,
        y: 4.28,
        w: cardW - 0.4,
        h: 0.56,
        rectRadius: 0.14,
        fill: { color: C.bgDeep },
        line: { color: C.cyan, width: 1.0 },
      });
      s.addText(card.highlight, {
        x: x + 0.22,
        y: 4.28,
        w: cardW - 0.44,
        h: 0.56,
        fontFace: FONT_HEAD,
        fontSize: 12.8,
        bold: true,
        color: C.cyan,
        align: 'center',
        valign: 'middle',
      });

      s.addText(card.description, {
        x: x + 0.24,
        y: 5.06,
        w: cardW - 0.48,
        h: 1.15,
        fontFace: FONT_BODY,
        fontSize: 13.5,
        color: C.muted,
        align: 'center',
        valign: 'top',
      });
    });
  }

  // ==================== SLIDE 8: DISADVANTAGES ====================
  {
    const s = pptx.addSlide();
    s.background = { color: C.bg };
    addHeaderFooter(s, SLIDE_8.kicker, SLIDE_8.title, 8);

    const colX = [0.65, 6.84];
    const rowY = [1.66, 3.04, 4.42];
    const codes = ['LOS', 'WALL', '10m', 'SUN', 'ON', 'HW'];

    SLIDE_8.items.forEach((item, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = colX[col];
      const y = rowY[row];

      addGlassCard(s, { x, y, w: 5.84, h: 1.16, fill: C.card, border: '2A679E' });

      s.addShape('ellipse', {
        x: x + 0.28,
        y: y + 0.2,
        w: 0.76,
        h: 0.76,
        fill: { color: C.bgDeep },
        line: { color: C.cyan, width: 2.0 },
      });
      s.addText(codes[idx], {
        x: x + 0.28,
        y: y + 0.2,
        w: 0.76,
        h: 0.76,
        fontFace: FONT_MONO,
        fontSize: 11.5,
        bold: true,
        color: C.cyan,
        align: 'center',
        valign: 'middle',
      });
      s.addText(item.title, {
        x: x + 1.24,
        y: y + 0.16,
        w: 4.35,
        h: 0.36,
        fontFace: FONT_HEAD,
        fontSize: 17.5,
        bold: true,
        color: C.white,
      });
      s.addText(item.description, {
        x: x + 1.24,
        y: y + 0.52,
        w: 4.35,
        h: 0.54,
        fontFace: FONT_BODY,
        fontSize: 12.8,
        color: C.muted,
        valign: 'top',
      });
    });

    // Bottom Key Point Banner
    addGlassCard(s, { x: 0.65, y: 5.86, w: W - 1.3, h: 0.88, fill: '0D2A4F', border: C.cyan });
    s.addShape('ellipse', {
      x: 0.94,
      y: 6.02,
      w: 0.56,
      h: 0.56,
      fill: { color: C.cyan },
      line: { width: 0 },
    });
    s.addText('!', {
      x: 0.94,
      y: 6.02,
      w: 0.56,
      h: 0.56,
      fontFace: FONT_HEAD,
      fontSize: 22,
      bold: true,
      color: C.bgDeep,
      align: 'center',
      valign: 'middle',
    });
    s.addText(
      [
        { text: `${SLIDE_8.keyPointLabel} `, options: { bold: true, color: C.cyan } },
        { text: SLIDE_8.keyPointBody, options: { color: C.white } },
      ],
      {
        x: 1.72,
        y: 6.02,
        w: 10.6,
        h: 0.56,
        fontFace: FONT_HEAD,
        fontSize: 17.5,
        valign: 'middle',
      }
    );
  }

  // ==================== SLIDE 9: APPLICATIONS ====================
  {
    const s = pptx.addSlide();
    s.background = { color: C.bg };
    // Stunning 3D architectural glass atrium cutaway backdrop
    s.addImage({
      path: IMG.applications,
      x: 0,
      y: 0,
      w: W,
      h: H,
      transparency: 68,
    });
    s.addShape('rect', {
      x: 0,
      y: 0,
      w: W,
      h: H,
      fill: { color: C.bg, transparency: 48 },
      line: { width: 0 },
    });
    addHeaderFooter(s, SLIDE_9.kicker, SLIDE_9.title, 9);

    const cardW = 2.22;
    const gap = 0.23;
    const appCodes = ['H', 'S', 'O', 'A', 'SH'];
    SLIDE_9.cards.forEach((card, idx) => {
      const x = 0.65 + idx * (cardW + gap);
      addGlassCard(s, { x, y: 1.82, w: cardW, h: 3.92, fill: '081B33', border: C.cyan });

      s.addShape('ellipse', {
        x: x + (cardW - 1.06) / 2,
        y: 2.28,
        w: 1.06,
        h: 1.06,
        fill: { color: C.electric },
        line: { color: C.white, width: 2.0 },
        shadow: { type: 'outer', color: C.cyan, blur: 14, offset: 0, angle: 0, opacity: 0.4 },
      });
      s.addText(appCodes[idx], {
        x: x + (cardW - 1.06) / 2,
        y: 2.28,
        w: 1.06,
        h: 1.06,
        fontFace: FONT_HEAD,
        fontSize: 28,
        bold: true,
        color: C.white,
        align: 'center',
        valign: 'middle',
      });

      s.addText(card.title, {
        x: x + 0.14,
        y: 3.62,
        w: cardW - 0.28,
        h: 0.44,
        fontFace: FONT_HEAD,
        fontSize: 18.5,
        bold: true,
        color: C.white,
        align: 'center',
      });
      s.addText(card.description, {
        x: x + 0.16,
        y: 4.18,
        w: cardW - 0.32,
        h: 1.25,
        fontFace: FONT_BODY,
        fontSize: 13,
        color: C.muted,
        align: 'center',
        valign: 'top',
      });
    });

    // Bottom "Also used in:" row
    s.addText(SLIDE_9.alsoLabel, {
      x: 0.65,
      y: 6.08,
      w: 2.0,
      h: 0.56,
      fontFace: FONT_HEAD,
      fontSize: 16,
      bold: true,
      color: C.white,
      valign: 'middle',
    });
    SLIDE_9.alsoItems.forEach((label, idx) => {
      const x = 2.7 + idx * 2.54;
      addGlassCard(s, { x, y: 6.06, w: 2.38, h: 0.6, fill: '0B2748', border: C.cyan, radius: 0.24 });
      s.addText(label, {
        x,
        y: 6.06,
        w: 2.38,
        h: 0.6,
        fontFace: FONT_HEAD,
        fontSize: 14,
        bold: true,
        color: C.lightBlue,
        align: 'center',
        valign: 'middle',
      });
    });
  }

  // ==================== SLIDE 10: SPEED AND SECURITY ====================
  {
    const s = pptx.addSlide();
    s.background = { color: C.bg };
    addHeaderFooter(s, SLIDE_10.kicker, SLIDE_10.title, 10);

    // Left: Speed column
    s.addShape('ellipse', {
      x: 0.65,
      y: 1.68,
      w: 0.72,
      h: 0.72,
      fill: { color: C.electric },
      line: { color: C.white, width: 1.6 },
    });
    s.addText('>>', {
      x: 0.65,
      y: 1.68,
      w: 0.72,
      h: 0.72,
      fontFace: FONT_MONO,
      fontSize: 18,
      bold: true,
      color: C.white,
      align: 'center',
      valign: 'middle',
    });
    s.addText(SLIDE_10.speedTitle, {
      x: 1.56,
      y: 1.76,
      w: 3.5,
      h: 0.56,
      fontFace: FONT_HEAD,
      fontSize: 28,
      bold: true,
      color: C.white,
      valign: 'middle',
    });

    const statLabels = ['224 Gbps', '9.6 Gbps', '~1 Gbps'];
    SLIDE_10.stats.forEach((st, idx) => {
      const y = 2.66 + idx * 1.1;
      s.addText(statLabels[idx], {
        x: 0.65,
        y,
        w: 3.1,
        h: 0.64,
        fontFace: FONT_MONO,
        fontSize: 34,
        bold: true,
        color: C.cyan,
        valign: 'middle',
      });
      s.addText(st.description, {
        x: 3.82,
        y: y + 0.04,
        w: 2.85,
        h: 0.62,
        fontFace: FONT_BODY,
        fontSize: 13.5,
        color: C.white,
        valign: 'middle',
      });
      // Speed bar track
      s.addShape('roundRect', {
        x: 0.65,
        y: y + 0.72,
        w: 5.95,
        h: 0.14,
        rectRadius: 0.07,
        fill: { color: '173252' },
        line: { width: 0 },
      });
      // Speed bar fill
      s.addShape('roundRect', {
        x: 0.65,
        y: y + 0.72,
        w: 5.95 * (st.barPercent / 100),
        h: 0.14,
        rectRadius: 0.07,
        fill: { color: idx === 0 ? C.cyan : C.electric },
        line: { width: 0 },
      });
    });

    // Movie download callout
    addGlassCard(s, { x: 0.65, y: 5.92, w: 6.0, h: 0.76, fill: '0D294C', border: C.cyan });
    s.addText(SLIDE_10.speedNote, {
      x: 0.9,
      y: 5.92,
      w: 5.5,
      h: 0.76,
      fontFace: FONT_BODY,
      fontSize: 14,
      italic: true,
      color: 'B8EAFF',
      valign: 'middle',
    });

    // Right: Dark Security Card with 3D holographic shield
    addGlassCard(s, { x: 7.05, y: 1.62, w: 5.63, h: 5.06, fill: '061529', border: C.cyan });
    s.addImage({
      path: IMG.securityShield,
      x: 10.32,
      y: 1.8,
      w: 2.15,
      h: 1.62,
      transparency: 12,
    });
    s.addText(SLIDE_10.securityTitle, {
      x: 7.45,
      y: 2.02,
      w: 3.1,
      h: 0.64,
      fontFace: FONT_HEAD,
      fontSize: 30,
      bold: true,
      color: C.white,
    });

    SLIDE_10.securityPoints.forEach((pt, idx) => {
      const y = 3.22 + idx * 0.68;
      s.addShape('ellipse', {
        x: 7.45,
        y: y + 0.06,
        w: 0.4,
        h: 0.4,
        fill: { color: C.cyan },
        line: { width: 0 },
      });
      s.addText('✓', {
        x: 7.45,
        y: y + 0.06,
        w: 0.4,
        h: 0.4,
        fontFace: FONT_HEAD,
        fontSize: 15,
        bold: true,
        color: C.bgDeep,
        align: 'center',
        valign: 'middle',
      });
      s.addText(pt, {
        x: 8.0,
        y,
        w: 4.4,
        h: 0.54,
        fontFace: FONT_BODY,
        fontSize: 15,
        color: C.white,
        valign: 'middle',
      });
    });

    s.addShape('rect', {
      x: 7.45,
      y: 5.98,
      w: 4.82,
      h: 0.015,
      fill: { color: '1F4672' },
      line: { width: 0 },
    });
    s.addText(SLIDE_10.securityFooter, {
      x: 7.45,
      y: 6.1,
      w: 4.85,
      h: 0.42,
      fontFace: FONT_BODY,
      fontSize: 15,
      bold: true,
      italic: true,
      color: C.cyan,
    });
  }

  // ==================== SLIDE 11: FUTURE OF LI-FI ====================
  {
    const s = pptx.addSlide();
    s.background = { color: C.bgDeep };
    // Breathtaking 3D smart city avenue with Li-Fi streetlights and connected cars
    s.addImage({
      path: IMG.smartCity,
      x: 0,
      y: 0,
      w: W,
      h: H,
      transparency: 65,
    });
    s.addShape('rect', {
      x: 0,
      y: 0,
      w: W,
      h: H,
      fill: { color: C.bgDeep, transparency: 42 },
      line: { width: 0 },
    });
    addHeaderFooter(s, SLIDE_11.kicker, SLIDE_11.title, 11);

    // Left 4 roadmap cards
    const futureBadges = ['01', '02', '03', '04'];
    SLIDE_11.points.forEach((pt, idx) => {
      const y = 1.66 + idx * 1.24;
      addGlassCard(s, { x: 0.65, y, w: 6.15, h: 1.06, fill: '081B33', border: C.cyan });
      s.addShape('ellipse', {
        x: 0.9,
        y: y + 0.18,
        w: 0.7,
        h: 0.7,
        fill: { color: C.electric },
        line: { color: C.cyan, width: 1.5 },
      });
      s.addText(futureBadges[idx], {
        x: 0.9,
        y: y + 0.18,
        w: 0.7,
        h: 0.7,
        fontFace: FONT_MONO,
        fontSize: 15,
        bold: true,
        color: C.white,
        align: 'center',
        valign: 'middle',
      });
      s.addText(pt.title, {
        x: 1.78,
        y: y + 0.16,
        w: 4.82,
        h: 0.36,
        fontFace: FONT_HEAD,
        fontSize: 17.5,
        bold: true,
        color: C.white,
      });
      s.addText(pt.description, {
        x: 1.78,
        y: y + 0.52,
        w: 4.82,
        h: 0.44,
        fontFace: FONT_BODY,
        fontSize: 13,
        color: C.muted,
      });
    });

    // Right Hybrid Venn Diagram (Li-Fi / Wi-Fi / 5G / 6G)
    s.addShape('ellipse', {
      x: 8.65,
      y: 1.76,
      w: 2.58,
      h: 2.58,
      fill: { color: C.cyan, transparency: 56 },
      line: { color: C.cyan, width: 2.2 },
    });
    s.addShape('ellipse', {
      x: 7.45,
      y: 3.36,
      w: 2.58,
      h: 2.58,
      fill: { color: C.electric, transparency: 52 },
      line: { color: '8ED1FF', width: 2.2 },
    });
    s.addShape('ellipse', {
      x: 9.85,
      y: 3.36,
      w: 2.58,
      h: 2.58,
      fill: { color: '0EA5E9', transparency: 54 },
      line: { color: '5CE1FF', width: 2.2 },
    });

    // Glowing intersection core
    s.addShape('ellipse', {
      x: 9.78,
      y: 3.74,
      w: 0.32,
      h: 0.32,
      fill: { color: C.white },
      line: { color: C.cyan, width: 2 },
      shadow: { type: 'outer', color: C.cyan, blur: 16, offset: 0, angle: 0, opacity: 0.85 },
    });

    // Exact Labels
    s.addText(SLIDE_11.diagramLabels.top, {
      x: 8.95,
      y: 2.26,
      w: 1.98,
      h: 0.56,
      fontFace: FONT_HEAD,
      fontSize: 25,
      bold: true,
      color: C.white,
      align: 'center',
    });
    s.addText(SLIDE_11.diagramLabels.left, {
      x: 7.5,
      y: 4.78,
      w: 1.75,
      h: 0.52,
      fontFace: FONT_HEAD,
      fontSize: 22,
      bold: true,
      color: C.white,
      align: 'center',
    });
    s.addText(SLIDE_11.diagramLabels.right, {
      x: 10.62,
      y: 4.78,
      w: 1.75,
      h: 0.52,
      fontFace: FONT_HEAD,
      fontSize: 22,
      bold: true,
      color: C.white,
      align: 'center',
    });

    s.addText(SLIDE_11.diagramCaption, {
      x: 7.12,
      y: 6.18,
      w: 5.56,
      h: 0.44,
      fontFace: FONT_HEAD,
      fontSize: 15,
      bold: true,
      color: C.lightBlue,
      align: 'center',
    });
  }

  // ==================== SLIDE 12: CONCLUSION ====================
  {
    const s = pptx.addSlide();
    s.background = { color: C.bgDeep };
    s.addImage({ path: IMG.heroBulb, x: 0, y: 0, w: W, h: H, transparency: 48 });
    s.addShape('rect', {
      x: 0,
      y: 0,
      w: W,
      h: H,
      fill: { color: C.bgDeep, transparency: 38 },
      line: { width: 0 },
    });
    s.addShape('rect', {
      x: 0,
      y: 0,
      w: W,
      h: 0.05,
      fill: { color: C.cyan },
      line: { width: 0 },
    });

    // Left Conclusion block
    s.addShape('rect', {
      x: 0.85,
      y: 1.15,
      w: 0.45,
      h: 0.04,
      fill: { color: C.cyan },
      line: { width: 0 },
    });
    s.addText(SLIDE_12.kicker, {
      x: 1.44,
      y: 1.0,
      w: 5.0,
      h: 0.34,
      fontFace: FONT_MONO,
      fontSize: 11.5,
      bold: true,
      color: C.cyan,
      charSpacing: 3,
    });
    s.addText(SLIDE_12.title, {
      x: 0.85,
      y: 1.34,
      w: 6.0,
      h: 0.82,
      fontFace: FONT_HEAD,
      fontSize: 44,
      bold: true,
      color: C.white,
    });

    SLIDE_12.takeaways.forEach((item, idx) => {
      const y = 2.42 + idx * 0.84;
      addGlassCard(s, { x: 0.85, y, w: 6.1, h: 0.68, fill: '0B1F38', border: C.cyan });
      s.addShape('ellipse', {
        x: 1.1,
        y: y + 0.14,
        w: 0.4,
        h: 0.4,
        fill: { color: C.cyan },
        line: { width: 0 },
      });
      s.addText('✓', {
        x: 1.1,
        y: y + 0.14,
        w: 0.4,
        h: 0.4,
        fontFace: FONT_HEAD,
        fontSize: 15,
        bold: true,
        color: C.bgDeep,
        align: 'center',
        valign: 'middle',
      });
      s.addText(item, {
        x: 1.68,
        y,
        w: 5.05,
        h: 0.68,
        fontFace: FONT_HEAD,
        fontSize: 16.5,
        color: C.white,
        valign: 'middle',
      });
    });

    // Right Thank You Finale
    s.addText(SLIDE_12.thankYou, {
      x: 7.4,
      y: 1.82,
      w: 5.3,
      h: 1.0,
      fontFace: FONT_HEAD,
      fontSize: 56,
      bold: true,
      color: C.white,
      align: 'center',
      shadow: { type: 'outer', color: C.cyan, blur: 16, offset: 0, angle: 0, opacity: 0.4 },
    });

    s.addShape('ellipse', {
      x: 9.08,
      y: 3.12,
      w: 1.94,
      h: 1.94,
      fill: { color: C.cyan },
      line: { color: C.white, width: 4 },
      shadow: { type: 'outer', color: C.cyan, blur: 24, offset: 0, angle: 0, opacity: 0.65 },
    });
    s.addText('?', {
      x: 9.08,
      y: 3.12,
      w: 1.94,
      h: 1.94,
      fontFace: FONT_HEAD,
      fontSize: 78,
      bold: true,
      color: C.bgDeep,
      align: 'center',
      valign: 'middle',
    });

    s.addText(SLIDE_12.questions, {
      x: 7.4,
      y: 5.42,
      w: 5.3,
      h: 0.68,
      fontFace: FONT_HEAD,
      fontSize: 32,
      bold: true,
      color: C.lightBlue,
      align: 'center',
    });
  }

  return (await pptx.write({ outputType: 'nodebuffer' })) as Buffer;
}

// ==================== NATIVE OOXML TRANSITIONS & ANIMATIONS INJECTOR ====================

const TRANSITIONS = [
  '<p:transition spd="med" advClick="1"><p:zoom dir="in"/></p:transition>',
  '<p:transition spd="med" advClick="1"><p:wipe dir="r"/></p:transition>',
  '<p:transition spd="med" advClick="1"><p:push dir="l"/></p:transition>',
  '<p:transition spd="med" advClick="1"><p:split orient="vert" dir="out"/></p:transition>',
  '<p:transition spd="med" advClick="1"><p:cover dir="u"/></p:transition>',
  '<p:transition spd="med" advClick="1"><p:fade thruBlk="0"/></p:transition>',
  '<p:transition spd="med" advClick="1"><p:uncover dir="l"/></p:transition>',
  '<p:transition spd="med" advClick="1"><p:blinds dir="horz"/></p:transition>',
  '<p:transition spd="med" advClick="1"><p:strips dir="rd"/></p:transition>',
  '<p:transition spd="med" advClick="1"><p:zoom dir="in"/></p:transition>',
  '<p:transition spd="med" advClick="1"><p:circle/></p:transition>',
  '<p:transition spd="slow" advClick="1"><p:fade thruBlk="1"/></p:transition>',
];

function extractShapeIds(slideXml: string): string[] {
  const ids: string[] = [];
  // Match direct shape, picture, and graphicFrame nodes only
  const regex = /<p:(?:sp|pic|graphicFrame)>[\s\S]*?<p:cNvPr\s+[^>]*id="(\d+)"[^>]*\/?>/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(slideXml)) !== null) {
    const id = match[1];
    if (id !== '1' && !ids.includes(id)) {
      ids.push(id);
    }
  }
  return ids;
}

function buildTimingXml(shapeIds: string[], slideIndex: number): string {
  if (shapeIds.length === 0) return '';

  let ctnId = 5;
  const nextId = () => ctnId++;

  const effectNodes = shapeIds.map((spid, idx) => {
    const animId = nextId();
    const setId = nextId();
    const effId = nextId();
    const delayMs = Math.min(idx * 85, 2100);
    const presetCycle = (slideIndex + idx) % 4;
    const durMs = idx === 0 ? 600 : 440;

    let presetID = 10;
    let presetSubtype = 0;
    let filter = 'fade';

    if (idx === 0) {
      presetID = 10;
      presetSubtype = 0;
      filter = 'fade';
    } else if (presetCycle === 0) {
      presetID = 10;
      presetSubtype = 0;
      filter = 'fade';
    } else if (presetCycle === 1) {
      presetID = 22;
      presetSubtype = 8;
      filter = 'wipe(right)';
    } else if (presetCycle === 2) {
      presetID = 10;
      presetSubtype = 0;
      filter = 'dissolve';
    } else {
      presetID = 16;
      presetSubtype = 32;
      filter = 'split(verticalOut)';
    }

    const nodeType = idx === 0 ? 'afterEffect' : 'withEffect';

    return `<p:par>
      <p:cTn id="${animId}" presetID="${presetID}" presetClass="entr" presetSubtype="${presetSubtype}" fill="hold" nodeType="${nodeType}">
        <p:stCondLst><p:cond delay="${delayMs}"/></p:stCondLst>
        <p:childTnLst>
          <p:set>
            <p:cBhvr>
              <p:cTn id="${setId}" dur="1" fill="hold">
                <p:stCondLst><p:cond delay="0"/></p:stCondLst>
              </p:cTn>
              <p:tgtEl><p:spTgt spid="${spid}"/></p:tgtEl>
              <p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst>
            </p:cBhvr>
            <p:to><p:strVal val="visible"/></p:to>
          </p:set>
          <p:animEffect transition="in" filter="${filter}">
            <p:cBhvr>
              <p:cTn id="${effId}" dur="${durMs}"/>
              <p:tgtEl><p:spTgt spid="${spid}"/></p:tgtEl>
            </p:cBhvr>
          </p:animEffect>
        </p:childTnLst>
      </p:cTn>
    </p:par>`;
  });

  // Strict PowerPoint Desktop auto-play-on-entry mainSeq envelope
  return `<p:timing>
  <p:tnLst>
    <p:par>
      <p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot">
        <p:childTnLst>
          <p:seq concurrent="1" nextAc="seek">
            <p:cTn id="2" dur="indefinite" nodeType="mainSeq">
              <p:childTnLst>
                <p:par>
                  <p:cTn id="3" fill="hold">
                    <p:stCondLst>
                      <p:cond delay="indefinite"/>
                      <p:cond evt="onBegin" delay="0"><p:tn val="2"/></p:cond>
                    </p:stCondLst>
                    <p:childTnLst>
                      <p:par>
                        <p:cTn id="4" fill="hold">
                          <p:stCondLst><p:cond delay="0"/></p:stCondLst>
                          <p:childTnLst>
                            ${effectNodes.join('\n')}
                          </p:childTnLst>
                        </p:cTn>
                      </p:par>
                    </p:childTnLst>
                  </p:cTn>
                </p:par>
              </p:childTnLst>
            </p:cTn>
            <p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst>
            <p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst>
          </p:seq>
        </p:childTnLst>
      </p:cTn>
    </p:par>
  </p:tnLst>
</p:timing>`;
}

async function injectAnimations(buffer: Buffer): Promise<Buffer> {
  const zip = await JSZip.loadAsync(buffer);

  for (let i = 1; i <= 12; i++) {
    const slidePath = `ppt/slides/slide${i}.xml`;
    const file = zip.file(slidePath);
    if (!file) continue;

    let xml = await file.async('string');
    // Remove any existing <p:transition> or <p:timing> before injecting cleanly
    xml = xml.replace(/<p:transition[\s\S]*?<\/p:transition>/g, '');
    xml = xml.replace(/<p:timing[\s\S]*?<\/p:timing>/g, '');

    const shapeIds = extractShapeIds(xml);
    const transitionXml = TRANSITIONS[i - 1] ?? TRANSITIONS[0];
    const timingXml = buildTimingXml(shapeIds, i - 1);

    // Insert strictly before </p:sld> (after <p:cSld> and <p:clrMapOvr>)
    xml = xml.replace('</p:sld>', `${transitionXml}${timingXml}</p:sld>`);
    zip.file(slidePath, xml);
  }

  return await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' });
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const rawBuffer = await createPresentation();
  const animatedBuffer = await injectAnimations(rawBuffer);
  fs.writeFileSync(OUT_FILE, animatedBuffer);
  const stats = fs.statSync(OUT_FILE);
  console.log(`Generated ${OUT_FILE} (${(stats.size / 1024 / 1024).toFixed(2)} MB)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
