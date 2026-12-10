import React, { useState } from 'react';

export function CertificateViewer({ certData, onBack, onDownload, onCustomize }) {
  const [showMoreMenu, setShowMoreMenu] = useState(false);

  const verifyUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/verify/${encodeURIComponent(certData.id)}?name=${encodeURIComponent(
          certData.recipient
        )}&course=${encodeURIComponent(certData.course)}`
      : `https://verify.infosys-springboard.local/${certData.id}`;

  const pdfUrl = '/certificate.pdf';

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
              maxWidth: 210,
            }}
          >
            DOC-20261209-WA0032.pdf
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, position: 'relative' }}>
          {/* Inspect / Verify icon */}
          <a
            href={verifyUrl}
            aria-label="Verify Certificate"
            title="Verify Certificate"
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
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setShowMoreMenu(false)}
                style={{ ...menuItemStyle, display: 'block', textDecoration: 'none' }}
              >
                Open PDF in New Tab
              </a>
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

      {/* Embedded Certificate PDF */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#525659',
        }}
      >
        <iframe
          src={`${pdfUrl}#view=FitH`}
          title="Infosys Springboard Certificate PDF"
          style={{
            width: '100%',
            flex: 1,
            minHeight: 'calc(100dvh - 112px)',
            border: 'none',
            backgroundColor: '#525659',
          }}
        />
        <div
          className="no-print"
          style={{
            backgroundColor: '#ffffff',
            borderTop: '1px solid #e1e3e8',
            padding: '10px 14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
          }}
        >
          <span style={{ fontSize: 12.5, color: '#585785' }}>
            Infosys Springboard Certificate
          </span>
          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: '#007cc3',
              textDecoration: 'none',
            }}
          >
            Open Full PDF
          </a>
        </div>
      </div>

      {/* Lavender Floating Action Pill */}
      <button
        className="no-print"
        onClick={onDownload}
        aria-label="Save PDF"
        title="Save Certificate PDF"
        style={{
          position: 'fixed',
          right: 18,
          bottom: 64,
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
