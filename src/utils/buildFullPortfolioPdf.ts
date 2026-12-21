import type { jsPDF as JsPDFClass } from 'jspdf';
import type { UserOptions as AutoTableOptions } from 'jspdf-autotable';
import {
  ASSET_LOGO,
  COMMUNITY_PILLARS,
  ENVIRONMENTAL_STUDIES,
  INDUSTRIES,
  INDUSTRY_MAP,
  INITIAL_PROJECTS,
  OFFICE_PROFILE,
  SERVICE_AREAS,
  TECH_MAP,
  TECH_STACKS,
} from '../data/sgecData';
import type { IndustryId, Language, Project } from '../types';
import { safePdfText } from './pdfHelpers';

type RGB = [number, number, number];

const BLUE: RGB = [0, 113, 227];
const BLUE_SOFT: RGB = [238, 244, 252];
const BLUE_BORDER: RGB = [191, 219, 254];
const INK: RGB = [17, 19, 24];
const SLATE_DARK: RGB = [51, 65, 85];
const SLATE_MID: RGB = [71, 85, 105];
const SLATE_MUTED: RGB = [100, 116, 139];
const SURFACE: RGB = [248, 250, 252];
const BORDER: RGB = [226, 232, 240];
const WHITE: RGB = [255, 255, 255];
const DARK_NAVY: RGB = [30, 41, 59];

export interface PdfImageAsset {
  /** Baseline sequential RGB JPEG data URL or raw Uint8Array bytes (never progressive SOF2, never RGBA PNG). */
  data: string | Uint8Array;
  format: 'JPEG';
  width: number;
  height: number;
  alias: string;
}

export type AutoTableFn = (doc: JsPDFClass, options: AutoTableOptions) => void;

const DISCIPLINE_DESCRIPTIONS: Record<IndustryId, { en: string; pt: string }> = {
  'water-sanitation': {
    en: 'Multi-use water supply networks, rural and urban distribution systems, elevated storage tanks, public fountains, boreholes, and inclusive WASH facilities built with public agencies and international partners.',
    pt: 'Sistemas multiuso de abastecimento de água, redes rurais e urbanas, depósitos elevados, fontanários públicos, furos e infraestruturas inclusivas de água e saneamento (WASH).',
  },
  healthcare: {
    en: 'Youth-friendly health units (SAAJ), inclusive hospital sanitation blocks, refractory-brick medical waste incinerators, bio-waste containment pits, and institutional clinic rehabilitations.',
    pt: 'Unidades de saúde para jovens (SAAJ), blocos sanitários hospitalares inclusivos, incineradoras em tijolo refractário, fossas de resíduos biomédicos e reabilitação de unidades sanitárias.',
  },
  education: {
    en: 'School classrooms, inclusive accessible sanitation blocks for students, rainwater harvesting installations, handwashing stations, and participatory hygiene awareness (PEC) in school communities.',
    pt: 'Salas de aula, blocos sanitários escolares inclusivos e acessíveis, sistemas de aproveitamento de águas pluviais, estações de lavagem de mãos e educação higiénica comunitária (PEC).',
  },
  'energy-electrical': {
    en: 'High- and low-voltage (HV/LV) distribution grid rehabilitation, interior electrical wiring, LED lighting upgrades, protective earthing, and HVAC split air-conditioning systems.',
    pt: 'Reabilitação de redes eléctricas de alta e baixa tensão (AT/BT), instalações eléctricas interiores, iluminação LED, sistemas de terra e climatização (AVAC / AC).',
  },
  'civil-drainage': {
    en: 'Civil building construction, structural masonry and concrete works, perimeter security fencing, stormwater drainage channels, precast concrete culverts, and public institutional rehabilitations.',
    pt: 'Construção civil de edifícios, betão armado e alvenaria estrutural, vedações de segurança, valas de drenagem pluvial, manilhas pré-fabricadas e reabilitação institucional.',
  },
  'agriculture-irrigation': {
    en: 'Small-scale agricultural hydraulic infrastructure, pressurized drip irrigation systems, water intake and storage chambers, and community farming water-management support.',
    pt: 'Infraestruturas hidráulicas agrícolas, sistemas de rega gota-a-gota, reservatórios e câmaras de captação, e apoio à gestão de água para agricultura comunitária.',
  },
};

export function collectRequiredPortfolioImagePaths(): string[] {
  const paths = new Set<string>([
    ASSET_LOGO,
    '/assets/sgec/Aguas_e_Saneamento_8d9a9b0a.jpeg',
    '/assets/sgec/Contrucao_civil_6a84e1ac.jpg',
    '/assets/sgec/WhatsApp_Image_2026-08-25_at_19.55.39_ee2829ee.jpeg',
  ]);

  for (const industry of INDUSTRIES) {
    const discProjects = INITIAL_PROJECTS.filter((p) => p.industry === industry.id).sort(
      (a, b) => b.year - a.year || (b.contractValueMt ?? -1) - (a.contractValueMt ?? -1)
    );
    let found = false;
    for (const p of discProjects) {
      if (p.coverImage && !p.coverImage.includes('/rendered/')) {
        paths.add(p.coverImage);
        found = true;
        break;
      }
      for (const m of p.gallery) {
        if (!m.src.includes('/rendered/')) {
          paths.add(m.src);
          found = true;
          break;
        }
      }
      if (found) break;
    }
  }

  for (const es of ENVIRONMENTAL_STUDIES) paths.add(es.image);
  for (const cp of COMMUNITY_PILLARS) paths.add(cp.image);

  return Array.from(paths);
}

function fmtMzn(
  value: number | null,
  lang: Language,
  fallback?: { en: string; pt: string }
): string {
  if (value === null) {
    if (fallback) return safePdfText(fallback[lang]);
    return lang === 'en' ? 'Upon request' : 'Sob consulta';
  }
  const hasDecimals = Math.abs(value % 1) > 0.001;
  const formatted = new Intl.NumberFormat(lang === 'en' ? 'en-US' : 'pt-PT', {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: hasDecimals ? 2 : 0,
  }).format(value);
  return safePdfText(`${formatted} MT`);
}

function fmtPct(part: number, total: number): string {
  if (total <= 0) return '0.0%';
  return `${((part / total) * 100).toFixed(1)}%`;
}

function statusText(status: Project['status'], lang: Language): string {
  if (status === 'in-progress') return lang === 'en' ? 'In Progress' : 'Em Curso';
  return lang === 'en' ? 'Completed' : 'Concluído';
}

function drawImageContain(
  doc: JsPDFClass,
  img: PdfImageAsset,
  boxX: number,
  boxY: number,
  boxW: number,
  boxH: number
) {
  const ratio = Math.min(boxW / img.width, boxH / img.height);
  const w = img.width * ratio;
  const h = img.height * ratio;
  const x = boxX + (boxW - w) / 2;
  const y = boxY + (boxH - h) / 2;
  doc.addImage(img.data, img.format, x, y, w, h, img.alias, 'NONE');
}

function drawImageFrame(
  doc: JsPDFClass,
  img: PdfImageAsset,
  x: number,
  y: number,
  boxW: number,
  boxH: number
) {
  const ratio = Math.min(boxW / img.width, boxH / img.height);
  const w = img.width * ratio;
  const h = img.height * ratio;
  const ix = x + (boxW - w) / 2;
  const iy = y + (boxH - h) / 2;
  doc.setFillColor(...WHITE);
  doc.setDrawColor(...BORDER);
  doc.setLineWidth(0.28);
  doc.rect(ix - 0.5, iy - 0.5, w + 1, h + 1, 'FD');
  doc.addImage(img.data, img.format, ix, iy, w, h, img.alias, 'NONE');
}

