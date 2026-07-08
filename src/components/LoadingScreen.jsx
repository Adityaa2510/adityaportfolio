import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';

export const LoadingScreen = ({ onComplete }) => {
  const bootLines = [
    "Hello, friend.",
    "Hello, friend? That's lame.",
    "Maybe I should give you a name...",
    "But that's a slippery slope.",
    "Initializing fsociety rootkit v1.0.0... [OK]",
    "Bypassing E-Corp firewalls... [OK]",
    "Decrypting reality... Welcome."
  ];

  const [currentLine, setCurrentLine] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const lineInterval = setInterval(() => {
      setCurrentLine(prev => {
        if (prev < bootLines.length - 1) return prev + 1;
        clearInterval(lineInterval);
        return prev;
      });
    }, 400);

    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(onComplete, 500); 
          return 100;
        }
        return prev + 5;
      });
    }, 100);

    return () => {
      clearInterval(lineInterval);
      clearInterval(progressInterval);
    };
  }, [onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-50 bg-[#000000] flex flex-col items-center justify-center font-mono text-[#e2e2e2] p-8"
    >
      <div className="max-w-2xl w-full text-left">
        <Shield className="w-16 h-16 mb-8 text-[#00FF41] animate-pulse" />
        <div className="space-y-2 mb-8 h-48 text-[12px] uppercase">
          {bootLines.slice(0, currentLine + 1).map((line, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, x: -10 }} 
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2"
            >
              <span className="text-[#00FF41]">{'>'}</span> {line}
            </motion.div>
          ))}
          {currentLine < bootLines.length - 1 && (
            <motion.div animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.5 }}>_</motion.div>
          )}
        </div>
        
        <div className="w-full h-1 bg-[#1a1a1a] overflow-hidden">
          <motion.div 
            className="h-full bg-[#00FF41] shadow-[0_0_10px_#00FF41]"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-2 text-[10px] text-[#c6c6c6] text-right uppercase tracking-widest">{progress}% // FSOCIETY_BOOT</div>
      </div>
    </motion.div>
  );
};
