import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export const ManifestoPopup = ({ isVisible, onClose }) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ x: -300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -300, opacity: 0 }}
          className="fixed bottom-6 left-6 w-80 bg-[#1a1c1c] border border-[#D2FF00] p-6 shadow-[0_0_20px_rgba(210,255,0,0.2)] z-50 font-mono"
        >
          <button onClick={onClose} className="absolute top-2 right-2 text-[#888] hover:text-[#D2FF00] cursor-pointer">
            <X className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2 text-[#D2FF00] mb-2 text-[10px] uppercase tracking-widest">
            <span className="w-2 h-2 bg-[#D2FF00] animate-pulse" />
            Incoming Transmission
          </div>
          <h4 className="text-white font-bold mb-2">Decrypt Latest Manifesto?</h4>
          <p className="text-[10px] text-[#c6c6c6] mb-4">"Hardening Kubernetes Clusters in 2026"</p>
          <a href="#blogs" onClick={onClose} className="inline-block w-full text-center bg-[#D2FF00] text-black text-[10px] font-bold py-2 uppercase hover:bg-white transition-colors cursor-pointer">
            Read Log
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
