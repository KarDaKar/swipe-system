import { FC } from 'react';

export const ArrowIcon: FC = ({ color }) => {
  return (
    <svg width="20" height="20" viewBox="0 0 14 14" fill="none">
      <path
        d="M4.375 12.25L9.625 7L4.375 1.75"
        stroke={color}
        strokeWidth="1.05"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
