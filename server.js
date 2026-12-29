import express from 'express';
import fs from 'node:fs';
import mammoth from 'mammoth';
import sanitizeHtml from 'sanitize-html';
import path from 'node:path';
import { Readable } from 'node:stream';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const DOUBAO_BASE = 'https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/';
const ALLOWED_PDF_FILES = new Map([
  ['BwR6bSHxHoJWL8xpbDflhxVQgBK', { filename: 'Dao-Duy-Anh-Portfolio.pdf', local: 'portfolio.pdf' }],
  ['GGEFbVmT8oyTIwx4tAflbdwigXc', { filename: 'Bai-1-May-tinh-va-thiet-bi-ngoai-vi.pdf', local: 'bai1.pdf' }],
  ['BNV6b655LoEGzRxj50QlFiMMgue', { filename: 'Bai-3-Ky-nang-viet-prompt.pdf', local: 'bai3.pdf' }],
  ['YlBIbB84EorbG7xaF0BltDZuglf', { filename: 'Bai-4-Du-an-nhom-Song-xanh.pdf', local: 'bai4.pdf' }],
  ['Jez1blCTBoKCJNxWfr5lzpJ6gWe', { filename: 'Bai-5-Thiet-ke-infographic.pdf', local: 'bai5.pdf' }],
  ['GX9nb1E8So4fLkxIhaWl8K8fgD1', { filename: 'Bai-6-Su-dung-AI-co-trach-nhiem.pdf', local: 'bai6.pdf' }]
]);

const ALLOWED_DOCX_FILES = new Map([
  ['OYDRbTiu3oM2Plxlpo0l2J96grg', {
    filename: 'Bien-ban-cuoc-hop-nhom-12.docx',
    title: 'Biên bản cuộc họp nhóm 12',
    local: 'bai4-minutes.docx',
    htmlLocal: 'bai4-minutes.html'
  }]
]);

const docxHtmlCache = new Map();
const DOCX_CACHE_TTL_MS = 60 * 60 * 1000;

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

async function getSanitizedDocx(id) {
  const meta = ALLOWED_DOCX_FILES.get(id);
  if (!meta) return null;

  const cached = docxHtmlCache.get(id);
  if (cached && Date.now() - cached.fetchedAt < DOCX_CACHE_TTL_MS) {
    return cached;
  }

  // Fast path: pre-converted sanitized HTML stored locally
  const prebuiltPath = path.join(__dirname, 'assets/docs', meta.htmlLocal);
  if (fs.existsSync(prebuiltPath)) {
    const html = await fs.promises.readFile(prebuiltPath, 'utf-8');
    const entry = {
      filename: meta.filename,
      title: meta.title,
      html,
      fetchedAt: Date.now()
    };
    docxHtmlCache.set(id, entry);
    return entry;
  }

  const localDocxPath = path.join(__dirname, 'assets/docs-src', meta.local);
  let buffer;
  if (fs.existsSync(localDocxPath)) {
    buffer = await fs.promises.readFile(localDocxPath);
  } else {
    const upstream = await fetch(DOUBAO_BASE + id);
    if (!upstream.ok) {
      throw new Error('Upstream DOCX fetch failed');
    }
    buffer = Buffer.from(await upstream.arrayBuffer());
  }

  const { value: rawHtml } = await mammoth.convertToHtml({ buffer });
  const html = sanitizeHtml(rawHtml, {
    allowedTags: [
      'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
      'p', 'br', 'hr', 'blockquote', 'pre', 'code',
      'strong', 'b', 'em', 'i', 'u', 's', 'sub', 'sup', 'span', 'div',
      'ul', 'ol', 'li',
      'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td',
      'a', 'img'
    ],
    allowedAttributes: {
      a: ['href', 'title', 'target', 'rel'],
      img: ['src', 'alt', 'title'],
      th: ['colspan', 'rowspan'],
      td: ['colspan', 'rowspan']
    },
    allowedSchemes: ['http', 'https', 'mailto'],
    allowedSchemesByTag: {
      img: ['http', 'https', 'data']
    },
    transformTags: {
      a: (_tagName, attribs) => ({
        tagName: 'a',
        attribs: { ...attribs, target: '_blank', rel: 'noopener noreferrer' }
      }),
      img: (_tagName, attribs) => {
        const src = attribs.src || '';
        const safeDataImg = /^data:image\/(png|jpe?g|gif|webp);base64,/i.test(src);
        const safeHttpImg = /^https?:\/\//i.test(src);
        return {
          tagName: 'img',
          attribs: {
            src: (safeDataImg || safeHttpImg) ? src : '',
            alt: attribs.alt || '',
            title: attribs.title || ''
          }
        };
      }
    }
  });

  const entry = {
    filename: meta.filename,
    title: meta.title,
    html,
    fetchedAt: Date.now()
  };
  docxHtmlCache.set(id, entry);
  return entry;
}

