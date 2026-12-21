/**
 * Shared PDF encoding, validation, and browser Blob download helpers.
 * Ensures every generated or fetched PDF uses strict WinAnsi text and
 * valid binary download delivery across Acrobat, Chrome, Edge, Opera, and Preview.
 */

/**
 * Sanitize text strictly to WinAnsi / ISO-8859-1 safe characters for jsPDF Standard 14 fonts
 * (Helvetica / Times / Courier). Replaces narrow no-break spaces (from Intl.NumberFormat pt-PT),
 * smart quotes, em/en dashes, arrows, and strips any unsupported Unicode codepoints > 0xFF.
 */
export function safePdfText(str: string): string {
  const normalized = str
    .replace(/\u202f/g, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/\u2013/g, '-')
    .replace(/\u2014/g, ' - ')
    .replace(/\u2212/g, '-')
    .replace(/\u2192/g, '->')
    .replace(/\u2190/g, '<-')
    .replace(/\u2713|\u2714/g, '-')
    .replace(/\u2022/g, '\u00b7')
    .replace(/\u2018|\u2019/g, "'")
    .replace(/\u201c|\u201d/g, '"')
    .replace(/\u2026/g, '...');

  let out = '';
  for (let i = 0; i < normalized.length; i++) {
    const code = normalized.charCodeAt(i);
    if (code === 10 || code === 13 || code === 9 || (code >= 32 && code <= 255)) {
      out += normalized[i];
    } else {
      out += ' ';
    }
  }
  return out;
}

/**
 * Verify that an ArrayBuffer represents a genuine, complete PDF binary
 * (starts with `%PDF-` magic header and ends with `%%EOF` trailer).
 */
export function isValidPdfBuffer(buffer: ArrayBuffer): boolean {
  if (!buffer || buffer.byteLength < 512) return false;
  const bytes = new Uint8Array(buffer);
  // Check `%PDF-` (0x25 0x50 0x44 0x46 0x2D)
  if (
    bytes[0] !== 0x25 ||
    bytes[1] !== 0x50 ||
    bytes[2] !== 0x44 ||
    bytes[3] !== 0x46 ||
    bytes[4] !== 0x2d
  ) {
    return false;
  }
  // Check `%%EOF` within the last 1024 bytes
  const tailStart = Math.max(0, bytes.length - 1024);
  let tail = '';
  for (let i = tailStart; i < bytes.length; i++) {
    tail += String.fromCharCode(bytes[i]);
  }
  return tail.includes('%%EOF');
}

/**
 * Trigger a clean client-side `application/pdf` Blob download.
 * Avoids iframe/proxy `<a href>` navigation redirects that can save HTML as `.pdf`.
 */
export function triggerPdfBlobDownload(
  data: ArrayBuffer | Uint8Array,
  filename: string
): void {
  const bytes = data instanceof Uint8Array ? data : new Uint8Array(data);
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  const blob = new Blob([copy.buffer], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 15000);
}
