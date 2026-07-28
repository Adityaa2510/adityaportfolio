import { motion } from 'framer-motion';

export const ModernCyberBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#0A0A0A]">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(210,255,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(210,255,0,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at center, transparent 0%, #0A0A0A 80%)' }} />
      <motion.div animate={{ opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 4, repeat: Infinity }} className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i}
            className="absolute w-1 h-1 bg-[#D2FF00] rounded-full shadow-[0_0_8px_2px_rgba(210,255,0,0.5)]"
            style={{ top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%` }}
          />
        ))}
      </motion.div>
    </div>
  );
};
