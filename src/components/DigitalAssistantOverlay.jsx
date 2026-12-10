import React, { useEffect, useState } from 'react';
import { BrandMark } from './BrandMark';
import { RobotAvatar, RobotMascot } from './RobotMascot';

/**
 * Orchestrates the exact Digital Assistant splash -> compact -> floating drawer -> collapse sequence
 * observed in frames 29-44 of the reference video, and supports interactive chat mode if reopened.
 */
export function DigitalAssistantOverlay({ mode = 'intro', onDismiss }) {
  // subStage: 'splash' | 'compact' | 'drawer' | 'closing'
  const [subStage, setSubStage] = useState(mode === 'interactive' ? 'drawer' : 'splash');
  const [showSkelBars, setShowSkelBars] = useState(mode === 'intro');
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Welcome aboard! How can I help you out?' },
  ]);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    if (mode !== 'intro') return;
    const tBars = setTimeout(() => setShowSkelBars(false), 1200);
    const tCompact = setTimeout(() => setSubStage('compact'), 1650);
    const tDrawer = setTimeout(() => setSubStage('drawer'), 2550);
    const tClosing = setTimeout(() => setSubStage('closing'), 3750);
    const tDone = setTimeout(() => onDismiss(), 4150);

    return () => {
      clearTimeout(tBars);
      clearTimeout(tCompact);
      clearTimeout(tDrawer);
      clearTimeout(tClosing);
      clearTimeout(tDone);
    };
  }, [mode, onDismiss]);

  const handleClose = () => {
    setSubStage('closing');
    setTimeout(() => onDismiss(), 320);
  };

  const handleSend = (e) => {
    e.preventDefault();
    const q = draft.trim();
    if (!q) return;
    setMessages((prev) => [
      ...prev,
      { from: 'user', text: q },
      {
        from: 'bot',
        text: q.toLowerCase().includes('cert')
          ? 'Your "Hands-On Version Control with Git" completion certificate is ready! Tap the eye icon to view it or the cloud icon to download your PDF.'
          : 'You have completed 100% of "Hands-On Version Control with Git". Use the Completion Certificate icons under Learning Progress anytime.',
      },
    ]);
    setDraft('');
  };

  if (subStage === 'splash' || subStage === 'compact') {
    const isCompact = subStage === 'compact';
    return (
      <div
        className="fade-in"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 60,
          maxWidth: 480,
          margin: '0 auto',
          backgroundColor: '#00002a',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          overflow: 'hidden',
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '18px 16px 8px 64px',
            zIndex: 5,
          }}
        >
          <BrandMark variant="splash" />
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              onClick={handleClose}
              aria-label="Minimize Digital Assistant"
              style={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                border: 'none',
                backgroundColor: '#61edc8',
                color: '#000028',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M4 14h6v6M20 10h-6V4M14 10l7-7M10 14l-7 7" stroke="#000028" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {!isCompact && (
              <button
                onClick={handleClose}
                aria-label="Assistant Settings"
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: '50%',
                  border: 'none',
                  backgroundColor: '#61edc8',
                  color: '#000028',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="3" stroke="#000028" strokeWidth="2" />
                  <path
                    d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.51 1.09H21a2 2 0 1 1 0 4h-.09c-.74.07-1.25.49-1.51 1.01z"
                    stroke="#000028"
                    strokeWidth="1.7"
                  />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Robot Center Stage */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            marginTop: isCompact ? -20 : -10,
          }}
        >
            <div
              className={isCompact ? 'robot-float' : ''}
              style={{
                transform: isCompact ? 'translateX(14%) scale(1)' : 'scale(1.32)',
                transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
            <RobotMascot compact={isCompact} size={isCompact ? 148 : 340} />
          </div>

          {/* Splash skeleton placeholders at bottom-left */}
          {!isCompact && showSkelBars && (
            <div
              style={{
                position: 'absolute',
                left: 8,
                bottom: 54,
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                pointerEvents: 'none',
              }}
            >
              <div
                style={{
                  width: 300,
                  height: 38,
                  borderRadius: 8,
                  backgroundColor: 'rgba(218, 224, 232, 0.92)',
                }}
              />
              <div style={{ display: 'flex', gap: 12 }}>
                <div
                  style={{
                    width: 32,
                    height: 28,
                    borderRadius: 6,
                    backgroundColor: 'rgba(218, 224, 232, 0.92)',
                  }}
                />
                <div
                  style={{
                    width: 32,
                    height: 28,
                    borderRadius: 6,
                    backgroundColor: 'rgba(218, 224, 232, 0.92)',
                  }}
                />
              </div>
            </div>
          )}

          {/* Welcome bubble in compact stage */}
          {isCompact && (
            <div
              className="fade-in"
              style={{
                position: 'absolute',
                left: 8,
                bottom: 92,
                backgroundColor: '#03040f',
                color: '#ffffff',
                fontSize: 13.5,
                padding: '11px 16px',
                borderRadius: 6,
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
              }}
            >
              Welcome aboard! How can I help you out?
            </div>
          )}
        </div>
      </div>
    );
  }

  // Stage C / D: Floating right-bottom Assistant Drawer over the Course Page
  const isClosing = subStage === 'closing';
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        maxWidth: 480,
        margin: '0 auto',
        pointerEvents: mode === 'interactive' ? 'auto' : 'none',
      }}
    >
      {/* Subtle scrim matching frame_040 -> frame_045 transition */}
      <div
        onClick={mode === 'interactive' ? handleClose : undefined}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(0, 0, 40, 0.25)',
          opacity: isClosing ? 0 : 1,
          transition: 'opacity 0.32s ease',
        }}
      />

      <div
        style={{
          position: 'absolute',
          right: 0,
          bottom: 0,
          width: '69%',
          height: '62%',
          backgroundColor: '#ffffff',
          boxShadow: '-6px -4px 28px rgba(0, 0, 30, 0.35)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          pointerEvents: 'auto',
          transform: isClosing ? 'translate(105%, 30px)' : 'translate(0, 0)',
          opacity: isClosing ? 0 : 1,
          transition: 'transform 0.36s cubic-bezier(0.32, 0.72, 0, 1), opacity 0.28s ease',
        }}
      >
        {/* Drawer Dark Navy Header */}
        <div
          style={{
            height: 46,
            backgroundColor: '#000028',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            padding: '0 14px',
            gap: 18,
            color: '#ffffff',
            flexShrink: 0,
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M5 9l-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20" stroke="#ffffff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M6 9l6 6 6-6" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="3" stroke="#ffffff" strokeWidth="2" />
            <path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <button
            onClick={handleClose}
            aria-label="Close Digital Assistant"
            style={{
              background: 'none',
              border: 'none',
              color: '#ffffff',
              fontSize: 20,
              lineHeight: 1,
              cursor: 'pointer',
              padding: 4,
            }}
          >
            —
          </button>
        </div>

        {/* Mint Disclaimer Box */}
        <div style={{ padding: '14px 10px 8px', flexShrink: 0 }}>
          <div
            style={{
              backgroundColor: '#7eeed0',
              color: '#000028',
              borderRadius: 6,
              padding: '10px 12px',
              fontSize: 10.2,
              lineHeight: 1.38,
              boxShadow: '0 2px 6px rgba(0, 0, 0, 0.14)',
            }}
          >
            Digital Assistant strives for accuracy but is still learning, so please use discretion
            with its recommendations. Avoid entering personal information unrelated to business
            purposes. To discuss new topics, start a new conversation for best results.
          </div>
        </div>

        {/* Messages */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '10px 10px 8px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            gap: 10,
          }}
        >
          {messages.map((m, idx) =>
            m.from === 'bot' ? (
              <div key={idx} style={{ display: 'flex', alignItems: 'flex-end', gap: 8 }}>
                <RobotAvatar size={28} />
                <div
                  style={{
                    backgroundColor: '#000028',
                    color: '#ffffff',
                    fontSize: 12,
                    lineHeight: 1.35,
                    padding: '9px 12px',
                    borderRadius: 6,
                    maxWidth: '82%',
                  }}
                >
                  {m.text}
                </div>
              </div>
            ) : (
              <div key={idx} style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <div
                  style={{
                    backgroundColor: '#e8eef5',
                    color: '#000028',
                    fontSize: 12,
                    padding: '8px 12px',
                    borderRadius: 6,
                    maxWidth: '82%',
                  }}
                >
                  {m.text}
                </div>
              </div>
            )
          )}
        </div>

        {/* Interactive Input Bar when opened manually */}
        {mode === 'interactive' && (
          <form
            onSubmit={handleSend}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 10px',
              borderTop: '1px solid #e2e6ef',
              backgroundColor: '#fafbfc',
            }}
          >
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Ask about this course..."
              style={{
                flex: 1,
                border: '1px solid #cbd2e0',
                borderRadius: 16,
                padding: '7px 12px',
                fontSize: 12,
                outline: 'none',
              }}
            />
            <button
              type="submit"
              style={{
                backgroundColor: '#000028',
                color: '#61edc8',
                border: 'none',
                borderRadius: 16,
                padding: '7px 12px',
                fontSize: 12,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Send
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
