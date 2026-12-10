import React, { useEffect, useState } from 'react';
import { BrandMark } from './BrandMark';

export function AppShellLoader() {
  const [showBadge, setShowBadge] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShowBadge(true), 320);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100dvh',
        backgroundColor: '#000028',
      }}
    >
      {/* Top Navbar */}
      <header
        style={{
          height: 58,
          backgroundColor: '#000028',
          display: 'flex',
          alignItems: 'center',
          padding: '0 14px',
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M19 12H5M5 12L12 19M5 12L12 5"
              stroke="#61edc8"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <BrandMark variant="nav" />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          {/* Search icon */}
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="7" stroke="#61edc8" strokeWidth="2.1" />
            <path d="M20 20L16.5 16.5" stroke="#61edc8" strokeWidth="2.1" strokeLinecap="round" />
          </svg>
          {/* Bell icon */}
          <div style={{ position: 'relative', display: 'inline-flex' }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"
                stroke="#61edc8"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M13.73 21a2 2 0 0 1-3.46 0"
                stroke="#61edc8"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {showBadge && (
              <span
                className="pop-in"
                style={{
                  position: 'absolute',
                  top: -5,
                  right: -6,
                  minWidth: 18,
                  height: 18,
                  borderRadius: 9,
                  backgroundColor: '#a930bd',
                  color: '#ffffff',
                  fontSize: 10.5,
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0 4px',
                }}
              >
                4
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Dark Navy Body */}
      <div style={{ flex: 1, backgroundColor: '#000028' }} />

      {/* Bottom Navigation Bar */}
      <nav
        style={{
          height: 58,
          backgroundColor: '#000028',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-around',
          padding: '4px 6px',
          flexShrink: 0,
        }}
      >
        <BottomNavItem label="Home" icon="home" />
        <BottomNavItem label="Channels" icon="channels" />
        <BottomNavItem label="Quiz Games" icon="quiz" />
        <BottomNavItem label="Blogs" icon="blogs" />
        <BottomNavItem label="More" icon="more" />
      </nav>
    </div>
  );
}

function BottomNavItem({ label, icon }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        color: '#61edc8',
        fontSize: 10.5,
        fontWeight: 500,
      }}
    >
      {icon === 'home' && (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#61edc8">
          <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
        </svg>
      )}
      {icon === 'channels' && (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9.5" fill="#61edc8" />
          <circle cx="12" cy="8.5" r="1.8" fill="#000028" />
          <circle cx="8.8" cy="14" r="1.8" fill="#000028" />
          <circle cx="15.2" cy="14" r="1.8" fill="#000028" />
        </svg>
      )}
      {icon === 'quiz' && (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="5" width="18" height="13" rx="2" stroke="#61edc8" strokeWidth="2" />
          <path d="M12 5V18M3 11.5H12" stroke="#61edc8" strokeWidth="1.8" />
        </svg>
      )}
      {icon === 'blogs' && (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#61edc8">
          <path d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm7 1.5V8h4.5" />
        </svg>
      )}
      {icon === 'more' && (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#61edc8">
          <circle cx="6" cy="12" r="1.9" />
          <circle cx="12" cy="12" r="1.9" />
          <circle cx="18" cy="12" r="1.9" />
        </svg>
      )}
      <span>{label}</span>
    </div>
  );
}
