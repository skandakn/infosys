import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AppShellLoader } from './components/AppShellLoader';
import { CertificateViewer } from './components/CertificateViewer';
import { CoursePage } from './components/CoursePage';
import { CustomizePage } from './components/CustomizePage';
import { DigitalAssistantOverlay } from './components/DigitalAssistantOverlay';
import { EmailView } from './components/EmailView';
import { SkeletonLoader } from './components/SkeletonLoader';
import { VerifyPage } from './components/VerifyPage';

const DEFAULT_CERT_DATA = {
  id: '3fb8a998-064a-47a5-854e-9096dadda62f',
  recipient: 'Shri Ram azad',
  course: 'Hands-On Version Control with Git',
  completedOn: 'December 2, 2026',
  issuedOn: 'Thursday, December 3, 2026',
  duration: '4h 46m',
  author: 'Author 1',
};

function loadInitialCertData() {
  try {
    const saved = localStorage.getItem('infosys_springboard_cert_data') || localStorage.getItem('branding_cert_data');
    const parsed = saved ? JSON.parse(saved) : {};
    const params = new URLSearchParams(window.location.search);
    return {
      ...DEFAULT_CERT_DATA,
      ...parsed,
      ...(params.get('name') ? { recipient: params.get('name') } : {}),
      ...(params.get('course') ? { course: params.get('course') } : {}),
    };
  } catch {
    return DEFAULT_CERT_DATA;
  }
}

