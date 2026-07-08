import { useState, useEffect } from 'react';

export const useTypingEffect = (text, speed = 50, startDelay = 0) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    let timeout;
    let i = 0;

    const startTyping = () => {
      setIsTyping(true);
      const interval = setInterval(() => {
        setDisplayedText(text.substring(0, i + 1));
        i++;
        if (i === text.length) {
          clearInterval(interval);
          setIsTyping(false);
        }
      }, speed);
      return interval;
    };

    if (startDelay) {
      timeout = setTimeout(() => {
        const interval = startTyping();
        timeout = interval;
      }, startDelay);
    } else {
      timeout = startTyping();
    }

    return () => {
      clearTimeout(timeout);
      clearInterval(timeout);
    };
  }, [text, speed, startDelay]);

  return { displayedText, isTyping };
};
