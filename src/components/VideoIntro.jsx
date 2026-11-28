import React, { useState, useRef, useEffect } from 'react';

export default function VideoIntro({ onComplete }) {
  const [isFading, setIsFading] = useState(false);
  const videoRef = useRef(null);

  const PLAYBACK_SPEED = 1.75; // Faster video playback
  const FADE_DURATION_MS = 500; // Fast fade-out transition (0.5s)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = PLAYBACK_SPEED;

      videoRef.current.play().catch((e) => {
        console.log('Auto-play was prevented:', e);
        setTimeout(onComplete, 400);
      });
    }
  }, [onComplete]);

  const handleVideoEnd = () => {
    if (isFading) return;
    setIsFading(true);
    setTimeout(() => {
      onComplete?.();
    }, FADE_DURATION_MS);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: '#0f3324',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: isFading ? 0 : 1,
        transition: `opacity ${FADE_DURATION_MS}ms ease-out`,
        pointerEvents: isFading ? 'none' : 'auto',
      }}
    >
      <video
        ref={videoRef}
        src="/intro-video.mp4"
        onEnded={handleVideoEnd}
        muted
        playsInline
        onCanPlay={() => {
          if (videoRef.current) {
            videoRef.current.playbackRate = PLAYBACK_SPEED;
          }
        }}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          position: 'absolute',
        }}
      />

      {!isFading && (
        <button
          onClick={handleVideoEnd}
          style={{
            position: 'absolute',
            bottom: '2rem',
            right: '2rem',
            zIndex: 2,
            background: 'rgba(255,255,255,0.2)',
            color: 'white',
            border: '1px solid rgba(255,255,255,0.5)',
            padding: '0.5rem 1rem',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 'bold',
            backdropFilter: 'blur(4px)',
          }}
        >
          Skip Intro →
        </button>
      )}
    </div>
  );
}