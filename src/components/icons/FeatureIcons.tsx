import React from 'react';

type IconProps = { className?: string; color?: string };

export const ShieldIcon: React.FC<IconProps> = ({ className, color = 'currentColor' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
    <path d="M12 2L4 6v6c0 5.25 3.4 10.15 8 11.35C16.6 22.15 20 17.25 20 12V6l-8-4z" />
    <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const LayersIcon: React.FC<IconProps> = ({ className, color = 'currentColor' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
    <path d="M12 2L2 7l10 5 10-5-10-5z" />
    <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
  </svg>
);

export const BellIcon: React.FC<IconProps> = ({ className, color = 'currentColor' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
    <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 01-3.46 0" strokeLinecap="round" />
  </svg>
);

export const FlutterIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="#40E0D0">
    <path d="M14.314 0L2.3 12 5.7 15.4 21.684 0zm.014 11.072l-7.42 7.42 3.39 3.39 7.42-7.42-3.39-3.39z" />
    <path d="M14.314 11.072L10.924 14.462 17.7 21.24 21.09 17.85z" fill="#007BFF" opacity="0.7" />
  </svg>
);

export const iconMap: Record<string, React.FC<IconProps>> = {
  shield: ShieldIcon,
  layers: LayersIcon,
  bell: BellIcon,
};
