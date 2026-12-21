import type { Language } from '../types';
import type { PdfImageAsset } from './buildFullPortfolioPdf';
import { ASSET_LOGO } from '../data/sgecData';
import { isValidPdfBuffer, triggerPdfBlobDownload } from './pdfHelpers';
import { withBase } from './paths';

/**
 * Render an image onto an HTML canvas flattened onto pure white and export as
 * a Baseline Sequential RGB JPEG (SOF0) for Acrobat-compatible PDF embedding.
 */
async function loadBrowserBaselineJpeg(
  assetPath: string,
  index: number
): Promise<PdfImageAsset | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    const timer = window.setTimeout(() => resolve(null), 4000);
    img.onload = () => {
      window.clearTimeout(timer);
      try {
        const isLogo = assetPath === ASSET_LOGO;
        const maxSide = isLogo ? 480 : 1100;
        const natW = img.naturalWidth || 400;
        const natH = img.naturalHeight || 400;
        const scale = Math.min(1, maxSide / Math.max(natW, natH));
        const w = Math.max(1, Math.round(natW * scale));
        const h = Math.max(1, Math.round(natH * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        const dataUrl = canvas.toDataURL('image/jpeg', isLogo ? 0.92 : 0.85);
        resolve({
          data: dataUrl,
          format: 'JPEG',
          width: w,
          height: h,
          alias: `sgec_img_${index}`,
        });
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => {
      window.clearTimeout(timer);
      resolve(null);
    };
    img.src = withBase(assetPath);
  });
}

/**
 * Download the complete 18-page discipline-organized SGEC Portfolio PDF.
 *
 * 1. Fetches the pre-built static PDF via same-origin `fetch()` and strictly verifies
 *    the binary `%PDF-` header and `%%EOF` trailer before saving as an `application/pdf` Blob.
 * 2. If the static file is unavailable or intercepted by a proxy/HTML redirect (e.g. inside
 *    a sandboxed preview iframe), transparently builds the exact same 18-page PDF in memory
 *    using baseline JPEG images and downloads the verified Blob directly.
 */
export async function downloadPortfolioPdf(lang: Language): Promise<void> {
  const filename = lang === 'en' ? 'SGEC-Portfolio-EN.pdf' : 'SGEC-Portfolio-PT.pdf';
  const url = withBase(`/downloads/${filename}`);

  try {
    const response = await fetch(url, {
      credentials: 'same-origin',
      cache: 'no-cache',
    });
    if (response.ok) {
      const buffer = await response.arrayBuffer();
      if (isValidPdfBuffer(buffer)) {
        triggerPdfBlobDownload(buffer, filename);
        return;
      }
    }
  } catch {
    // Fall through to client-side generation below
  }

  // Fallback: build the exact same discipline-organized PDF directly in the browser
  const [
    { jsPDF },
    autoTableModule,
    { buildFullPortfolioPdf, collectRequiredPortfolioImagePaths },
  ] = await Promise.all([
    import('jspdf'),
    import('jspdf-autotable'),
    import('./buildFullPortfolioPdf'),
  ]);

  const autoTable = autoTableModule.default ?? autoTableModule.autoTable;
  const imagePaths = collectRequiredPortfolioImagePaths();
  const loadedEntries = await Promise.all(
    imagePaths.map(async (p, idx) => [p, await loadBrowserBaselineJpeg(p, idx)] as const)
  );
  const images = new Map<string, PdfImageAsset>();
  for (const [assetPath, loaded] of loadedEntries) {
    if (loaded) images.set(assetPath, loaded);
  }

  const doc = buildFullPortfolioPdf(jsPDF, autoTable, lang, images);
  const arrayBuffer = doc.output('arraybuffer');
  triggerPdfBlobDownload(arrayBuffer, filename);
}
