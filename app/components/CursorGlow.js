'use client';

import { useEffect, useRef, useCallback } from 'react';

export default function CursorGlow() {
  const glowRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    if (glowRef.current) {
      glowRef.current.style.left = e.clientX + 'px';
      glowRef.current.style.top = e.clientY + 'px';
    }
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  return <div className="cursorGlow" ref={glowRef}></div>;
}
