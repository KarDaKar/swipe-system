import { FC } from 'react';

export const HeartIcon: FC = ({ color }) => {
  return (
    <svg width="20" height="20" viewBox="0 0 18 18" fill="none">
      <path
        d="M9.03845 5.42278C10.0048 2.78395 13.302 1.69934 14.9287 3.3651C16.5023 4.97658 16.4012 7.72202 14.9287 9.39683L9.03845 15.4286L3.14823 9.39683C2.36722 8.59693 1.92847 7.51211 1.92847 6.38097C1.92847 5.24983 2.21111 4.20426 3.14823 3.3651C4.97781 1.72676 8.0721 2.78395 9.03845 5.42278Z"
        stroke={color}
        strokeWidth="0.880435"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
