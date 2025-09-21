import { cn } from '@/lib/utils';
import React from 'react';

interface GlitchedTextProps {
  text: string;
  context?: 'title' | 'body' | 'code';
  className?: string;
}

const GlitchedText = ({ text, className }: GlitchedTextProps) => {
  return (
    <span className={cn('glitch-text', className)} data-text={text}>
      {text}
    </span>
  );
};

export default GlitchedText;
