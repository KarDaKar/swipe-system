import { FC } from 'react';
import styled, { css } from 'styled-components';
import { prop } from 'styled-tools';
import { color } from '@/shared/lib/themes';

interface TrackerProps {
  progress: number;
  currentSlide: number;
  totalSlides: number;
  activeSlideColor?: string;
  slideColor?: string;
}

export const Tracker: FC<TrackerProps> = ({
  progress,
  currentSlide,
  totalSlides,
  activeSlideColor,
  slideColor,
}) => {
  return (
    <Container>
      {Array.from({ length: totalSlides }, (_, index) => (
        <Wrapper key={index}>
          <Section
            $isActive={index <= currentSlide}
            $backgroundColor={slideColor}>
            {index === currentSlide && (
              <ProgressBar
                $width={progress}
                $backgroundColor={activeSlideColor}
              />
            )}
            {index < currentSlide && (
              <FilledProgressBar $backgroundColor={activeSlideColor} />
            )}
          </Section>
        </Wrapper>
      ))}
    </Container>
  );
};

const progressBarStyles = css`
  height: 4px;
  display: flex;
  border-radius: 9px;
  background-color: ${color('surfaceBrand')};
`;

export const Container = styled.div`
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  align-self: center;
  z-index: 2;
  gap: 4px;
  height: 4px;

  width: 100%;
`;

export const Wrapper = styled.div`
  display: flex;
  flex: 1;
`;

export const Section = styled.div<{
  $isActive: boolean;
  $backgroundColor?: string;
}>`
  border-radius: 9px;
  height: 4px;
  display: flex;
  flex: 1;
  background: ${prop('$backgroundColor', color('surfaceBorder'))};
`;

export const ProgressBar = styled.div<{
  $width: number;
  $backgroundColor?: string;
}>`
  ${progressBarStyles};

  background: ${prop('$backgroundColor', color('surfaceBrand'))};

  width: ${prop('$width')}%;
`;

export const FilledProgressBar = styled.div<{
  $backgroundColor?: string;
}>`
  ${progressBarStyles};

  background: ${prop('$backgroundColor', color('surfaceBrand'))};
  width: 100%;
`;
