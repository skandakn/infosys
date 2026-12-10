import React from 'react';

export function BrandMark({ variant = 'nav' }) {
  if (variant === 'email') {
    return (
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
        <span
          style={{
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: '-0.5px',
            color: '#0b76c8',
            lineHeight: 1,
          }}
        >
          Infosys <span style={{ color: '#e15d2f' }}>Springboard</span>
        </span>
      </div>
    );
  }

  if (variant === 'cert') {
    return (
      <span
        style={{
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: '-0.5px',
          color: '#007cc3',
          lineHeight: 1,
        }}
      >
        Infosys Springboard
      </span>
    );
  }

  if (variant === 'splash') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 0.96 }}>
        <span
          style={{
            fontSize: 23,
            fontWeight: 600,
            letterSpacing: '-0.4px',
            color: '#ffffff',
          }}
        >
          Infosys
        </span>
        <span
          style={{
            fontSize: 13.5,
            fontWeight: 400,
            letterSpacing: '0.1px',
            color: '#ffffff',
            marginTop: 2,
          }}
        >
          Springboard
        </span>
      </div>
    );
  }

  // Default compact header wordmark matching Infosys Springboard light navbar
  return (
    <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 0.96 }}>
      <span
        style={{
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: '-0.4px',
          color: '#007cc3',
        }}
      >
        Infosys
      </span>
      <span
        style={{
          fontSize: 8.5,
          fontWeight: 600,
          letterSpacing: '0.6px',
          color: '#1f2328',
          textTransform: 'uppercase',
          marginTop: 1,
        }}
      >
        Springboard
      </span>
    </div>
  );
}
