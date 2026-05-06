'use client';

import { useEffect, useRef } from 'react';

export default function Particles() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const particleCount = 40;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      
      // Random properties for each particle
      const size = Math.random() * 3 + 1; // 1px to 4px
      const left = Math.random() * 100; // 0% to 100%
      const duration = Math.random() * 10 + 10; // 10s to 20s
      const delay = Math.random() * -20; // negative delay to start immediately
      const opacity = Math.random() * 0.3 + 0.1; // 0.1 to 0.4
      
      // Set styles
      particle.className = 'absolute bottom-0 rounded-full bg-white animate-float-particle pointer-events-none';
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${left}%`;
      particle.style.opacity = '0'; // Starts invisible, animation controls opacity
      particle.style.setProperty('--dur', `${duration}s`);
      particle.style.setProperty('--del', `${delay}s`);
      // Subtle glow for larger particles
      if (size > 2) {
        particle.style.boxShadow = '0 0 10px rgba(255, 255, 255, 0.4)';
      }
      
      fragment.appendChild(particle);
    }

    container.appendChild(fragment);

    return () => {
      if (container) container.innerHTML = '';
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 z-[2] overflow-hidden pointer-events-none"
      aria-hidden="true"
    />
  );
}