function getDisciplinePhotoLocalized(
  industryId: IndustryId,
  projects: Project[],
  lang: Language,
  images: Map<string, PdfImageAsset>
): { img: PdfImageAsset; caption: string } | null {
  for (const p of projects) {
    if (p.coverImage && !p.coverImage.includes('/rendered/')) {
      const img = images.get(p.coverImage);
      if (img) {
        return { img, caption: safePdfText(`${p.code} · ${p.title[lang]} (${p.province})`) };
      }
    }
    for (const m of p.gallery) {
      if (!m.src.includes('/rendered/')) {
        const img = images.get(m.src);
        if (img) {
          return { img, caption: safePdfText(`${p.code} · ${m.caption[lang]} (${p.province})`) };
        }
      }
    }
  }
  if (industryId === 'water-sanitation') {
    const img = images.get('/assets/sgec/Aguas_e_Saneamento_8d9a9b0a.jpeg');
    if (img) {
      return {
        img,
        caption: safePdfText(
          lang === 'en'
            ? 'Hydraulic & water supply engineering works across Mozambique'
            : 'Obras hidráulicas e sistemas de abastecimento de água em Moçambique'
        ),
      };
    }
  }
  if (industryId === 'civil-drainage') {
    const img = images.get('/assets/sgec/Contrucao_civil_6a84e1ac.jpg');
    if (img) {
      return {
        img,
        caption: safePdfText(
          lang === 'en'
            ? 'Civil construction, concrete structures, and public infrastructure delivery'
            : 'Construção civil, estruturas em betão armado e infraestruturas públicas'
        ),
      };
    }
  }
  return null;
}

interface TocEntry {
  key: string;
  label: string;
  sublabel?: string;
  page: number;
  indent?: boolean;
}

