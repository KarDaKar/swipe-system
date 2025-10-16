import { FC, useState } from 'react';
import { Button, Loader, SmallText } from '@/shared/ui';
import { InstagramIcon, TelegramIcon } from './static/icons';
import { ModalSystemProps } from '@/shared/types/modal';
import { IPerson, ContactType } from '@/shared/types/matching';
import {
  Wrapper,
  ButtonsWrapper,
  TextWrapper,
  TitleText,
  DescriptionText,
  LinkText,
  UserNameText,
  Avatar,
  ContactWrapper,
} from './styled';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { useTheme } from 'styled-components';
import { profileAPI } from '@/app/(profile)/profile/api';
import { toastService } from '@/shared/lib/toast';
import {
  GenerateButton,
  GenerateWrapper,
  GenerationIconContainer,
  MessageBlock,
} from '@/features/common-modals/mutual-like-modal/ui/styled';
import { GoBackIcon } from '@/ui/person-card/ui/go-back-icon';
import { CopyIcon } from '@/features/common-modals/mutual-like-modal/ui';
import { hideModal } from '@/entities/modal';
import { Trans, useTranslation } from 'react-i18next';
import { contactLabel } from '@/features/common-modals/purchase-contact-modal/ui/constants';

interface ContactPurchasedModalProps extends ModalSystemProps {
  person: IPerson;
  contact: number;
}

