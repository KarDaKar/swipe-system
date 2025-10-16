import { FC } from 'react';

export const ViewsIcon: FC = ({ color }) => {
  return (
    <svg width="61" height="58" viewBox="0 0 61 58" fill="none">
      <rect
        x="-1"
        y="8.28223"
        width="32"
        height="44"
        rx="8"
        transform="rotate(-15 -1 8.28223)"
        fill={color}
      />
      <rect
        opacity="0.6"
        x="36.9563"
        y="5.2002"
        width="30"
        height="44"
        rx="8"
        transform="rotate(29.9345 36.9563 5.2002)"
        fill={color}
      />
    </svg>
  );
};
