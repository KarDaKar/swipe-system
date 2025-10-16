import { FC, ReactNode } from 'react';
import { useDispatch } from 'react-redux';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import ArrowRight from 'public/arrow-right.svg';
import {
  BacktrackTypo,
  ButtonIcon,
  ButtonWrapper,
  Container,
  DescriptionText,
  HeaderText,
  MiraPicture,
} from '@/ui/account-success/ui/styled';
import { Button, SmallText } from '@/shared/ui';
import { hideModal } from '@/entities/modal';
import { showPopup } from '@/entities/popup';
import { ClearHistoryModal } from '@/ui/navbar/ui';
import { matchingAPI } from '@/app/people/api';

interface SuccessProps {
  header: string;
  text: string;
  buttonText: string;
  backtrack?: boolean;
  disabled?: boolean;
  noArrow?: boolean;
  $big?: boolean;
  handleFunction?: any;
  route?: string;
  isModal?: boolean;
  isFullScreen?: boolean;
  hasButton?: boolean;
  hasPicture?: boolean;
  hasClearingOption?: boolean;
  isGlobalSearchEnabled?: boolean;
  setGlobalSearchEnabled?: (value: boolean) => void;
  sendClearHistory?: () => void;
  children?: ReactNode;
}

export const Success: FC<SuccessProps> = ({
  header,
  text,
  buttonText,
  noArrow,
  backtrack,
  disabled,
  handleFunction,
  route,
  $big,
  isFullScreen = false,
  isModal = false,
  isGlobalSearchEnabled = false,
  setGlobalSearchEnabled,
  hasButton = true,
  hasPicture = false,
  hasClearingOption = false,
  sendClearHistory,
  children,
}) => {
  const dispatch = useDispatch();
  const { push, back } = useRouter();

  const handleClick = () => {
    handleFunction?.();
    route && push(route);
  };
  const handleBacktrack = () => {
    isModal ? dispatch(hideModal()) : back();
  };

  const handleClearHistory = () => {
    dispatch(
      showPopup({
        component: ClearHistoryModal,
        props: { sendClearHistory },
        options: {},
      }),
    );
  };

  const handleEnableGlobalSearch = async () => {
    await matchingAPI.changeFilter({ global_search: true });
    setGlobalSearchEnabled?.(true);
  };

  return (
    <Container $big={$big} $isFullScreen={isFullScreen}>
      {header && <HeaderText>{header}</HeaderText>}
      {text !== '' && <DescriptionText>{text}</DescriptionText>}
      {children}
      {hasPicture && (
        <MiraPicture
          src={require('@/shared/ui/static/images/mira.png')}
          width={400}
          height={400}
          alt="mira"
        />
      )}
      <ButtonWrapper>
        {backtrack && (
          <Button isSmall buttonTheme="secondary" onClick={handleBacktrack}>
            <BacktrackTypo>Назад</BacktrackTypo>
          </Button>
        )}

        {hasClearingOption && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
              marginTop: '-20px',
            }}>
            <SmallText>
              Ты можешь очистить свою историю просмотра, чтобы посмотреть другие
              анкеты
            </SmallText>
            <Button onClick={handleClearHistory}>
              Очистить историю поиска
            </Button>
            {!isGlobalSearchEnabled && (
              <Button
                buttonTheme="secondary"
                onClick={handleEnableGlobalSearch}>
                Включить глобальный поиск
              </Button>
            )}
          </div>
        )}
        {hasButton && (
          <Button isSmall={backtrack} onClick={handleClick} disabled={disabled}>
            {buttonText}
            {!noArrow && <ButtonIcon src={ArrowRight} alt="" />}
          </Button>
        )}
      </ButtonWrapper>
    </Container>
  );
};