const publicFiles = new Map([
  ['/', 'index.html'],
  ['/index.html', 'index.html'],
  ['/styles.css', 'styles.css'],
  ['/data.js', 'data.js'],
  ['/app.js', 'app.js'],
  ['/vintage-portfolio-standalone.html', 'vintage-portfolio-standalone.html']
]);

const pdfjsMimeHeaders = (res, filePath) => {
  if (filePath.endsWith('.mjs')) {
    res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
  }
};

app.use('/vendor/pdfjs/build', express.static(path.join(__dirname, 'node_modules/pdfjs-dist/build'), {
  dotfiles: 'ignore',
  maxAge: '1d',
  setHeaders: pdfjsMimeHeaders
}));
app.use('/vendor/pdfjs/cmaps', express.static(path.join(__dirname, 'node_modules/pdfjs-dist/cmaps'), { dotfiles: 'ignore', maxAge: '1d' }));
app.use('/vendor/pdfjs/standard_fonts', express.static(path.join(__dirname, 'node_modules/pdfjs-dist/standard_fonts'), { dotfiles: 'ignore', maxAge: '1d' }));

app.use('/assets/aistudio', express.static(path.join(__dirname, 'public/assets/aistudio'), {
  dotfiles: 'ignore',
  maxAge: '1d',
  setHeaders: (res, filePath) => {
    if (filePath.toLowerCase().endsWith('.pdf')) {
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', 'inline; filename="Bai-2-Bao-cao-tim-kiem-danh-gia-nguon.pdf"');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Accept-Ranges', 'bytes');
    }
  }
}));

// Never expose raw source binaries directly without our header controls
app.use('/assets/docs-src', (_req, res) => res.status(404).end());
app.use('/assets', express.static(path.join(__dirname, 'assets'), { dotfiles: 'ignore', maxAge: '1d' }));

app.get('/api/pdf', async (req, res) => {
  const id = typeof req.query.id === 'string' ? req.query.id : '';
  const meta = ALLOWED_PDF_FILES.get(id);
  if (!meta) {
    return res.status(404).json({ error: 'PDF not found' });
  }

  const download = req.query.download === '1';
  const localPath = path.join(__dirname, 'assets/docs-src', meta.local);

  // Fast path: serve cached local PDF directly with full Range support
  if (fs.existsSync(localPath)) {
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `${download ? 'attachment' : 'inline'}; filename="${meta.filename}"`);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    return res.sendFile(localPath);
  }

  const fetchHeaders = {};
  if (typeof req.headers.range === 'string') {
    fetchHeaders.Range = req.headers.range;
  }

  try {
    const upstream = await fetch(DOUBAO_BASE + id, { headers: fetchHeaders });
    if ((!upstream.ok && upstream.status !== 206) || !upstream.body) {
      return res.status(502).json({ error: 'Unable to load PDF' });
    }

    res.status(upstream.status);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `${download ? 'attachment' : 'inline'}; filename="${meta.filename}"`);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('Cache-Control', 'public, max-age=3600');

    const contentLength = upstream.headers.get('content-length');
    const contentRange = upstream.headers.get('content-range');
    if (contentLength) res.setHeader('Content-Length', contentLength);
    if (contentRange) res.setHeader('Content-Range', contentRange);

    Readable.fromWeb(upstream.body).pipe(res);
  } catch {
    res.status(502).json({ error: 'Unable to fetch PDF' });
  }
});

