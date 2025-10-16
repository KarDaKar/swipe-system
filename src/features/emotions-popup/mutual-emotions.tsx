import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import styled, { useTheme } from 'styled-components';
import { Button, SecondaryText, SectionText } from '@/shared/ui';
import { color } from '@/shared/lib/themes';
import { hideModal } from '@/entities/modal';
import {
  FriendshipIcon,
  LoveIcon,
  PassionIcon,
} from '@/features/likes/ui/icons';

export const MutualEmotions = ({ hasConfirmation = true }) => {
  const dispatch = useDispatch();
  const { colors } = useTheme();
  const [t] = useTranslation('likes', { keyPrefix: 'mutual_emotions' });

  const [isPassed, setIsPassed] = useState(false);
  const handleConfirm = () => {
    dispatch(hideModal());

    if (typeof window === 'undefined') {
      return;
    }
    window.localStorage.setItem('isPassedTutorialMutual', 'true');
  };

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const isPassedTutorial = window.localStorage.getItem(
      'isPassedTutorialMutual',
    );

    setIsPassed(isPassedTutorial);
  }, []);

  return (
    <Layout>
      <Header>
        <SectionText>{t('title')}</SectionText>
      </Header>

      <SecondaryText>{t('description1')}</SecondaryText>

      <Emotions>
        <IconContainer>
          <FriendshipIcon color={colors.surfaceBrand} />
        </IconContainer>
        <IconContainer>
          <LoveIcon color={colors.surfaceBrand} />
        </IconContainer>
        <IconContainer>
          <PassionIcon color={colors.surfaceEdge} />
        </IconContainer>
      </Emotions>

      <SecondaryText>{t('description2')}</SecondaryText>

      {/* {!isPassed ? (*/}
      {/*  <CheckBox*/}
      {/*    isChosen={isCheckActive}*/}
      {/*    label="Больше не показывать это окно"*/}
      {/*    onToggle={() => setCheckActive(prevState => !prevState)}*/}
      {/*  />*/}
      {/* ) : null}*/}

      <div style={{ marginTop: 8 }}>
        <Button
          onClick={handleConfirm}
          // disabled={isPassed || !hasConfirmation ? false : !isCheckActive}
        >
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

const IconContainer = styled.div`
  background: white;
  border-radius: 30px;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: -8px;
  padding: 0;
  border: 1px solid ${color('surfaceBackground')};
`;

const Emotions = styled.div`
  display: flex;
  align-items: center;
  margin-left: 4px;
`;
