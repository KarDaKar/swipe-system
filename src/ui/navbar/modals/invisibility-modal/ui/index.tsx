import { FC, useEffect, useState } from 'react';
import { useTheme } from 'styled-components';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { hideModal } from '@/entities/modal';
import { settingsAPI } from '@/shared/lib/api/settings-api';
import {
  Button,
  SecondaryText,
  SectionText,
  SmallText,
  TinyText,
} from '@/shared/ui';
import {
  CrossedEyeIcon,
  EyeIcon,
  NearbyIcon,
  OnlineIcon,
} from './static/icons';
import {
  Wrapper,
  Paragraph,
  DescriptionWrapper,
  WarningText,
  CancelText,
  ButtonsContainer,
  TextContainer,
  AdvantageContainer,
  IconWrapper,
  HeadlineContainer,
} from './styled';
import { toast } from 'react-toastify';
import { toastService } from '@/shared/lib/toast';
import { useTranslation } from 'react-i18next';

interface InvisibilityModeModalProps {
  onCloseDrawer: () => void;
}

export const InvisibilityModal: FC<InvisibilityModeModalProps> = ({
  onCloseDrawer,
}) => {
  const dispatch = useDispatch();

  const [t] = useTranslation('settings', {
    keyPrefix: 'modals.invisibility_mode',
  });

  const { colors } = useTheme();
  const { push } = useRouter();

  const advantages: { title: string; description: string }[] = t('advantages', {
    returnObjects: true,
  });

  const [currentState, setCurrentState] = useState();

  const advantagesIcons = [EyeIcon, NearbyIcon, OnlineIcon];

  const currentSubscription = useSelector(
    state => state.profile.user.currentSubscription,
  );

  const onLoadStatus = async () => {
    const { invisibleMode } = await settingsAPI.invisibility();
    setCurrentState(invisibleMode);
  };
  const handleChangeInvisibilityMode = async () => {
    if (!currentSubscription) {
      push('/shop');
      dispatch(hideModal());
      onCloseDrawer();

      return;
    }

    settingsAPI.changeInvisibility({
      invisible_mode: !currentState,
    });

    setCurrentState(prevState => !prevState);

    await toastService.show({
      title: 'Отлично!',
      description: 'Настройки видимости профиля изменены',
      type: 'success',
    });
    dispatch(hideModal());
  };

  useEffect(() => {
    onLoadStatus();
  }, []);

  return (
    <div>
      <Wrapper>
        <HeadlineContainer>
          <TextContainer>
            <SectionText>{t('title')}</SectionText>
            <SmallText>
              {t('description', {
                context: currentSubscription && 'available',
              })}
            </SmallText>
          </TextContainer>
          <CrossedEyeIcon color={colors.surfaceBrand} />
        </HeadlineContainer>

        <DescriptionWrapper>
          {advantages.map((paragraph, index) => {
            const Icon = advantagesIcons[index];

            return (
              <Paragraph key={paragraph.title}>
                <IconWrapper>
                  <Icon color={colors.surfaceBrand} />
                </IconWrapper>
                <AdvantageContainer>
                  <SecondaryText>{paragraph.title}</SecondaryText>
                  {paragraph.description ? (
                    <TinyText>{paragraph.description}</TinyText>
                  ) : null}
                </AdvantageContainer>
              </Paragraph>
            );
          })}
        </DescriptionWrapper>

        {!currentSubscription && (
          <WarningText>{t('subscription_needed')}</WarningText>
        )}
        <ButtonsContainer>
          <Button onClick={handleChangeInvisibilityMode}>
            {currentSubscription
              ? currentState
                ? 'Выключить'
                : t('button_enable')
              : t('button_to_shop')}
          </Button>
          <div onClick={() => dispatch(hideModal())}>
            <CancelText>{t('button_cancel')}</CancelText>
          </div>
        </ButtonsContainer>
      </Wrapper>
    </div>
  );
};
