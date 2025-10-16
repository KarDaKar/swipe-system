import { FC } from 'react';

export const ArrowIcon: FC = ({ color }) => {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path
        d="M4 7L10.0952 13.0968L16.1905 7"
        stroke={color}
        strokeWidth="1.52381"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
