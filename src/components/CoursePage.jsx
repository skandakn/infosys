import React, { useState } from 'react';
import { BrandMark } from './BrandMark';

export function CoursePage({
  certData,
  onBack,
  onViewCertificate,
  onDownloadCertificate,
  onOpenAssistant,
  onReplayIntro,
  onOpenCustomize,
}) {
  const [expandedDesc, setExpandedDesc] = useState(false);
  const [showProgressTip, setShowProgressTip] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSyllabus, setShowSyllabus] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');

  const modules = [
    { title: '1. Introduction to Version Control Systems', duration: '42m', done: true },
    { title: '2. Installing Git & Repository Fundamentals', duration: '55m', done: true },
    { title: '3. Branching, Merging & Conflict Resolution', duration: '1h 15m', done: true },
    { title: '4. Remote Workflows, Rebasing & Pull Requests', duration: '1h 08m', done: true },
    { title: '5. Hands-On Assessment & Capstone Lab', duration: '46m', done: true },
  ];

  const initialLetter = (certData.recipient || 'S').trim().charAt(0).toUpperCase() || 'S';

  return (
    <div
      style={{
        minHeight: '100dvh',
        backgroundColor: '#f3f4f6',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        paddingBottom: 74,
      }}
    >
      {/* White Top Navigation Bar */}
      <header
        style={{
          height: 56,
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #e5e7eb',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 14px',
          position: 'sticky',
          top: 0,
          zIndex: 25,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <button
            onClick={() => {
              setShowMenu((m) => !m);
              setShowSearch(false);
              setShowNotifications(false);
            }}
            aria-label="Menu"
            style={{
              background: 'none',
              border: 'none',
              padding: 4,
              marginLeft: -4,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#374151',
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 6h16M4 12h16M4 18h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
          <BrandMark variant="nav" />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <button
            onClick={() => {
              setShowSearch((s) => !s);
              setShowNotifications(false);
              setShowMenu(false);
            }}
            aria-label="Search"
            style={{
              background: 'none',
              border: 'none',
              padding: 4,
              cursor: 'pointer',
              color: '#374151',
              display: 'inline-flex',
              alignItems: 'center',
            }}
          >
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.9" />
              <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
            </svg>
          </button>

          <button
            onClick={() => {
              setShowNotifications((n) => !n);
              setShowSearch(false);
              setShowMenu(false);
            }}
            aria-label="Notifications"
            style={{
              background: 'none',
              border: 'none',
              padding: 4,
              cursor: 'pointer',
              color: '#374151',
              position: 'relative',
              display: 'inline-flex',
              alignItems: 'center',
            }}
          >
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
              <path
                d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9zM13.73 21a2 2 0 01-3.46 0"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span
              style={{
                position: 'absolute',
                top: 3,
                right: 3,
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: '#ef4444',
                border: '1.5px solid #ffffff',
              }}
            />
          </button>

          <button
            onClick={onOpenCustomize}
            aria-label="User Profile"
            title="Customize Certificate Details"
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              backgroundColor: '#7c3aed',
              color: '#ffffff',
              border: 'none',
              fontSize: 14,
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            {initialLetter}
          </button>
        </div>

        {/* Search Bar Dropdown */}
        {showSearch && (
          <div
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              backgroundColor: '#ffffff',
              padding: '10px 14px',
              borderBottom: '1px solid #e5e7eb',
              boxShadow: '0 8px 20px rgba(0,0,0,0.08)',
              zIndex: 30,
            }}
          >
            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Infosys Springboard courses, skills, certificates..."
              style={{
                width: '100%',
                padding: '9px 12px',
                borderRadius: 6,
                border: '1px solid #007cc3',
                backgroundColor: '#f9fafb',
                color: '#111827',
                fontSize: 13.5,
                outline: 'none',
              }}
            />
            {searchQuery.trim() && (
              <div style={{ marginTop: 8, fontSize: 12.5, color: '#4b5563', padding: '2px 2px' }}>
                Showing result: <strong style={{ color: '#007cc3' }}>{certData.course}</strong> (Completed)
              </div>
            )}
          </div>
        )}

        {/* Notifications Dropdown */}
        {showNotifications && (
          <div
            style={{
              position: 'absolute',
              top: '100%',
              right: 10,
              width: 300,
              backgroundColor: '#ffffff',
              borderRadius: 10,
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.18)',
              border: '1px solid #e5e7eb',
              zIndex: 30,
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                padding: '10px 14px',
                backgroundColor: '#1f2329',
                color: '#ffffff',
                fontSize: 13.5,
                fontWeight: 600,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span>Notifications</span>
              <button
                onClick={() => setShowNotifications(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#93c5fd',
                  cursor: 'pointer',
                  fontSize: 12,
                }}
              >
                Close
              </button>
            </div>
            {[
              {
                title: `Certificate ready: "${certData.course}"`,
                sub: 'Tap to view your completion certificate',
                action: () => {
                  setShowNotifications(false);
                  onViewCertificate();
                },
              },
              { title: 'Course progress synced (100%)', sub: 'Status updated to Completed' },
              { title: 'Welcome to Infosys Springboard', sub: 'Digital Assistant is ready to help' },
            ].map((item, idx) => (
              <div
                key={idx}
                onClick={item.action}
                style={{
                  padding: '10px 14px',
                  borderBottom: idx < 2 ? '1px solid #f3f4f6' : 'none',
                  cursor: item.action ? 'pointer' : 'default',
                }}
              >
                <div style={{ fontSize: 12.5, fontWeight: 600, color: '#111827' }}>{item.title}</div>
                <div style={{ fontSize: 11.5, color: '#6b7280', marginTop: 2 }}>{item.sub}</div>
              </div>
            ))}
          </div>
        )}
      </header>

      {/* Dark Charcoal Course Hero Banner */}
      <section
        style={{
          background: 'radial-gradient(circle at 60% 35%, #2d333d 0%, #1d2128 65%, #181b20 100%)',
          color: '#ffffff',
          padding: '36px 18px 24px',
          position: 'relative',
        }}
      >
        <button
          onClick={() => setShowMenu((m) => !m)}
          aria-label="Course options"
          style={{
            position: 'absolute',
            top: 14,
            right: 12,
            background: 'none',
            border: 'none',
            color: '#d1d5db',
            padding: 6,
            cursor: 'pointer',
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <circle cx="12" cy="5" r="1.8" />
            <circle cx="12" cy="12" r="1.8" />
            <circle cx="12" cy="19" r="1.8" />
          </svg>
        </button>

        {showMenu && (
          <div
            style={{
              position: 'absolute',
              top: 46,
              right: 12,
              width: 210,
              backgroundColor: '#ffffff',
              borderRadius: 8,
              boxShadow: '0 10px 26px rgba(0,0,0,0.22)',
              border: '1px solid #e5e7eb',
              zIndex: 30,
              overflow: 'hidden',
            }}
          >
            {[
              { label: 'View Certificate', fn: onViewCertificate },
              { label: 'Download Certificate PDF', fn: onDownloadCertificate },
              { label: 'Course Syllabus (5 Modules)', fn: () => setShowSyllabus((s) => !s) },
              { label: 'Customize Details', fn: onOpenCustomize },
              { label: 'Replay Intro Flow', fn: onReplayIntro },
              { label: 'Back to Email', fn: onBack },
            ].map((item, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setShowMenu(false);
                  item.fn();
                }}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  textAlign: 'left',
                  backgroundColor: '#ffffff',
                  border: 'none',
                  borderBottom: idx < 5 ? '1px solid #f3f4f6' : 'none',
                  fontSize: 13.5,
                  color: '#111827',
                  cursor: 'pointer',
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}

        <h1
          style={{
            fontSize: 21,
            fontWeight: 700,
            lineHeight: 1.28,
            color: '#ffffff',
            paddingRight: 30,
            margin: 0,
          }}
        >
          {certData.course}
        </h1>

        <p
          style={{
            marginTop: 10,
            fontSize: 13.5,
            lineHeight: 1.48,
            color: '#d1d5db',
            marginBottom: 0,
          }}
        >
          {expandedDesc ? (
            <>
              This 14-video lab course is the second in a 3-course series on learning how to use Git and
              GitHub. In this hands-on course on Git, participants will solidify their understanding of
              repositories, commits, branching, merging, and collaborative workflows.{' '}
              <button
                onClick={() => setExpandedDesc(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#ffffff',
                  fontWeight: 700,
                  cursor: 'pointer',
                  padding: 0,
                }}
              >
                Less
              </button>
            </>
          ) : (
            <>
              This 14-video lab course is the second in a 3-course series on learning how to use Git and
              GitHub. In this hands-on course on Git, participants will solidify their u...{' '}
              <button
                onClick={() => setExpandedDesc(true)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#ffffff',
                  fontWeight: 700,
                  cursor: 'pointer',
                  padding: 0,
                }}
              >
                More
              </button>
            </>
          )}
        </p>
      </section>

      {/* Start Button */}
      <div style={{ padding: '14px 16px 6px' }}>
        <button
          onClick={() => setShowSyllabus((s) => !s)}
          style={{
            width: '100%',
            height: 42,
            backgroundColor: '#ffffff',
            border: '1px solid #d1d5db',
            borderRadius: 6,
            color: '#1e293b',
            fontSize: 15,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          {showSyllabus ? 'Hide Modules' : 'Start'}
        </button>
      </div>

      {/* Expandable Syllabus when Start is clicked */}
      {showSyllabus && (
        <div
          style={{
            margin: '8px 16px',
            backgroundColor: '#ffffff',
            borderRadius: 12,
            border: '1px solid #e5e7eb',
            padding: 16,
          }}
        >
          <div style={{ fontSize: 15, fontWeight: 700, color: '#111827', marginBottom: 10 }}>
            Course Modules ({modules.length})
          </div>
          {modules.map((m, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '8px 0',
                borderBottom: i < modules.length - 1 ? '1px solid #f3f4f6' : 'none',
                fontSize: 13.5,
                color: '#1f2937',
              }}
            >
              <span>{m.title}</span>
              <span style={{ fontSize: 12, color: '#059669', fontWeight: 600 }}>✓ {m.duration}</span>
            </div>
          ))}
        </div>
      )}

      {/* Learning Progress Card */}
      <section
        style={{
          margin: '10px 16px',
          backgroundColor: '#ffffff',
          borderRadius: 12,
          border: '1px solid #e5e7eb',
          padding: '16px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
          position: 'relative',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <h2 style={{ fontSize: 17, fontWeight: 700, color: '#111827', margin: 0 }}>
            Learning Progress
          </h2>
          <button
            onClick={() => setShowProgressTip((v) => !v)}
            aria-label="Progress help"
            style={{
              width: 18,
              height: 18,
              borderRadius: '50%',
              border: '1.5px solid #4b5563',
              background: 'none',
              color: '#4b5563',
              fontSize: 11,
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              padding: 0,
            }}
          >
            ?
          </button>
        </div>

        {showProgressTip && (
          <div
            style={{
              marginTop: 8,
              padding: '8px 10px',
              backgroundColor: '#f3f4f6',
              borderRadius: 6,
              fontSize: 12.5,
              color: '#374151',
            }}
          >
            Completion is recorded automatically once all modules and assessments are finished.
          </div>
        )}

        <div style={{ marginTop: 12, fontSize: 14, color: '#111827' }}>
          Status: <span style={{ fontWeight: 500 }}>Completed</span>
        </div>

        <p style={{ marginTop: 8, marginBottom: 0, fontSize: 13.5, color: '#4b5563', lineHeight: 1.45 }}>
          Your progress was automatically captured from its source.
        </p>

        <div style={{ borderTop: '1px solid #e5e7eb', margin: '14px 0' }} />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" style={{ color: '#4b5563' }}>
              <path
                d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"
                stroke="currentColor"
                strokeWidth="1.7"
              />
              <path d="M14 2v6h6M8 13h8M8 17h5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
            <span style={{ fontSize: 14, fontWeight: 500, color: '#1f2937' }}>
              Completion Certificate
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <button
              onClick={onViewCertificate}
              aria-label="View Certificate"
              title="View Certificate"
              style={{
                background: 'none',
                border: 'none',
                padding: 4,
                cursor: 'pointer',
                color: '#1f2937',
                display: 'inline-flex',
                alignItems: 'center',
              }}
            >
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
                <path
                  d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </button>

            <button
              onClick={onDownloadCertificate}
              aria-label="Download Certificate"
              title="Download Certificate"
              style={{
                background: 'none',
                border: 'none',
                padding: 4,
                cursor: 'pointer',
                color: '#1f2937',
                display: 'inline-flex',
                alignItems: 'center',
              }}
            >
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
                <path
                  d="M7 18a4.6 4.4 0 01-.9-8.7A5.5 5.5 0 0116.8 8 4 4 0 0118 15.9M12 12v7m0 0l-3-3m3 3l3-3"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Authors/Creators Card */}
      <section
        style={{
          margin: '10px 16px',
          backgroundColor: '#ffffff',
          borderRadius: 12,
          border: '1px solid #e5e7eb',
          padding: '16px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04)',
        }}
      >
        <h2 style={{ fontSize: 17, fontWeight: 700, color: '#111827', margin: 0 }}>
          Authors/Creators
        </h2>
        <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: '50%',
              backgroundColor: '#e5e7eb',
              color: '#4b5563',
              fontSize: 13.5,
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            IS
          </div>
          <span style={{ fontSize: 14.5, fontWeight: 500, color: '#1f2937' }}>
            Infosys Springboard Support
          </span>
        </div>
      </section>

      {/* Floating Blue Digital Assistant Button */}
      <button
        onClick={onOpenAssistant}
        aria-label="Open Digital Assistant"
        style={{
          position: 'fixed',
          right: 16,
          bottom: 72,
          width: 48,
          height: 48,
          borderRadius: '50%',
          backgroundColor: '#2563eb',
          color: '#ffffff',
          border: 'none',
          boxShadow: '0 4px 14px rgba(37, 99, 235, 0.4)',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 24,
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <rect x="5" y="8" width="14" height="10" rx="4" stroke="currentColor" strokeWidth="1.9" />
          <path d="M12 4v4M9 13h.01M15 13h.01" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </button>

      {/* Bottom Navigation Bar */}
      <nav
        style={{
          position: 'fixed',
          bottom: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '100%',
          maxWidth: 480,
          height: 58,
          backgroundColor: '#ffffff',
          borderTop: '1px solid #e5e7eb',
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'center',
          zIndex: 25,
        }}
      >
        {[
          { id: 'home', label: 'Home' },
          { id: 'channels', label: 'Channels' },
          { id: 'quiz', label: 'Quiz Games' },
          { id: 'blogs', label: 'Blogs' },
          { id: 'more', label: 'More' },
        ].map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                background: 'none',
                border: 'none',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 3,
                cursor: 'pointer',
                color: active ? '#007cc3' : '#4b5563',
                fontSize: 11,
                fontWeight: active ? 600 : 500,
                padding: '4px 8px',
              }}
            >
              {tab.id === 'home' && (
                <svg width="20" height="20" viewBox="0 0 24 24" fill={active ? 'currentColor' : 'none'}>
                  <path
                    d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
              {tab.id === 'channels' && (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="6" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.8" />
                  <path d="M10 10l5 2.5-5 2.5V10z" fill="currentColor" />
                </svg>
              )}
              {tab.id === 'quiz' && (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="7" width="18" height="10" rx="5" stroke="currentColor" strokeWidth="1.8" />
                  <path d="M8 12h4M10 10v4M15.5 11.5h.01M17.5 13h.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              )}
              {tab.id === 'blogs' && (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.8" />
                  <path d="M8 9h8M8 13h8M8 17h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              )}
              {tab.id === 'more' && (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <rect x="4" y="4" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.8" />
                  <rect x="14" y="4" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.8" />
                  <rect x="4" y="14" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.8" />
                  <rect x="14" y="14" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              )}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