export const ContactPurchasedModal: FC<ContactPurchasedModalProps> = ({
  person,
  contact,
}) => {
  const dispatch = useDispatch();
  const [t] = useTranslation('matching', {
    keyPrefix: 'modals.contact_purchased',
  });

  const { colors } = useTheme();
  const router = useRouter();

  const { name, username, photos, instagram, userId } = person;

  const [firstMessage, setFirstMessage] = useState<string>(null);
  const [isMessageLoading, setIsMessageLoading] = useState<boolean>(false);

  const handleGoToContacts = () => {
    dispatch(hideModal());

    router.push('/contacts');
  };
  const getInstagramNickname = () => {
    if (!person.instagram) {
      return;
    }

    const match = person.instagram.match(
      /(?:https?:\/\/(?:www\.)?instagram\.com\/)?([\w.]+)/i,
    );
    return match ? match[1] : null;
  };

  const handleGenerateFirstMessage = async () => {
    setIsMessageLoading(true);
    const { content } = await profileAPI.generate(
      {},
      { type: 'message', userId },
    );
    setFirstMessage(content);
    setIsMessageLoading(false);
  };

  const handleCopyToClipboard = () => {
    if (typeof window !== 'undefined' && firstMessage) {
      navigator.clipboard
        .writeText(firstMessage)
        .then(() => {
          toastService.show({
            title: 'Отлично!',
            description: 'Сообщение скопировано в буфер обмена',
            type: 'success',
          });
        })
        .catch(err => {
          console.error('Ошибка при копировании: ', err);
          toastService.show({
            title: 'Ошибка!',
            description: 'Не удалось скопировать сообщение',
            type: 'error',
          });
        });
    }
  };

  return (
    <Wrapper>
      <TitleText>{t('title')}</TitleText>
      <Avatar src={photos[0]} width={200} height={200} alt={person.name} />
      <TextWrapper>
        <DescriptionText>
          <Trans
            t={t}
            i18nKey="description"
            components={[<UserNameText key="contact" />]}
            values={{ contact: t(contactLabel[contact]), name }}
          />
        </DescriptionText>

        {(contact === ContactType.TELEGRAM ||
          contact === ContactType.BOTH_CONTACTS) && (
          <ContactWrapper
            href={`https://t.me/${person.username}`}
            target="_blank">
            <TelegramIcon color={colors.surfaceBrand} />
            <LinkText>{username}</LinkText>
          </ContactWrapper>
        )}
        {(contact === ContactType.INSTAGRAM ||
          contact === ContactType.BOTH_CONTACTS) && (
          <ContactWrapper
            href={`https://instagram.com/${getInstagramNickname()}`}
            target="_blank">
            <InstagramIcon color={colors.surfaceBrand} />
            <LinkText>{getInstagramNickname()}</LinkText>
          </ContactWrapper>
        )}
        <SmallText>{t('instruction')}</SmallText>
      </TextWrapper>

      <MessageBlock
        style={{ backgroundColor: colors.surfaceBackgroundSecondary }}>
        <DescriptionText>
          {isMessageLoading ? (
            <Loader size={50} color="white" />
          ) : (
            firstMessage ?? t('generation_placeholder')
          )}
        </DescriptionText>

        <GenerateButton>
          <GenerateWrapper onClick={handleGenerateFirstMessage}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none">
              <path
                d="M7.04525 3.16127C7.64605 1.5568 10.0754 1.50821 10.7877 3.01549L10.848 3.16219L11.6588 5.32594C11.8446 5.82216 12.1448 6.27625 12.5393 6.65758C12.9338 7.03891 13.4133 7.3386 13.9454 7.53644L14.1635 7.61071L16.5345 8.34968C18.2927 8.89796 18.346 11.1149 16.6953 11.7649L16.5345 11.8199L14.1635 12.5598C13.6195 12.7293 13.1217 13.0032 12.7037 13.3632C12.2856 13.7232 11.9571 14.1608 11.7401 14.6466L11.6588 14.8446L10.849 17.0093C10.2482 18.6137 7.81885 18.6623 7.10754 17.156L7.04525 17.0093L6.23547 14.8455C6.04978 14.3491 5.74957 13.8948 5.3551 13.5134C4.96063 13.1319 4.48108 12.832 3.9488 12.6341L3.73179 12.5598L1.36073 11.8208C-0.398481 11.2726 -0.45173 9.05565 1.19998 8.40653L1.36073 8.34968L3.73179 7.61071C4.27556 7.44114 4.77316 7.16714 5.19102 6.80716C5.60888 6.44719 5.93729 6.00962 6.15409 5.52397L6.23547 5.32594L7.04525 3.16127ZM16.9846 1.65662e-07C17.1726 -2.16349e-07 17.3568 0.0481143 17.5162 0.138876C17.6757 0.229637 17.8041 0.359405 17.8868 0.513432L17.9351 0.620703L18.2867 1.56138L19.3185 1.88228C19.5069 1.94068 19.672 2.04879 19.7929 2.19292C19.9139 2.33705 19.9853 2.5107 19.998 2.69187C20.0106 2.87304 19.9641 3.05357 19.8643 3.21059C19.7644 3.3676 19.6157 3.49403 19.4371 3.57385L19.3185 3.61786L18.2877 3.93876L17.9361 4.88035C17.872 5.05219 17.7534 5.2028 17.5954 5.31309C17.4374 5.42339 17.2471 5.48839 17.0486 5.49988C16.85 5.51137 16.6522 5.46882 16.4802 5.37763C16.3082 5.28643 16.1698 5.1507 16.0824 4.98762L16.0342 4.88035L15.6825 3.93967L14.6507 3.61878C14.4624 3.56038 14.2972 3.45226 14.1763 3.30814C14.0553 3.16401 13.984 2.99036 13.9713 2.80919C13.9586 2.62802 14.0051 2.44748 14.105 2.29047C14.2048 2.13345 14.3535 2.00702 14.5322 1.9272L14.6507 1.88319L15.6815 1.5623L16.0332 0.620703C16.1009 0.439558 16.2291 0.282304 16.3997 0.17099C16.5704 0.0596764 16.7749 -0.000114863 16.9846 1.65662e-07Z"
                fill="white"
              />
            </svg>
            {firstMessage ? t('button_refresh') : t('button_create')}
          </GenerateWrapper>

          {!firstMessage ? (
            <GenerationIconContainer
              disabled={isMessageLoading}
              onClick={handleGenerateFirstMessage}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M7.42501 17.2253C7.26668 17.2253 7.10834 17.1669 6.98334 17.0419C6.74168 16.8003 6.74168 16.4003 6.98334 16.1586L12.4167 10.7253C12.8167 10.3253 12.8167 9.67526 12.4167 9.27526L6.98334 3.84193C6.74168 3.60026 6.74168 3.20026 6.98334 2.95859C7.22501 2.71693 7.62501 2.71693 7.86668 2.95859L13.3 8.39193C13.725 8.81693 13.9667 9.39193 13.9667 10.0003C13.9667 10.6086 13.7333 11.1836 13.3 11.6086L7.86668 17.0419C7.74168 17.1586 7.58334 17.2253 7.42501 17.2253Z"
                  fill="white"
                />
              </svg>
            </GenerationIconContainer>
          ) : (
            <GenerateWrapper>
              <GenerationIconContainer
                onClick={handleGenerateFirstMessage}
                disabled={isMessageLoading}>
                <GoBackIcon color={colors.surfaceStatic} />
              </GenerationIconContainer>
              <GenerationIconContainer onClick={handleCopyToClipboard}>
                <CopyIcon color={colors.surfaceStatic} />
              </GenerationIconContainer>
            </GenerateWrapper>
          )}
        </GenerateButton>
      </MessageBlock>

      <ButtonsWrapper>
        <Button onClick={handleGoToContacts} buttonTheme="secondary">
          {t('button_to_contacts')}
        </Button>
      </ButtonsWrapper>
    </Wrapper>
  );
};
