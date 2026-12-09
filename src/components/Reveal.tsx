import { ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  animateIn: string;
  delay?: number;
  className?: string;
}

// Keep the existing section wrapper API while avoiding scroll-triggered motion.
export default function Reveal({ children, className }: RevealProps) {
  return <div className={className}>{children}</div>;
}