app.get('/api/docx', async (req, res) => {
  const id = typeof req.query.id === 'string' ? req.query.id : '';
  const meta = ALLOWED_DOCX_FILES.get(id);
  if (!meta) {
    return res.status(404).json({ error: 'DOCX not found' });
  }

  if (req.query.download === '1') {
    const localDocxPath = path.join(__dirname, 'assets/docs-src', meta.local);
    if (fs.existsSync(localDocxPath)) {
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
      res.setHeader('Content-Disposition', `attachment; filename="${meta.filename}"`);
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      return res.sendFile(localDocxPath);
    }

    try {
      const upstream = await fetch(DOUBAO_BASE + id);
      if (!upstream.ok || !upstream.body) {
        return res.status(502).json({ error: 'Unable to load DOCX' });
      }
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
      res.setHeader('Content-Disposition', `attachment; filename="${meta.filename}"`);
      res.setHeader('X-Content-Type-Options', 'nosniff');
      const contentLength = upstream.headers.get('content-length');
      if (contentLength) res.setHeader('Content-Length', contentLength);
      return Readable.fromWeb(upstream.body).pipe(res);
    } catch {
      return res.status(502).json({ error: 'Unable to fetch DOCX' });
    }
  }

  try {
    const entry = await getSanitizedDocx(id);
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.json({ title: entry.title, filename: entry.filename, html: entry.html });
  } catch {
    res.status(502).json({ error: 'Unable to render DOCX' });
  }
});

app.get('/api/docx/view', async (req, res) => {
  const id = typeof req.query.id === 'string' ? req.query.id : '';
  if (!ALLOWED_DOCX_FILES.has(id)) {
    return res.status(404).send('Document not found');
  }

  try {
    const entry = await getSanitizedDocx(id);
    const safeTitle = escapeHtml(entry.title);
    const downloadUrl = `/api/docx?id=${encodeURIComponent(id)}&download=1`;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.send(`<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>${safeTitle} · DOCX</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=Noto+Serif:ital,wght@0,400;0,600;0,700;1,400;1,600&display=swap" rel="stylesheet" />
  <style>
    html { -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }
    body { margin: 0; background: #dfd0af; color: #1f1912; font-family: 'Noto Serif', 'Times New Roman', serif; font-kerning: normal; font-variant-ligatures: normal; line-height: 1.65; overflow-x: hidden; }
    .topbar { position: -webkit-sticky; position: sticky; top: 0; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 20px; background: #f9f1de; border-bottom: 2px solid #9e7937; z-index: 10; font-family: 'Be Vietnam Pro', system-ui, sans-serif; }
    .topbar strong { font-size: 15.5px; }
    .btn { text-decoration: none; padding: 6px 14px; border-radius: 999px; background: #2d4426; color: #f9f1de; font-family: 'Be Vietnam Pro', system-ui, sans-serif; font-size: 13px; font-weight: 500; }
    .sheet { max-width: 860px; margin: 24px auto 40px; padding: 48px 56px; background: #fff; box-shadow: 0 12px 30px rgba(44,32,21,.22); border: 1px solid rgba(139,107,58,.28); font-size: 15.5px; }
    .doc-header { display: grid; grid-template-columns: 1fr 1.45fr; gap: 20px; text-align: center; margin-bottom: 24px; }
    .doc-header p { margin: 0; line-height: 1.4; }
    .doc-org, .doc-nation, .doc-motto { font-weight: 700; }
    .doc-org { font-size: 14.5px; text-transform: uppercase; letter-spacing: 0; }
    .doc-nation { font-size: 14px; letter-spacing: 0; }
    .doc-motto { font-size: 14.5px; margin-top: 2px; }
    .doc-rule { display: block; width: 110px; height: 1.2px; background: #1f1912; margin: 6px auto 0; }
    .doc-date { margin-top: 10px !important; font-size: 14px; color: #3a3026; }
    h1.doc-title { text-align: center; font-size: 25px; letter-spacing: 0; margin: 14px 0 4px; color: #1f1912; }
    .doc-subtitle { text-align: center; font-style: italic; color: #3a3026; margin: 0 0 20px; }
    .doc-meta { background: #faf6ec; border: 1px solid #dfd2b5; border-left: 3.5px solid #2d4426; border-radius: 4px; padding: 12px 18px; margin: 0 0 22px; display: grid; grid-template-columns: 1fr 1fr; gap: 5px 24px; font-size: 14.5px; }
    .doc-meta p { margin: 0; }
    h2 { color: #2d4426; font-size: 17.5px; letter-spacing: 0; margin: 1.45em 0 0.55em; padding-bottom: 4px; border-bottom: 1px solid #dfd2b5; }
    h3 { font-size: 15.5px; letter-spacing: 0; margin: 1.1em 0 0.35em; color: #2c2015; }
    h4 { font-size: 15px; font-style: italic; margin: 0.9em 0 0.3em; color: #423526; }
    code { background: #f4ebd4; padding: 2px 7px; border-radius: 3px; font-size: 13.5px; font-family: 'Be Vietnam Pro', system-ui, sans-serif; }
    table.doc-table { width: 100%; border-collapse: collapse; margin: 12px 0 18px; font-size: 14.5px; }
    table.doc-table th, table.doc-table td { border: 1px solid #9f8b67; padding: 9px 12px; vertical-align: top; text-align: left; }
    table.doc-table thead th { background: #efe3c6; font-weight: 700; }
    table.doc-table tbody tr:nth-child(even) td { background: #fcfaf4; }
    .doc-closing { margin-top: 22px; font-style: italic; text-indent: 24px; }
    .doc-signatures { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 34px; text-align: center; }
    .doc-sign-role { font-weight: 700; margin: 0; font-size: 14.5px; letter-spacing: 0; }
    .doc-sign-note { font-size: 13.5px; color: #5a4c3b; margin: 2px 0 0; }
    .doc-sign-name { margin-top: 52px; font-weight: 700; font-size: 15px; }
    @media (max-width: 680px) {
      .sheet { margin: 12px; padding: 24px 18px; font-size: 14.5px; }
      .doc-header, .doc-meta, .doc-signatures { grid-template-columns: 1fr; }
      .doc-sign-name { margin-top: 32px; }
    }
  </style>
</head>
<body>
  <div class="topbar">
    <strong>${safeTitle}</strong>
    <a class="btn" href="${downloadUrl}" download>Tải DOCX</a>
  </div>
  <article class="sheet">${entry.html}</article>
</body>
</html>`);
  } catch {
    res.status(502).send('Unable to render document');
  }
});

