import { FC, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { ifProp } from 'styled-tools';
import styled, { useTheme } from 'styled-components';
import { profileAPI } from '@/app/(profile)/profile/api';
import { hideModal } from '@/entities/modal';
import { UserVerificationStatus } from '@/shared/types/profile';
import { color } from '@/shared/lib/themes';
import {
  Button,
  Loader,
  MainText,
  SecondaryText,
  SectionText,
  SmallText,
} from '@/shared/ui';
import {
  setBestPeopleFilter,
  updateMatchingSection,
} from '@/entities/matching';
import { emotionIcon } from '@/features/emotions-popup/constatnts';
import { handleVerificationLinking } from '@/app/apiConfig';
import { useTranslation } from 'react-i18next';

interface TopModalProps {
  city: string;
  localTop: number;
  globalTop: number;
}

interface LikesModalProps {
  city: string;
  local: number;
  global: number;
}

export const TopIcon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none">
      <path
        opacity="0.4"
        d="M30 34.1668H28.3333V33.7501C28.3333 31.9168 26.8333 30.4168 25 30.4168H21.25V26.6001C20.8333 26.6501 20.4167 26.6668 20 26.6668C19.5833 26.6668 19.1667 26.6501 18.75 26.6001V30.4168H15C13.1667 30.4168 11.6667 31.9168 11.6667 33.7501V34.1668H10C9.31667 34.1668 8.75 34.7334 8.75 35.4168C8.75 36.1001 9.31667 36.6668 10 36.6668H30C30.6833 36.6668 31.25 36.1001 31.25 35.4168C31.25 34.7334 30.6833 34.1668 30 34.1668Z"
        fill="#674CE0"
      />
      <path
        opacity="0.4"
        d="M9.20176 19.3999C8.10176 18.9833 7.13509 18.2999 6.36842 17.5333C4.81842 15.8166 3.80176 13.7666 3.80176 11.3666C3.80176 8.96659 5.68509 7.08325 8.08509 7.08325H9.01842C8.58509 7.96659 8.33509 8.94992 8.33509 9.99992V14.9999C8.33509 16.5666 8.63509 18.0499 9.20176 19.3999Z"
        fill="#674CE0"
      />
      <path
        opacity="0.4"
        d="M36.2008 11.3666C36.2008 13.7666 35.1841 15.8166 33.6341 17.5333C32.8674 18.2999 31.9008 18.9833 30.8008 19.3999C31.3674 18.0499 31.6674 16.5666 31.6674 14.9999V9.99992C31.6674 8.94992 31.4174 7.96659 30.9841 7.08325H31.9174C34.3174 7.08325 36.2008 8.96659 36.2008 11.3666Z"
        fill="#674CE0"
      />
      <path
        d="M24.9997 3.33325H14.9997C11.3163 3.33325 8.33301 6.31659 8.33301 9.99992V14.9999C8.33301 21.4499 13.5497 26.6666 19.9997 26.6666C26.4497 26.6666 31.6663 21.4499 31.6663 14.9999V9.99992C31.6663 6.31659 28.683 3.33325 24.9997 3.33325ZM24.733 14.0833L23.6997 15.3499C23.533 15.5333 23.4163 15.8999 23.433 16.1499L23.533 17.7833C23.5997 18.7833 22.883 19.2999 21.9497 18.9333L20.433 18.3333C20.1997 18.2499 19.7997 18.2499 19.5663 18.3333L18.0497 18.9333C17.1163 19.2999 16.3997 18.7833 16.4663 17.7833L16.5663 16.1499C16.583 15.8999 16.4663 15.5333 16.2997 15.3499L15.2663 14.0833C14.6163 13.3166 14.8997 12.4666 15.8663 12.2166L17.4497 11.8166C17.6997 11.7499 17.9997 11.5166 18.133 11.2999L19.0163 9.93325C19.5663 9.08325 20.433 9.08325 20.983 9.93325L21.8663 11.2999C21.9997 11.5166 22.2997 11.7499 22.5497 11.8166L24.133 12.2166C25.0997 12.4666 25.383 13.3166 24.733 14.0833Z"
        fill="#674CE0"
      />
      <path
        opacity="0.4"
        d="M24.7326 14.0836L23.6993 15.3503C23.5326 15.5336 23.4159 15.9003 23.4326 16.1503L23.5326 17.7836C23.5993 18.7836 22.8826 19.3003 21.9493 18.9336L20.4326 18.3336C20.1993 18.2503 19.7993 18.2503 19.5659 18.3336L18.0493 18.9336C17.1159 19.3003 16.3993 18.7836 16.4659 17.7836L16.5659 16.1503C16.5826 15.9003 16.4659 15.5336 16.2993 15.3503L15.2659 14.0836C14.6159 13.317 14.8993 12.467 15.8659 12.217L17.4493 11.817C17.6993 11.7503 17.9993 11.517 18.1326 11.3003L19.0159 9.93364C19.5659 9.08364 20.4326 9.08364 20.9826 9.93364L21.8659 11.3003C21.9993 11.517 22.2993 11.7503 22.5493 11.817L24.1326 12.217C25.0993 12.467 25.3826 13.317 24.7326 14.0836Z"
        fill="#674CE0"
      />
    </svg>
  );
};

