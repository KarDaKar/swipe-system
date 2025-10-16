import { FC, useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import { Limit } from '@/shared/types/matching';
import {
  SectionsWrapper,
  Section,
  CategoryText,
  CounterWrapper,
  CounterText,
} from './styled';

interface SectionsProps {
  currentSection: number;
  sections: string[];
  onPress: (section: string) => () => void;
}

export const DynamicSections: FC<SectionsProps> = ({
  sections,
  currentSection,
  onPress,
}) => {
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (currentSection && sectionRefs.current[currentSection]) {
      sectionRefs.current[currentSection]?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'start',
      });
    }
  }, [currentSection]);

  if (!sections) {
    return <SectionsWrapper />;
  }

  return (
    <SectionsWrapper>
      {sections.map(section => (
        <Section
          key={section.id}
          ref={el => (sectionRefs.current[section.id] = el)}
          $isActive={section.id === currentSection}
          onClick={onPress(section.id)}>
          <CategoryText isActive={section.id === currentSection}>
            {section.title}
          </CategoryText>
        </Section>
      ))}
    </SectionsWrapper>
  );
};
