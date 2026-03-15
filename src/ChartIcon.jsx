import React from 'react';

// Reusable SVG Chart Component
export default function ChartIcon({ width = 162, height = 77, className = '' }) {
  // Generate unique IDs to avoid conflicts when using multiple instances
  const uniqueId = React.useId();
  
  return (
    <svg 
      width={width} 
      height={height} 
      viewBox="0 0 154 84" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <g filter={`url(#filter0_d_9_45_${uniqueId})`}>
        <path 
          d="M4.72672 74.8414C4.72672 74.8414 14.723 35.5486 19.3366 35.5486C23.9503 35.5486 37.0223 56.4229 37.0223 56.4229C37.0223 56.4229 42.2748 55.7874 45.4807 56.4229C54.5342 58.2175 49.2517 71.8154 58.5527 72.3856C68.374 72.9876 64.4915 58.6689 73.9315 56.4229C78.5361 55.3273 83.1286 59.3497 86.2346 56.4229C98.3849 44.9737 93.5512 7.82451 102.382 9.76274C111.214 11.701 120.282 55.1151 124.682 56.4229C129.081 57.7307 144.535 37.4341 149.727 35.5486" 
          stroke={`url(#paint0_linear_9_45_${uniqueId})`} 
          strokeWidth="1.5"
        />
      </g>
      <path 
        d="M102.149 4.34137V69.4931" 
        stroke="#8D8D8D" 
        strokeOpacity="0.41" 
        strokeDasharray="2 2"
      />
      <g style={{mixBlendMode: 'plus-lighter'}} filter={`url(#filter1_f_9_45_${uniqueId})`}>
        <ellipse cx="101.695" cy="9.68964" rx="3.625" ry="3.88966" fill="white"/>
      </g>
      <g style={{mixBlendMode: 'plus-lighter'}} filter={`url(#filter2_f_9_45_${uniqueId})`}>
        <ellipse cx="101.695" cy="9.68964" rx="2.71875" ry="2.91724" fill="white"/>
      </g>
      <g style={{mixBlendMode: 'plus-lighter'}} filter={`url(#filter3_f_9_45_${uniqueId})`}>
        <ellipse cx="101.695" cy="9.68964" rx="2.71875" ry="2.91724" fill="white"/>
      </g>
      <defs>
        <filter 
          id={`filter0_d_9_45_${uniqueId}`} 
          x="0" 
          y="8.93967" 
          width="153.983" 
          height="74.0862" 
          filterUnits="userSpaceOnUse" 
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix"/>
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
          <feOffset dy="4"/>
          <feGaussianBlur stdDeviation="2"/>
          <feComposite in2="hardAlpha" operator="out"/>
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_9_45"/>
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_9_45" result="shape"/>
        </filter>
        <filter 
          id={`filter1_f_9_45_${uniqueId}`} 
          x="92.2705" 
          y="-1.23978e-05" 
          width="18.85" 
          height="19.3793" 
          filterUnits="userSpaceOnUse" 
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix"/>
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
          <feGaussianBlur stdDeviation="2.9" result="effect1_foregroundBlur_9_45"/>
        </filter>
        <filter 
          id={`filter2_f_9_45_${uniqueId}`} 
          x="93.0767" 
          y="0.8724" 
          width="17.2375" 
          height="17.6345" 
          filterUnits="userSpaceOnUse" 
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix"/>
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
          <feGaussianBlur stdDeviation="2.95" result="effect1_foregroundBlur_9_45"/>
        </filter>
        <filter 
          id={`filter3_f_9_45_${uniqueId}`} 
          x="93.0767" 
          y="0.8724" 
          width="17.2375" 
          height="17.6345" 
          filterUnits="userSpaceOnUse" 
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix"/>
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
          <feGaussianBlur stdDeviation="2.95" result="effect1_foregroundBlur_9_45"/>
        </filter>
        <linearGradient 
          id={`paint0_linear_9_45_${uniqueId}`} 
          x1="80.852" 
          y1="9.2504" 
          x2="80.852" 
          y2="74.8414" 
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="white"/>
          <stop offset="1" stopColor="#595A7D"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

// Demo App showing multiple usage examples
