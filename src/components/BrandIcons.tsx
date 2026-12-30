import React from 'react';

interface IconProps {
  className?: string;
}

/**
 * Custom geometric icons strictly following the Sangão Redes Esportivas
 * Brand Manual palette (#FE0008 Red, #000000 Black, #FBFBFB White, #B3B3B3 Gray)
 * and rounded-geometric visual language.
 */

export const PortabilityAdjustIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path d="M5 9.5H23M5 18.5H23" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
    <rect x="8.5" y="6" width="5" height="7" rx="2.5" fill="#FE0008" stroke="currentColor" strokeWidth="1.8" />
    <rect x="14.5" y="15" width="5" height="7" rx="2.5" fill="#000000" stroke="currentColor" strokeWidth="2.1" />
    <circle cx="17" cy="18.5" r="1.2" fill="#FE0008" />
  </svg>
);

export const TournamentStandardIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <rect x="4" y="6.5" width="20" height="13.5" rx="3.2" stroke="currentColor" strokeWidth="2.1" />
    <path d="M4 10.5H24" stroke="#FE0008" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M10.5 10.5V20M17.5 10.5V20M4 15.2H24" stroke="currentColor" strokeWidth="1.6" strokeOpacity="0.65" />
    <path d="M4 20V23M24 20V23" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
  </svg>
);

export const CoastalResistanceIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      d="M14 4.2L22 7.5V13.8C22 18.8 18.6 22.4 14 24.2C9.4 22.4 6 18.8 6 13.8V7.5L14 4.2Z"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
    <circle cx="14" cy="11.5" r="2.6" fill="#FE0008" />
    <path
      d="M9.5 17.5C11 16.2 12.5 16.2 14 17.5C15.5 18.8 17 18.8 18.5 17.5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

export const CustomArenaIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <rect x="4.5" y="5.5" width="19" height="17" rx="3.5" stroke="currentColor" strokeWidth="2.1" />
    <path d="M14 5.5V22.5" stroke="#FE0008" strokeWidth="2.2" strokeDasharray="2.5 2.5" strokeLinecap="round" />
    <circle cx="9.2" cy="14" r="2" stroke="currentColor" strokeWidth="1.9" />
    <circle cx="18.8" cy="14" r="2" stroke="currentColor" strokeWidth="1.9" />
  </svg>
);

export const AntiUvSunIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <circle cx="14" cy="14" r="4.8" stroke="currentColor" strokeWidth="2.1" />
    <circle cx="14" cy="14" r="1.8" fill="#FE0008" />
    <path
      d="M14 4.2V6.6M14 21.4V23.8M4.2 14H6.6M21.4 14H23.8M7.1 7.1L8.8 8.8M19.2 19.2L20.9 20.9M20.9 7.1L19.2 8.8M8.8 19.2L7.1 20.9"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
    />
  </svg>
);

export const BrassGrommetIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <circle cx="14" cy="14" r="8.5" stroke="currentColor" strokeWidth="2.1" />
    <circle cx="14" cy="14" r="4" stroke="#FE0008" strokeWidth="2.2" />
    <path
      d="M14 5.5V9.8M22.5 14H18.2M14 22.5V18.2M5.5 14H9.8"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeOpacity="0.55"
    />
  </svg>
);

export const EpoxySteelIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path d="M14 4.5L22.5 9.2L14 13.9L5.5 9.2L14 4.5Z" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round" />
    <path d="M5.5 14.3L14 19L22.5 14.3" stroke="#FE0008" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M5.5 19.1L14 23.8L22.5 19.1" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const FactoryWarrantyIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <circle cx="14" cy="13" r="7.8" stroke="currentColor" strokeWidth="2.1" />
    <path d="M10.8 13.1L13.1 15.4L17.6 10.6" stroke="#FE0008" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M10.2 19.8L8.8 24.4L14 22.4L19.2 24.4L17.8 19.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Official 5 Brand Values icons (Manual Page 11: Conexão, Paixão, Qualidade, Inovação, Espírito Esportivo) */
export const ValueConnectionIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M10 13a5 5 0 0 0 7.07 0l2.12-2.12a5 5 0 0 0-7.07-7.07L10.9 5"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M14 11a5 5 0 0 0-7.07 0l-2.12 2.12a5 5 0 0 0 7.07 7.07L13.1 19"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

export const ValuePassionIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 20.5s-7.5-4.7-9.2-9C1.5 8.1 3.7 5 7.1 5c2 0 3.7 1.1 4.9 2.7C13.2 6.1 14.9 5 16.9 5c3.4 0 5.6 3.1 4.3 6.5-1.7 4.3-9.2 9-9.2 9Z"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
  </svg>
);

