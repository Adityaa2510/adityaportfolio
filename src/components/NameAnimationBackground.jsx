import { motion } from 'framer-motion';

export const NameAnimationBackground = () => {
  const columns = Array.from({ length: 15 });
  
  return (
    <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[150%] h-[200%] z-[-1] pointer-events-none opacity-40 mix-blend-screen overflow-hidden [mask-image:linear-gradient(to_right,black_30%,transparent_90%)]">
       
       {/* Large Rotating Decryption Rings */}
       <motion.div 
         animate={{ rotateZ: 360 }} 
         transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
         className="absolute top-1/2 left-[25%] -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] border border-[#00FF41]/20 rounded-full"
         style={{ borderStyle: 'dashed', borderWidth: '2px' }}
       />
       <motion.div 
         animate={{ rotateZ: -360 }} 
         transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
         className="absolute top-1/2 left-[25%] -translate-x-1/2 -translate-y-1/2 w-[55rem] h-[55rem] border border-[#D2FF00]/10 rounded-full"
         style={{ borderStyle: 'dotted', borderWidth: '4px' }}
       />

       {/* Vertical Hex/Binary Rain Streams */}
       <div className="absolute inset-0 flex justify-start gap-6 pl-8 opacity-60">
          {columns.map((_, i) => (
             <div key={i} className="relative h-full overflow-hidden w-6">
               <motion.div 
                 animate={{ y: ['-100%', '100%'] }}
                 transition={{ 
                   duration: Math.random() * 10 + 10, 
                   repeat: Infinity, 
                   ease: "linear",
                   delay: Math.random() * -20 
                 }}
                 className="absolute top-0 font-mono text-[10px] text-[#00FF41] whitespace-pre leading-relaxed"
                 style={{ opacity: Math.random() * 0.5 + 0.2 }}
               >
                 {Array.from({length: 50}).map(() => Math.random().toString(16).substring(2, 4).toUpperCase()).join('\n')}
               </motion.div>
             </div>
          ))}
       </div>
       
       {/* Glitching Target/Coordinate Overlay */}
       <motion.div 
         animate={{ opacity: [0, 1, 0, 0.5, 0] }}
         transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
         className="absolute top-[35%] left-[5%] font-mono text-[#ff0033] text-[10px] uppercase tracking-widest bg-black/50 px-2 border border-[#ff0033]/30"
       >
         ERR_SYS_FAULT // FSOCIETY_ROOTKIT_ACTIVE
       </motion.div>
    </div>
  );
};
