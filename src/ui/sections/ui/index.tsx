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
import { TFunction } from 'i18next';

interface SectionsProps {
  hasPadding?: boolean;
  hasAccesses?: boolean;
  isSpaced?: boolean;
  currentSection: string;
  sections: string[];
  accesses: any;
  t: TFunction;
  onPress: (section: string) => () => void;
}

export const countersByType = {
  new: 'newLikesCount',
  guests: 'guestsCount',
  chats: 'unreadChats',
  invites: 'invitesCount',
};

export const Sections: FC<SectionsProps> = ({
  t,
  sections,
  currentSection,
  accesses,
  onPress,
  hasPadding = false,
  hasAccesses = true,
  isSpaced = false,
}) => {
  const { importantData: counters } = useSelector(state => state.profile.user);
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (!accesses) {
      return;
    }
    if (currentSection && sectionRefs.current[currentSection]) {
      sectionRefs.current[currentSection]?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
        inline: 'center',
      });
    }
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

  if (!sections) {
    return <SectionsWrapper />;
  }
  if (!accesses && hasAccesses) {
    return <SectionsWrapper />;
  }

  return (
    <SectionsWrapper isSpaced={isSpaced}>
      {sections.map((section, index) => (
        <Section
          key={section}
          ref={el => (sectionRefs.current[section] = el)}
          $isActive={section === currentSection}
          $isSpaced={isSpaced}
          $isDisabled={accesses[section] !== Limit.ALLOWED}
          onClick={onPress(section)}>
          <CategoryText isActive={section === currentSection}>
            {t(`sections.${section}`)}
          </CategoryText>
          {Object.keys(countersByType).includes(section) &&
          counters?.[countersByType[section]] > 0 ? (
            <CounterWrapper>
              <CounterText>
                {counters[countersByType[section]] > 99
                  ? '99+'
                  : counters[countersByType[section]]}
              </CounterText>
            </CounterWrapper>
          ) : null}
        </Section>
      ))}
    </SectionsWrapper>
  );
};
