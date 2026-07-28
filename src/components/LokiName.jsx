import { useState, useEffect } from 'react';

export const LokiName = () => {
  const original = "ADITYA PATRO";
  
  // Character mapping for independent letter glitching
  const charMap = {
    
      'A': ['A', '🅰', 'Ａ', '₳', 'ﾑ', 'ₐ', 'ꍏ', '▄▀█'],
      'D': ['D', '🅳', 'Ｄ', 'Đ', 'り', 'ᴅ', 'ꀸ', '█▀▄'],
      'I': ['I', '🅸', 'Ｉ', 'ł', 'ﾉ', 'ᵢ', 'ꀤ', '█'],
      'T': ['T', '🆃', 'Ｔ', '₮', 'ｲ', 'ₜ', '꓄', '▀█▀'],
      'Y': ['Y', '🆈', 'Ｙ', 'Ɏ', 'ﾘ', 'ᵧ', 'ꌩ', '█▄█'],
      'P': ['P', '🅿', 'Ｐ', '₱', 'ｱ', 'ₚ', 'ꉣ', '█▀█'],
      'R': ['R', '🆁', 'Ｒ', 'Ɽ', '尺', 'ᵣ', 'ꋪ', '█▀▄'],
      'O': ['O', '🅾', 'Ｏ', 'Ø', 'の', 'ₒ', 'ꂦ', '█▀█'],
      ' ': [' ', '　', ' ']
    
  };

  const [text, setText] = useState(original);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) {
      setText(original);
      return;
    }

    const interval = setInterval(() => {
      // Split the string and randomize each letter independently
      const glitchedText = original.split('').map(char => {
        if (charMap[char]) {
          // 80% chance to show a glitch variant, 20% chance to show original letter to keep it somewhat readable
          if (Math.random() > 0.2) {
            const variants = charMap[char];
            return variants[Math.floor(Math.random() * variants.length)];
          }
        }
        return char;
      }).join('');
      
      setText(glitchedText);
    }, 120); // 120ms tick rate for the perfect TVA/Loki pacing

    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <h3 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="font-black text-2xl text-white tracking-tight mb-2 min-h-[32px] w-full flex items-center justify-center transition-colors hover:text-[#D2FF00]"
    >
      {text}
    </h3>
  );
};