export const TopModal: FC<TopModalProps> = ({ city, localTop, globalTop }) => {
  const { push } = useRouter();
  const user = useSelector(state => state.profile.user);
  const [t] = useTranslation('profile', {
    keyPrefix: 'modals.top_info',
  });

  const dispatch = useDispatch();

  const handleBestPeople = type => () => {
    dispatch(updateMatchingSection('best'));

    if (type === 'global') {
      if (user.verificationStatus !== UserVerificationStatus.VERIFIED) {
        handleVerificationLinking();
        return;
      }

      dispatch(setBestPeopleFilter('global'));
    }
    push('/people');
    dispatch(hideModal());
  };

  return (
    <>
      <HeaderContainer>
        <TextContainer>
          <SectionText>{t('title')}</SectionText>
        </TextContainer>
        <TopIcon />
      </HeaderContainer>

      <Statistics>
        <StatsContainer onClick={handleBestPeople('local')}>
          <StatsHeadline>{localTop}</StatsHeadline>
          <StatsText>{city}</StatsText>
        </StatsContainer>

        <StatsContainer onClick={handleBestPeople('global')}>
          <StatsHeadline>{globalTop}</StatsHeadline>
          <StatsText>{t('place_in_global_top')}</StatsText>
        </StatsContainer>
      </Statistics>
      <Button onClick={handleBestPeople('local')}>
        {t('button_to_best_people')}
      </Button>
    </>
  );
};

export const LikesModal: FC<LikesModalProps> = () => {
  const dispatch = useDispatch();
  const { push } = useRouter();
  const { colors } = useTheme();
  const [t] = useTranslation('profile', { keyPrefix: 'modals.likes' });

  const icons = emotionIcon(colors);

  const [details, setDetails] = useState(null);

  const handleContacts = () => {
    push('/likes');
    dispatch(hideModal());
  };

  const onLoadDetails = async () => {
    const currentLikes = await profileAPI.getLikesDetailed();
    setDetails(currentLikes);
  };

  useEffect(() => {
    onLoadDetails();
  }, []);

  return (
    <>
      <HeaderContainer>
        <SectionText>{t('title')}</SectionText>
      </HeaderContainer>

      {details ? (
        <LikesStatsLayout>
          <Statistics>
            <LikesContainer onClick={handleContacts}>
              <SecondaryText>{t('allTime')}</SecondaryText>
              <SectionText>{details.all}</SectionText>
            </LikesContainer>

            <LikesContainer onClick={handleContacts}>
              <SecondaryText>{t('month')}</SecondaryText>
              <SectionText>{details.week}</SectionText>
            </LikesContainer>
          </Statistics>
          {/* <EmotionsContainer>*/}
          {/*  <SecondaryText>{t('emotions')}</SecondaryText>*/}
          {/*  <EmotionsWrapper>*/}
          {/*    {Object.keys(details.emotions).map((emotionID, index) => {*/}
          {/*      const Icon = icons[emotionID].Icon;*/}
          {/*      return (*/}
          {/*        <Emotion*/}
          {/*          key={emotionID}*/}
          {/*          hasBorder={*/}
          {/*            index !== Object.keys(details.emotions).length - 1*/}
          {/*          }>*/}
          {/*          <Icon color={icons[emotionID].color} />*/}
          {/*          <EmotionsCount>{details.emotions[emotionID]}</EmotionsCount>*/}
          {/*        </Emotion>*/}
          {/*      );*/}
          {/*    })}*/}
          {/*  </EmotionsWrapper>*/}
          {/* </EmotionsContainer>*/}
        </LikesStatsLayout>
      ) : (
        <div style={{ height: '160px' }}>
          <Loader size={100} />
        </div>
      )}

      <Button onClick={handleContacts}>{t('button')}</Button>
    </>
  );
};

const Statistics = styled.div`
  display: flex;
  flex-flow: row wrap;
  justify-content: space-between;
  gap: 8px;
  align-items: center;

  @media (min-width: 1024px) {
    width: 400px;
    margin: 15px 0;
  }
`;

const HeaderContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const TextContainer = styled.div`
  max-width: calc(100vw - 100px);
  display: flex;
  flex-direction: column;
  gap: 4px;
`;
const StatsContainer = styled.div`
  background: ${color('surfaceBackgroundSecondary')};
  display: flex;
  flex-direction: column;
  flex: 1;
  height: 100%;
  gap: 8px;
  border-radius: 16px;
  align-items: center;
  justify-content: center;
  padding: 12px;

  &:active {
    transform: scale(0.97);
  }
`;

const LikesContainer = styled(StatsContainer)`
  gap: 32px;
  align-items: flex-start;

  @media(min-width: 1024px) {
    align-items: center;
  }
`;

const StatsText = styled(SmallText)`
  text-align: center;
`;

const StatsHeadline = styled(SectionText)`
  align-self: center;
  text-align: center;
  display: flex;
  justify-content: center;
  white-space: nowrap;
`;

const LikesStatsLayout = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;
const EmotionsContainer = styled.div`
  background: ${color('surfaceBackgroundSecondary')};
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-radius: 16px;
  padding: 16px;
`;

const EmotionsWrapper = styled.div`
  display: flex;
  flex: 1;
  width: 100%;
  gap: 8px;
  justify-content: flex-end;
  align-items: center;
`;

const Emotion = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 0 ${ifProp('hasBorder', '16', '0')}px 0 16px;
  border-right: ${ifProp(
    'hasBorder',
    '1px solid rgba(181, 181, 181, 0.4)',
    'none',
  )};
`;
const EmotionsCount = styled(MainText)`
  font-family: Gilroy-Bold, sans-serif;
`;
