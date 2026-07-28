import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';
import { ModernCyberBackground } from './ModernCyberBackground';

export const LoadingScreen = ({ onComplete }) => {
  const [hasStarted, setHasStarted] = useState(false);
  const videoRef = useRef(null);

  const startExperience = () => {
    // 1. First, tell the state to show the video component
    setHasStarted(true);
  };

  // 2. Once the component renders, attempt to play it
  useEffect(() => {
    if (hasStarted && videoRef.current) {
      videoRef.current.play().catch(e => {
        console.log("Play failed (expected in preview environment)", e);
        // Fallback: If video file isn't found, auto-skip after 1.5 seconds
        setTimeout(onComplete, 1500);
      });
    }
  }, [hasStarted, onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-[100] bg-[#050505] overflow-hidden flex flex-col items-center justify-center p-4"
    >
      <ModernCyberBackground />

      {/* Manual Skip Button — fixed to the actual viewport so it's always visible,
          regardless of monitor scale/centering or screen height */}
      {hasStarted && (
        <button 
          onClick={onComplete} 
          className="fixed top-4 right-4 md:top-6 md:right-6 text-[#D2FF00] font-mono text-[10px] uppercase tracking-widest border border-[#D2FF00]/50 px-4 py-2 hover:bg-[#D2FF00] hover:text-black transition-colors z-[110] cursor-pointer bg-[#050505]/60 backdrop-blur-sm"
        >
          [ Skip Sequence ]
        </button>
      )}
      
      {!hasStarted ? (
        <button 
          onClick={startExperience}
          className="relative z-50 group flex flex-col items-center gap-4 animate-pulse cursor-pointer"
        >
          <div className="w-20 h-20 border-2 border-[#D2FF00] rounded-full flex items-center justify-center hover:bg-[#D2FF00] transition-colors">
            <Zap className="w-10 h-10 text-[#D2FF00] group-hover:text-black" />
          </div>
          <span className="text-[#D2FF00] font-mono text-sm tracking-[0.5em] uppercase">Start Experience</span>
        </button>
      ) : (
        <div className="relative z-10 flex flex-col items-center transform scale-100 md:scale-105 mt-12 md:mt-0 w-full max-w-[95vw]">

          {/* CRT Monitor Outer Shell */}
          <div className="p-5 md:p-10 bg-[#1e1e1e] rounded-[2.5rem] border-t border-l border-white/10 shadow-[30px_30px_80px_rgba(0,0,0,0.9),-5px_-5px_20px_rgba(255,255,255,0.05)] relative z-20 w-full max-w-5xl">
            {/* Monitor Vents */}
            <div className="absolute top-5 left-1/2 -translate-x-1/2 flex gap-4 opacity-80 hidden md:flex">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="w-14 h-2 bg-[#0a0a0a] rounded-full border-b border-white/5 shadow-inner" />
              ))}
            </div>
            
            {/* Bezel */}
            <div className="bg-[#0a0a0a] p-4 md:p-8 rounded-3xl shadow-[inset_0_0_30px_rgba(0,0,0,1)] relative mt-4 md:mt-8">
              {/* The Actual Screen */}
              <div className="relative rounded-2xl overflow-hidden border border-[#00FF41]/20 shadow-[0_0_40px_rgba(0,255,65,0.15)_inset] bg-[#051005]">
                {/* CRT Scanline effect over video */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] pointer-events-none z-10 opacity-70" />
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-black/80 pointer-events-none z-10" />

                <video 
                  ref={videoRef}
                  src="/i_want_a_matrix_theme.mp4" 
                  playsInline
                  onEnded={onComplete}
                  onError={() => setTimeout(onComplete, 500)}
                  className="w-full h-auto max-h-[70vh] object-contain relative z-0 mix-blend-screen"
                />
              </div>
            </div>
          </div>
          
          {/* Monitor Stand/Neck */}
          <div className="w-56 md:w-72 h-16 bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a] rounded-b-[2.5rem] border-x border-b border-white/5 relative z-10 flex justify-center pt-3 shadow-2xl">
             <div className="w-40 md:w-48 h-1.5 bg-black/60 rounded-full" />
          </div>
          {/* Monitor Base */}
          <div className="w-80 md:w-[45rem] h-8 md:h-10 bg-[#161616] rounded-t-3xl rounded-b-lg shadow-[0_30px_60px_rgba(0,0,0,1)] border-t border-white/10 relative z-0 -mt-3 flex justify-center items-end pb-2">
             <div className="w-72 md:w-[36rem] h-1.5 md:h-2 bg-black/40 rounded-full" />
          </div>
        </div>
      )}
    </motion.div>
  );
};
