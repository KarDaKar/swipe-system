import { FC } from 'react';

export const BurgerIcon: FC = ({ color }) => {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M3 6H21" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <path d="M3 12H21" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <path d="M3 18H21" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
};
