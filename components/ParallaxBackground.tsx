import React, { useEffect, useState } from 'react';

export const ParallaxBackground: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden -z-10 pointer-events-none bg-neon-dark">
      {/* Deep Background - Stars/Noise */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          transform: `translateY(${scrollY * 0.1}px)`
        }}
      />

      {/* Floating Shapes - Layer 1 (Slow) */}
      <div 
        className="absolute top-10 left-10 w-64 h-64 bg-neon-purple rounded-full mix-blend-screen filter blur-[100px] opacity-20 animate-float"
        style={{ transform: `translateY(${scrollY * 0.2}px)` }}
      />
      
      {/* Floating Shapes - Layer 2 (Medium) */}
      <div 
        className="absolute top-1/2 right-0 w-96 h-96 bg-neon-cyan rounded-full mix-blend-screen filter blur-[120px] opacity-20"
        style={{ transform: `translateY(${-scrollY * 0.3}px)` }}
      />

      {/* Floating Shapes - Layer 3 (Fast) */}
      <div 
        className="absolute bottom-0 left-1/3 w-72 h-72 bg-neon-pink rounded-full mix-blend-screen filter blur-[80px] opacity-15"
        style={{ transform: `translateY(${scrollY * 0.5}px)` }}
      />
      
      {/* Grid Overlay */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]"
        style={{ transform: `translateY(${scrollY * 0.05}px)` }}
      />
    </div>
  );
};
