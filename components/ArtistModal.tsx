import React, { useEffect, useState } from 'react';
import { Artist } from '../types';
import { generateArtistBio } from '../services/geminiService';

interface ArtistModalProps {
  artist: Artist | null;
  onClose: () => void;
}

export const ArtistModal: React.FC<ArtistModalProps> = ({ artist, onClose }) => {
  const [bio, setBio] = useState<string>("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchBio = async () => {
      if (artist) {
        setLoading(true);
        setBio("");
        const generated = await generateArtistBio(artist.name);
        setBio(generated);
        setLoading(false);
      }
    };
    fetchBio();
  }, [artist]);

  if (!artist) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Content */}
      <div className="relative bg-neutral-900 border border-white/10 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl overflow-hidden flex flex-col md:flex-row animate-[fadeIn_0.3s_ease-out]">
        
        {/* Image Section */}
        <div className={`w-full md:w-1/2 h-64 md:h-auto relative bg-gradient-to-br ${artist.color}`}>
          <img 
            src={`https://picsum.photos/seed/${artist.seed}/800/1000`} 
            alt={artist.name}
            className="w-full h-full object-cover mix-blend-overlay opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 to-transparent md:bg-gradient-to-r" />
          <h2 className="absolute bottom-4 left-4 text-4xl font-display font-bold text-white drop-shadow-lg md:hidden">
            {artist.name}
          </h2>
        </div>

        {/* Info Section */}
        <div className="w-full md:w-1/2 p-8 flex flex-col relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>

          <h2 className="hidden md:block text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 mb-2">
            {artist.name}
          </h2>
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 w-fit mb-6 text-white`}>
            {artist.genre}
          </span>

          <div className="flex-1">
            <h3 className="text-neon-cyan font-bold text-lg mb-2 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"></path><path d="M8.5 8.5v.01"></path><path d="M16 15.5v.01"></path><path d="M12 12v.01"></path><path d="M11 17v.01"></path><path d="M7 14v.01"></path></svg>
              Gemini AI Bio
            </h3>
            {loading ? (
              <div className="space-y-2 animate-pulse">
                <div className="h-4 bg-white/10 rounded w-3/4"></div>
                <div className="h-4 bg-white/10 rounded w-full"></div>
                <div className="h-4 bg-white/10 rounded w-5/6"></div>
              </div>
            ) : (
              <p className="text-gray-300 leading-relaxed text-lg">
                {bio}
              </p>
            )}
          </div>

          <div className="mt-8 pt-6 border-t border-white/10">
            <div className="flex gap-4">
               <button className="flex-1 py-3 bg-white text-black font-bold rounded-lg hover:bg-neon-cyan transition-colors duration-300">
                 Play Top Hits
               </button>
               <button className="px-4 py-3 border border-white/20 rounded-lg hover:bg-white/10 transition-colors">
                 <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path><polyline points="16 6 12 2 8 6"></polyline><line x1="12" y1="2" x2="12" y2="15"></line></svg>
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
