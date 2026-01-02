import React, { useState, useEffect } from 'react';

interface TypewriterProps {
  text: string;
  speed?: number;
  onComplete?: () => void;
  className?: string;
  glitch?: boolean;
}

export const Typewriter: React.FC<TypewriterProps> = ({ 
  text, 
  speed = 30, 
  onComplete, 
  className = '',
  glitch = false
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    setDisplayedText('');
    setIsComplete(false);
    let index = 0;
    
    // Randomize speed slightly for human/AI feel
    const typeChar = () => {
      if (index < text.length) {
        setDisplayedText((prev) => prev + text.charAt(index));
        index++;
        const variance = Math.random() * 20;
        setTimeout(typeChar, speed + variance);
      } else {
        setIsComplete(true);
        if (onComplete) onComplete();
      }
    };

    const timeoutId = setTimeout(typeChar, speed);
    return () => clearTimeout(timeoutId);
  }, [text, speed]);

  return (
    <span className={`${className} ${glitch ? 'animate-pulse' : ''} text-glow whitespace-pre-wrap`}>
      {displayedText}
      {!isComplete && <span className="animate-pulse inline-block w-2 h-4 bg-[#33ff33] ml-1 align-middle"></span>}
    </span>
  );
};