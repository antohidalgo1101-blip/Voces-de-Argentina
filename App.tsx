import React, { useState } from 'react';
import { ParallaxBackground } from './components/ParallaxBackground';
import { ChatWidget } from './components/ChatWidget';
import { ARTISTS } from './constants';
import { Artist } from './types';
import { ArtistModal } from './components/ArtistModal';

const App: React.FC = () => {
  const [selectedArtist, setSelectedArtist] = useState<Artist | null>(null);

  return (
    <div className="relative min-h-screen">
      <ParallaxBackground />
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 px-6 py-6 flex justify-between items-center mix-blend-difference text-white">
        <h1 className="text-2xl font-display font-bold tracking-tighter">
          ARG<span className="text-neon-cyan">.URBAN</span>
        </h1>
        <div className="hidden md:flex gap-8 font-bold text-sm tracking-widest uppercase">
          <a href="#" className="hover:text-neon-pink transition-colors">Lineup</a>
          <a href="#" className="hover:text-neon-pink transition-colors">Merch</a>
          <a href="#" className="hover:text-neon-pink transition-colors">Tickets</a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative min-h-screen flex items-center justify-center px-6">
        <div className="text-center z-10 space-y-6">
          <p className="text-neon-cyan font-bold tracking-[0.3em] text-sm md:text-base animate-[fadeIn_1s_ease-out]">
            THE SOUND OF THE SOUTH
          </p>
          <h1 className="text-6xl md:text-9xl font-display font-black leading-none text-transparent bg-clip-text bg-gradient-to-b from-white to-white/0 pb-4">
            ARGENTINA<br/>IN THE HOUSE
          </h1>
          <p className="max-w-xl mx-auto text-gray-400 md:text-xl font-light">
            Explora el universo del Trap, Reggaeton y Pop Urbano. Los artistas que rompieron fronteras.
          </p>
          <div className="pt-8">
            <button 
              onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative px-8 py-4 bg-white text-black font-black uppercase tracking-widest text-sm overflow-hidden"
            >
              <div className="absolute inset-0 w-full h-full bg-neon-cyan transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
              <span className="relative z-10 group-hover:text-black transition-colors">Discover Icons</span>
            </button>
          </div>
        </div>
      </header>

      {/* Gallery Section */}
      <section id="gallery" className="relative z-10 py-20 px-4 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ARTISTS.map((artist, index) => (
            <div 
              key={artist.id}
              onClick={() => setSelectedArtist(artist)}
              className={`
                group relative h-[400px] cursor-pointer overflow-hidden rounded-2xl
                ${index === 0 ? 'md:col-span-2 md:row-span-2 md:h-[824px]' : ''}
                ${index === 3 ? 'md:col-span-2' : ''}
                transition-all duration-500 hover:scale-[1.02] hover:z-20
              `}
            >
              {/* Image Container */}
              <div className="absolute inset-0 bg-gray-800">
                <img 
                  src={`https://picsum.photos/seed/${artist.seed}/600/800`} 
                  alt={artist.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-100"
                />
              </div>

              {/* Overlay Gradient */}
              <div className={`absolute inset-0 opacity-40 group-hover:opacity-60 transition-opacity duration-300 bg-gradient-to-t ${artist.color} mix-blend-multiply`} />
              
              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-neon-cyan text-xs font-bold tracking-widest uppercase mb-2 block opacity-0 group-hover:opacity-100 transition-opacity delay-100">
                    {artist.genre}
                  </span>
                  <h3 className="text-3xl md:text-4xl font-display font-bold text-white leading-none mb-2">
                    {artist.name}
                  </h3>
                  <div className="h-1 w-12 bg-neon-pink transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </div>
              </div>

              {/* Shine Effect */}
              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-20 bg-gradient-to-tr from-transparent via-white to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </div>
          ))}
        </div>
      </section>

      {/* Marquee Section */}
      <div className="py-20 overflow-hidden bg-white text-black transform -rotate-1">
        <div className="whitespace-nowrap animate-[marquee_20s_linear_infinite] flex gap-8">
           {[...Array(10)].map((_, i) => (
             <span key={i} className="text-6xl font-display font-black uppercase mx-4">
               Duki • Emilia • Biza • Tini • Wos • Nicki •
             </span>
           ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-black py-12 px-6 text-center text-gray-500 text-sm">
        <p>Designed with Gemini API + React + Tailwind</p>
        <p className="mt-2">All images are sourced from Picsum for demonstration purposes.</p>
      </footer>

      <ArtistModal 
        artist={selectedArtist} 
        onClose={() => setSelectedArtist(null)} 
      />
      <ChatWidget />
      
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
};

export default App;
