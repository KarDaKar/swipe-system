import { FC } from 'react';

import { BadgeText } from './styled';
import styled from 'styled-components';

interface BadgeSvgProps {
  label: string;
}

export const BadgeSvg: FC<BadgeSvgProps> = ({ label }) => {
  return (
    <Container>
      <svg width="136" height="49" viewBox="0 0 136 49" fill="none">
        <path
          d="M129.231 48.049L1.53858 24.8145C0.472666 24.6206 0.433152 23.1068 1.4875 22.8575L3.07498 22.4822C3.82604 22.3046 4.10137 21.3792 3.56957 20.8199L0.990406 18.1075C0.470549 17.5607 0.720223 16.6572 1.44704 16.455L5.19533 15.4121C5.96333 15.1984 6.18479 14.2159 5.58274 13.6934L1.42897 10.0884C0.784132 9.52873 1.09206 8.47048 1.93649 8.34416L8.30276 7.39185C9.08274 7.27518 9.42702 6.34371 8.91041 5.74781L6.03569 2.43186C5.41941 1.72099 6.03651 0.629875 6.9633 0.791722L132.653 22.7411C133.623 22.9104 133.79 24.2311 132.893 24.6371L129.494 26.1766C128.74 26.5179 128.703 27.5751 129.432 27.9678L134.981 30.9592C135.756 31.3767 135.652 32.5189 134.815 32.7906L130.703 34.1257C129.958 34.3674 129.768 35.332 130.364 35.8388L134.097 39.0113C134.764 39.5779 134.432 40.6671 133.563 40.7668L127.607 41.4493C126.783 41.5437 126.426 42.5421 127.002 43.138L130.129 46.3699C130.805 47.0684 130.187 48.223 129.231 48.049Z"
          fill="url(#paint0_linear_3361_47144)"
        />
        <defs>
          <linearGradient
            id="paint0_linear_3361_47144"
            x1="-1.85322"
            y1="14.6057"
            x2="136.756"
            y2="34.0859"
            gradientUnits="userSpaceOnUse">
            <stop offset="0.46" stopColor="#674CE0" />
            <stop offset="1" stopColor="#FF5A91" />
          </linearGradient>
        </defs>
      </svg>
      <TextWrapper>
        <BadgeText>{label}</BadgeText>
      </TextWrapper>
    </Container>
  );
};

const Container = styled.div`
  right: -5px;
  top: -5px;
  position: absolute;
  z-index: 2;
`;

const TextWrapper = styled.div`
  position: absolute;
  display: flex;
  left: 0;
  top: 14px;
  width: 120px;
  align-items: center;
  justify-content: center;
  transform: rotate(10deg);
  padding: 3px 12px;
`;
