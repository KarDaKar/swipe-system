import { SmallText } from '@/shared/ui';
import styled from 'styled-components';
import { rgba } from 'polished';
import { color } from '@/shared/lib/themes';
import { matchingSections } from '@/ui/collapsible-sections/constants';
import { ifProp } from 'styled-tools';

export const SectionPopup = ({ popupProps, onClose }) => {
  const { sections, accesses, handleSection, isTranslucent } = popupProps;

  if (!sections || !sections.length) {
    return null;
  }

  return (
    <Container isTranslucent={isTranslucent}>
      {sections.map(section => (
        <SectionName
          isTranslucent={isTranslucent}
          key={section}
          onClick={handleSection(section)}>
          {matchingSections[section]}
        </SectionName>
      ))}
    </Container>
  );
};

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 8px;
  padding: 16px;
  border-radius: 12px;
  background: ${ifProp(
    'isTranslucent',
    p => rgba(color('surfaceBackdrop')(p), 0.34),
    color('surfaceBackgroundSecondary'),
  )};
`;

export const SectionName = styled(SmallText)`
  color: ${ifProp('isTranslucent', color('textButton'), color('textMain'))};
`;
