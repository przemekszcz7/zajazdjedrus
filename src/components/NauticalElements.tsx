import React from 'react';

/**
 * Waves SVG decoration for section transitions
 */
export const Waves: React.FC<{ color?: string; flip?: boolean }> = ({ 
  color = 'var(--color-bg-secondary)',
  flip = false 
}) => (
  <div className={`waves-container w-full ${flip ? 'rotate-180' : ''}`}>
    <svg 
      viewBox="0 0 1440 120" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto"
      preserveAspectRatio="none"
    >
      <path 
        d="M0 120V60C180 20 360 100 540 60C720 20 900 100 1080 60C1260 20 1440 60 1440 60V120H0Z" 
        fill={color} 
      />
    </svg>
  </div>
);

/**
 * Anchor SVG Icon
 */
export const AnchorIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M12 2v18" />
    <path d="M5 12H2a10 10 0 0 0 20 0h-3" />
    <circle cx="12" cy="5" r="3" />
  </svg>
);

/**
 * Seagull SVG Icon
 */
export const SeagullIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.5" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M2 12c2-2 5-2 7 0s5 2 7 0 5-2 7 0" />
  </svg>
);

/**
 * Fish SVG Icon
 */
export const FishIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M23 12c-2.4-1.2-5.4-1.8-8.5-1.5-1.5-3.5-4.5-6-8.5-6.5-1.5-.2-2.5.5-3 1.5.5 1 1.5 1.5 3 1.5 3 .5 5 2 6 5-1 3-3 4.5-6 5-1.5 0-2.5.5-3 1.5.5 1 1.5 1.7 3 1.5 4-.5 7-3 8.5-6.5 3.1.3 6.1-.3 8.5-1.5z" />
    <circle cx="18" cy="11" r="1" fill="currentColor" />
  </svg>
);

/**
 * Rope SVG Border/Path
 */
export const RopeDivider: React.FC<{ className?: string }> = ({ className }) => (
  <svg 
    width="100%" 
    height="10" 
    viewBox="0 0 400 10" 
    preserveAspectRatio="none"
    className={className}
  >
    <path 
      d="M0 5 Q 10 0, 20 5 T 40 5 T 60 5 T 80 5 T 100 5 T 120 5 T 140 5 T 160 5 T 180 5 T 200 5 T 220 5 T 240 5 T 260 5 T 280 5 T 300 5 T 320 5 T 340 5 T 360 5 T 380 5 T 400 5" 
      fill="none" 
      stroke="var(--color-rope-brown)" 
      strokeWidth="3" 
    />
  </svg>
);

/**
 * Folk Flower SVG
 */
export const FolkFlower: React.FC<{ className?: string }> = ({ className }) => (
  <svg 
    viewBox="0 0 100 100" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <circle cx="50" cy="50" r="10" fill="#FFD54F" />
    <path 
      d="M50 10 Q 60 30, 50 40 Q 40 30, 50 10" 
      fill="#D32F2F" 
    />
    <path 
      d="M50 90 Q 60 70, 50 60 Q 40 70, 50 90" 
      fill="#D32F2F" 
    />
    <path 
      d="M90 50 Q 70 60, 60 50 Q 70 40, 90 50" 
      fill="#D32F2F" 
    />
    <path 
      d="M10 50 Q 30 60, 40 50 Q 30 40, 10 50" 
      fill="#D32F2F" 
    />
    <path 
      d="M78 22 Q 65 40, 55 45 Q 60 35, 78 22" 
      fill="#2196F3" 
    />
    <path 
      d="M22 78 Q 35 60, 45 55 Q 40 65, 22 78" 
      fill="#2196F3" 
    />
    <path 
      d="M78 78 Q 60 65, 55 55 Q 65 60, 78 78" 
      fill="#2196F3" 
    />
    <path 
      d="M22 22 Q 40 35, 45 45 Q 35 40, 22 22" 
      fill="#2196F3" 
    />
  </svg>
);