export default function App() {
  const [route, setRoute] = useState(() => window.location.pathname || '/');
  const [certData, setCertData] = useState(loadInitialCertData);
  const [slideTransition, setSlideTransition] = useState(false);

  // Website flow stages: 'skeleton' | 'shell' | 'assistant' | 'course'
  const [stage, setStage] = useState(() =>
    window.location.pathname === '/' ? 'skeleton' : 'course'
  );
  const [assistantInteractive, setAssistantInteractive] = useState(false);
  const [showCertModal, setShowCertModal] = useState(false);
  const [downloadBanner, setDownloadBanner] = useState(null); // null | 'downloading' | 'done'
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  const startWebsiteSequence = useCallback((withSlide = false) => {
    clearTimers();
    setSlideTransition(withSlide);
    setAssistantInteractive(false);
    setStage('skeleton');

    const t1 = setTimeout(() => setStage('shell'), 2000);
    const t2 = setTimeout(() => setStage('assistant'), 3050);
    if (withSlide) {
      const tSlide = setTimeout(() => setSlideTransition(false), 350);
      timersRef.current.push(tSlide);
    }
    timersRef.current.push(t1, t2);
  }, []);

  useEffect(() => {
    if (route === '/') {
      startWebsiteSequence(false);
    }
    return clearTimers;
    // Run on initial mount when starting at '/'
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const next = window.location.pathname || '/';
      setRoute(next);
      if (next === '/') {
        setStage('course');
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (route === '/email') {
      document.title = `Your Certificate "${certData.course}" is ready for download`;
    } else if (route === '/certificate') {
      document.title = 'DOC-20261209-WA0032.pdf | Infosys Springboard';
    } else if (route.startsWith('/verify')) {
      document.title = 'Verify Certificate | Infosys Springboard';
    } else {
      document.title = `${certData.course} | Infosys Springboard`;
    }
  }, [route, certData]);

  const navigate = (path) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setRoute(path);
    window.scrollTo(0, 0);
  };

  const handleClickEmailHere = () => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    setRoute('/');
    startWebsiteSequence(true);
  };

  const handleDownloadCertificate = () => {
    const pdfUrl = '/certificate.pdf';

    const a = document.createElement('a');
    a.href = pdfUrl;
    a.download = 'DOC-20261209-WA0032.pdf';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    // Show clean visual download toast (top card on non-Android, unobtrusive pill on Android)
    setDownloadBanner('downloading');
    setTimeout(() => {
      setDownloadBanner('done');
    }, 1150);
    setTimeout(() => {
      setDownloadBanner((cur) => (cur === 'done' ? null : cur));
    }, 6500);
  };

  const isAndroidChrome =
    typeof navigator !== 'undefined' &&
    /Android/i.test(navigator.userAgent) &&
    !/wv|WhatsApp|FBAN|FBAV/i.test(navigator.userAgent);

  return (
    <div className={`mobile-viewport ${slideTransition ? 'slide-in-right' : ''}`}>
      {/* Download Notification Toast */}
      {downloadBanner && !isAndroidChrome && (
        <div
          className="slide-down-banner"
          style={{
            position: 'fixed',
            top: 10,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 'calc(100% - 24px)',
            maxWidth: 446,
            backgroundColor: '#f7f9fc',
            color: '#1f2328',
            borderRadius: 16,
            padding: '12px 16px',
            boxShadow: '0 8px 28px rgba(0, 0, 0, 0.28)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            zIndex: 100,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 4v11m0 0l-4-4m4 4l4-4M5 19h14"
                stroke={downloadBanner === 'done' ? '#0b57d0' : '#00639b'}
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div>
              <div style={{ fontSize: 15, fontWeight: 500, color: '#1f1f1f' }}>
                {downloadBanner === 'downloading' ? 'Downloading file...' : 'File downloaded'}
              </div>
              <div style={{ fontSize: 12.5, color: '#444746', marginTop: 1 }}>
                {downloadBanner === 'downloading'
                  ? 'See notification for download status'
                  : 'DOC-20261209-WA0032.pdf · Infosys Springboard'}
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              setDownloadBanner(null);
              setShowCertModal(true);
            }}
            style={{
              background: 'none',
              border: 'none',
              color: '#0b57d0',
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
              padding: '6px 8px',
            }}
          >
            {downloadBanner === 'downloading' ? 'Details' : 'Open'}
          </button>
        </div>
      )}

      {/* Subtle bottom pill on Android Chrome so it never overlaps Chrome's native top download popup */}
      {downloadBanner && isAndroidChrome && (
        <div
          style={{
            position: 'fixed',
            bottom: 16,
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: '#000028',
            color: '#ffffff',
            borderRadius: 24,
            padding: '10px 16px',
            fontSize: 13,
            boxShadow: '0 6px 20px rgba(0, 0, 0, 0.3)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            zIndex: 100,
            whiteSpace: 'nowrap',
          }}
        >
          <span>
            {downloadBanner === 'downloading' ? 'Preparing certificate PDF...' : 'Certificate saved'}
          </span>
          <button
            onClick={() => {
              setDownloadBanner(null);
              setShowCertModal(true);
            }}
            style={{
              background: 'none',
              border: 'none',
              color: '#61edc8',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            Open Preview
          </button>
        </div>
      )}

      {/* Route Views */}
      {route === '/email' && (
        <EmailView certData={certData} onClickHere={handleClickEmailHere} />
      )}

      {route === '/certificate' && (
        <CertificateViewer
          certData={certData}
          onBack={() => navigate('/')}
          onDownload={handleDownloadCertificate}
          onCustomize={() => navigate('/customize')}
        />
      )}

      {route.startsWith('/verify') && (
        <VerifyPage
          certData={certData}
          onOpenCourse={() => navigate('/')}
          onViewCertificate={() => setShowCertModal(true)}
        />
      )}

      {route === '/customize' && (
        <CustomizePage
          certData={certData}
          onSave={(updated) => {
            setCertData(updated);
            try {
              localStorage.setItem('infosys_springboard_cert_data', JSON.stringify(updated));
            } catch {}
            navigate('/');
          }}
          onCancel={() => navigate('/')}
        />
      )}

      {route === '/' && (
        <>
          {stage === 'skeleton' && <SkeletonLoader />}
          {stage === 'shell' && <AppShellLoader />}
          {(stage === 'assistant' || stage === 'course') && (
            <>
              <CoursePage
                certData={certData}
                onBack={() => navigate('/email')}
                onViewCertificate={() => setShowCertModal(true)}
                onDownloadCertificate={handleDownloadCertificate}
                onOpenAssistant={() => setAssistantInteractive(true)}
                onReplayIntro={() => startWebsiteSequence(false)}
                onOpenCustomize={() => navigate('/customize')}
              />
              {stage === 'assistant' && (
                <DigitalAssistantOverlay
                  mode="intro"
                  onDismiss={() => setStage('course')}
                />
              )}
              {assistantInteractive && (
                <DigitalAssistantOverlay
                  mode="interactive"
                  onDismiss={() => setAssistantInteractive(false)}
                />
              )}
            </>
          )}
        </>
      )}
      {showCertModal && (
        <CertificateViewer
          isModal
          certData={certData}
          onBack={() => setShowCertModal(false)}
          onDownload={handleDownloadCertificate}
          onCustomize={() => {
            setShowCertModal(false);
            navigate('/customize');
          }}
        />
      )}
    </div>
  );
}
