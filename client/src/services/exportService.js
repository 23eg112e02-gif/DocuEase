import { api } from './api.js';
import PptxGenJS from 'pptxgenjs';

const getCleanFilename = (title, ext) => {
  const safe = (title || 'document').replace(/[^a-z0-9-_]+/gi, '-').toLowerCase().replace(/^-+|-+$/g, '');
  return `${safe || 'document'}.${ext}`;
};

const downloadBlob = (blob, filename) => {
  const url = window.URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.URL.revokeObjectURL(url);
};

const stripHtml = (html = '') =>
  html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n')
    .replace(/<\/h[1-6]>/gi, '\n')
    .replace(/<\/li>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&bull;/g, '•')
    .replace(/&ndash;/g, '–')
    .trim();

export const exportPdf = async (payload) => {
  const filename = getCleanFilename(payload?.title, 'pdf');
  const response = await api.post('/export/pdf', payload, { responseType: 'blob' });
  downloadBlob(response.data, filename);
};

export const exportDocx = async (payload) => {
  const filename = getCleanFilename(payload?.title, 'docx');
  const response = await api.post('/export/docx', payload, { responseType: 'blob' });
  downloadBlob(response.data, filename);
};

export const exportTxt = async (payload) => {
  const filename = getCleanFilename(payload?.title, 'txt');
  const response = await api.post('/export/txt', payload, { responseType: 'blob' });
  downloadBlob(response.data, filename);
};

export const exportMd = async (payload) => {
  const filename = getCleanFilename(payload?.title, 'md');
  const response = await api.post('/export/md', payload, { responseType: 'blob' });
  downloadBlob(response.data, filename);
};

export const exportHtml = (payload) => {
  const title = payload?.title || 'DocuEase Document';
  const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 800px; margin: 40px auto; padding: 0 20px; line-height: 1.6; color: #1f2937; }
    h1 { font-size: 2.25rem; font-weight: 700; border-bottom: 1px solid #e5e7eb; padding-bottom: 0.5rem; margin-bottom: 1.5rem; }
    table { border-collapse: collapse; width: 100%; margin: 1.5rem 0; }
    table, th, td { border: 1px solid #d1d5db; }
    th, td { padding: 8px 12px; text-align: left; }
    th { background-color: #f3f4f6; }
    blockquote { border-left: 4px solid #3b82f6; padding-left: 1rem; margin-left: 0; color: #4b5563; }
    code { background: #f3f4f6; padding: 2px 6px; border-radius: 4px; font-size: 0.9em; }
    img { max-width: 100%; height: auto; border-radius: 8px; }
  </style>
</head>
<body>
  <h1>${title}</h1>
  ${payload?.content || ''}
</body>
</html>`;

  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  downloadBlob(blob, getCleanFilename(title, 'html'));
};

/**
 * Client-side PPTX export.
 * Parses HTML content into slides by h2 boundaries ("Slide N: Title" or section headings).
 */
export const exportPptx = async (payload) => {
  const title = payload?.title || 'DocuEase Presentation';
  const html = payload?.content || '';

  const pptx = new PptxGenJS();
  pptx.author = 'DocuEase';
  pptx.title = title;

  // Title slide
  const titleSlide = pptx.addSlide();
  titleSlide.addText(title, {
    x: 0.5,
    y: 2.2,
    w: 9,
    h: 1.2,
    fontSize: 32,
    bold: true,
    color: '1e293b',
    align: 'center'
  });
  titleSlide.addText('Generated with DocuEase', {
    x: 0.5,
    y: 3.5,
    w: 9,
    h: 0.4,
    fontSize: 14,
    color: '64748b',
    align: 'center'
  });

  // Split content by h2 sections into slides
  const sections = [];
  const h2Regex = /<h2[^>]*>([\s\S]*?)<\/h2>/gi;
  let match;
  const indices = [];
  while ((match = h2Regex.exec(html)) !== null) {
    indices.push({ index: match.index, title: stripHtml(match[1]), end: match.index + match[0].length });
  }

  if (indices.length === 0) {
    // Single content slide from body text
    const plain = stripHtml(html);
    if (plain) {
      const bodySlide = pptx.addSlide();
      bodySlide.addText(plain.slice(0, 2000), {
        x: 0.5,
        y: 0.5,
        w: 9,
        h: 4.5,
        fontSize: 16,
        color: '334155',
        valign: 'top'
      });
    }
  } else {
    for (let i = 0; i < indices.length; i++) {
      const start = indices[i].end;
      const end = i + 1 < indices.length ? indices[i + 1].index : html.length;
      const chunk = html.slice(start, end);
      const bullets = [];
      const liRegex = /<li[^>]*>([\s\S]*?)<\/li>/gi;
      let li;
      while ((li = liRegex.exec(chunk)) !== null) {
        const t = stripHtml(li[1]);
        if (t) bullets.push(t);
      }
      const notesMatch = chunk.match(/<em>Notes?:\s*([\s\S]*?)<\/em>/i);
      const notes = notesMatch ? stripHtml(notesMatch[1]) : '';

      const slide = pptx.addSlide();
      slide.addText(indices[i].title.replace(/^Slide\s*\d+:\s*/i, ''), {
        x: 0.5,
        y: 0.3,
        w: 9,
        h: 0.7,
        fontSize: 24,
        bold: true,
        color: '1e293b'
      });

      if (bullets.length) {
        slide.addText(
          bullets.map((b) => ({ text: b, options: { bullet: true, breakLine: true } })),
          {
            x: 0.6,
            y: 1.2,
            w: 8.8,
            h: 3.8,
            fontSize: 16,
            color: '334155',
            valign: 'top'
          }
        );
      } else {
        const plain = stripHtml(chunk).slice(0, 1500);
        if (plain) {
          slide.addText(plain, {
            x: 0.5,
            y: 1.2,
            w: 9,
            h: 3.8,
            fontSize: 15,
            color: '334155',
            valign: 'top'
          });
        }
      }

      if (notes) {
        slide.addNotes(notes);
      }
    }
  }

  const filename = getCleanFilename(title, 'pptx');
  await pptx.writeFile({ fileName: filename });
};
