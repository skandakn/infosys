import React from 'react';
import { BrandMark } from './BrandMark';

export function VerifyPage({ certData, onOpenCourse, onViewCertificate }) {
  return (
    <div
      style={{
        minHeight: '100dvh',
        backgroundColor: '#f3f3ee',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <header
        style={{
          height: 56,
          backgroundColor: '#000028',
          padding: '0 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <BrandMark variant="nav" />
        <span style={{ color: '#61edc8', fontSize: 12.5, fontWeight: 600 }}>
          Credential Verification
        </span>
      </header>

      <div style={{ padding: 16 }}>
        <div
          style={{
            backgroundColor: '#ffffff',
            borderRadius: 8,
            border: '1px solid #d5d7e2',
            padding: 20,
            boxShadow: '0 4px 16px rgba(0,0,40,0.08)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                backgroundColor: '#61edc8',
                color: '#000028',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: 18,
              }}
            >
              ✓
            </div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#000028' }}>
                Verified Completion Certificate
              </div>
              <div style={{ fontSize: 12, color: '#585785' }}>Issued by Infosys Springboard</div>
            </div>
          </div>

          <div
            style={{
              marginTop: 18,
              borderTop: '1px solid #eaecf2',
              paddingTop: 14,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              fontSize: 14,
            }}
          >
            <div>
              <span style={{ color: '#585785' }}>Recipient: </span>
              <strong style={{ color: '#000028' }}>{certData.recipient}</strong>
            </div>
            <div>
              <span style={{ color: '#585785' }}>Course: </span>
              <strong style={{ color: '#000028' }}>{certData.course}</strong>
            </div>
            <div>
              <span style={{ color: '#585785' }}>Completed On: </span>
              <strong>{certData.completedOn}</strong>
            </div>
            <div>
              <span style={{ color: '#585785' }}>Issued On: </span>
              <strong>{certData.issuedOn}</strong>
            </div>
            <div>
              <span style={{ color: '#585785' }}>Certificate ID: </span>
              <code style={{ fontSize: 12, color: '#007cc3' }}>{certData.id}</code>
            </div>
          </div>

          <div style={{ marginTop: 20, display: 'flex', gap: 10 }}>
            <button
              onClick={onViewCertificate}
              style={{
                flex: 1,
                height: 40,
                borderRadius: 6,
                border: 'none',
                backgroundColor: '#61edc8',
                color: '#000028',
                fontWeight: 600,
                fontSize: 13.5,
                cursor: 'pointer',
              }}
            >
              View Certificate
            </button>
            <button
              onClick={onOpenCourse}
              style={{
                flex: 1,
                height: 40,
                borderRadius: 6,
                border: '1.5px solid #000028',
                backgroundColor: '#ffffff',
                color: '#000028',
                fontWeight: 600,
                fontSize: 13.5,
                cursor: 'pointer',
              }}
            >
              Course Page
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