export const ValueQualityIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 3.2L19.5 6.2V12C19.5 16.7 16.3 20 12 21.5C7.7 20 4.5 16.7 4.5 12V6.2L12 3.2Z"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
  </svg>
);

export const ValueInnovationIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.8 10.6c.7.6 1.2 1.4 1.3 2.4h5c.1-1 .6-1.8 1.3-2.4A6 6 0 0 0 12 3Z"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ValueSportsmanshipIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M3.5 12.5L7.5 8.5L11.5 12.5L15.5 8.5L20.5 13.5M6.5 15.5L9.5 18.5C10.8 19.8 13.2 19.8 14.5 18.5L18.5 14.5"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Official Shark Mascot Fin & Wave Emblem (inspired by Brand Manual Pages 30-31) */
export const SharkFinEmblem: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 30C17 19 25 11 35 8C32.5 15.5 32.5 23.5 35.5 30H12Z"
      fill="#FBFBFB"
    />
    <path
      d="M27.5 14.5C25.5 18.5 24.8 23.5 25.5 27.5"
      stroke="#FE0008"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M7 35.5C11 33 15 33 19 35.5C23 38 27 38 31 35.5C35 33 38 33 41 35.5"
      stroke="#FE0008"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    <path
      d="M10 41C13.5 39 17 39 20.5 41C24 43 27.5 43 31 41C34.5 39 36.5 39 39 41"
      stroke="#B3B3B3"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Official Base Network Graphic (Manual Pages 5, 21, 40):
 * Organic mesh lines representing union + pulsing red connection nodes representing people.
 */
export const SangaoNetworkGraphic: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 420 320"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <g stroke="#FBFBFB" strokeOpacity="0.22" strokeWidth="1">
      <path d="M35 55 L110 40 L195 62 L290 36 L382 58" />
      <path d="M28 135 L115 118 L205 142 L298 112 L390 132" />
      <path d="M40 218 L128 205 L218 228 L308 198 L384 214" />
      <path d="M52 292 L140 282 L226 294 L318 278 L374 288" />
      <path d="M35 55 L28 135 L40 218 L52 292" />
      <path d="M110 40 L115 118 L128 205 L140 282" />
      <path d="M195 62 L205 142 L218 228 L226 294" />
      <path d="M290 36 L298 112 L308 198 L318 278" />
      <path d="M382 58 L390 132 L384 214 L374 288" />
      <path d="M110 40 L205 142 M195 62 L298 112 M115 118 L218 228 M298 112 L218 228" strokeOpacity="0.12" />
    </g>
    {/* White minor mesh nodes */}
    {[
      [110, 40], [195, 62], [290, 36], [28, 135], [115, 118],
      [298, 112], [390, 132], [40, 218], [218, 228], [308, 198],
      [140, 282], [226, 294], [318, 278],
    ].map(([cx, cy]) => (
      <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.2" fill="#FBFBFB" fillOpacity="0.7" />
    ))}
    {/* Red pulsing connection nodes (Manual Page 40 tip) */}
    {[
      { cx: 35, cy: 55, delay: '0s' },
      { cx: 382, cy: 58, delay: '0.6s' },
      { cx: 205, cy: 142, delay: '1.2s' },
      { cx: 128, cy: 205, delay: '1.8s' },
      { cx: 384, cy: 214, delay: '2.3s' },
      { cx: 52, cy: 292, delay: '0.9s' },
      { cx: 374, cy: 288, delay: '1.5s' },
    ].map((node) => (
      <circle
        key={`${node.cx}-${node.cy}`}
        cx={node.cx}
        cy={node.cy}
        r="4"
        fill="#FE0008"
        className="sangao-pulse-node"
        style={{ animationDelay: node.delay }}
      />
    ))}
  </svg>
);

export const PILLAR_ICONS = [
  PortabilityAdjustIcon,
  TournamentStandardIcon,
  CoastalResistanceIcon,
  CustomArenaIcon,
] as const;

export const ENGINEERING_ICONS = [
  AntiUvSunIcon,
  BrassGrommetIcon,
  EpoxySteelIcon,
  FactoryWarrantyIcon,
] as const;

export const BRAND_VALUE_ICONS = [
  ValueConnectionIcon,
  ValuePassionIcon,
  ValueQualityIcon,
  ValueInnovationIcon,
  ValueSportsmanshipIcon,
] as const;
