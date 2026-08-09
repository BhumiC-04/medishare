import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Mascot({ variant, message, buttonText, buttonAction, className, style }) {
  const [inView, setInView] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          // Optional: observer.disconnect(); if we only want it to pop in once
        }
      },
      { threshold: 0.3 }
    );
    
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => observer.disconnect();
  }, []);

  const handleAction = () => {
    if (buttonAction) {
      buttonAction();
    }
  };

  const MascotSvg = () => {
    const strokeProps = { stroke: "#3D2A1A", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };
    return (
      <svg width="150" height="185" viewBox="0 0 100 150" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ overflow: 'visible' }}>
        {/* Shadow */}
        <ellipse cx="50" cy="140" rx="30" ry="6" fill="rgba(0,0,0,0.06)" />
        
        {/* Legs */}
        <line x1="40" y1="100" x2="40" y2="135" {...strokeProps} />
        <line x1="60" y1="100" x2="60" y2="135" {...strokeProps} />
        
        {/* Body (Shirt) */}
        <path d="M30 65 Q 50 50 70 65 L 65 105 L 35 105 Z" fill="var(--color-brand-accent)" {...strokeProps} />
        
        {/* Head */}
        <circle cx="50" cy="40" r="22" fill="#FFEFE5" {...strokeProps} />
        
        {/* Face */}
        <circle cx="43" cy="38" r="2.5" fill="#3D2A1A" />
        <circle cx="57" cy="38" r="2.5" fill="#3D2A1A" />
        <path d="M44 46 Q 50 52 56 46" stroke="#3D2A1A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        
        {/* Arms based on variant */}
        {variant === 'wave' && (
          <>
            {/* Left arm waving */}
            <path d="M30 65 Q 15 50 20 30" fill="none" {...strokeProps} />
            {/* Right arm down */}
            <path d="M70 65 Q 85 80 80 100" fill="none" {...strokeProps} />
          </>
        )}
        
        {variant === 'point' && (
          <>
            {/* Left arm pointing left/up */}
            <path d="M30 65 Q 10 70 5 60" fill="none" {...strokeProps} />
            {/* Right arm down */}
            <path d="M70 65 Q 80 80 75 100" fill="none" {...strokeProps} />
          </>
        )}
        
        {variant === 'stand' && (
          <>
            {/* Both arms down/resting */}
            <path d="M30 65 Q 20 80 25 100" fill="none" {...strokeProps} />
            <path d="M70 65 Q 80 80 75 100" fill="none" {...strokeProps} />
          </>
        )}

        {variant === 'thumbsUp' && (
          <>
            {/* Left arm resting */}
            <path d="M30 65 Q 20 80 25 100" fill="none" {...strokeProps} />
            {/* Right arm thumbs up */}
            <path d="M70 65 Q 90 70 85 50" fill="none" {...strokeProps} />
            <circle cx="85" cy="50" r="4" fill="#FFEFE5" {...strokeProps} />
          </>
        )}

        {/* Name Label */}
        <text x="50" y="155" textAnchor="middle" fill="#636B63" fontSize="12" fontFamily="Caveat, cursive" fontWeight="600">Medi</text>
      </svg>
    );
  };

  return (
    <div ref={containerRef} className={`mascot-container ${className || ''}`} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', zIndex: 40, ...style }}>
      {/* Speech Bubble */}
      <div 
        style={{
          background: 'white',
          border: '2px solid var(--color-brand-accent)',
          borderRadius: '16px',
          padding: '14px 18px',
          maxWidth: '220px',
          boxShadow: '0 8px 24px rgba(61,90,61,0.15)',
          position: 'relative',
          marginBottom: '20px',
          opacity: inView ? 1 : 0,
          transform: inView ? 'scale(1)' : 'scale(0.8)',
          transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
          pointerEvents: inView ? 'auto' : 'none'
        }}
      >
        {/* Tail */}
        <div style={{
          position: 'absolute',
          bottom: '-10px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '16px',
          height: '16px',
          background: 'white',
          borderBottom: '2px solid var(--color-brand-accent)',
          borderRight: '2px solid var(--color-brand-accent)',
          clipPath: 'polygon(100% 0, 0 100%, 100% 100%)',
        }} />
        
        <p style={{ 
          fontFamily: 'Caveat, cursive', 
          fontSize: '1.3rem', 
          lineHeight: 1.2, 
          color: 'var(--color-brand-text)',
          margin: 0,
          textAlign: 'center'
        }}>
          {message}
        </p>
        
        {buttonText && (
          <button 
            onClick={handleAction}
            style={{
              display: 'block',
              width: '100%',
              marginTop: '12px',
              background: 'var(--color-brand-terracotta)',
              color: 'white',
              border: 'none',
              borderRadius: '999px',
              padding: '6px 12px',
              fontSize: '0.9rem',
              fontWeight: 600,
              fontFamily: 'Inter, sans-serif',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(217, 123, 79, 0.25)'
            }}
          >
            {buttonText}
          </button>
        )}
      </div>

      <div style={{ 
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(20px)',
        transition: 'all 0.5s ease 0.1s'
      }}>
        <MascotSvg />
      </div>
    </div>
  );
}
