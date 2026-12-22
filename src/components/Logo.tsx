import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
  light?: boolean;
}

export default function Logo({ className = '', size = 32, light = false }: LogoProps) {
  // Brand blue color from the reference logo: #0a548c
  const blueColor = '#0a548c';
  // P color: pure black/slate on light background, or off-white on dark background
  const pColor = light ? '#111827' : '#ffffff';
  // Background color for the separation gap mask
  const maskColor = light ? '#f8fafc' : '#050505';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      id="samstic-brand-monogram"
    >
      {/* 1. Black P Monogram with top-slant and organic spiral curl */}
      {/* P Stem with precise top-slant */}
      <path
        d="M52,28 L64,16 V81 H52 Z"
        fill={pColor}
      />
      {/* P Outer Bowl */}
      <path
        d="M64,16 C78,16 88,23 88,36 C88,48 78,54 64,54"
        stroke={pColor}
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* P Inward Organic Spiral Curl (Signature custom wave flourish) */}
      <path
        d="M71,36 C71,41 68,44 64,44 C60,44 58,40 60,36 C62,32 66,32 68,36 C69,38 67,40 65,40"
        stroke={pColor}
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* 2. S-curve Separation Mask (draws a clean gap over the P where they touch) */}
      <path
        d="M48,22 H32 C21,22 13,30 13,41 C13,52 21,57 31,59 L35,60 C43,62 45,65 45,71 C45,77 39,81 31,81 H15"
        stroke={maskColor}
        strokeWidth="19"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* 3. Blue S-curve Foreground */}
      <path
        d="M48,22 H32 C21,22 13,30 13,41 C13,52 21,57 31,59 L35,60 C43,62 45,65 45,71 C45,77 39,81 31,81 H15"
        stroke={blueColor}
        strokeWidth="12.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
