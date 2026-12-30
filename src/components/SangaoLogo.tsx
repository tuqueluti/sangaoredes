import React from 'react';

interface SangaoLogoProps {
  className?: string;
  priority?: boolean;
}

/**
 * Official Sangão Redes Esportivas vector brand mark extracted directly from
 * the official brand PDF, with the first 3 letters ("San") in signature red (#FE0008)
 * and "gão® • Redes Esportivas" + 4 sport balls in crisp white (#FBFBFB).
 */
export const SangaoLogo: React.FC<SangaoLogoProps> = ({
  className = 'w-[144px] sm:w-[184px]',
  priority = false,
}) => {
  return (
    <img
      src="/images/logo-sangao-oficial.svg"
      alt="Sangão Redes Esportivas"
      width={540}
      height={167}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
      className={`block h-auto select-none ${className}`}
    />
  );
};
