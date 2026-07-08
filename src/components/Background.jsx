import { motion, useScroll, useTransform } from 'framer-motion';

export const Background = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 300]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -300]);

  return (
    <div className="fixed inset-0 z-[-1] bg-[#121414] overflow-hidden">
      {/* Velocity Grid Animated Background */}
      <div className="absolute inset-0 velocity-grid opacity-60" />
      <div className="absolute inset-0 scanline opacity-20 pointer-events-none" />
      
      {/* Tactical Highlights */}
      <motion.div 
        style={{ y: y1 }}
        animate={{ opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] bg-[#D2FF00]/10 rounded-full blur-[120px]"
      />
      <motion.div 
        style={{ y: y2 }}
        className="absolute bottom-[-10%] right-[-10%] w-[40rem] h-[40rem] bg-white/5 rounded-full blur-[150px] pointer-events-none" 
      />
    </div>
  );
};
