import { useDispatch } from 'react-redux';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import styled, { useTheme } from 'styled-components';
import {
  Button,
  CheckBox,
  MainText,
  SectionText,
  SmallText,
} from '@/shared/ui';
import {
  availableEmotions,
  emotionIcon,
} from '@/features/emotions-popup/constatnts';
import { color } from '@/shared/lib/themes';
import { hideModal } from '@/entities/modal';
import { EmotionIcon } from '@/features/card-swiper/ui/icons/emotion-icon';

export const EmotionsDescription = ({ hasConfirmation = true }) => {
  const dispatch = useDispatch();
  const { colors } = useTheme();

  const [t] = useTranslation('matching', {
    keyPrefix: 'modals.emotions_description',
  });

  const icons = emotionIcon(colors);
  const [isCheckActive, setCheckActive] = useState(false);

  const [isPassed, setIsPassed] = useState(false);

  const handleConfirm = () => {
    dispatch(hideModal());

    if (typeof window === 'undefined') {
      return;
    }
    window.localStorage.setItem('isPassedTutorial', 'true');
  };

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const isPassedTutorial = window.localStorage.getItem('isPassedTutorial');

    setIsPassed(isPassedTutorial);
  }, []);

  return (
    <Layout>
      <Header>
        <SectionText>{t('header')}</SectionText>
        <EmotionIcon />
      </Header>

      <MainText>{t('subtext')}</MainText>
      {availableEmotions.slice(0, 4).map((emotion, index) => {
        const Icon = icons[emotion.id].Icon;
        return (
          <Container key={emotion.id}>
            <IconContainer>
              <Icon color={icons[emotion.id].color} />
            </IconContainer>
            <div>
              <MainText>{t(`items.${emotion.title}.title`)}</MainText>
              <SmallText>{t(`items.${emotion.title}.description`)}</SmallText>
            </div>
          </Container>
        );
      })}

      {!isPassed ? (
        <CheckBox
          isChosen={isCheckActive}
          label={t('checkbox_label')}
          onToggle={() => setCheckActive(prevState => !prevState)}
        />
      ) : null}

      <div style={{ marginTop: 8 }}>
        <Button
          onClick={handleConfirm}
          disabled={isPassed || !hasConfirmation ? false : !isCheckActive}>
          {t('button')}
        </Button>
      </div>
    </Layout>
  );
};

export const Layout = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
`;
export const Container = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;

export const IconContainer = styled.div`
  background: ${color('surfaceLight')};
  width: 24px;
  height: 24px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 20px;
`;