function getBaseUrl(req) {
  const envUrl = (process.env.APP_URL || '').trim().replace(/\/+$/, '');
  if (/^https?:\/\/[a-zA-Z0-9.-]+(?::\d+)?$/i.test(envUrl)) {
    return envUrl;
  }
  const protoHeader = String(req.headers['x-forwarded-proto'] || req.protocol || 'http').split(',')[0].trim();
  const proto = protoHeader === 'https' ? 'https' : 'http';
  const rawHost = String(req.headers['x-forwarded-host'] || req.headers.host || `localhost:${PORT}`).split(',')[0].trim();
  const safeHost = /^[a-zA-Z0-9.-]+(?::\d+)?$/.test(rawHost) ? rawHost : `localhost:${PORT}`;
  return `${proto}://${safeHost}`;
}

function escapeXml(str) {
  return String(str).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;'
  }[c]));
}

const indexHtmlRaw = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf-8');

function sendIndexHtml(req, res) {
  const baseUrl = getBaseUrl(req);
  const safeBase = escapeHtml(baseUrl);
  const canonicalUrl = `${safeBase}/`;
  const ogImageUrl = `${safeBase}/assets/hus-t1-vintage.jpg`;
  const html = indexHtmlRaw
    .replace(/content="(?:https:\/\/[^"]+)?\/assets\/hus-t1-vintage\.jpg"/g, `content="${ogImageUrl}"`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${canonicalUrl}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${canonicalUrl}" />`);
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('X-Robots-Tag', 'index, follow, max-image-preview:large');
  res.send(html);
}

app.get('/robots.txt', (req, res) => {
  const baseUrl = getBaseUrl(req);
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.send([
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    '',
    `Sitemap: ${baseUrl}/sitemap.xml`,
    ''
  ].join('\n'));
});

app.get('/sitemap.xml', (req, res) => {
  const baseUrl = getBaseUrl(req);
  const lastMod = new Date().toISOString().slice(0, 10);
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${escapeXml(baseUrl)}/</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
    <image:image>
      <image:loc>${escapeXml(baseUrl)}/assets/hus-t1-vintage.jpg</image:loc>
      <image:title>${escapeXml('Tòa nhà T1 Trường Đại học Khoa học Tự nhiên - ĐHQGHN (HUS-VNU)')}</image:title>
    </image:image>
  </url>
</urlset>
`);
});

for (const [route, file] of publicFiles.entries()) {
  if (file === 'index.html') {
    app.get(route, (req, res) => sendIndexHtml(req, res));
  } else {
    app.get(route, (_req, res) => {
      res.sendFile(path.join(__dirname, file));
    });
  }
}

app.use((req, res, next) => {
  if (req.method !== 'GET') return next();
  if (path.extname(req.path)) return res.status(404).end();
  sendIndexHtml(req, res);
});

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
