const express = require('express');
const path = require('path');
const fs = require('fs');
const os = require('os');
const PDFDocument = require('pdfkit');
const QRCode = require('qrcode');

const app = express();
const PORT = process.env.PORT || 8090;

const DEFAULT_CERT = {
  id: '3fb8a998-064a-47a5-854e-9096dadda62f',
  recipient: 'Shri Ram azad',
  course: 'Hands-On Version Control with Git',
  completedOn: 'December 2, 2026',
  issuedOn: 'Thursday, December 3, 2026',
  brand: 'Infosys Springboard',
  signatory: 'R. Deshmukh',
  signatoryTitle1: 'Senior Vice President and Head',
  signatoryTitle2: 'Education, Training and Assessment',
};

function sanitizeText(val, fallback, maxLen = 120) {
  if (typeof val !== 'string') return fallback;
  const trimmed = val.trim();
  return trimmed ? trimmed.slice(0, maxLen) : fallback;
}

app.get('/api/certificate.pdf', async (req, res) => {
  const staticPdfPath = path.join(__dirname, 'public', 'certificate.pdf');
  if (fs.existsSync(staticPdfPath)) {
    if (req.query.download === '1') {
      res.setHeader('Content-Disposition', 'attachment; filename="DOC-20261209-WA0032.pdf"');
    }
    return res.sendFile(staticPdfPath);
  }
  try {
    const cert = {
      id: sanitizeText(req.query.id, DEFAULT_CERT.id, 64),
      recipient: sanitizeText(req.query.name, DEFAULT_CERT.recipient, 80),
      course: sanitizeText(req.query.course, DEFAULT_CERT.course, 100),
      completedOn: sanitizeText(req.query.completedOn, DEFAULT_CERT.completedOn, 48),
      issuedOn: sanitizeText(req.query.issuedOn, DEFAULT_CERT.issuedOn, 48),
      brand: DEFAULT_CERT.brand,
      signatory: DEFAULT_CERT.signatory,
    };

    const host = req.get('host') || `localhost:${PORT}`;
    const proto = req.protocol || 'http';
    const verifyUrl = `${proto}://${host}/verify/${encodeURIComponent(cert.id)}?name=${encodeURIComponent(cert.recipient)}&course=${encodeURIComponent(cert.course)}`;

    const qrPngBuffer = await QRCode.toBuffer(verifyUrl, {
      errorCorrectionLevel: 'H',
      margin: 1,
      width: 640,
      color: {
        dark: '#000000',
        light: '#ffffff',
      },
    });

    const doc = new PDFDocument({
      size: 'A4',
      layout: 'landscape',
      margin: 0,
      info: {
        Title: `${cert.course} - Course Completion Certificate`,
        Author: cert.brand,
        Subject: `Certificate awarded to ${cert.recipient}`,
        Creator: `${cert.brand} Learning Platform`,
      },
    });

    const chunks = [];
    doc.on('data', (chunk) => chunks.push(chunk));
    doc.on('end', () => {
      const pdfBuffer = Buffer.concat(chunks);
      const isDownload = req.query.download === '1' || req.query.download === 'true';
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Length', pdfBuffer.length);
      res.setHeader(
        'Content-Disposition',
        `${isDownload ? 'attachment' : 'inline'}; filename="${cert.id}.pdf"`
      );
      res.setHeader('Cache-Control', 'no-store');
      res.send(pdfBuffer);
    });

    const pageW = doc.page.width; // ~841.89
    const pageH = doc.page.height; // ~595.28
    const centerX = pageW / 2;

    // White background
    doc.rect(0, 0, pageW, pageH).fill('#ffffff');

    // Top Brand Header
    doc
      .fillColor('#007cc3')
      .font('Helvetica-Bold')
      .fontSize(26)
      .text(cert.brand, 0, 44, { align: 'center', width: pageW });

    doc
      .fillColor('#007cc3')
      .font('Helvetica')
      .fontSize(8.5)
      .text('Learn · Build · Grow', 0, 74, { align: 'center', width: pageW });

    // Decorative vertical ticks + Title
    const titleY = 118;
    const titleText = 'COURSE COMPLETION CERTIFICATE';
    doc.font('Helvetica').fontSize(21);
    const titleW = doc.widthOfString(titleText);
    const titleStart = centerX - titleW / 2;
    const titleEnd = centerX + titleW / 2;

    doc.strokeColor('#b4d7ec').lineWidth(1.6);
    for (let x = 6; x < titleStart - 16; x += 11) {
      doc.moveTo(x, titleY + 2).lineTo(x, titleY + 20).stroke();
    }
    for (let x = titleEnd + 18; x < pageW - 4; x += 11) {
      doc.moveTo(x, titleY + 2).lineTo(x, titleY + 20).stroke();
    }

    doc
      .fillColor('#007cc3')
      .font('Helvetica')
      .fontSize(21)
      .text(titleText, 0, titleY, { align: 'center', width: pageW });

    // Award body
    doc
      .fillColor('#1f2328')
      .font('Helvetica')
      .fontSize(10.5)
      .text('The certificate is awarded to', 0, 174, { align: 'center', width: pageW });

    doc
      .fillColor('#007cc3')
      .font('Helvetica-Bold')
      .fontSize(22)
      .text(cert.recipient, 0, 198, { align: 'center', width: pageW });

    doc
      .fillColor('#1f2328')
      .font('Helvetica')
      .fontSize(10.5)
      .text('for successfully completing the course', 0, 240, { align: 'center', width: pageW });

    doc
      .fillColor('#0d1117')
      .font('Helvetica-Bold')
      .fontSize(12)
      .text(cert.course, 0, 264, { align: 'center', width: pageW });

    doc
      .fillColor('#1f2328')
      .font('Helvetica')
      .fontSize(10.5)
      .text(`on ${cert.completedOn}`, 0, 288, { align: 'center', width: pageW });

    // Center Brand Lockup (Branding)
    const brandY = 330;
    doc
      .fillColor('#007cc3')
      .font('Helvetica-Bold')
      .fontSize(21)
      .text(cert.brand, 0, brandY, { align: 'center', width: pageW });

    // Subtle coral accent bar beneath center brand lockup
    doc
      .strokeColor('#d6613e')
      .lineWidth(2.2)
      .moveTo(centerX - 42, brandY + 26)
      .lineTo(centerX + 42, brandY + 26)
      .stroke();

    // Congratulations line
    doc
      .fillColor('#d26242')
      .font('Helvetica-Oblique')
      .fontSize(13.5)
      .text('Congratulations! You make us proud!', 0, 376, { align: 'center', width: pageW });

    // Bottom-Left QR code and verification details
    const qrX = 32;
    const qrY = 286;
    const qrSize = 152;
    doc.image(qrPngBuffer, qrX, qrY, { width: qrSize, height: qrSize });

    doc
      .fillColor('#1f2328')
      .font('Helvetica')
      .fontSize(7.8)
      .text(`Issued on: ${cert.issuedOn}`, qrX, qrY + qrSize + 8);

    const verifyPrefix = 'To verify, scan the QR code at ';
    const verifyDisplay = `${proto}://${host}/verify`;
    doc.text(verifyPrefix, qrX, qrY + qrSize + 19, { continued: true });
    doc
      .fillColor('#0958d9')
      .text(verifyDisplay, { underline: true, link: verifyUrl });

    // Bottom-Right Signatory & Vector Signature
    const sigCenterX = pageW - 115;
    const sigBaseY = 418;
    doc
      .save()
      .strokeColor('#23417a')
      .lineWidth(1.5)
      .moveTo(sigCenterX - 38, sigBaseY)
      .bezierCurveTo(sigCenterX - 30, sigBaseY - 18, sigCenterX - 18, sigBaseY + 6, sigCenterX - 10, sigBaseY - 12)
      .bezierCurveTo(sigCenterX - 4, sigBaseY - 2, sigCenterX + 4, sigBaseY - 8, sigCenterX + 12, sigBaseY - 1)
      .bezierCurveTo(sigCenterX + 20, sigBaseY - 6, sigCenterX + 28, sigBaseY - 14, sigCenterX + 36, sigBaseY - 3)
      .stroke()
      .restore();

    doc
      .fillColor('#1f2328')
      .font('Helvetica')
      .fontSize(8.2)
      .text(cert.signatory, sigCenterX - 85, sigBaseY + 8, { width: 170, align: 'center' })
      .text(DEFAULT_CERT.signatoryTitle1, sigCenterX - 85, sigBaseY + 19, { width: 170, align: 'center' })
      .text(DEFAULT_CERT.signatoryTitle2, sigCenterX - 85, sigBaseY + 30, { width: 170, align: 'center' })
      .text(cert.brand, sigCenterX - 85, sigBaseY + 41, { width: 170, align: 'center' });

    doc.end();
  } catch (err) {
    console.error('PDF generation failed:', err);
    res.status(500).json({ error: 'Failed to generate certificate PDF' });
  }
});

// Serve built Vite static files when dist exists
const distDir = path.join(__dirname, 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running locally: http://127.0.0.1:${PORT}`);
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === 'IPv4' && !net.internal) {
        console.log(`Mobile / LAN URL (${name}): http://${net.address}:${PORT}`);
      }
    }
  }
});
