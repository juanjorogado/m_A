import React, { useCallback, useEffect, useRef, useState } from 'react';
import './App.css';
import { getMeditationForDate } from './data/meditations';
import IntroScreen from './components/IntroScreen';
import DetailScreen from './components/DetailScreen';

const SWIPE_THRESHOLD = 56;

function App() {
  const [meditation, setMeditation] = useState(() => getMeditationForDate(new Date()));
  const [expanded, setExpanded] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const touchStartYRef = useRef(null);

  /* ── Entrance animation ── */
  useEffect(() => {
    const raf = requestAnimationFrame(() => setLoaded(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  /* ── Keyboard: Escape to go back ── */
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape' && expanded) setExpanded(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expanded]);

  /* ── Online / offline detection ── */
  useEffect(() => {
    const goOnline = () => setIsOffline(false);
    const goOffline = () => setIsOffline(true);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    setIsOffline(!navigator.onLine);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  /* ── Check for a new meditation when the tab becomes visible ── */
  useEffect(() => {
    const checkAndUpdateMeditation = () => {
      setMeditation((current) => {
        const fresh = getMeditationForDate(new Date());
        return current.id !== fresh.id ? fresh : current;
      });
    };
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') checkAndUpdateMeditation();
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    const intervalId = setInterval(checkAndUpdateMeditation, 5 * 60 * 1000);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      clearInterval(intervalId);
    };
  }, []);

  const openDetail = useCallback(() => setExpanded(true), []);
  const closeDetail = useCallback(() => setExpanded(false), []);

  /* ── Vertical swipe: up opens, down closes ── */
  const handleTouchStart = useCallback((event) => {
    touchStartYRef.current = event.changedTouches[0].clientY;
  }, []);

  const handleTouchEnd = useCallback((event) => {
    if (touchStartYRef.current === null) return;
    const deltaY = event.changedTouches[0].clientY - touchStartYRef.current;
    touchStartYRef.current = null;
    if (!expanded && deltaY < -SWIPE_THRESHOLD) openDetail();
    else if (expanded && deltaY > SWIPE_THRESHOLD) closeDetail();
  }, [expanded, openDetail, closeDetail]);

  return (
    <div
      className={`app ${expanded ? 'is-detail' : 'is-intro'} ${loaded ? 'is-loaded' : ''}`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div
        className={`offline-banner ${isOffline ? 'visible' : ''}`}
        role="status"
        aria-live="polite"
      >
        <span aria-hidden="true">⚡</span>
        Sin conexión — la meditación sigue disponible offline
      </div>

      <main className="stage" role="main">
        {expanded ? (
          <DetailScreen meditation={meditation} onBack={closeDetail} />
        ) : (
          <IntroScreen meditation={meditation} onOpen={openDetail} />
        )}
      </main>
    </div>
  );
}

export default App;
