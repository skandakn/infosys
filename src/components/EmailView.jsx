import React from 'react';
import { BrandMark } from './BrandMark';

/**
 * Gmail-style Email landing view (/email) for Infosys Springboard.
 * Tapping "here" launches the exact right-to-left slide-in website workflow.
 */
export function EmailView({ certData, onClickHere }) {
  return (
    <div
      style={{
        minHeight: '100dvh',
        backgroundColor: '#ffffff',
        color: '#1f2328',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Gmail Top Action Bar */}
      <div
        style={{
          height: 54,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 14px',
          color: '#444746',
        }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="#444746" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="4" width="18" height="4" rx="1" stroke="#444746" strokeWidth="1.8" />
            <path d="M5 8v11a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8M12 12v5m0 0l-2-2m2 2l2-2" stroke="#444746" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" stroke="#444746" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="5" width="18" height="14" rx="2" stroke="#444746" strokeWidth="1.8" />
            <path d="M3 7l9 6 9-6" stroke="#444746" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="#444746">
            <circle cx="12" cy="5" r="1.8" />
            <circle cx="12" cy="12" r="1.8" />
            <circle cx="12" cy="19" r="1.8" />
          </svg>
        </div>
      </div>

      {/* Email Subject */}
      <div style={{ padding: '6px 18px 14px', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
        <h1 style={{ fontSize: 21, fontWeight: 400, lineHeight: 1.3, color: '#1f1f1f' }}>
          Your Certificate &quot;{certData.course}&quot; is ready for download{' '}
          <span
            style={{
              display: 'inline-block',
              fontSize: 11.5,
              backgroundColor: '#d3e3fd',
              color: '#041e49',
              padding: '2px 7px',
              borderRadius: 4,
              verticalAlign: 'middle',
              fontWeight: 500,
            }}
          >
            Inbox
          </span>
        </h1>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0, marginTop: 4 }}>
          <path
            d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 7.1-1.01L12 2z"
            stroke="#5f6368"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Sender Row */}
      <div style={{ padding: '4px 18px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              backgroundColor: '#58b382',
              color: '#ffffff',
              fontSize: 19,
              fontWeight: 500,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            I
          </div>
          <div>
            <div style={{ fontSize: 14.5, fontWeight: 600, color: '#1f1f1f' }}>
              noreply@infosys... <span style={{ fontWeight: 400, fontSize: 12, color: '#5f6368' }}>3 Dec</span>
            </div>
            <div style={{ fontSize: 12.5, color: '#5f6368' }}>to me ⌄</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, color: '#5f6368' }}>
          <span style={{ fontSize: 18 }}>☺</span>
          <span style={{ fontSize: 18 }}>↩</span>
          <span style={{ fontSize: 18 }}>⋮</span>
        </div>
      </div>

      {/* Email Card Body */}
      <div
        style={{
          margin: '4px 18px',
          border: '1px solid #e1e3e6',
          borderRadius: 2,
          overflow: 'hidden',
          backgroundColor: '#ffffff',
        }}
      >
        {/* Dark Navy Email Header Banner */}
        <div
          style={{
            backgroundColor: '#000028',
            padding: '16px 20px 18px',
            color: '#ffffff',
          }}
        >
          <BrandMark variant="email" />
          <div
            style={{
              marginTop: 14,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              fontSize: 13.5,
              fontWeight: 700,
              letterSpacing: '0.6px',
            }}
          >
            <span style={{ display: 'inline-block', width: 2, height: 15, backgroundColor: '#1976d2' }} />
            <span>INFOSYS SPRINGBOARD</span>
          </div>
        </div>

        {/* Email Message Copy */}
        <div style={{ padding: '24px 20px 30px', fontSize: 14.5, lineHeight: 1.55, color: '#1f1f1f' }}>
          <p>Hi {certData.recipient},</p>

          <p style={{ marginTop: 18 }}>
            Your certificate &quot;{certData.course}&quot; is ready to be downloaded. You can download it
            from{' '}
            <button
              onClick={onClickHere}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                color: '#00899b',
                fontSize: 'inherit',
                fontFamily: 'inherit',
                cursor: 'pointer',
                textDecoration: 'none',
                fontWeight: 500,
              }}
            >
              here
            </button>
            .
          </p>

          <p style={{ marginTop: 18 }}>Have a great day!</p>

          <p style={{ marginTop: 22 }}>
            Thanks,
            <br />
            Your Infosys Springboard Team
          </p>

          <p style={{ marginTop: 20 }}>
            Too many notifications? Click{' '}
            <span style={{ color: '#00899b', cursor: 'pointer' }}>here</span> to unsubscribe.
          </p>
        </div>

        {/* Email Dark Navy Footer */}
        <div
          style={{
            backgroundColor: '#000028',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-around',
            padding: '16px 12px',
            fontSize: 13,
          }}
        >
          <span>FAQ</span>
          <span>Manage Notifications</span>
          <span>Download App</span>
        </div>
      </div>

      {/* Gmail Reply/Forward Buttons */}
      <div style={{ marginTop: 'auto', padding: '16px 14px 20px', display: 'flex', gap: 10 }}>
        <button
          style={{
            flex: 1,
            height: 44,
            borderRadius: 22,
            border: 'none',
            backgroundColor: '#566471',
            color: '#ffffff',
            fontSize: 14,
            fontWeight: 500,
            cursor: 'pointer',
          }}
        >
          ↩ Reply
        </button>
        <button
          style={{
            flex: 1,
            height: 44,
            borderRadius: 22,
            border: 'none',
            backgroundColor: '#566471',
            color: '#ffffff',
            fontSize: 14,
            fontWeight: 500,
            cursor: 'pointer',
          }}
        >
          ↪ Forward
        </button>
      </div>
    </div>
  );
}
