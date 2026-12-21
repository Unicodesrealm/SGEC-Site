import type { IndustryId, Language, Project } from '../types';
import { ASSET_LOGO, INDUSTRY_MAP, OFFICE_PROFILE } from '../data/sgecData';
import { formatMzn, statusLabel, t } from '../i18n';
import { withBase } from './paths';
import { safePdfText, triggerPdfBlobDownload } from './pdfHelpers';

export interface ExportCredentialsOptions {
  lang: Language;
  projects: Project[];
  totalPoolCount: number;
  filterSummary?: string;
}

async function loadLogoDataUrl(): Promise<string | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    const timer = window.setTimeout(() => resolve(null), 2500);
    img.onload = () => {
      window.clearTimeout(timer);
      try {
        const size = 360;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, size, size);
        ctx.drawImage(img, 0, 0, size, size);
        resolve(canvas.toDataURL('image/jpeg', 0.92));
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => {
      window.clearTimeout(timer);
      resolve(null);
    };
    img.src = withBase(ASSET_LOGO);
  });
}

function fmtPct(part: number, total: number): string {
  if (total <= 0) return '0.0%';
  return `${((part / total) * 100).toFixed(1)}%`;
}

export async function exportCredentialsPdf({
  lang,
  projects,
  totalPoolCount,
  filterSummary,
}: ExportCredentialsOptions): Promise<void> {
  const [{ jsPDF }, autoTableModule, logoDataUrl] = await Promise.all([
    import('jspdf'),
    import('jspdf-autotable'),
    loadLogoDataUrl(),
  ]);

  const autoTable = autoTableModule.default ?? autoTableModule.autoTable;
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageW = doc.internal.pageSize.getWidth(); // 210
  const pageH = doc.internal.pageSize.getHeight(); // 297
  const marginX = 14;
  const contentW = pageW - marginX * 2;

  const BLUE: [number, number, number] = [0, 113, 227];
  const INK: [number, number, number] = [17, 19, 24];
  const SLATE_DARK: [number, number, number] = [51, 65, 85];
  const SLATE_MUTED: [number, number, number] = [100, 116, 139];
  const SURFACE: [number, number, number] = [248, 250, 252];
  const BORDER: [number, number, number] = [226, 232, 240];
  const BLUE_SOFT: [number, number, number] = [238, 244, 252];
  const BLUE_BORDER: [number, number, number] = [191, 219, 254];

  const isFiltered = projects.length < totalPoolCount;
  const todayStr = new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'pt-PT', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date());

  // Compute summary metrics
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
    projects.map((p) => p.province).filter((prov) => prov && prov !== 'Nationwide')
  );

  // Sector breakdown
  const sectorMap = new Map<IndustryId, { id: IndustryId; count: number; totalMt: number }>();
  for (const p of projects) {
    const entry = sectorMap.get(p.industry) ?? { id: p.industry, count: 0, totalMt: 0 };
    entry.count += 1;
    entry.totalMt += p.contractValueMt ?? 0;
    sectorMap.set(p.industry, entry);
  }
  const sectors = Array.from(sectorMap.values()).sort((a, b) => b.totalMt - a.totalMt);

  // Provincial breakdown
  const provMap = new Map<string, { province: string; count: number; totalMt: number }>();
  for (const p of projects) {
    if (!p.province || p.province === 'Nationwide') continue;
    const entry = provMap.get(p.province) ?? { province: p.province, count: 0, totalMt: 0 };
    entry.count += 1;
    entry.totalMt += p.contractValueMt ?? 0;
    provMap.set(p.province, entry);
  }
  const provinces = Array.from(provMap.values()).sort((a, b) => b.totalMt - a.totalMt);

  // Client breakdown
  const clientMap = new Map<string, { name: string; count: number; totalMt: number }>();
  for (const p of projects) {
    const key = p.client.en;
    const entry = clientMap.get(key) ?? { name: p.client[lang], count: 0, totalMt: 0 };
    entry.name = p.client[lang];
    entry.count += 1;
    entry.totalMt += p.contractValueMt ?? 0;
    clientMap.set(key, entry);
  }
  const topClients = Array.from(clientMap.values())
    .sort((a, b) => b.totalMt - a.totalMt)
    .slice(0, 8);

  // --- PAGE 1 LETTERHEAD ---
  doc.setFillColor(...BLUE);
  doc.rect(0, 0, pageW, 3.5, 'F');

  let cursorY = 12;

  if (logoDataUrl) {
    doc.addImage(logoDataUrl, 'JPEG', marginX, cursorY, 17, 17, 'sgec_logo', 'NONE');
  }

  const brandX = logoDataUrl ? marginX + 21 : marginX;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(...INK);
  doc.text('SGEC, Lda', brandX, cursorY + 6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(...SLATE_DARK);
  doc.text(
    'Sociedade de Gestão de Empreendimentos e Consultoria, Lda',
    brandX,
    cursorY + 10.6
  );

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.6);
  doc.setTextColor(...BLUE);
  doc.text(
    lang === 'en'
      ? 'Alvará Nº 154/OP1/030Z/2024 · 7th Class (Cat. I, III, V, VI)'
      : 'Alvará Nº 154/OP1/030Z/2024 · 7ª Classe (Cat. I, III, V, VI)',
    brandX,
    cursorY + 14.8
  );

  // Right-aligned contact metadata
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...SLATE_MUTED);
  doc.text(OFFICE_PROFILE.streetAddress, pageW - marginX, cursorY + 4.8, { align: 'right' });
  doc.text(t(OFFICE_PROFILE.city, lang), pageW - marginX, cursorY + 8.6, { align: 'right' });
  doc.text(OFFICE_PROFILE.email, pageW - marginX, cursorY + 12.4, { align: 'right' });
  doc.text(
    `${OFFICE_PROFILE.phones[0].label} / ${OFFICE_PROFILE.phones[1].label}`,
    pageW - marginX,
    cursorY + 16.2,
    { align: 'right' }
  );

  cursorY += 23;
  doc.setDrawColor(...BORDER);
  doc.setLineWidth(0.3);
  doc.line(marginX, cursorY, pageW - marginX, cursorY);

  // Document title block
  cursorY += 7;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(...INK);
  doc.text(
    lang === 'en'
      ? 'Project Credentials Summary Sheet'
      : 'Resumo Executivo de Credenciais e Obras',
    marginX,
    cursorY
  );

  cursorY += 5.2;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...SLATE_MUTED);
  const scopeText = safePdfText(
    isFiltered
      ? lang === 'en'
        ? `Filtered selection: ${projects.length} of ${totalPoolCount} official records`
        : `Selecção filtrada: ${projects.length} de ${totalPoolCount} registos oficiais`
      : lang === 'en'
        ? `Complete official register: ${projects.length} documented records (2010-2026)`
        : `Registo oficial completo: ${projects.length} obras documentadas (2010-2026)`
  );

  doc.text(
    safePdfText(`${scopeText}  ·  ${lang === 'en' ? 'Generated' : 'Emitido em'}: ${todayStr}`),
    marginX,
    cursorY
  );

  if (filterSummary) {
    cursorY += 4.3;
    doc.setFontSize(7.6);
    doc.setTextColor(...BLUE);
    const filterLines = doc.splitTextToSize(
      safePdfText(`${lang === 'en' ? 'Active filters:' : 'Filtros activos:'} ${filterSummary}`),
      contentW
    );
    const visibleLines = filterLines.slice(0, 2);
    doc.text(visibleLines, marginX, cursorY);
    cursorY += (visibleLines.length - 1) * 3.4;
  }

  // Executive KPI boxes (4-up)
  cursorY += 7;
  const kpiGap = 3.5;
  const kpiW = (contentW - kpiGap * 3) / 4;
  const kpiH = 19;

  const kpis = [
    {
      label: lang === 'en' ? 'DOCUMENTED VALUE' : 'VALOR DOCUMENTADO',
      value: formatMzn(totalMt, lang),
      sub:
        lang === 'en'
          ? `${priced.length} priced contracts`
          : `${priced.length} contratos com valor`,
      highlight: true,
    },
    {
      label: lang === 'en' ? 'COMPLETED WORKS' : 'OBRAS CONCLUÍDAS',
      value: formatMzn(completedMt, lang),
      sub: `${completedProjects.length} ${lang === 'en' ? 'records' : 'obras'} (${fmtPct(completedMt, totalMt)})`,
      highlight: false,
    },
    {
      label: lang === 'en' ? 'ONGOING CONTRACTS' : 'OBRAS EM CURSO',
      value: formatMzn(ongoingMt, lang),
      sub: `${ongoingProjects.length} ${lang === 'en' ? 'active contracts' : 'em execução'} (${fmtPct(ongoingMt, totalMt)})`,
      highlight: false,
    },
    {
      label: lang === 'en' ? 'OPERATIONAL REACH' : 'COBERTURA PROVINCIAL',
      value: `${provinceSet.size} ${lang === 'en' ? 'Provinces' : 'Províncias'}`,
      sub: lang === 'en' ? 'Active since 2006 · 30 staff' : 'Desde 2006 · 30 técnicos',
      highlight: false,
    },
  ];

  kpis.forEach((kpi, idx) => {
    const x = marginX + idx * (kpiW + kpiGap);
    doc.setFillColor(...(kpi.highlight ? BLUE_SOFT : SURFACE));
    doc.setDrawColor(...(kpi.highlight ? BLUE_BORDER : BORDER));
    doc.setLineWidth(0.25);
    doc.roundedRect(x, cursorY, kpiW, kpiH, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.2);
    doc.setTextColor(...(kpi.highlight ? BLUE : SLATE_MUTED));
    doc.text(safePdfText(kpi.label), x + 3, cursorY + 5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(kpi.value.length > 16 ? 8.3 : 9.6);
    doc.setTextColor(...INK);
    doc.text(safePdfText(kpi.value), x + 3, cursorY + 11);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(...SLATE_DARK);
    doc.text(safePdfText(kpi.sub), x + 3, cursorY + 15.6);
  });

  cursorY += kpiH + 8;

  // Two-column overview tables: Sectors & Provinces
  const halfGap = 6;
  const halfW = (contentW - halfGap) / 2;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.2);
  doc.setTextColor(...INK);
  doc.text(
    lang === 'en' ? 'Value by Engineering Sector' : 'Valor por Sector de Obra',
    marginX,
    cursorY
  );
  doc.text(
    lang === 'en' ? 'Provincial Footprint' : 'Distribuição Provincial',
    marginX + halfW + halfGap,
    cursorY
  );

  const tableStartY = cursorY + 2.5;

  autoTable(doc, {
    startY: tableStartY,
    margin: { left: marginX, right: pageW - (marginX + halfW) },
    tableWidth: halfW,
    head: [
      [
        lang === 'en' ? 'Sector' : 'Sector',
        lang === 'en' ? 'Qty' : 'N.º',
        lang === 'en' ? 'Value (MT)' : 'Valor (MT)',
        '%',
      ],
    ],
    body: sectors.map((s) => [
      safePdfText(t(INDUSTRY_MAP[s.id].shortLabel, lang)),
      String(s.count),
      safePdfText(formatMzn(s.totalMt, lang)),
      fmtPct(s.totalMt, totalMt),
    ]),
    styles: {
      font: 'helvetica',
      fontSize: 7,
      cellPadding: 1.9,
      textColor: INK,
      lineColor: BORDER,
      lineWidth: 0.15,
    },
    headStyles: {
      fillColor: [30, 41, 59],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 6.9,
    },
    columnStyles: {
      1: { halign: 'center', cellWidth: 10 },
      2: { halign: 'right', cellWidth: 28 },
      3: { halign: 'right', cellWidth: 12 },
    },
    alternateRowStyles: { fillColor: SURFACE },
  });
  const afterSectorsY = (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? tableStartY + 35;

  autoTable(doc, {
    startY: tableStartY,
    margin: { left: marginX + halfW + halfGap, right: marginX },
    tableWidth: halfW,
    head: [
      [
        lang === 'en' ? 'Province' : 'Província',
        lang === 'en' ? 'Qty' : 'N.º',
        lang === 'en' ? 'Value (MT)' : 'Valor (MT)',
        '%',
      ],
    ],
    body: provinces.map((pr) => [
      safePdfText(pr.province),
      String(pr.count),
      safePdfText(formatMzn(pr.totalMt, lang)),
      fmtPct(pr.totalMt, totalMt),
    ]),
    styles: {
      font: 'helvetica',
      fontSize: 7,
      cellPadding: 1.9,
      textColor: INK,
      lineColor: BORDER,
      lineWidth: 0.15,
    },
    headStyles: {
      fillColor: BLUE,
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 6.9,
    },
    columnStyles: {
      1: { halign: 'center', cellWidth: 10 },
      2: { halign: 'right', cellWidth: 28 },
      3: { halign: 'right', cellWidth: 12 },
    },
    alternateRowStyles: { fillColor: SURFACE },
  });
  const afterProvsY = (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? tableStartY + 35;

  cursorY = Math.max(afterSectorsY, afterProvsY) + 7.5;

  // Institutional clients summary table
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.2);
  doc.setTextColor(...INK);
  doc.text(
    lang === 'en'
      ? 'Main Public Institutions & Partner Organizations'
      : 'Principais Instituições Públicas e Parceiros',
    marginX,
    cursorY
  );

  autoTable(doc, {
    startY: cursorY + 2.5,
    margin: { left: marginX, right: marginX },
    tableWidth: contentW,
    head: [
      [
        '#',
        lang === 'en' ? 'Client / Institution' : 'Cliente / Instituição',
        lang === 'en' ? 'Contracts' : 'Contratos',
        lang === 'en' ? 'Combined Value (MT)' : 'Valor Acumulado (MT)',
        lang === 'en' ? 'Share' : 'Peso',
      ],
    ],
    body: topClients.map((c, idx) => [
      String(idx + 1),
      safePdfText(c.name),
      String(c.count),
      safePdfText(formatMzn(c.totalMt, lang)),
      fmtPct(c.totalMt, totalMt),
    ]),
    styles: {
      font: 'helvetica',
      fontSize: 7.2,
      cellPadding: 2,
      textColor: INK,
      lineColor: BORDER,
      lineWidth: 0.15,
    },
    headStyles: {
      fillColor: [30, 41, 59],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 7,
    },
    columnStyles: {
      0: { halign: 'center', cellWidth: 9 },
      2: { halign: 'center', cellWidth: 20 },
      3: { halign: 'right', cellWidth: 38 },
      4: { halign: 'right', cellWidth: 16 },
    },
    alternateRowStyles: { fillColor: SURFACE },
  });

  cursorY = ((doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? cursorY + 45) + 8.5;

  // Company capacity note
  if (cursorY < pageH - 42) {
    doc.setFillColor(...SURFACE);
    doc.setDrawColor(...BORDER);
    doc.roundedRect(marginX, cursorY, contentW, 17, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(...INK);
    doc.text(
      lang === 'en' ? 'Institutional Capacity Note' : 'Nota de Capacidade Institucional',
      marginX + 3.5,
      cursorY + 5.3
    );
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(...SLATE_DARK);
    const noteText =
      lang === 'en'
        ? 'Founded in 2006, SGEC, Lda operates nationwide with a multidisciplinary team of 30 technicians across civil engineering, architecture, hydraulics, water & sanitation, electrical systems, environment, and community participation.'
        : 'Fundada em 2006, a SGEC, Lda opera em todo o território nacional com uma equipa de 30 técnicos nas áreas de construção civil, arquitectura, obras hidráulicas, água e saneamento, electricidade, meio ambiente e participação comunitária.';
    doc.text(doc.splitTextToSize(noteText, contentW - 7), marginX + 3.5, cursorY + 9.8);
  }

  // --- PAGE 2+: FULL OFFICIAL CONTRACT REGISTER ---
  doc.addPage();
  doc.setFillColor(...BLUE);
  doc.rect(0, 0, pageW, 2.5, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...INK);
  doc.text(
    lang === 'en' ? 'Official Contract Register' : 'Registo Oficial de Obras e Contratos',
    marginX,
    13
  );
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...SLATE_MUTED);
  doc.text(
    `${projects.length} ${lang === 'en' ? 'records listed · Sorted by year (newest first)' : 'obras listadas · Ordenadas por ano (mais recente primeiro)'}`,
    marginX,
    17.6
  );

  const sortedProjects = [...projects].sort(
    (a, b) => b.year - a.year || (b.contractValueMt ?? -1) - (a.contractValueMt ?? -1)
  );

  autoTable(doc, {
    startY: 21,
    margin: { left: marginX, right: marginX, bottom: 16 },
    head: [
      [
        lang === 'en' ? 'Code' : 'Ref.',
        lang === 'en' ? 'Year' : 'Ano',
        lang === 'en' ? 'Project Description' : 'Descrição da Obra',
        lang === 'en' ? 'Client' : 'Cliente',
        lang === 'en' ? 'Province' : 'Província',
        lang === 'en' ? 'Value (MT)' : 'Valor (MT)',
        lang === 'en' ? 'Status' : 'Estado',
      ],
    ],
    body: sortedProjects.map((p) => [
      p.code,
      String(p.year),
      safePdfText(t(p.title, lang)),
      safePdfText(t(p.client, lang)),
      safePdfText(p.province === 'Nationwide' && lang === 'pt' ? 'Nacional' : p.province),
      safePdfText(formatMzn(p.contractValueMt, lang, p.contractValueLabel)),
      safePdfText(statusLabel(p.status, lang)),
    ]),
    styles: {
      font: 'helvetica',
      fontSize: 6.7,
      cellPadding: 1.9,
      valign: 'top',
      textColor: INK,
      lineColor: BORDER,
      lineWidth: 0.14,
      overflow: 'linebreak',
    },
    headStyles: {
      fillColor: [30, 41, 59],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 6.8,
      cellPadding: 2.2,
    },
    columnStyles: {
      0: { cellWidth: 15, fontStyle: 'bold', textColor: BLUE },
      1: { cellWidth: 10, halign: 'center' },
      2: { cellWidth: 59 },
      3: { cellWidth: 30 },
      4: { cellWidth: 22 },
      5: { cellWidth: 27, halign: 'right' },
      6: { cellWidth: 19, halign: 'center' },
    },
    alternateRowStyles: { fillColor: SURFACE },
    showHead: 'everyPage',
  });

  // Running footer across every page
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.2);
    doc.line(marginX, pageH - 11.5, pageW - marginX, pageH - 11.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.9);
    doc.setTextColor(...SLATE_MUTED);
    doc.text(
      `SGEC, Lda · ${OFFICE_PROFILE.streetAddress}, Maputo · ${OFFICE_PROFILE.email}`,
      marginX,
      pageH - 7.3
    );
    doc.text(
      `${lang === 'en' ? 'Page' : 'Página'} ${i} / ${totalPages}`,
      pageW - marginX,
      pageH - 7.3,
      { align: 'right' }
    );
  }

  const suffix = isFiltered ? (lang === 'en' ? 'Filtered' : 'Filtrado') : 'Full';
  const filename =
    lang === 'en'
      ? `SGEC-Credentials-Summary-${suffix}-EN.pdf`
      : `SGEC-Resumo-Credenciais-${suffix}-PT.pdf`;

  const arrayBuffer = doc.output('arraybuffer');
  triggerPdfBlobDownload(arrayBuffer, filename);
}
