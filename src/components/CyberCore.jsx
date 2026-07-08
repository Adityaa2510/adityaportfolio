import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';

export const CyberCore = () => {
  return (
    <div className="relative w-64 h-64 md:w-96 md:h-96 perspective-[1000px]">
      <motion.div 
        animate={{ rotateY: 360, rotateX: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="w-full h-full preserve-3d relative"
      >
        <div className="absolute inset-4 border border-[#2D2D2D] rounded-full [transform:rotateX(75deg)] animate-spin-slow shadow-[0_0_15px_rgba(210,255,0,0.1)]" />
        <div className="absolute inset-4 border border-[#D2FF00]/30 rounded-full [transform:rotateY(75deg)] animate-spin-slow" style={{ animationDirection: 'reverse' }} />
        
        <div className="absolute inset-0 flex items-center justify-center [transform:translateZ(0)]">
          <div className="relative w-24 h-24 md:w-32 md:h-32">
            <motion.div 
              animate={{ boxShadow: ['0 0 10px rgba(210,255,0,0.2)', '0 0 30px rgba(210,255,0,0.4)', '0 0 10px rgba(210,255,0,0.2)'] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 bg-[#1a1a1a]/80 backdrop-blur-md border border-[#D2FF00]/50 flex items-center justify-center"
            >
              <Shield className="w-12 h-12 text-[#D2FF00]" />
            </motion.div>
            
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  y: [0, -50, 0],
                  x: [0, (i % 2 === 0 ? 50 : -50), 0],
                  opacity: [0, 1, 0]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.5,
                  ease: "easeInOut"
                }}
                className="absolute top-1/2 left-1/2 w-1 h-1 bg-[#ffffff] shadow-[0_0_8px_#ffffff]"
              />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};
