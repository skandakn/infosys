import React, { useState } from 'react';

export function CertificateViewer({ certData, onBack, onDownload, isModal = false }) {
  const [zoom, setZoom] = useState(1);
  const pdfUrl = '/certificate.pdf';
  const previewUrl = '/certificate-preview.png';

  if (isModal) {
    return (
      <div
        onClick={onBack}
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.55)',
          zIndex: 60,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px 12px',
        }}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: 446,
            backgroundColor: '#ffffff',
            borderRadius: 10,
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.35)',
            overflow: 'visible',
          }}
        >
          {/* Floating Close (X) Button */}
          <button
            onClick={onBack}
            aria-label="Close certificate preview"
            style={{
              position: 'absolute',
              top: -16,
              right: -6,
              width: 36,
              height: 36,
              borderRadius: '50%',
              backgroundColor: '#ffffff',
              border: '1px solid #e5e7eb',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.22)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 10,
              color: '#1f2937',
              fontSize: 18,
              fontWeight: 500,
            }}
          >
            ✕
          </button>

          {/* PDF Toolbar matching video */}
          <div
            style={{
              height: 46,
              borderBottom: '1px solid #e5e7eb',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 12px',
              backgroundColor: '#ffffff',
              borderTopLeftRadius: 10,
              borderTopRightRadius: 10,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, color: '#4b5563' }}>
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Open PDF in new tab"
                style={{ color: '#4b5563', display: 'inline-flex', alignItems: 'center' }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.8" />
                  <path d="M9 4v16" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </a>
              <button
                onClick={onDownload}
                title="Download PDF"
                aria-label="Download PDF"
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  color: '#4b5563',
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 3v12m0 0l-4-4m4 4l4-4M4 19h16"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13.5, color: '#374151' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 28,
                  height: 24,
                  border: '1px solid #d1d5db',
                  borderRadius: 4,
                  fontSize: 13,
                  color: '#111827',
                }}
              >
                1
              </span>
              <span style={{ color: '#6b7280' }}>of 1</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <button
                onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.15).toFixed(2)))}
                aria-label="Zoom out"
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: 20,
                  color: '#4b5563',
                  cursor: 'pointer',
                  padding: '0 4px',
                  lineHeight: 1,
                }}
              >
                −
              </button>
              <button
                onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.15).toFixed(2)))}
                aria-label="Zoom in"
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: 18,
                  color: '#4b5563',
                  cursor: 'pointer',
                  padding: '0 4px',
                  lineHeight: 1,
                }}
              >
                +
              </button>
            </div>
          </div>

          {/* Crisp Certificate Page Canvas */}
          <div
            style={{
              backgroundColor: '#f3f4f6',
              padding: '28px 10px',
              overflow: 'auto',
              maxHeight: '72dvh',
              borderBottomLeftRadius: 10,
              borderBottomRightRadius: 10,
            }}
          >
            <div
              style={{
                width: `${Math.round(zoom * 100)}%`,
                minWidth: '100%',
                margin: '0 auto',
                backgroundColor: '#ffffff',
                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.12)',
              }}
            >
              <img
                src={previewUrl}
                alt={`${certData.course} Completion Certificate`}
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Full-page fallback for direct /certificate route
  return (
    <div
      style={{
        minHeight: '100dvh',
        backgroundColor: '#f3f4f6',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <header
        style={{
          height: 54,
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #e5e7eb',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 12px',
        }}
      >
        <button
          onClick={onBack}
          style={{
            background: 'none',
            border: 'none',
            color: '#111827',
            fontSize: 15,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          ← Back
        </button>
        <span style={{ fontSize: 14, fontWeight: 500, color: '#374151' }}>Completion Certificate</span>
        <button
          onClick={onDownload}
          style={{
            background: 'none',
            border: 'none',
            color: '#007cc3',
            fontSize: 14,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Download
        </button>
      </header>
      <div style={{ padding: 16 }}>
        <img
          src={previewUrl}
          alt={`${certData.course} Completion Certificate`}
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            backgroundColor: '#ffffff',
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.12)',
          }}
        />
      </div>
    </div>
  );
}
