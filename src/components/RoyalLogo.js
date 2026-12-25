import React from 'react';
import Svg, { Path, Circle } from 'react-native-svg';

export default function RoyalLogo({ size = 55 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Circle
        cx="50"
        cy="50"
        r="47"
        stroke="#D4B77D"
        strokeWidth="1"
        fill="#211B12"
      />

      <Path
        d="M30 15 L40 23 L50 10 L60 23 L70 15 L65 32 H35 Z"
        fill="#D4B77D"
      />

      <Path
        d="M50 35 L77 83 H65 L50 55 L35 83 H23 Z"
        fill="#F3DEAC"
      />

      <Path
        d="M38 69 H62 L67 78 H33 Z"
        fill="#D4B77D"
      />

      <Path
        d="M23 33 Q7 65 32 85 M77 33 Q93 65 68 85"
        stroke="#D4B77D"
        strokeWidth="2"
        fill="none"
      />
    </Svg>
  );
}