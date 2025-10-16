import { FC } from 'react';

export const ArrowRightIcon: FC = ({ color }) => {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path
        d="M7 16L13.0968 9.90476L7 3.80952"
        stroke={color ?? '#7E7E7E'}
        strokeWidth="1.52381"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
