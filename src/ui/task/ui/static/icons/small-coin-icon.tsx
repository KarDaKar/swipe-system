import { FC } from 'react';

export const SmallCoinIcon: FC = ({ color }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none">
      <rect width="16" height="16" rx="8" fill="url(#paint0_linear_86_3422)" />
      <rect
        x="0.5"
        y="0.5"
        width="15"
        height="15"
        rx="7.5"
        stroke="white"
        stroke-opacity="0.2"
      />
      <path
        d="M5.85311 12C5.31638 12 5 11.6784 5 11.124V4.87041C5 4.32155 5.31638 4 5.85311 4H8.11299C10.5593 4 12 5.43035 12 7.96951C12 10.5087 10.5593 12 8.11299 12H5.85311ZM6.70621 10.614H7.9096C9.43503 10.614 10.2599 9.70478 10.2599 7.97505C10.2599 6.30076 9.41243 5.38046 7.9096 5.38046H6.70621V10.614Z"
        fill="white"
        fill-opacity="0.6"
      />
      <defs>
        <linearGradient
          id="paint0_linear_86_3422"
          x1="8"
          y1="16"
          x2="8"
          y2="0"
          gradientUnits="userSpaceOnUse">
          <stop stop-color="#2D2B2C" />
          <stop offset="1" stop-color="#7F7A7C" />
        </linearGradient>
      </defs>
    </svg>
  );
};
