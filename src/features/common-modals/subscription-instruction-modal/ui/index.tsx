import React from 'react';
import { Button, MainText, SectionText, TinyText } from '@/shared/ui';
import { useDispatch } from 'react-redux';
import { hideModal } from '@/entities/modal';
import styled from 'styled-components';
import { useTelegramDetection } from '@/shared/lib/hooks';

export const SubscriptionInstructionModal = () => {
  const dispatch = useDispatch();
  const isTelegramMiniApp = useTelegramDetection();

  return (
    <Wrapper>
      <SectionText>Как приобрести подписку</SectionText>
      <PointsContainer>
        <Point>
          <PointIcon />
          <PointText>Выбери подписку VIP или ULTRA на желаемый срок</PointText>
        </Point>
        <Point>
          <PointIcon />
          <PointText>Нажми кнопку «Подключить»</PointText>
        </Point>
      </PointsContainer>
      {isTelegramMiniApp && (
        <TinyText>
          *Система сама определит твой баланс Telegram Stars, останется только
          подтвердить покупку.
        </TinyText>
      )}
      <ButtonContainer>
        <Button onClick={() => dispatch(hideModal())}>Понятно</Button>
      </ButtonContainer>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  @media(min-width: 1024px) {
    width: 100%;
  }
`;

const PointsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const PointText = styled(MainText)`
  font-family: Gilroy-Light, sans-serif;
  width: calc(100vw - 70px);
`;

const Point = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;
const ButtonContainer = styled.div`
  width: 100%;
  margin-top: 8px;
  margin-bottom: 24px;
`;
const PointIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none">
    <path
      opacity="0.4"
      d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
      fill="#14DB14"
    />
    <path
      d="M16.03 11.4699L13.03 8.46994C12.74 8.17994 12.26 8.17994 11.97 8.46994C11.68 8.75994 11.68 9.23994 11.97 9.52994L13.69 11.2499H8.5C8.09 11.2499 7.75 11.5899 7.75 11.9999C7.75 12.4099 8.09 12.7499 8.5 12.7499H13.69L11.97 14.4699C11.68 14.7599 11.68 15.2399 11.97 15.5299C12.12 15.6799 12.31 15.7499 12.5 15.7499C12.69 15.7499 12.88 15.6799 13.03 15.5299L16.03 12.5299C16.32 12.2399 16.32 11.7599 16.03 11.4699Z"
      fill="#14DB14"
    />
  </svg>
);
