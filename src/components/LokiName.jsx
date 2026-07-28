import { useState, useEffect } from 'react';

export const LokiName = () => {
  const original = "ALEX MERCER";
  
  // Character mapping for independent letter glitching
  const charMap = {
    'A': ['A', '🅰', 'Ａ', '₳', '∀', 'ꍏ', 'A̷', '▲'],
    'L': ['L', '🅻', 'ｌ', 'Ⱡ', 'ן', '꒒', 'L̷', '╚'],
    'E': ['E', '🅴', 'ｅ', 'Ɇ', 'ǝ', 'ꍟ', 'E̷', '£'],
    'X': ['X', '🆇', 'ｘ', 'Ӿ', 'x', 'ꊼ', 'X̷', '✖'],
    ' ': [' ', '　', ' '], // Space remains mostly stable
    'M': ['M', '🅼', 'Ｍ', '₥', 'M', 'ꂵ', 'M̷', '爪'],
    'R': ['R', '🆁', 'ｒ', 'Ɽ', 'ɹ', 'ꋪ', 'R̷', '尺'],
    'C': ['C', '🅲', 'ｃ', '₵', 'ɔ', 'ꉓ', 'C̷', '©']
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
