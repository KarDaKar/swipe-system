import { FC } from 'react';

export const ReportIcon: FC = ({ color }) => {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M12.0002 10.4768V13.5208M4.25375 16.2612C3.53264 17.4788 4.43444 19 5.87582 19H18.1246C19.5652 19 20.467 17.4788 19.7467 16.2612L13.6231 5.9132C12.902 4.6956 11.0984 4.6956 10.3773 5.9132L4.25375 16.2612ZM12.0002 15.956H12.0061V15.9625H12.0002V15.956Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
