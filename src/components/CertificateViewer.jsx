import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { BrandMark } from './BrandMark';

export function CertificateViewer({ certData, onBack, onDownload, onCustomize }) {
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [showMoreMenu, setShowMoreMenu] = useState(false);

  const verifyUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/verify/${encodeURIComponent(certData.id)}?name=${encodeURIComponent(
          certData.recipient
        )}&course=${encodeURIComponent(certData.course)}`
      : `https://verify.branding.local/${certData.id}`;

  const verifyDisplayUrl =
    typeof window !== 'undefined' ? `${window.location.origin}/verify` : 'https://verify.branding.local';

  useEffect(() => {
    let cancelled = false;
    QRCode.toDataURL(verifyUrl, {
      errorCorrectionLevel: 'H',
      margin: 1,
      width: 320,
      color: { dark: '#000000', light: '#ffffff' },
    })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [verifyUrl]);

  const ticks = Array.from({ length: 14 });

  return (
    <div
      style={{
        minHeight: '100dvh',
        backgroundColor: '#efeff2',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
      }}
    >
      {/* Android PDF Viewer style Top Toolbar */}
      <header
        className="no-print"
        style={{
          height: 56,
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #e1e3e8',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 10px 0 6px',
          position: 'sticky',
          top: 0,
          zIndex: 20,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
          <button
            onClick={onBack}
            aria-label="Back to course"
            style={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              border: 'none',
              background: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M19 12H5M5 12L12 19M5 12L12 5"
                stroke="#1f2328"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <span
            style={{
              fontSize: 16.5,
              fontWeight: 500,
              color: '#1f2328',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              maxWidth: 200,
            }}
          >
            {certData.id}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, position: 'relative' }}>
          {/* Inspect / Verify icon */}
          <a
            href={verifyUrl}
            aria-label="Verify Certificate"
            title="Verify QR Link"
            style={{
              width: 38,
              height: 38,
              borderRadius: '50%',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#3c4043',
              textDecoration: 'none',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
                stroke="#3c4043"
                strokeWidth="1.9"
              />
              <circle cx="11.5" cy="14.5" r="3" stroke="#3c4043" strokeWidth="1.8" />
              <path d="M14 17l2 2" stroke="#3c4043" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </a>

          {/* Download PDF icon */}
          <button
            onClick={onDownload}
            aria-label="Download PDF"
            title="Download PDF"
            style={{
              width: 38,
              height: 38,
              borderRadius: '50%',
              border: 'none',
              background: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 3v12m0 0l-4.5-4.5M12 15l4.5-4.5M4 19h16"
                stroke="#3c4043"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {/* 3-dot Menu */}
          <button
            onClick={() => setShowMoreMenu((m) => !m)}
            aria-label="More options"
            style={{
              width: 38,
              height: 38,
              borderRadius: '50%',
              border: 'none',
              background: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#3c4043">
              <circle cx="12" cy="5" r="1.9" />
              <circle cx="12" cy="12" r="1.9" />
              <circle cx="12" cy="19" r="1.9" />
            </svg>
          </button>

          {showMoreMenu && (
            <div
              style={{
                position: 'absolute',
                top: 42,
                right: 4,
                width: 190,
                backgroundColor: '#ffffff',
                borderRadius: 6,
                boxShadow: '0 8px 24px rgba(0,0,0,0.18)',
                border: '1px solid #e2e4ea',
                zIndex: 30,
                overflow: 'hidden',
              }}
            >
              <button
                onClick={() => {
                  setShowMoreMenu(false);
                  onDownload();
                }}
                style={menuItemStyle}
              >
                Download PDF
              </button>
              <button
                onClick={() => {
                  setShowMoreMenu(false);
                  window.print();
                }}
                style={menuItemStyle}
              >
                Print Certificate
              </button>
              <button
                onClick={() => {
                  setShowMoreMenu(false);
                  onCustomize();
                }}
                style={{ ...menuItemStyle, borderBottom: 'none' }}
              >
                Customize Details
              </button>
            </div>
          )}
        </div>
      </header>

      {/* PDF Page Canvas */}
      <div
        style={{
          flex: 1,
          padding: '10px 0 90px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            width: '100%',
            backgroundColor: '#ffffff',
            boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
            aspectRatio: '842 / 595',
            position: 'relative',
            padding: '4.5% 0 3.5%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            overflow: 'hidden',
          }}
        >
          {/* Top Brand Logo */}
          <div style={{ textAlign: 'center', lineHeight: 1.05 }}>
            <BrandMark variant="cert" />
            <div
              style={{
                fontSize: 'clamp(7.5px, 2vw, 10px)',
                color: '#007cc3',
                marginTop: 2,
                fontWeight: 500,
              }}
            >
              Learn · Build · Grow
            </div>
          </div>

          {/* COURSE COMPLETION CERTIFICATE Header with Vertical Ticks */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '2.5%',
              marginTop: '1%',
            }}
          >
            <div style={{ display: 'flex', gap: 'clamp(3px, 1vw, 6px)', paddingLeft: 2 }}>
              {ticks.map((_, i) => (
                <span
                  key={i}
                  style={{
                    width: 'clamp(1px, 0.35vw, 2px)',
                    height: 'clamp(10px, 2.8vw, 16px)',
                    backgroundColor: '#b4d7ec',
                    display: 'inline-block',
                  }}
                />
              ))}
            </div>

            <div
              style={{
                color: '#007cc3',
                fontSize: 'clamp(10.5px, 3vw, 17px)',
                fontWeight: 400,
                letterSpacing: '0.35px',
                whiteSpace: 'nowrap',
                textAlign: 'center',
              }}
            >
              COURSE COMPLETION CERTIFICATE
            </div>

            <div style={{ display: 'flex', gap: 'clamp(3px, 1vw, 6px)', paddingRight: 2 }}>
              {ticks.map((_, i) => (
                <span
                  key={i}
                  style={{
                    width: 'clamp(1px, 0.35vw, 2px)',
                    height: 'clamp(10px, 2.8vw, 16px)',
                    backgroundColor: '#b4d7ec',
                    display: 'inline-block',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Main Award Content + Side Columns */}
          <div
            style={{
              position: 'relative',
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0 4%',
            }}
          >
            {/* Center Certificate Text */}
            <div style={{ textAlign: 'center', zIndex: 2, maxWidth: '64%' }}>
              <div style={{ fontSize: 'clamp(7.5px, 2vw, 10.5px)', color: '#1f2328' }}>
                The certificate is awarded to
              </div>
              <div
                style={{
                  fontSize: 'clamp(13px, 3.8vw, 20px)',
                  fontWeight: 700,
                  color: '#007cc3',
                  margin: '3% 0',
                }}
              >
                {certData.recipient}
              </div>
              <div style={{ fontSize: 'clamp(7.5px, 2vw, 10.5px)', color: '#1f2328' }}>
                for successfully completing the course
              </div>
              <div
                style={{
                  fontSize: 'clamp(8px, 2.2vw, 11.5px)',
                  fontWeight: 700,
                  color: '#0d1117',
                  margin: '2% 0',
                }}
              >
                {certData.course}
              </div>
              <div style={{ fontSize: 'clamp(7.5px, 2vw, 10.5px)', color: '#1f2328' }}>
                on {certData.completedOn}
              </div>

              {/* Center Branding Lockup */}
              <div style={{ marginTop: '7%', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
                <span
                  style={{
                    fontSize: 'clamp(12px, 3.4vw, 18px)',
                    fontWeight: 700,
                    color: '#007cc3',
                    letterSpacing: '-0.4px',
                  }}
                >
                  Branding
                </span>
                <span
                  style={{
                    width: 48,
                    height: 2,
                    backgroundColor: '#d6613e',
                    marginTop: 2,
                  }}
                />
              </div>

              {/* Congratulations */}
              <div
                style={{
                  marginTop: '4%',
                  fontSize: 'clamp(8.5px, 2.4vw, 12.5px)',
                  fontStyle: 'italic',
                  color: '#d26242',
                }}
              >
                Congratulations! You make us proud!
              </div>
            </div>

            {/* Bottom-Left QR Code */}
            <div
              style={{
                position: 'absolute',
                left: '3.6%',
                bottom: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
              }}
            >
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt="Certificate Verification QR Code"
                  style={{
                    width: 'clamp(56px, 18vw, 96px)',
                    height: 'clamp(56px, 18vw, 96px)',
                    display: 'block',
                  }}
                />
              ) : (
                <div
                  style={{
                    width: 'clamp(56px, 18vw, 96px)',
                    height: 'clamp(56px, 18vw, 96px)',
                    backgroundColor: '#f0f0f0',
                  }}
                />
              )}
              <div
                style={{
                  marginTop: 4,
                  fontSize: 'clamp(5px, 1.35vw, 7.5px)',
                  lineHeight: 1.3,
                  color: '#1f2328',
                }}
              >
                <div>Issued on: {certData.issuedOn}</div>
                <div>
                  To verify, scan the QR code at{' '}
                  <a
                    href={verifyUrl}
                    style={{ color: '#0958d9', textDecoration: 'underline' }}
                  >
                    {verifyDisplayUrl}
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom-Right Signatory */}
            <div
              style={{
                position: 'absolute',
                right: '4%',
                bottom: 0,
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <svg
                width="68"
                height="24"
                viewBox="0 0 100 34"
                fill="none"
                style={{ width: 'clamp(44px, 13vw, 70px)', height: 'auto', marginBottom: 2 }}
              >
                <path
                  d="M10 26 C18 8, 28 30, 38 14 C44 24, 52 16, 62 24 C70 18, 78 10, 88 22"
                  stroke="#23417a"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div
                style={{
                  fontSize: 'clamp(5px, 1.35vw, 7.6px)',
                  lineHeight: 1.25,
                  color: '#1f2328',
                }}
              >
                <div>R. Deshmukh</div>
                <div>Senior Vice President and Head</div>
                <div>Education, Training and Assessment</div>
                <div>Branding</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lavender Floating Action Pill matching frame_078 bottom-right */}
      <button
        className="no-print"
        onClick={onDownload}
        aria-label="Save PDF"
        title="Save Certificate PDF"
        style={{
          position: 'fixed',
          right: 18,
          bottom: 24,
          width: 54,
          height: 54,
          borderRadius: 16,
          backgroundColor: '#e4d7f5',
          border: 'none',
          boxShadow: '0 4px 14px rgba(0, 0, 0, 0.22)',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 30,
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 4v11m0 0l-4-4m4 4l4-4M5 19h14"
            stroke="#1f1a2c"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}

const menuItemStyle = {
  width: '100%',
  padding: '11px 14px',
  textAlign: 'left',
  background: '#ffffff',
  border: 'none',
  borderBottom: '1px solid #eef0f4',
  fontSize: 13.5,
  color: '#1f2328',
  cursor: 'pointer',
};
