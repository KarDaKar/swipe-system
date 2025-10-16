import styled, { useTheme } from 'styled-components';
import { useTranslation } from 'react-i18next';
import { color } from '@/shared/lib/themes';
import {
  Button,
  Loader,
  MainText,
  SecondaryText,
  SectionText,
  SmallText,
  TinyText,
} from '@/shared/ui';
import { placesAPI } from '@/app/places/api';
import { useEffect, useRef, useState } from 'react';
import { PeopleCarousel } from '@/ui/people-carousel';
import { CheckinIcon } from '@/ui/place/ui/static/icons';
import { AxiosError } from 'axios';
import { CheckIcon } from '@/ui/user-card/ui/static/icons';
import { toastService } from '@/shared/lib/toast';

const formatSecondsToTime = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  return [hours, minutes, secs]
    .map(unit => String(unit).padStart(2, '0'))
    .join(':');
};

export const CheckinModal = ({ place }) => {
  const { colors } = useTheme();
  const [t] = useTranslation('places', { keyPrefix: 'modals.checkin' });

  const isSendingRef = useRef(false);

  const [placeData, setPlaceData] = useState(null);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [isSending, setIsSending] = useState(false);

  const onLoadAccess = async () => {
    try {
      const response = await placesAPI.peopleCheckedIn(
        {},
        { placeID: place.id },
      );
      setPlaceData(response);
      setSecondsLeft(response.seconds);
    } catch (e: AxiosError) {
      if (e.response.status === 423) {
        await toastService.show({
          title: 'Ошибка',
          description: 'Твоя анкета не размещена',
          type: 'error',
        });
        setPlaceData({ seconds: 0, people: [], available: false, count: 0 });
      }
    }
  };

  const handleCheckIn = async () => {
    if (isSendingRef.current) return;

    isSendingRef.current = true;
    setIsSending(true);
    try {
      await placesAPI.checkIn({}, { placeID: place.id });
      onLoadAccess();
      await toastService.show({
        title: 'Отлично!',
        description: 'Мы разослали людям уведомление!',
        type: 'success',
      });
    } catch (e: AxiosError) {
      if (e.response.status === 423) {
        await toastService.show({
          title: 'Ошибка',
          description: 'Твоя анкета не размещена',
          type: 'error',
        });
      }
      if (e.response.status === 425) {
        await toastService.show({
          title: 'Ошибка',
          description: 'Твоя анкета не размещена',
          type: 'error',
        });
      }
    } finally {
      isSendingRef.current = false;
      setIsSending(false);
    }
  };

  const calculateProgress = () => {
    if (!placeData || secondsLeft === null) return 0;

    if (placeData.count > 0) {
      return ((3600 - secondsLeft) / 3600) * 100;
    } else {
      const now = new Date();
      const midnight = new Date(now);
      midnight.setHours(24, 0, 0, 0);
      const secondsUntilMidnight = Math.floor(
        (midnight.getTime() - now.getTime()) / 1000,
      );
      return (
        ((secondsUntilMidnight - secondsLeft) / secondsUntilMidnight) * 100
      );
    }
  };

  useEffect(() => {
    onLoadAccess();
  }, []);

  useEffect(() => {
    if (secondsLeft > 0) {
      const interval = setInterval(() => {
        setSecondsLeft(prev => (prev > 0 ? prev - 1 : 0));
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [secondsLeft]);

  if (!placeData) {
    return (
      <div>
        <SectionText>{t('title')}</SectionText>
        <Loader size={100} />
      </div>
    );
  }

  return (
    <div>
      <TextContainer>
        <SectionText>{t('title')}</SectionText>
        <SecondaryText style={{ color: colors.textMain }}>
          {t('description')}
        </SecondaryText>
      </TextContainer>

      {placeData && (
        <ProgressContainer>
          <ProgressBar>
            <ProgressFill
              style={{
                width: `${calculateProgress()}%`,
                borderRadius:
                  calculateProgress() == 100 ? '12px' : '12px 0 0 12px',
              }}
            />
          </ProgressBar>
          <TimeLeftContainer>
            {calculateProgress() == 100 ? (
              <SmallText>{t('can_checkin')}</SmallText>
            ) : (
              <SmallText>{t('time_left')}</SmallText>
            )}
            {calculateProgress() === 100 ? (
              <CheckIcon color={colors.surfaceSuccess} />
            ) : (
              <SmallText
                style={{
                  color: colors.textMain,
                  fontFamily: 'Gilroy-Bold, sans-serif',
                }}>
                {formatSecondsToTime(secondsLeft)}
              </SmallText>
            )}
          </TimeLeftContainer>
        </ProgressContainer>
      )}

      {placeData.people.length > 0 ? (
        <PeopleContainer>
          <MainText style={{ fontFamily: 'Gilroy-Bold, sans-serif' }}>
            {t('checked_in_recently')}
          </MainText>
          <PeopleCarousel people={placeData.people} section="all" />
        </PeopleContainer>
      ) : (
        <PeopleContainer>
          <MainText style={{ fontFamily: 'Gilroy-Bold, sans-serif' }}>
            {t('show_mock')}
          </MainText>
          <MockPeopleContainer>
            {[0, 1, 2].map((_, index) => (
              <MockPerson
                key={index}
                style={{ marginLeft: index === 0 ? 0 : '-8px' }}>
                <MockPersonIcon />
              </MockPerson>
            ))}
          </MockPeopleContainer>
        </PeopleContainer>
      )}

      <div style={{ marginTop: '12px' }}>
        <TextContainer>
          <Button
            onClick={handleCheckIn}
            disabled={
              isSendingRef.current ||
              isSending ||
              secondsLeft > 0 ||
              !placeData.available ||
              placeData.count < 1
            }>
            <ButtonTextContainer>
              {t('button')} <CheckinIcon color={colors.surfaceStatic} />
            </ButtonTextContainer>
          </Button>
          {placeData.count === 0 && (
            <TinyText style={{ color: colors.textMain }}>
              {t('no_more_today')}
            </TinyText>
          )}
        </TextContainer>
      </div>
    </div>
  );
};

const ProgressContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 16px;
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 12px;
  background: #e0e0e0;
  border-radius: 12px;
`;

const ProgressFill = styled.div`
  height: 100%;
  background: ${color('surfaceSuccess')};
  border-radius: 12px 0 0 12px;
`;

const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const PeopleContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 12px 0;
`;

const TimeLeftContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const ButtonTextContainer = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
`;

const MockPeopleContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: -8px;
`;

const MockPerson = styled.div`
  background: ${color('surfaceBackgroundSecondary')};
  height: 64px;
  width: 64px;
  border-radius: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid ${color('surfaceLight')};
`;

const MockPersonIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none">
    <path
      opacity="0.4"
      d="M10 9.99984C12.3012 9.99984 14.1667 8.13436 14.1667 5.83317C14.1667 3.53198 12.3012 1.6665 10 1.6665C7.69885 1.6665 5.83337 3.53198 5.83337 5.83317C5.83337 8.13436 7.69885 9.99984 10 9.99984Z"
      fill="#B5B5B5"
    />
    <path
      d="M10 12.0835C5.82505 12.0835 2.42505 14.8835 2.42505 18.3335C2.42505 18.5668 2.60838 18.7502 2.84172 18.7502H17.1584C17.3917 18.7502 17.575 18.5668 17.575 18.3335C17.575 14.8835 14.175 12.0835 10 12.0835Z"
      fill="#B5B5B5"
    />
  </svg>
);
