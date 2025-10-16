import { Dispatch, FC, SetStateAction } from 'react';
import styled from 'styled-components';
import { ifProp } from 'styled-tools';
import { color } from '@/shared/lib/themes';
import { SmallText } from '@/shared/ui';
import { TFunction } from 'i18next';

interface SegmentControlProps {
  sections: string[];
  onSection: Dispatch<SetStateAction<string>>;
  currentSegment: string;
  currentSegmentValue?: string;
  t: TFunction;
}

export const SegmentControl: FC<SegmentControlProps> = ({
  t,
  sections,
  onSection,
  currentSegment,
  currentSegmentValue,
}) => {
  return (
    <Container>
      {sections.map(section => (
        <Section
          key={section}
          isActive={
            currentSegmentValue
              ? section === currentSegmentValue
              : section === currentSegment
          }
          onClick={() => {
            if (typeof window !== 'undefined' && window.Telegram.WebApp) {
              window.Telegram.WebApp.HapticFeedback.selectionChanged();
            }

            onSection(section);
          }}>
          <SegmentText
            isActive={
              currentSegmentValue
                ? section === currentSegmentValue
                : section === currentSegment
            }>
            {t(`sections.${section}`)}
          </SegmentText>
        </Section>
      ))}
    </Container>
  );
};

const Container = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 8px;
  align-items: center;
  background: ${color('surfaceSegmentBackground')};
  padding: 4px;
  border-radius: 10px;
`;

const Section = styled.div<{ isActive: boolean }>`
  background: ${ifProp('isActive', color('surfaceSegment'), 'transparent')};
  padding: 4px 12px;
  display: flex;
  border-radius: 6px;
  flex: 1;
  width: 100%;
  align-items: center;
  justify-content: center;
`;

const SegmentText = styled(SmallText)<{ isActive: boolean }>`
  line-height: 20px;
  color: ${ifProp('isActive', color('textMain'), color('textSecondary'))};
`;
