import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

export const BlogReader = ({ blog, onBack }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="min-h-screen bg-[#121414] pt-32 pb-24 px-6 text-[#e2e2e2] relative z-20">
    <div className="max-w-3xl mx-auto">
      <button onClick={onBack} className="mb-8 flex items-center gap-2 text-[#D2FF00] font-mono text-[12px] uppercase tracking-widest hover:text-white transition-colors bg-transparent border border-[#2D2D2D] px-4 py-2 hover:border-[#D2FF00] cursor-pointer">
        <ChevronRight className="w-4 h-4 rotate-180" /> Return to Main Node
      </button>
      <div className="mb-12 border-b border-[#2D2D2D] pb-8">
        <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mb-4">{blog.title}</h1>
        <div className="flex gap-4 font-mono text-[10px] text-[#D2FF00] uppercase tracking-widest bg-[#D2FF00]/10 border border-[#D2FF00]/20 px-3 py-2 inline-flex">
          <span>LOG_DATE: {blog.date}</span>
          <span className="border-l border-[#D2FF00]/30 pl-4">DURATION: {blog.readTime}</span>
        </div>
      </div>
      {/* Tiptap / ProseMirror Container */}
      <div className="tiptap ProseMirror" dangerouslySetInnerHTML={{ __html: blog.content }} />
    </div>
  </motion.div>
);