function renderPortfolioPass(
  JsPDFCtor: typeof JsPDFClass,
  autoTable: AutoTableFn,
  lang: Language,
  images: Map<string, PdfImageAsset>,
  knownPages?: Map<string, number>
): { doc: JsPDFClass; pages: Map<string, number> } {
  const doc = new JsPDFCtor({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  doc.setProperties({
    title: safePdfText(
      lang === 'en'
        ? 'SGEC, Lda - Corporate Portfolio & Project Register'
        : 'SGEC, Lda - Portfólio Corporativo e Registo de Obras'
    ),
    subject: safePdfText(
      lang === 'en'
        ? 'Engineering & Construction Portfolio organized by discipline'
        : 'Portfólio de Engenharia e Construção organizado por disciplinas'
    ),
    author: 'SGEC, Lda',
    creator: 'SGEC, Lda',
  });

  const pageW = doc.internal.pageSize.getWidth(); // 210
  const pageH = doc.internal.pageSize.getHeight(); // 297
  const marginX = 14;
  const contentW = pageW - marginX * 2; // 182
  const bottomLimit = pageH - 17;

  const pages = new Map<string, number>();
  const projects = INITIAL_PROJECTS;
  const priced = projects.filter(
    (p): p is Project & { contractValueMt: number } =>
      p.contractValueMt !== null && p.contractValueMt > 0
  );
  const totalMt = priced.reduce((sum, p) => sum + p.contractValueMt, 0);
  const completedProjects = projects.filter((p) => p.status === 'completed');
  const ongoingProjects = projects.filter((p) => p.status === 'in-progress');
  const completedMt = completedProjects.reduce((s, p) => s + (p.contractValueMt ?? 0), 0);
  const ongoingMt = ongoingProjects.reduce((s, p) => s + (p.contractValueMt ?? 0), 0);
  const provinceSet = new Set(
    projects.map((p) => p.province).filter((pr) => pr && pr !== 'Nationwide')
  );

  const logoImg = images.get(ASSET_LOGO);
  const coverPhotoWater = images.get('/assets/sgec/Aguas_e_Saneamento_8d9a9b0a.jpeg');
  const coverPhotoCivil = images.get('/assets/sgec/Contrucao_civil_6a84e1ac.jpg');
  const coverPhotoHealth = images.get(
    '/assets/sgec/WhatsApp_Image_2026-08-25_at_19.55.39_ee2829ee.jpeg'
  );

  const todayStr = safePdfText(
    new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'pt-PT', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    }).format(new Date())
  );

  const drawTopAccent = (height = 2.6) => {
    doc.setFillColor(...BLUE);
    doc.rect(0, 0, pageW, height, 'F');
  };

  const drawPageHeader = (eyebrow: string) => {
    drawTopAccent(2.2);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(...BLUE);
    doc.text(safePdfText(eyebrow.toUpperCase()), marginX, 10.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(...SLATE_MUTED);
    doc.text(
      safePdfText(
        lang === 'en'
          ? 'SGEC, Lda · Corporate Portfolio by Discipline'
          : 'SGEC, Lda · Portfólio Corporativo por Disciplinas'
      ),
      pageW - marginX,
      10.5,
      { align: 'right' }
    );
    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.2);
    doc.line(marginX, 12.8, pageW - marginX, 12.8);
  };

  // =========================================================================
  // PAGE 1 — COVER PAGE
  // =========================================================================
  drawTopAccent(5);

  doc.setDrawColor(232, 238, 246);
  doc.setLineWidth(0.25);
  for (let gx = 138; gx <= pageW - 8; gx += 12) {
    doc.line(gx, 5, gx, 62);
  }
  for (let gy = 17; gy <= 59; gy += 12) {
    doc.line(138, gy, pageW - 8, gy);
  }

  if (logoImg) {
    drawImageContain(doc, logoImg, marginX, 18, 24, 24);
  }
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(...INK);
  doc.text('SGEC, Lda', logoImg ? marginX + 29 : marginX, 27);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.6);
  doc.setTextColor(...SLATE_DARK);
  doc.text(
    safePdfText('Sociedade de Gestão de Empreendimentos e Consultoria, Lda'),
    logoImg ? marginX + 29 : marginX,
    32.2
  );
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.6);
  doc.setTextColor(...BLUE);
  doc.text(
    safePdfText(
      lang === 'en'
        ? 'Alvará Nº 154/OP1/030Z/2024 · 7th Class (Cat. I, III, V, VI)'
        : 'Alvará Nº 154/OP1/030Z/2024 · 7ª Classe (Cat. I, III, V, VI)'
    ),
    logoImg ? marginX + 29 : marginX,
    37.2
  );

  doc.setDrawColor(...BLUE);
  doc.setLineWidth(1.1);
  doc.line(marginX, 66, marginX + 18, 66);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(...BLUE);
  doc.text(
    safePdfText(
      lang === 'en'
        ? 'REPUBLIC OF MOZAMBIQUE · ESTABLISHED 2006 · ENGINEERING & CONSTRUCTION'
        : 'REPÚBLICA DE MOÇAMBIQUE · DESDE 2006 · ENGENHARIA E CONSTRUÇÃO'
    ),
    marginX,
    73
  );

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(28);
  doc.setTextColor(...INK);
  const titleLines = doc.splitTextToSize(
    safePdfText(
      lang === 'en'
        ? 'Corporate Portfolio &\nProject Register'
        : 'Portfólio Corporativo e\nRegisto de Obras'
    ),
    contentW
  );
  doc.text(titleLines, marginX, 87);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(12);
  doc.setTextColor(...SLATE_MID);
  const subLines = doc.splitTextToSize(
    safePdfText(
      lang === 'en'
        ? 'Reorganized by Engineering Discipline - featuring Water & Sanitation, Healthcare, Education, Energy & Electrical, Civil & Drainage, and Agriculture & Irrigation works delivered across Mozambique.'
        : 'Organizado por Disciplinas de Engenharia - reunindo obras de Água e Saneamento, Saúde, Educação, Energia e Eletricidade, Construção Civil e Drenagem, e Agricultura e Rega em Moçambique.'
    ),
    contentW - 18
  );
  doc.text(subLines, marginX, 111);

  const photoY = 136;
  const photoH = 56;
  const gap = 4;
  const wSide = 68;
  const wMain = contentW - wSide * 2 - gap * 2;

  if (coverPhotoHealth) {
    drawImageFrame(doc, coverPhotoHealth, marginX, photoY, wMain, photoH);
  }
  if (coverPhotoWater) {
    drawImageFrame(doc, coverPhotoWater, marginX + wMain + gap, photoY, wSide, photoH);
  }
  if (coverPhotoCivil) {
    drawImageFrame(doc, coverPhotoCivil, marginX + wMain + wSide + gap * 2, photoY, wSide, photoH);
  }

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.1);
  doc.setTextColor(...SLATE_MUTED);
  doc.text(
    safePdfText(
      lang === 'en'
        ? 'Field documentation: Inclusive sanitation block (Gaza), hydraulic water systems, and civil engineering works.'
        : 'Registo de campo: Bloco sanitário inclusivo (Gaza), obras hidráulicas de água e construção civil.'
    ),
    marginX,
    photoY + photoH + 6
  );

  const kpiY = 220;
  const kpiGap = 3.5;
  const kpiW = (contentW - kpiGap * 3) / 4;
  const kpiH = 26;
  const coverKpis = [
    {
      eyebrow: lang === 'en' ? 'EXPERIENCE' : 'EXPERIÊNCIA',
      val: lang === 'en' ? '20 Years' : '20 Anos',
      sub: lang === 'en' ? 'Continuous since 2006' : 'Actividade desde 2006',
      blue: false,
    },
    {
      eyebrow: lang === 'en' ? 'DOCUMENTED VALUE' : 'VALOR DOCUMENTADO',
      val: fmtMzn(totalMt, lang),
      sub: safePdfText(
        lang === 'en'
          ? `${priced.length} priced · ${projects.length} records`
          : `${priced.length} c/ valor · ${projects.length} obras`
      ),
      blue: true,
    },
    {
      eyebrow: lang === 'en' ? 'GEOGRAPHIC REACH' : 'ABRANGÊNCIA',
      val: `${provinceSet.size} ${lang === 'en' ? 'Provinces' : 'Províncias'}`,
      sub: lang === 'en' ? 'Nationwide execution' : 'Execução nacional',
      blue: false,
    },
    {
      eyebrow: lang === 'en' ? 'TECHNICAL TEAM' : 'EQUIPA TÉCNICA',
      val: lang === 'en' ? '30 Staff' : '30 Técnicos',
      sub: lang === 'en' ? '7th Class License' : 'Alvará de 7ª Classe',
      blue: false,
    },
  ];

  coverKpis.forEach((k, idx) => {
    const x = marginX + idx * (kpiW + kpiGap);
    doc.setFillColor(...(k.blue ? BLUE_SOFT : SURFACE));
    doc.setDrawColor(...(k.blue ? BLUE_BORDER : BORDER));
    doc.setLineWidth(0.3);
    doc.roundedRect(x, kpiY, kpiW, kpiH, 2.2, 2.2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.2);
    doc.setTextColor(...(k.blue ? BLUE : SLATE_MUTED));
    doc.text(safePdfText(k.eyebrow), x + 3.2, kpiY + 6.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(k.val.length > 15 ? 8.8 : 11.2);
    doc.setTextColor(...INK);
    doc.text(safePdfText(k.val), x + 3.2, kpiY + 15);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(...SLATE_DARK);
    doc.text(safePdfText(k.sub), x + 3.2, kpiY + 21);
  });

  doc.setDrawColor(...BORDER);
  doc.setLineWidth(0.3);
  doc.line(marginX, 266, pageW - marginX, 266);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...INK);
  doc.text('SGEC, Lda · Maputo, Mozambique', marginX, 273);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...SLATE_MUTED);
  doc.text(safePdfText(`${OFFICE_PROFILE.streetAddress} · ${OFFICE_PROFILE.email}`), marginX, 277.8);
  doc.text(
    safePdfText(`${lang === 'en' ? 'Issued' : 'Emitido em'}: ${todayStr}`),
    pageW - marginX,
    273,
    { align: 'right' }
  );
  doc.text(
    safePdfText(
      lang === 'en'
        ? 'Edition: English (EN) · Period 2010-2026'
        : 'Edição: Português (PT) · Período 2010-2026'
    ),
    pageW - marginX,
    277.8,
    { align: 'right' }
  );

  // =========================================================================
  // PAGE 2 — CONTENTS & INSTITUTIONAL PROFILE
  // =========================================================================
  doc.addPage();
  pages.set('contents', doc.getNumberOfPages());
  drawPageHeader(lang === 'en' ? 'Contents & Profile' : 'Índice e Perfil');

  let y = 21;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(...INK);
  doc.text(safePdfText(lang === 'en' ? 'Portfolio Contents' : 'Índice do Portfólio'), marginX, y);
  y += 6;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.4);
  doc.setTextColor(...SLATE_MID);
  doc.text(
    safePdfText(
      lang === 'en'
        ? 'Structured by engineering discipline for rapid technical evaluation by public institutions, funders, and private clients.'
        : 'Estruturado por disciplina de engenharia para consulta rápida por instituições públicas, financiadores e clientes privados.'
    ),
    marginX,
    y
  );
  y += 7;

  const tocEntries: TocEntry[] = [
    {
      key: 'contents',
      label:
        lang === 'en'
          ? '01  Institutional Profile & Core Disciplines'
          : '01  Perfil Institucional e Áreas de Actuação',
      page: knownPages?.get('contents') ?? 2,
    },
    {
      key: 'overview',
      label:
        lang === 'en'
          ? '02  Financial Track Record, Provinces & Technology Stack'
          : '02  Histórico Financeiro, Províncias e Tecnologias',
      page: knownPages?.get('overview') ?? 3,
    },
    ...INDUSTRIES.map((ind, idx) => {
      const count = projects.filter((p) => p.industry === ind.id).length;
      return {
        key: `disc-${ind.id}`,
        label: `${String(idx + 3).padStart(2, '0')}  ${ind.label[lang]}`,
        sublabel: `${count} ${count === 1 ? (lang === 'en' ? 'record' : 'obra') : lang === 'en' ? 'records' : 'obras'}`,
        page: knownPages?.get(`disc-${ind.id}`) ?? 0,
        indent: true,
      };
    }),
    {
      key: 'cross',
      label:
        lang === 'en'
          ? '09  Environmental Practice & Community (PEC)'
          : '09  Actuação Ambiental e Desenvolvimento Comunitário (PEC)',
      page: knownPages?.get('cross') ?? 0,
    },
    {
      key: 'register',
      label:
        lang === 'en'
          ? '10  Master Official Contract Register'
          : '10  Registo Oficial Completo de Obras',
      page: knownPages?.get('register') ?? 0,
    },
    {
      key: 'contact',
      label:
        lang === 'en'
          ? '11  Official Office & Contact Information'
          : '11  Sede Oficial e Contactos',
      page: knownPages?.get('contact') ?? 0,
    },
  ];

  doc.setFillColor(...SURFACE);
  doc.setDrawColor(...BORDER);
  doc.setLineWidth(0.25);
  const tocH = tocEntries.length * 6.6 + 6;
  doc.roundedRect(marginX, y, contentW, tocH, 2.2, 2.2, 'FD');

  tocEntries.forEach((entry, i) => {
    const rowY = y + 6.4 + i * 6.6;
    const xStart = entry.indent ? marginX + 9 : marginX + 4.5;
    doc.setFont('helvetica', entry.indent ? 'normal' : 'bold');
    doc.setFontSize(entry.indent ? 8.1 : 8.4);
    doc.setTextColor(...(entry.indent ? SLATE_DARK : INK));
    const labelStr = safePdfText(entry.label);
    doc.text(labelStr, xStart, rowY);

    if (entry.sublabel) {
      const lw = doc.getTextWidth(labelStr);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.1);
      doc.setTextColor(...SLATE_MUTED);
      doc.text(safePdfText(`  (${entry.sublabel})`), xStart + lw, rowY);
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.1);
    doc.setTextColor(...BLUE);
    doc.text(String(entry.page || '-'), marginX + contentW - 4.5, rowY, { align: 'right' });

    if (i < tocEntries.length - 1) {
      doc.setDrawColor(236, 240, 246);
      doc.setLineWidth(0.15);
      doc.line(xStart, rowY + 2, marginX + contentW - 4.5, rowY + 2);
    }
  });

  y += tocH + 10;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13.5);
  doc.setTextColor(...INK);
  doc.text(safePdfText(lang === 'en' ? 'About SGEC, Lda' : 'Sobre a SGEC, Lda'), marginX, y);
  y += 5.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(...SLATE_DARK);
  const aboutText = safePdfText(
    lang === 'en'
      ? 'Founded in 2006 and headquartered in Maputo, SGEC, Lda (Sociedade de Gestão de Empreendimentos e Consultoria, Lda) is a Mozambican engineering, construction, and consultancy company operating nationwide. Holding a 7th Class Contractor License (Alvará Nº 154/OP1/030Z/2024, Categories I, III, V, and VI), our multidisciplinary team of 30 specialists delivers hydraulic systems, water supply networks, sanitation (WASH), healthcare infrastructure, school buildings, electrical grids, drainage works, irrigation, environmental compliance, and community education (PEC).'
      : 'Fundada em 2006 e sediada em Maputo, a SGEC, Lda (Sociedade de Gestão de Empreendimentos e Consultoria, Lda) é uma empresa moçambicana de engenharia, construção civil e consultoria com actuação em todo o país. Detentora do Alvará de 7ª Classe nº 154/OP1/030Z/2024 (Categorias I, III, V e VI), a nossa equipa multidisciplinar de 30 técnicos executa obras hidráulicas, sistemas de abastecimento de água, saneamento (WASH), infraestruturas de saúde, escolas, redes eléctricas, drenagem, rega, estudos ambientais e participação comunitária (PEC).'
  );
  const aboutLines = doc.splitTextToSize(aboutText, contentW);
  doc.text(aboutLines, marginX, y);
  y += aboutLines.length * 4.3 + 7;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...INK);
  doc.text(
    safePdfText(
      lang === 'en'
        ? 'Licensed Core Capabilities (7 Practice Areas)'
        : 'Áreas de Actuação Licenciadas (7 Especialidades)'
    ),
    marginX,
    y
  );
  y += 3;

  autoTable(doc, {
    startY: y,
    margin: { left: marginX, right: marginX },
    tableWidth: contentW,
    head: [
      [
        '#',
        lang === 'en' ? 'Discipline / Practice Area' : 'Área de Actuação',
        lang === 'en' ? 'License Ref.' : 'Categoria',
        lang === 'en' ? 'Core Scope of Work' : 'Âmbito Principal',
      ],
    ],
    body: SERVICE_AREAS.map((sa) => [
      sa.number,
      safePdfText(sa.title[lang]),
      safePdfText(sa.categoryRef ? sa.categoryRef[lang] : '-'),
      safePdfText(sa.description[lang]),
    ]),
    styles: {
      font: 'helvetica',
      fontSize: 7.4,
      cellPadding: 2.6,
      valign: 'top',
      textColor: INK,
      lineColor: BORDER,
      lineWidth: 0.16,
      overflow: 'linebreak',
    },
    headStyles: {
      fillColor: DARK_NAVY,
      textColor: WHITE,
      fontStyle: 'bold',
      fontSize: 7.3,
    },
    columnStyles: {
      0: { cellWidth: 9, halign: 'center', fontStyle: 'bold', textColor: BLUE },
      1: { cellWidth: 42, fontStyle: 'bold' },
      2: { cellWidth: 26, halign: 'center', textColor: SLATE_MID },
      3: { cellWidth: 105 },
    },
    alternateRowStyles: { fillColor: SURFACE },
  });

  // =========================================================================
  // PAGE 3 — FINANCIAL OVERVIEW, PROVINCES, TECHNOLOGY STACK & CLIENTS
  // =========================================================================
  doc.addPage();
  pages.set('overview', doc.getNumberOfPages());
  drawPageHeader(
    lang === 'en' ? 'Financial & Technical Overview' : 'Resumo Financeiro e Técnico'
  );

  y = 20;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16.5);
  doc.setTextColor(...INK);
  doc.text(
    safePdfText(
      lang === 'en'
        ? 'Financial Track Record & Capabilities'
        : 'Histórico Financeiro e Capacidade Técnica'
    ),
    marginX,
    y
  );
  y += 5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(...SLATE_MID);
  doc.text(
    safePdfText(
      lang === 'en'
        ? 'Official contract register summary (2010-2026) · All monetary values shown in full numeric Meticais (MT).'
        : 'Resumo do registo oficial de obras (2010-2026) · Todos os valores apresentados em Meticais (MT) por extenso numérico.'
    ),
    marginX,
    y
  );
  y += 7;

  doc.setFillColor(...SURFACE);
  doc.setDrawColor(...BORDER);
  doc.roundedRect(marginX, y, contentW, 20, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.2);
  doc.setTextColor(...SLATE_MID);
  doc.text(
    safePdfText(
      lang === 'en'
        ? 'DELIVERY STATUS SPLIT (TOTAL CONTRACT VALUE)'
        : 'EXECUÇÃO DE CONTRATOS (VALOR TOTAL)'
    ),
    marginX + 3.5,
    y + 5.2
  );

  const barX = marginX + 3.5;
  const barW = contentW - 7;
  const compW = totalMt > 0 ? (completedMt / totalMt) * barW : barW;
  doc.setFillColor(...DARK_NAVY);
  doc.roundedRect(barX, y + 7.5, compW, 4.2, 1, 1, 'F');
  doc.setFillColor(...BLUE);
  doc.roundedRect(barX + compW + 0.6, y + 7.5, Math.max(barW - compW - 0.6, 2), 4.2, 1, 1, 'F');

  doc.setFillColor(...DARK_NAVY);
  doc.circle(barX + 1.5, y + 15.6, 1.3, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.4);
  doc.setTextColor(...INK);
  doc.text(
    safePdfText(
      `${lang === 'en' ? 'Completed' : 'Concluídas'}: ${fmtMzn(completedMt, lang)} (${completedProjects.length} · ${fmtPct(completedMt, totalMt)})`
    ),
    barX + 4.2,
    y + 16.5
  );

  doc.setFillColor(...BLUE);
  doc.circle(barX + barW * 0.56, y + 15.6, 1.3, 'F');
  doc.text(
    safePdfText(
      `${lang === 'en' ? 'In Progress' : 'Em Curso'}: ${fmtMzn(ongoingMt, lang)} (${ongoingProjects.length} · ${fmtPct(ongoingMt, totalMt)})`
    ),
    barX + barW * 0.56 + 3,
    y + 16.5
  );

  y += 26;

  const sectorStats = INDUSTRIES.map((ind) => {
    const items = projects.filter((p) => p.industry === ind.id);
    return {
      id: ind.id,
      label: ind.shortLabel[lang],
      count: items.length,
      totalMt: items.reduce((s, p) => s + (p.contractValueMt ?? 0), 0),
    };
  }).sort((a, b) => b.totalMt - a.totalMt);

  const provMap = new Map<string, { province: string; count: number; totalMt: number }>();
  for (const p of projects) {
    if (!p.province || p.province === 'Nationwide') continue;
    const cur = provMap.get(p.province) ?? { province: p.province, count: 0, totalMt: 0 };
    cur.count += 1;
    cur.totalMt += p.contractValueMt ?? 0;
    provMap.set(p.province, cur);
  }
  const provStats = Array.from(provMap.values()).sort((a, b) => b.totalMt - a.totalMt);

  const colGap = 7;
  const halfW = (contentW - colGap) / 2;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...INK);
  doc.text(safePdfText(lang === 'en' ? 'Value by Discipline' : 'Valor por Disciplina'), marginX, y);
  doc.text(
    safePdfText(lang === 'en' ? 'Provincial Footprint' : 'Distribuição Provincial'),
    marginX + halfW + colGap,
    y
  );
  y += 4;

  const maxSecMt = Math.max(...sectorStats.map((s) => s.totalMt), 1);
  sectorStats.forEach((s, i) => {
    const ry = y + i * 9.8;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(...INK);
    doc.text(safePdfText(`${s.label} (${s.count})`), marginX, ry + 2.8);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(...SLATE_DARK);
    doc.text(
      safePdfText(`${fmtMzn(s.totalMt, lang)} · ${fmtPct(s.totalMt, totalMt)}`),
      marginX + halfW,
      ry + 2.8,
      { align: 'right' }
    );
    doc.setFillColor(235, 240, 246);
    doc.roundedRect(marginX, ry + 4.2, halfW, 2.5, 0.8, 0.8, 'F');
    doc.setFillColor(...(i === 0 ? BLUE : i < 3 ? DARK_NAVY : ([100, 116, 139] as RGB)));
    doc.roundedRect(
      marginX,
      ry + 4.2,
      Math.max((s.totalMt / maxSecMt) * halfW, 2),
      2.5,
      0.8,
      0.8,
      'F'
    );
  });

  const maxProvMt = Math.max(...provStats.map((s) => s.totalMt), 1);
  provStats.forEach((pr, i) => {
    const rx = marginX + halfW + colGap;
    const ry = y + i * 9.8;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(...INK);
    doc.text(safePdfText(`${pr.province} (${pr.count})`), rx, ry + 2.8);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(...SLATE_DARK);
    doc.text(
      safePdfText(`${fmtMzn(pr.totalMt, lang)} · ${fmtPct(pr.totalMt, totalMt)}`),
      rx + halfW,
      ry + 2.8,
      { align: 'right' }
    );
    doc.setFillColor(235, 240, 246);
    doc.roundedRect(rx, ry + 4.2, halfW, 2.5, 0.8, 0.8, 'F');
    doc.setFillColor(...(i === 0 ? BLUE : i < 3 ? DARK_NAVY : ([100, 116, 139] as RGB)));
    doc.roundedRect(
      rx,
      ry + 4.2,
      Math.max((pr.totalMt / maxProvMt) * halfW, 2),
      2.5,
      0.8,
      0.8,
      'F'
    );
  });

  y += Math.max(sectorStats.length, provStats.length) * 9.8 + 7;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...INK);
  doc.text(
    safePdfText(
      lang === 'en'
        ? 'Applied Construction Technology Stack (by Discipline Group)'
        : 'Tecnologias Construtivas Aplicadas (por Grupo Técnico)'
    ),
    marginX,
    y
  );
  y += 3;

  const techGroups = new Map<string, string[]>();
  for (const tech of TECH_STACKS) {
    const g = tech.group[lang];
    const count = projects.filter((p) => p.techStack.includes(tech.id)).length;
    const arr = techGroups.get(g) ?? [];
    arr.push(`${tech.label[lang]} (${count})`);
    techGroups.set(g, arr);
  }

  autoTable(doc, {
    startY: y,
    margin: { left: marginX, right: marginX },
    tableWidth: contentW,
    head: [
      [
        lang === 'en' ? 'Technical Group' : 'Grupo Técnico',
        lang === 'en'
          ? 'Applied Technologies & Record Count'
          : 'Tecnologias Aplicadas e N.º de Obras',
      ],
    ],
    body: Array.from(techGroups.entries()).map(([group, list]) => [
      safePdfText(group),
      safePdfText(list.join('  ·  ')),
    ]),
    styles: {
      font: 'helvetica',
      fontSize: 7.1,
      cellPadding: 2,
      textColor: INK,
      lineColor: BORDER,
      lineWidth: 0.14,
    },
    headStyles: {
      fillColor: BLUE,
      textColor: WHITE,
      fontStyle: 'bold',
      fontSize: 7,
    },
    columnStyles: {
      0: { cellWidth: 38, fontStyle: 'bold' },
      1: { cellWidth: 144 },
    },
    alternateRowStyles: { fillColor: SURFACE },
  });

  y =
    ((doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? y + 40) +
    7;

  const clientMap = new Map<string, { name: string; count: number; totalMt: number }>();
  for (const p of projects) {
    const key = p.client.en;
    const cur = clientMap.get(key) ?? { name: p.client[lang], count: 0, totalMt: 0 };
    cur.name = p.client[lang];
    cur.count += 1;
    cur.totalMt += p.contractValueMt ?? 0;
    clientMap.set(key, cur);
  }
  const topClients = Array.from(clientMap.values())
    .sort((a, b) => b.totalMt - a.totalMt)
    .slice(0, 8);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...INK);
  doc.text(
    safePdfText(
      lang === 'en'
        ? 'Top Institutional Clients & Development Partners'
        : 'Principais Clientes Institucionais e Parceiros'
    ),
    marginX,
    y
  );
  y += 3;

  autoTable(doc, {
    startY: y,
    margin: { left: marginX, right: marginX },
    tableWidth: contentW,
    head: [
      [
        '#',
        lang === 'en' ? 'Client / Institution' : 'Cliente / Instituição',
        lang === 'en' ? 'Awards' : 'Obras',
        lang === 'en' ? 'Combined Value (MT)' : 'Valor Total (MT)',
        '%',
      ],
    ],
    body: topClients.map((c, idx) => [
      String(idx + 1),
      safePdfText(c.name),
      String(c.count),
      fmtMzn(c.totalMt, lang),
      fmtPct(c.totalMt, totalMt),
    ]),
    styles: {
      font: 'helvetica',
      fontSize: 7.1,
      cellPadding: 1.9,
      textColor: INK,
      lineColor: BORDER,
      lineWidth: 0.14,
    },
    headStyles: {
      fillColor: DARK_NAVY,
      textColor: WHITE,
      fontStyle: 'bold',
      fontSize: 7,
    },
    columnStyles: {
      0: { cellWidth: 9, halign: 'center' },
      2: { cellWidth: 18, halign: 'center' },
      3: { cellWidth: 38, halign: 'right' },
      4: { cellWidth: 16, halign: 'right' },
    },
    alternateRowStyles: { fillColor: SURFACE },
  });

  // =========================================================================
  // DISCIPLINE CHAPTERS (01–06)
  // =========================================================================
  INDUSTRIES.forEach((industry, discIdx) => {
    const discProjects = projects
      .filter((p) => p.industry === industry.id)
      .sort((a, b) => b.year - a.year || (b.contractValueMt ?? -1) - (a.contractValueMt ?? -1));

    const discTotalMt = discProjects.reduce((s, p) => s + (p.contractValueMt ?? 0), 0);
    const discCompleted = discProjects.filter((p) => p.status === 'completed').length;
    const discOngoing = discProjects.filter((p) => p.status === 'in-progress').length;
    const discProvinces = Array.from(
      new Set(discProjects.map((p) => p.province).filter((pr) => pr && pr !== 'Nationwide'))
    );

    doc.addPage();
    pages.set(`disc-${industry.id}`, doc.getNumberOfPages());

    const discNum = String(discIdx + 1).padStart(2, '0');
    drawPageHeader(
      lang === 'en'
        ? `Discipline ${discNum} · ${industry.label.en}`
        : `Disciplina ${discNum} · ${industry.label.pt}`
    );

    let cy = 21;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...BLUE);
    doc.text(
      safePdfText(lang === 'en' ? `DISCIPLINE ${discNum} OF 06` : `DISCIPLINA ${discNum} DE 06`),
      marginX,
      cy
    );
    cy += 6.5;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(19);
    doc.setTextColor(...INK);
    doc.text(safePdfText(industry.label[lang]), marginX, cy);
    cy += 5.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...SLATE_MID);
    const descLines = doc.splitTextToSize(
      safePdfText(DISCIPLINE_DESCRIPTIONS[industry.id][lang]),
      contentW
    );
    doc.text(descLines, marginX, cy);
    cy += descLines.length * 4 + 4;

    const dkW = (contentW - 9) / 4;
    const dkH = 16;
    const dkData = [
      {
        lbl: lang === 'en' ? 'CONTRACTS' : 'CONTRATOS',
        val: `${discProjects.length} (${discCompleted}/${discOngoing})`,
        sub: lang === 'en' ? 'Done / Active' : 'Concl. / Em curso',
        hi: false,
      },
      {
        lbl: lang === 'en' ? 'DISCIPLINE VALUE' : 'VALOR TOTAL',
        val: fmtMzn(discTotalMt, lang),
        sub: `${fmtPct(discTotalMt, totalMt)} ${lang === 'en' ? 'of portfolio' : 'do portfólio'}`,
        hi: true,
      },
      {
        lbl: lang === 'en' ? 'PROVINCES' : 'PROVÍNCIAS',
        val: `${discProvinces.length || 1}`,
        sub: discProvinces.slice(0, 3).join(', ') || (lang === 'en' ? 'Nationwide' : 'Nacional'),
        hi: false,
      },
      {
        lbl: lang === 'en' ? 'TIME SPAN' : 'PERÍODO',
        val:
          discProjects.length > 0
            ? `${Math.min(...discProjects.map((p) => p.year))}-${Math.max(...discProjects.map((p) => p.year))}`
            : '-',
        sub: lang === 'en' ? 'Documented years' : 'Anos documentados',
        hi: false,
      },
    ];

    dkData.forEach((dk, idx) => {
      const x = marginX + idx * (dkW + 3);
      doc.setFillColor(...(dk.hi ? BLUE_SOFT : SURFACE));
      doc.setDrawColor(...(dk.hi ? BLUE_BORDER : BORDER));
      doc.setLineWidth(0.22);
      doc.roundedRect(x, cy, dkW, dkH, 1.8, 1.8, 'FD');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(5.8);
      doc.setTextColor(...(dk.hi ? BLUE : SLATE_MUTED));
      doc.text(safePdfText(dk.lbl), x + 2.8, cy + 4.4);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(dk.val.length > 14 ? 7.8 : 9.1);
      doc.setTextColor(...INK);
      doc.text(safePdfText(dk.val), x + 2.8, cy + 9.6);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.2);
      doc.setTextColor(...SLATE_DARK);
      const subText = doc.splitTextToSize(safePdfText(dk.sub), dkW - 5)[0] ?? '';
      doc.text(subText, x + 2.8, cy + 13.4);
    });

    cy += dkH + 5;

    const photo = getDisciplinePhotoLocalized(industry.id, discProjects, lang, images);
    if (photo) {
      const plateH = 52;
      drawImageFrame(doc, photo.img, marginX, cy, contentW, plateH);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.8);
      doc.setTextColor(...SLATE_MUTED);
      doc.text(photo.caption, pageW / 2, cy + plateH + 3.8, { align: 'center' });
      cy += plateH + 8;
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...INK);
    doc.text(
      safePdfText(
        lang === 'en'
          ? `Documented Projects in ${industry.label.en} (${discProjects.length})`
          : `Obras Documentadas em ${industry.label.pt} (${discProjects.length})`
      ),
      marginX,
      cy
    );
    cy += 3.8;

    discProjects.forEach((p) => {
      const cardPadX = 3.8;
      const innerW = contentW - cardPadX * 2;
      const titleStr = safePdfText(p.title[lang]);
      const summaryStr = safePdfText(p.summary[lang]);
      const clientStr = safePdfText(p.client[lang]);
      const funderStr = p.funder ? safePdfText(p.funder[lang]) : '';
      const locStr = safePdfText(
        `${p.location[lang]}${p.province && p.province !== 'Nationwide' ? ` (${p.province})` : ''}`
      );
      const supStr = p.supervision ? safePdfText(p.supervision[lang]) : '';
      const techStr = safePdfText(p.techStack.map((id) => TECH_MAP[id].label[lang]).join(' · '));
      const delivs = p.deliverables[lang].slice(0, 3).map((d) => safePdfText(`- ${d}`));
      const valStr = fmtMzn(p.contractValueMt, lang, p.contractValueLabel);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.7);
      const pTitleLines = doc.splitTextToSize(titleStr, innerW - 38);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.2);
      const pSumLines = doc.splitTextToSize(summaryStr, innerW).slice(0, 3);

      const metaRows = 1 + (funderStr || supStr ? 1 : 0);

      doc.setFontSize(6.9);
      const delivLinesCount = delivs.reduce(
        (acc, d) => acc + doc.splitTextToSize(d, innerW - 2).length,
        0
      );
      const techLines = doc
        .splitTextToSize(`${lang === 'en' ? 'Technologies:' : 'Tecnologias:'} ${techStr}`, innerW)
        .slice(0, 2);

      const estCardH =
        6.5 +
        pTitleLines.length * 3.8 +
        1.5 +
        metaRows * 3.6 +
        1.6 +
        pSumLines.length * 3.2 +
        (delivLinesCount > 0 ? 1.8 + delivLinesCount * 3.05 : 0) +
        1.8 +
        techLines.length * 3.0 +
        4.2;

      if (cy + estCardH > bottomLimit) {
        doc.addPage();
        drawPageHeader(
          lang === 'en'
            ? `Discipline ${discNum} · ${industry.label.en} (cont.)`
            : `Disciplina ${discNum} · ${industry.label.pt} (cont.)`
        );
        cy = 18;
      }

      doc.setFillColor(...WHITE);
      doc.setDrawColor(...BORDER);
      doc.setLineWidth(0.24);
      doc.roundedRect(marginX, cy, contentW, estCardH, 1.8, 1.8, 'FD');

      doc.setFillColor(...(p.status === 'in-progress' ? BLUE : ([203, 213, 225] as RGB)));
      doc.rect(marginX, cy + 1.5, 1.3, estCardH - 3, 'F');

      let py = cy + 4.8;
      const codePeriodStr = safePdfText(`${p.code}  ·  ${p.period[lang]}`);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.1);
      doc.setTextColor(...BLUE);
      doc.text(codePeriodStr, marginX + cardPadX + 1.2, py);
      const codePeriodW = doc.getTextWidth(codePeriodStr);

      const statusBadge = safePdfText(statusText(p.status, lang).toUpperCase());
      doc.setFontSize(5.9);
      const badgeW = doc.getTextWidth(statusBadge) + 4.2;
      const badgeX = marginX + cardPadX + 1.2 + codePeriodW + 3.5;
      doc.setFillColor(...(p.status === 'in-progress' ? BLUE_SOFT : SURFACE));
      doc.setDrawColor(...(p.status === 'in-progress' ? BLUE_BORDER : BORDER));
      doc.roundedRect(badgeX, py - 2.9, badgeW, 3.8, 0.9, 0.9, 'FD');
      doc.setTextColor(...(p.status === 'in-progress' ? BLUE : SLATE_DARK));
      doc.text(statusBadge, badgeX + 2.1, py - 0.1);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.2);
      doc.setTextColor(...INK);
      doc.text(valStr, marginX + contentW - cardPadX, py, { align: 'right' });

      py += 4.8;

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.7);
      doc.setTextColor(...INK);
      doc.text(pTitleLines, marginX + cardPadX + 1.2, py);
      py += pTitleLines.length * 3.8 + 0.6;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.85);
      doc.setTextColor(...SLATE_MID);
      const leftColW = contentW * 0.52 - cardPadX;
      const rightColX = marginX + contentW * 0.55;
      const rightColW = contentW * 0.45 - cardPadX;

      const clientDisp = doc.splitTextToSize(
        safePdfText(`${lang === 'en' ? 'Client:' : 'Cliente:'} ${clientStr}`),
        leftColW
      )[0];
      const locDisp = doc.splitTextToSize(
        safePdfText(`${lang === 'en' ? 'Location:' : 'Local:'} ${locStr}`),
        rightColW
      )[0];
      doc.text(clientDisp ?? '', marginX + cardPadX + 1.2, py);
      doc.text(locDisp ?? '', rightColX, py);
      py += 3.6;

      if (funderStr || supStr) {
        if (funderStr) {
          const funderDisp = doc.splitTextToSize(
            safePdfText(`${lang === 'en' ? 'Funder:' : 'Financiador:'} ${funderStr}`),
            leftColW
          )[0];
          doc.text(funderDisp ?? '', marginX + cardPadX + 1.2, py);
        }
        if (supStr) {
          const supDisp = doc.splitTextToSize(
            safePdfText(`${lang === 'en' ? 'Supervision:' : 'Fiscalização:'} ${supStr}`),
            funderStr ? rightColW : innerW
          )[0];
          doc.text(supDisp ?? '', funderStr ? rightColX : marginX + cardPadX + 1.2, py);
        }
        py += 3.6;
      }

      doc.setDrawColor(238, 242, 247);
      doc.setLineWidth(0.15);
      doc.line(marginX + cardPadX + 1.2, py - 1.5, marginX + contentW - cardPadX, py - 1.5);
      py += 1.4;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.2);
      doc.setTextColor(...SLATE_DARK);
      doc.text(pSumLines, marginX + cardPadX + 1.2, py);
      py += pSumLines.length * 3.2 + 1.2;

      if (delivs.length > 0) {
        doc.setFontSize(6.85);
        doc.setTextColor(...SLATE_MID);
        delivs.forEach((d) => {
          const dLines = doc.splitTextToSize(d, innerW - 2);
          doc.text(dLines, marginX + cardPadX + 1.8, py);
          py += dLines.length * 3.05;
        });
        py += 1;
      }

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.6);
      doc.setTextColor(...SLATE_MUTED);
      doc.text(techLines, marginX + cardPadX + 1.2, py + 0.5);

      cy += estCardH + 3.6;
    });
  });

  // =========================================================================
  // ENVIRONMENTAL PRACTICE & COMMUNITY DEVELOPMENT (PEC)
  // =========================================================================
  doc.addPage();
  pages.set('cross', doc.getNumberOfPages());
  drawPageHeader(
    lang === 'en'
      ? 'Environmental & Community Practice'
      : 'Actuação Ambiental e Comunitária (PEC)'
  );

  y = 21;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16.5);
  doc.setTextColor(...INK);
  doc.text(
    safePdfText(
      lang === 'en'
        ? 'Environmental Research & Community (PEC)'
        : 'Estudos Ambientais e Desenvolvimento Comunitário'
    ),
    marginX,
    y
  );
  y += 5.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.4);
  doc.setTextColor(...SLATE_MID);
  const crossIntro = doc.splitTextToSize(
    safePdfText(
      lang === 'en'
        ? 'Every SGEC infrastructure project integrates environmental pollution-control safeguards, safe bio-waste management, and culturally respectful Community Participation & Education (PEC).'
        : 'Cada obra executada pela SGEC integra parâmetros de controlo de poluição ambiental, gestão segura de resíduos hospitalares e Participação e Educação Comunitária (PEC).'
    ),
    contentW
  );
  doc.text(crossIntro, marginX, y);
  y += crossIntro.length * 4 + 5;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...BLUE);
  doc.text(
    safePdfText(lang === 'en' ? 'Environmental Research & Studies' : 'Pesquisas e Estudos Ambientais'),
    marginX,
    y
  );
  y += 4;

  ENVIRONMENTAL_STUDIES.forEach((es) => {
    const thumbW = 36;
    const thumbH = 21;
    const cardH = 24.5;
    if (y + cardH > bottomLimit) {
      doc.addPage();
      drawPageHeader(
        lang === 'en'
          ? 'Environmental & Community Practice (cont.)'
          : 'Actuação Ambiental e Comunitária (cont.)'
      );
      y = 18;
    }

    doc.setFillColor(...SURFACE);
    doc.setDrawColor(...BORDER);
    doc.roundedRect(marginX, y, contentW, cardH, 1.8, 1.8, 'FD');

    const img = images.get(es.image);
    if (img) {
      drawImageFrame(doc, img, marginX + 2, y + 1.75, thumbW, thumbH);
    }

    const tx = marginX + (img ? thumbW + 5.5 : 4);
    const tw = contentW - (img ? thumbW + 8.5 : 8);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...INK);
    doc.text(safePdfText(`${es.number}. ${es.title[lang]}`), tx, y + 6);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.setTextColor(...BLUE);
    doc.text(safePdfText(es.focus[lang]), tx, y + 9.8);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.9);
    doc.setTextColor(...SLATE_DARK);
    const sLines = doc.splitTextToSize(safePdfText(es.summary[lang]), tw).slice(0, 3);
    doc.text(sLines, tx, y + 13.8);

    y += cardH + 2.4;
  });

  y += 3.5;
  if (y + 20 > bottomLimit) {
    doc.addPage();
    drawPageHeader(
      lang === 'en' ? 'Community Development & PEC' : 'Desenvolvimento Comunitário e PEC'
    );
    y = 20;
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...BLUE);
  doc.text(
    safePdfText(
      lang === 'en'
        ? 'Community Development & Participation (PEC)'
        : 'Desenvolvimento Comunitário e Participação (PEC)'
    ),
    marginX,
    y
  );
  y += 3.6;

  COMMUNITY_PILLARS.forEach((cp) => {
    const thumbW = 36;
    const thumbH = 21;
    const cardH = 24.5;
    if (y + cardH > bottomLimit) {
      doc.addPage();
      drawPageHeader(
        lang === 'en'
          ? 'Community Development & PEC (cont.)'
          : 'Desenvolvimento Comunitário e PEC (cont.)'
      );
      y = 18;
    }

    doc.setFillColor(...SURFACE);
    doc.setDrawColor(...BORDER);
    doc.roundedRect(marginX, y, contentW, cardH, 1.8, 1.8, 'FD');

    const img = images.get(cp.image);
    if (img) {
      drawImageFrame(doc, img, marginX + 2, y + 1.75, thumbW, thumbH);
    }

    const tx = marginX + (img ? thumbW + 5.5 : 4);
    const tw = contentW - (img ? thumbW + 8.5 : 8);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...INK);
    doc.text(safePdfText(`${cp.number}. ${cp.title[lang]}`), tx, y + 6);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.setTextColor(...BLUE);
    doc.text(safePdfText(cp.focus[lang]), tx, y + 9.8);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.9);
    doc.setTextColor(...SLATE_DARK);
    const sLines = doc.splitTextToSize(safePdfText(cp.summary[lang]), tw).slice(0, 3);
    doc.text(sLines, tx, y + 13.8);

    y += cardH + 2.4;
  });

  // =========================================================================
  // MASTER OFFICIAL CONTRACT REGISTER
  // =========================================================================
  doc.addPage();
  pages.set('register', doc.getNumberOfPages());
  drawPageHeader(
    lang === 'en' ? 'Master Official Contract Register' : 'Registo Oficial Completo de Obras'
  );

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(...INK);
  doc.text(
    safePdfText(
      lang === 'en'
        ? 'Master Contract Register (by Discipline)'
        : 'Registo Oficial de Contratos (por Disciplina)'
    ),
    marginX,
    20.5
  );
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.8);
  doc.setTextColor(...SLATE_MUTED);
  doc.text(
    safePdfText(
      lang === 'en'
        ? `Complete index of all ${projects.length} documented records · Total priced value: ${fmtMzn(totalMt, lang)}`
        : `Índice completo dos ${projects.length} registos oficiais · Valor total com preço: ${fmtMzn(totalMt, lang)}`
    ),
    marginX,
    25
  );

  const indOrder = new Map(INDUSTRIES.map((ind, idx) => [ind.id, idx]));
  const masterRows = [...projects].sort((a, b) => {
    const oa = indOrder.get(a.industry) ?? 99;
    const ob = indOrder.get(b.industry) ?? 99;
    if (oa !== ob) return oa - ob;
    return b.year - a.year || (b.contractValueMt ?? -1) - (a.contractValueMt ?? -1);
  });

  autoTable(doc, {
    startY: 28,
    margin: { left: marginX, right: marginX, top: 16, bottom: 16 },
    head: [
      [
        lang === 'en' ? 'Code' : 'Ref.',
        lang === 'en' ? 'Discipline' : 'Disciplina',
        lang === 'en' ? 'Year' : 'Ano',
        lang === 'en' ? 'Project Description' : 'Descrição da Obra',
        lang === 'en' ? 'Province' : 'Província',
        lang === 'en' ? 'Value (MT)' : 'Valor (MT)',
        lang === 'en' ? 'Status' : 'Estado',
      ],
    ],
    body: masterRows.map((p) => [
      p.code,
      safePdfText(INDUSTRY_MAP[p.industry].shortLabel[lang]),
      String(p.year),
      safePdfText(p.title[lang]),
      safePdfText(p.province === 'Nationwide' && lang === 'pt' ? 'Nacional' : p.province),
      fmtMzn(p.contractValueMt, lang, p.contractValueLabel),
      statusText(p.status, lang),
    ]),
    styles: {
      font: 'helvetica',
      fontSize: 6.15,
      cellPadding: 1.35,
      valign: 'top',
      textColor: INK,
      lineColor: BORDER,
      lineWidth: 0.13,
      overflow: 'linebreak',
    },
    headStyles: {
      fillColor: DARK_NAVY,
      textColor: WHITE,
      fontStyle: 'bold',
      fontSize: 6.4,
      cellPadding: 1.8,
    },
    columnStyles: {
      0: { cellWidth: 20, fontStyle: 'bold', textColor: BLUE },
      1: { cellWidth: 22 },
      2: { cellWidth: 8.5, halign: 'center' },
      3: { cellWidth: 68.5 },
      4: { cellWidth: 19 },
      5: { cellWidth: 26, halign: 'right' },
      6: { cellWidth: 18, halign: 'center' },
    },
    alternateRowStyles: { fillColor: SURFACE },
    showHead: 'everyPage',
  });

  // =========================================================================
  // CLOSING CONTACT PAGE
  // =========================================================================
  doc.addPage();
  pages.set('contact', doc.getNumberOfPages());
  drawTopAccent(4.5);

  y = 48;
  if (logoImg) {
    drawImageContain(doc, logoImg, pageW / 2 - 18, y, 36, 36);
    y += 46;
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(...INK);
  doc.text('SGEC, Lda', pageW / 2, y, { align: 'center' });
  y += 6.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(...SLATE_DARK);
  doc.text(
    safePdfText('Sociedade de Gestão de Empreendimentos e Consultoria, Lda'),
    pageW / 2,
    y,
    { align: 'center' }
  );
  y += 6;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...BLUE);
  doc.text(
    safePdfText(
      lang === 'en'
        ? 'Alvará Nº 154/OP1/030Z/2024 · 7th Class Contractor · Categories I, III, V, VI'
        : 'Alvará Nº 154/OP1/030Z/2024 · Alvará de 7ª Classe · Categorias I, III, V e VI'
    ),
    pageW / 2,
    y,
    { align: 'center' }
  );
  y += 16;

  const boxW = 148;
  const boxX = (pageW - boxW) / 2;
  doc.setFillColor(...SURFACE);
  doc.setDrawColor(...BORDER);
  doc.setLineWidth(0.3);
  doc.roundedRect(boxX, y, boxW, 70, 3, 3, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(...BLUE);
  doc.text(
    safePdfText(
      lang === 'en' ? 'HEADQUARTERS & TENDER INQUIRIES' : 'SEDE OFICIAL E CONCURSOS'
    ),
    boxX + 10,
    y + 11
  );

  const contactRows: [string, string][] = [
    [
      lang === 'en' ? 'Address' : 'Endereço',
      `${OFFICE_PROFILE.streetAddress}, ${OFFICE_PROFILE.city[lang]}`,
    ],
    [lang === 'en' ? 'Email' : 'Email', OFFICE_PROFILE.email],
    [
      lang === 'en' ? 'Telephone' : 'Telefones',
      `${OFFICE_PROFILE.phones[0].label}  /  ${OFFICE_PROFILE.phones[1].label}`,
    ],
    [lang === 'en' ? 'Working Hours' : 'Horário', OFFICE_PROFILE.hours[lang]],
    [
      lang === 'en' ? 'Coverage' : 'Cobertura',
      lang === 'en' ? 'All Provinces of Mozambique' : 'Todo o Território de Moçambique',
    ],
    [
      lang === 'en' ? 'Online Portfolio' : 'Portfólio Online',
      'https://unicodesrealm.github.io/SGEC-Site/',
    ],
  ];

  contactRows.forEach(([k, v], i) => {
    const ry = y + 21 + i * 7.8;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(...SLATE_MUTED);
    doc.text(safePdfText(k), boxX + 10, ry);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.1);
    doc.setTextColor(...(k.includes('Online') || k === 'Email' ? BLUE : INK));
    doc.text(safePdfText(v), boxX + 44, ry);
  });

  y += 90;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(...SLATE_MUTED);
  const closingLines = doc.splitTextToSize(
    safePdfText(
      lang === 'en'
        ? "Thank you for reviewing SGEC, Lda's discipline-organized corporate portfolio. Full contract certificates, bills of quantities, and technical proposals are available upon formal request."
        : 'Agradecemos a consulta ao portfólio corporativo por disciplinas da SGEC, Lda. Certificados de obra, mapas de quantidades e propostas técnicas estão disponíveis mediante pedido formal.'
    ),
    144
  );
  doc.text(closingLines, pageW / 2, y, { align: 'center' });

  const totalPages = doc.getNumberOfPages();
  for (let i = 2; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.2);
    doc.line(marginX, pageH - 11.5, pageW - marginX, pageH - 11.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(...SLATE_MUTED);
    doc.text(
      safePdfText(`SGEC, Lda · ${OFFICE_PROFILE.streetAddress}, Maputo · ${OFFICE_PROFILE.email}`),
      marginX,
      pageH - 7.3
    );
    doc.text(
      safePdfText(`${lang === 'en' ? 'Page' : 'Página'} ${i} / ${totalPages}`),
      pageW - marginX,
      pageH - 7.3,
      { align: 'right' }
    );
  }

  return { doc, pages };
}

/**
 * Two-pass build producing an exact-TOC, Acrobat-compatible 18-page A4 portfolio PDF.
 */
export function buildFullPortfolioPdf(
  JsPDFCtor: typeof JsPDFClass,
  autoTable: AutoTableFn,
  lang: Language,
  images: Map<string, PdfImageAsset>
): JsPDFClass {
  const pass1 = renderPortfolioPass(JsPDFCtor, autoTable, lang, images);
  const pass2 = renderPortfolioPass(JsPDFCtor, autoTable, lang, images, pass1.pages);
  return pass2.doc;
}
