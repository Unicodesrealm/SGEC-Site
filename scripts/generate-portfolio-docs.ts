import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { ASSET_LOGO } from '../src/data/sgecData.ts';
import type { Language } from '../src/types.ts';
import {
  buildFullPortfolioPdf,
  collectRequiredPortfolioImagePaths,
  type PdfImageAsset,
} from '../src/utils/buildFullPortfolioPdf.ts';

const PUBLIC_DIR = path.resolve(process.cwd(), 'public');
const OUT_DIR = path.join(PUBLIC_DIR, 'downloads');

function parseBaselineJpegDimensions(buf: Buffer): { width: number; height: number } | null {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 9 < buf.length) {
    if (buf[offset] !== 0xff) {
      offset += 1;
      continue;
    }
    const marker = buf[offset + 1];
    if (marker === 0xff) {
      offset += 1;
      continue;
    }
    if (marker === 0xd8 || marker === 0xd9) {
      offset += 2;
      continue;
    }
    const segLen = buf.readUInt16BE(offset + 2);
    // Strict SOF0 (Baseline DCT) check
    if (marker === 0xc0) {
      return {
        height: buf.readUInt16BE(offset + 5),
        width: buf.readUInt16BE(offset + 7),
      };
    }
    if (segLen < 2) break;
    offset += 2 + segLen;
  }
  return null;
}

/**
 * Convert any source PNG or progressive JPEG into a strict Baseline Sequential sRGB JPEG (SOF0)
 * using ImageMagick `convert`, eliminating progressive DCT (SOF2), alpha SMasks, and PNG Predictor streams
 * that cause decode errors in Adobe Acrobat and strict PDF viewers.
 */
function loadBaselineJpeg(assetPath: string, index: number): PdfImageAsset | null {
  const rel = assetPath.startsWith('/') ? assetPath.slice(1) : assetPath;
  const fullPath = path.join(PUBLIC_DIR, rel);
  if (!fs.existsSync(fullPath)) return null;

  const isLogo = assetPath === ASSET_LOGO;
  const maxDim = isLogo ? '480x480>' : '1200x1200>';
  const quality = isLogo ? '92' : '86';

  const jpegBuf = execFileSync(
    'convert',
    [
      fullPath,
      '-auto-orient',
      '-background',
      'white',
      '-alpha',
      'remove',
      '-alpha',
      'off',
      '-resize',
      maxDim,
      '-colorspace',
      'sRGB',
      '-sampling-factor',
      '4:2:0',
      '-interlace',
      'none',
      '-strip',
      '-quality',
      quality,
      'jpg:-',
    ],
    { maxBuffer: 15 * 1024 * 1024 }
  );

  const dims = parseBaselineJpegDimensions(jpegBuf);
  if (!dims || dims.width <= 0 || dims.height <= 0) {
    throw new Error(`Image ${assetPath} did not convert to a valid Baseline JPEG (SOF0).`);
  }

  return {
    data: new Uint8Array(jpegBuf),
    format: 'JPEG',
    width: dims.width,
    height: dims.height,
    alias: `sgec_img_${index}`,
  };
}

function verifyPdfBinary(filePath: string) {
  const buf = fs.readFileSync(filePath);
  const str = buf.toString('latin1');

  if (!str.startsWith('%PDF-')) {
    throw new Error(`${filePath}: missing %PDF- header`);
  }
  if (!str.trimEnd().endsWith('%%EOF')) {
    throw new Error(`${filePath}: missing %%EOF trailer`);
  }

  // Verify xref table offsets
  const startxrefMatch = str.match(/startxref\s+(\d+)\s+%%EOF/);
  if (!startxrefMatch) throw new Error(`${filePath}: missing startxref`);
  const xrefOffset = parseInt(startxrefMatch[1], 10);
  const xrefEnd = str.indexOf('trailer', xrefOffset);
  const xrefLines = str.slice(xrefOffset, xrefEnd).split(/\r?\n/);
  let objId = 0;
  for (const line of xrefLines) {
    const m = line.match(/^(\d{10}) (\d{5}) ([nf])/);
    if (!m) continue;
    if (m[3] === 'n') {
      const off = parseInt(m[1], 10);
      const header = buf.slice(off, off + 24).toString('latin1');
      if (!header.startsWith(`${objId} 0 obj`)) {
        throw new Error(`${filePath}: xref mismatch for obj ${objId} at ${off}`);
      }
    }
    objId += 1;
  }

  // Verify all streams & confirm every image is Baseline SOF0 JPEG (zero SOF2, zero Predictor, zero SMask)
  const objRegex = /(\d+) 0 obj\s*([\s\S]*?)endobj/g;
  let match: RegExpExecArray | null;
  let imgCount = 0;
  while ((match = objRegex.exec(str)) !== null) {
    const id = Number(match[1]);
    const body = match[2];
    const streamIdx = body.indexOf('stream\n');
    if (streamIdx === -1) continue;
    const dict = body.slice(0, streamIdx);
    const lenMatch = dict.match(/\/Length\s+(\d+)/);
    const declLen = lenMatch ? parseInt(lenMatch[1], 10) : -1;
    const rawStart = match.index + match[0].indexOf('stream\n') + 7;
    const endStreamIdx = body.indexOf('\nendstream', streamIdx);
    const actualLen = endStreamIdx - (streamIdx + 7);
    if (declLen !== actualLen) {
      throw new Error(`${filePath}: obj ${id} stream length mismatch (${declLen} vs ${actualLen})`);
    }
    const streamBuf = buf.slice(rawStart, rawStart + actualLen);
    if (dict.includes('/Subtype /Image')) {
      imgCount += 1;
      if (dict.includes('/SMask') || dict.includes('/Predictor')) {
        throw new Error(`${filePath}: obj ${id} uses PNG SMask/Predictor instead of clean Baseline JPEG`);
      }
      if (!dict.includes('/DCTDecode')) {
        throw new Error(`${filePath}: obj ${id} is not DCTDecode`);
      }
      const dims = parseBaselineJpegDimensions(streamBuf);
      if (!dims) {
        throw new Error(`${filePath}: obj ${id} JPEG is not Baseline SOF0!`);
      }
    } else if (dict.includes('/FlateDecode')) {
      const dec = zlib.inflateSync(streamBuf).toString('latin1');
      if (dec.includes('NaN') || dec.includes('undefined')) {
        throw new Error(`${filePath}: obj ${id} content stream contains NaN/undefined`);
      }
    }
  }

  return { sizeKb: Math.round(buf.length / 1024), imgCount };
}

function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const imagePaths = collectRequiredPortfolioImagePaths();
  const images = new Map<string, PdfImageAsset>();
  imagePaths.forEach((assetPath, idx) => {
    const loaded = loadBaselineJpeg(assetPath, idx);
    if (loaded) images.set(assetPath, loaded);
  });

  for (const lang of ['en', 'pt'] as Language[]) {
    const doc = buildFullPortfolioPdf(jsPDF, autoTable, lang, images);
    const filename = lang === 'en' ? 'SGEC-Portfolio-EN.pdf' : 'SGEC-Portfolio-PT.pdf';
    const outPath = path.join(OUT_DIR, filename);
    const arrayBuffer = doc.output('arraybuffer');
    fs.writeFileSync(outPath, Buffer.from(arrayBuffer));
    const check = verifyPdfBinary(outPath);
    console.log(
      `Generated & verified ${filename}: ${doc.getNumberOfPages()} pages, ${check.sizeKb} KB, ${check.imgCount} baseline SOF0 JPEGs`
    );
  }
}

main();
