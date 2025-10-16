import { FC } from 'react';
import styled from 'styled-components';
import { SectionText, Loader } from '@/shared/ui';
import { color } from '@/shared/lib/themes';
import { prop } from 'styled-tools';
import { useSelector } from 'react-redux';

type ProgressGraphicProps = {
  percentage: number;
  progressColor: string;
  backgroundColor: string;
  size?: number;
  textColor?: string;
  textSize?: number;
  strokeWidth?: number;
};

export const ProgressGraphic: FC<ProgressGraphicProps> = ({
  percentage,
  progressColor,
  backgroundColor,
  size = 100,
  strokeWidth = 10,
  textColor,
  textSize,
}) => {
  const rating = useSelector(state => state.profile.user.confidenceRating);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (percentage / 100) * circumference;

  return (
    <CircleContainer size={size}>
      <svg width={size} height={size}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={backgroundColor}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={progressColor}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={circumference - progress}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <PercentageText textColor={textColor} textSize={textSize}>
        {!isNaN(percentage) ? (
          `${percentage}%`
        ) : !isNaN(rating) ? (
          `${rating}%`
        ) : (
          <Loader size={20} />
        )}
      </PercentageText>
    </CircleContainer>
  );
};

const CircleContainer = styled.div<{ size: number }>`
  width: ${({ size }) => size}px;
  height: ${({ size }) => size}px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const PercentageText = styled(SectionText)<{
  textColor: string;
  textSize: number;
}>`
  position: absolute;
  font-size: ${prop('textSize', '20')}px;
  font-weight: bold;
  text-align: center;
  color: ${prop('textColor', color('textButton'))};
`;
