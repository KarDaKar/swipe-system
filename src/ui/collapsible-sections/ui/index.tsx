import { FC, useEffect, useRef } from 'react';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import {
  matchingSections,
  matchingSubSections,
} from '@/ui/collapsible-sections/constants';
import { ILimits, Limit } from '@/shared/types/matching';
import { PhotoStatus, UserStatus } from '@/shared/types/profile';
import { commonModals } from '@/features/common-modals';
import { showModal } from '@/entities/modal';
import { PhotoIcon, SeparatorIcon } from './static/icons';
import {
  SectionsWrapper,
  Section,
  CategoryText,
  Subsection,
  SubsectionsWrapper,
  SubsectionText,
  SeparatedPartWrapper,
} from './styled';
import { TFunction } from 'i18next';

interface SectionsProps {
  t: TFunction;
  hasPadding?: boolean;
  currentSection: string;
  currentSubsection: number;
  handleSubsection: (subsection: number) => () => void;
  sections: string[];
  accesses: ILimits;
  onPress: (section: string) => () => void;
}

export const CollapsibleSections: FC<SectionsProps> = ({
  t,
  sections,
  currentSection,
  currentSubsection,
  handleSubsection,
  accesses,
  onPress,
}) => {
  const dispatch = useDispatch();
  const user = useSelector(state => state.profile.user);

  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const { photosStatus, userStatus } = user;

  const handleSelectPhoto = () => {
    if (
      photosStatus !== PhotoStatus.PLACED ||
      userStatus !== UserStatus.PLACED
    ) {
      toast.error('Фото на модерации');

      return;
    }

    dispatch(
      showModal({
        component: commonModals.selectPhoto,
        props: {},
        options: {},
      }),
    );
  };

  const handleSelectSection = section => () => {
    onPress(section)();
  };

  useEffect(() => {
    sectionRefs.current[currentSection]?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
      inline: 'center',
    });
  }, [currentSection, accesses]);

  const socket = useSelector(state => state.socket.socket);
  const userId = useSelector(state => state.profile.user.userId);
  useEffect(() => {
    if (!socket || !currentSection) {
      return;
    }
    socket.emit('user_opened', {
      userId,
      section: currentSection,
    });
  }, [currentSection, socket]);

  if (!accesses || !user) {
    return <div style={{ height: '40px' }}></div>;
  }

  return (
    <SectionsWrapper>
      {Object.keys(sections).map((section, index) => (
        <Section
          id={section}
          key={section}
          isActive={section === currentSection}
          isDisabled={accesses[section] !== Limit.ALLOWED}
          onClick={handleSelectSection(section)}
          ref={el => (sectionRefs.current[section] = el)}>
          {sections[section].type === 'singular' ? (
            <CategoryText isActive={section === currentSection}>
              {t(`sections.${section}`)}
            </CategoryText>
          ) : (
            <SubsectionsWrapper>
              {currentSection === section ? (
                <>
                  {section === 'rates' && (
                    <SeparatedPartWrapper onClick={handleSelectPhoto}>
                      <PhotoIcon />
                      <SeparatorIcon />
                    </SeparatedPartWrapper>
                  )}
                  {sections[section].subsections.map(
                    (subsection, subsectionIndex) => (
                      <Subsection
                        key={subsection}
                        onClick={handleSubsection(subsectionIndex)}
                        isActive={
                          subsection ===
                          sections[section].subsections[currentSubsection]
                        }>
                        <SubsectionText
                          isActive={
                            subsection ===
                            sections[section].subsections[currentSubsection]
                          }>
                          {matchingSubSections[subsection]}
                        </SubsectionText>
                      </Subsection>
                    ),
                  )}
                </>
              ) : (
                <CategoryText isActive={false}>
                  {matchingSections[section]}
                </CategoryText>
              )}
            </SubsectionsWrapper>
          )}
        </Section>
      ))}
    </SectionsWrapper>
  );
};
