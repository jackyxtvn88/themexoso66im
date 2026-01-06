import React from 'react';

interface IconProps {
  className?: string;
  size?: number;
}

export const CrystalBallIcon: React.FC<IconProps> = ({ className = "w-8 h-8", size = 24 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C8.13 2 5 5.13 5 9C5 11.38 6.19 13.47 8 14.74V17C8 18.1 8.9 19 10 19H14C15.1 19 16 18.1 16 17V14.74C17.81 13.47 19 11.38 19 9C19 5.13 15.87 2 12 2Z" fill="url(#crystalGradient)" stroke="currentColor" strokeWidth="1.5"/>
    <defs>
      <linearGradient id="crystalGradient" x1="12" y1="2" x2="12" y2="19" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#9333EA" stopOpacity="0.8"/>
        <stop offset="50%" stopColor="#7C3AED" stopOpacity="0.9"/>
        <stop offset="100%" stopColor="#6D28D9" stopOpacity="1"/>
      </linearGradient>
    </defs>
    <circle cx="9" cy="8" r="1.5" fill="white" opacity="0.6"/>
    <circle cx="15" cy="8" r="1.5" fill="white" opacity="0.6"/>
    <circle cx="12" cy="11" r="1" fill="white" opacity="0.5"/>
  </svg>
);

export const CalendarIcon: React.FC<IconProps> = ({ className = "w-8 h-8", size = 24 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
    <path d="M3 10H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M8 2V6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M16 2V6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="8" cy="14" r="1" fill="currentColor"/>
    <circle cx="12" cy="14" r="1" fill="currentColor"/>
    <circle cx="16" cy="14" r="1" fill="currentColor"/>
    <circle cx="8" cy="18" r="1" fill="currentColor"/>
    <circle cx="12" cy="18" r="1" fill="currentColor"/>
  </svg>
);

export const SparklesIcon: React.FC<IconProps> = ({ className = "w-8 h-8", size = 24 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L13.5 8.5L20 10L13.5 11.5L12 18L10.5 11.5L4 10L10.5 8.5L12 2Z" fill="url(#sparkleGradient)" stroke="currentColor" strokeWidth="1"/>
    <defs>
      <linearGradient id="sparkleGradient" x1="12" y1="2" x2="12" y2="18" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FCD34D" stopOpacity="1"/>
        <stop offset="50%" stopColor="#FBBF24" stopOpacity="1"/>
        <stop offset="100%" stopColor="#F59E0B" stopOpacity="1"/>
      </linearGradient>
    </defs>
    <circle cx="6" cy="6" r="1" fill="#FCD34D" opacity="0.8"/>
    <circle cx="18" cy="6" r="1" fill="#FCD34D" opacity="0.8"/>
    <circle cx="6" cy="18" r="1" fill="#FCD34D" opacity="0.8"/>
    <circle cx="18" cy="18" r="1" fill="#FCD34D" opacity="0.8"/>
  </svg>
);

export const DiamondIcon: React.FC<IconProps> = ({ className = "w-6 h-6", size = 20 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L15.09 8.26L22 9.27L16 14.14L17.18 21.02L12 17.77L6.82 21.02L8 14.14L2 9.27L8.91 8.26L12 2Z" fill="url(#diamondGradient)" stroke="currentColor" strokeWidth="1.5"/>
    <defs>
      <linearGradient id="diamondGradient" x1="12" y1="2" x2="12" y2="21" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#3B82F6" stopOpacity="1"/>
        <stop offset="50%" stopColor="#2563EB" stopOpacity="1"/>
        <stop offset="100%" stopColor="#1D4ED8" stopOpacity="1"/>
      </linearGradient>
    </defs>
  </svg>
);

export const FireIcon: React.FC<IconProps> = ({ className = "w-6 h-6", size = 20 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8.5 14.5C8.5 16.43 10.07 18 12 18C13.93 18 15.5 16.43 15.5 14.5C15.5 12.57 12 8 12 8C12 8 8.5 12.57 8.5 14.5Z" fill="url(#fireGradient)"/>
    <defs>
      <linearGradient id="fireGradient" x1="12" y1="8" x2="12" y2="18" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F97316" stopOpacity="1"/>
        <stop offset="50%" stopColor="#EA580C" stopOpacity="1"/>
        <stop offset="100%" stopColor="#DC2626" stopOpacity="1"/>
      </linearGradient>
    </defs>
    <path d="M10 12C10 13.1 10.9 14 12 14C13.1 14 14 13.1 14 12C14 10.9 12 9 12 9C12 9 10 10.9 10 12Z" fill="#FCD34D" opacity="0.8"/>
  </svg>
);

export const StarIcon: React.FC<IconProps> = ({ className = "w-6 h-6", size = 20 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L14.09 8.26L20 9.27L15 13.14L16.18 19.02L12 16.77L7.82 19.02L9 13.14L4 9.27L9.91 8.26L12 2Z" fill="url(#starGradient)" stroke="currentColor" strokeWidth="1"/>
    <defs>
      <linearGradient id="starGradient" x1="12" y1="2" x2="12" y2="19" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#10B981" stopOpacity="1"/>
        <stop offset="50%" stopColor="#059669" stopOpacity="1"/>
        <stop offset="100%" stopColor="#047857" stopOpacity="1"/>
      </linearGradient>
    </defs>
  </svg>
);

export const LightningIcon: React.FC<IconProps> = ({ className = "w-6 h-6", size = 20 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" fill="url(#lightningGradient)" stroke="currentColor" strokeWidth="1.5"/>
    <defs>
      <linearGradient id="lightningGradient" x1="12" y1="2" x2="12" y2="22" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FCD34D" stopOpacity="1"/>
        <stop offset="100%" stopColor="#F59E0B" stopOpacity="1"/>
      </linearGradient>
    </defs>
  </svg>
);

export const HeartIcon: React.FC<IconProps> = ({ className = "w-5 h-5", size = 20 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20.84 4.61C20.33 4.1 19.69 3.75 19 3.57C18.31 3.39 17.58 3.39 16.89 3.57C16.2 3.75 15.56 4.1 15.05 4.61L12 7.66L8.95 4.61C7.88 3.54 6.33 3.54 5.26 4.61C4.19 5.68 4.19 7.23 5.26 8.3L8.31 11.35L12 15.04L15.69 11.35L18.74 8.3C19.25 7.79 19.6 7.15 19.78 6.46C19.96 5.77 19.96 5.04 19.78 4.35C19.6 3.66 19.25 3.02 18.74 2.51L20.84 4.61Z" fill="#EF4444" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
);

export const PencilIcon: React.FC<IconProps> = ({ className = "w-5 h-5", size = 20 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11 4H4C3.45 4 3 4.45 3 5V19C3 19.55 3.45 20 4 20H18C18.55 20 19 19.55 19 19V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M18.5 2.5C18.89 2.11 19.48 2.11 19.87 2.5L21.5 4.13C21.89 4.52 21.89 5.11 21.5 5.5L12.5 14.5H10.5V12.5L19.5 3.5L18.5 2.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const LockIcon: React.FC<IconProps> = ({ className = "w-5 h-5", size = 20 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
    <path d="M7 11V7C7 4.79 8.79 3 11 3C13.21 3 15 4.79 15 7V11" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="12" cy="16" r="1.5" fill="currentColor"/>
  </svg>
);

export const UnlockIcon: React.FC<IconProps> = ({ className = "w-5 h-5", size = 20 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
    <path d="M9 11V7C9 5.34 10.34 4 12 4C13.66 4 15 5.34 15 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="12" cy="16" r="1.5" fill="currentColor"/>
  </svg>
);

export const CommentIcon: React.FC<IconProps> = ({ className = "w-5 h-5", size = 20 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const BlockIcon: React.FC<IconProps> = ({ className = "w-5 h-5", size = 20 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/>
    <path d="M4.93 4.93L19.07 19.07" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

export const TrashIcon: React.FC<IconProps> = ({ className = "w-5 h-5", size = 20 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 6H5H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.0391 5 20.5304 5 20V6H19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10 11V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M14 11V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

export const ChartIcon: React.FC<IconProps> = ({ className = "w-5 h-5", size = 20 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 3V21H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M7 16L12 11L16 15L21 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M21 10H16V15H21V10Z" fill="currentColor"/>
  </svg>
);

export const CrownIcon: React.FC<IconProps> = ({ className = "w-5 h-5", size = 20 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 16L3 7L8.5 10L12 4L15.5 10L21 7L19 16H5Z" fill="url(#crownGradient)" stroke="currentColor" strokeWidth="1.5"/>
    <defs>
      <linearGradient id="crownGradient" x1="12" y1="4" x2="12" y2="16" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FCD34D" stopOpacity="1"/>
        <stop offset="100%" stopColor="#F59E0B" stopOpacity="1"/>
      </linearGradient>
    </defs>
    <circle cx="7" cy="18" r="1" fill="#FCD34D"/>
    <circle cx="12" cy="18" r="1" fill="#FCD34D"/>
    <circle cx="17" cy="18" r="1" fill="#FCD34D"/>
  </svg>
);

export const ShieldIcon: React.FC<IconProps> = ({ className = "w-5 h-5", size = 20 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L4 5V11C4 16.55 7.16 21.74 12 23C16.84 21.74 20 16.55 20 11V5L12 2Z" fill="url(#shieldGradient)" stroke="currentColor" strokeWidth="1.5"/>
    <defs>
      <linearGradient id="shieldGradient" x1="12" y1="2" x2="12" y2="23" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#3B82F6" stopOpacity="1"/>
        <stop offset="100%" stopColor="#1D4ED8" stopOpacity="1"/>
      </linearGradient>
    </defs>
    <path d="M9 12L11 14L15 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const ClockIcon: React.FC<IconProps> = ({ className = "w-5 h-5", size = 20 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/>
    <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

export const CheckIcon: React.FC<IconProps> = ({ className = "w-5 h-5", size = 20 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" fill="#10B981" stroke="currentColor" strokeWidth="2"/>
    <path d="M9 12L11 14L15 10" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const XIcon: React.FC<IconProps> = ({ className = "w-5 h-5", size = 20 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" fill="#EF4444" stroke="currentColor" strokeWidth="2"/>
    <path d="M15 9L9 15M9 9L15 15" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
  </svg>
);

// Badge Icon Component - renders icon based on badge id
export const BadgeIcon: React.FC<{ badgeId: string; className?: string; size?: number }> = ({ badgeId, className = "w-4 h-4", size = 16 }) => {
  switch (badgeId) {
    case 'expert':
      return <DiamondIcon className={className} size={size} />;
    case 'popular':
      return <FireIcon className={className} size={size} />;
    case 'active':
      return <StarIcon className={className} size={size} />;
    default:
      return null;
  }
};

