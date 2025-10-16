import { FC, Fragment } from 'react';
import { useTheme } from 'styled-components';
import { useTranslation } from 'react-i18next';
import { Button, SectionText, SmallText } from '@/shared/ui';
import {
  CrownIcon,
  InviteFriendsIcon,
  LikeIcon,
  RatingIcon,
  UserEditIcon,
  ViewsIcon,
} from './static/icons';
import {
  Container,
  LinkText,
  Wrapper,
  ButtonWrapper,
  HeaderContainer,
  TextWrapper,
  SectionHeadline,
  ScrollableContent,
  InstructionsContainer,
  Instruction,
  InstructionIcon,
  InstructionText,
} from './styled';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { hideModal } from '@/entities/modal';
import { ShopIcon } from '@/ui/navbar/ui/static';
import { ButtonText } from '@/shared/ui/button';
import { SubscriptionAdvantages } from '@/ui/subscription-advantages';
import { SubscriptionAdvantagesSecondary } from '@/ui/subscription-advantages-secondary';
import { Rating } from '@/ui/rating';
import { Accordion } from '@/ui/accordion';
import { Limit } from '@/shared/types/likes';
import { TelegramIcon } from '@/features/common-modals/contact-purchased-modal/ui/static/icons';

interface LikesLimitedModalProps {
  limitCause: string;
}

export const SubscriptionBasedLimitModal: FC<LikesLimitedModalProps> = ({
  limitCause,
}) => {
  const dispatch = useDispatch();
  const [t] = useTranslation('matching', {
    keyPrefix: `limits.${limitCause.toLowerCase()}`,
  });

  const user = useSelector(state => state.profile.user);

  const userSubscription = useSelector(
    state => state.profile.user.currentSubscription,
  );

  const { colors } = useTheme();
  const { push } = useRouter();

  const limitIcons = {
    limit_exceeded: ViewsIcon,
    likes_exceeded: LikeIcon,
    chats_exceeded: TelegramIcon,

    low_rating: RatingIcon,
    lowest_rating: RatingIcon,
    hidden_profile: RatingIcon,
    subscription_needed: LikeIcon,
  };

  const handleSecondaryAction = () => {
    dispatch(hideModal('force'));

    if (
      ['hidden_profile', 'low_rating', 'lowest_rating'].includes(
        limitCause.toLowerCase(),
      )
    ) {
      push('/profile');
    }
  };

  const LimitIcon = limitIcons[limitCause.toLowerCase()];

  const renderContent = () => {
    switch (limitCause) {
      case 'LIMIT_EXCEEDED':
        return (
          <Wrapper>
            <TextWrapper>
              <SectionText>{t('possibilities')}</SectionText>
              <SmallText>{t('possibilities_description')}</SmallText>
            </TextWrapper>
            <SubscriptionAdvantagesSecondary />
          </Wrapper>
        );
      case 'LIKES_EXCEEDED':
      case 'SUBSCRIPTION_NEEDED':
      case 'CHATS_EXCEEDED':
        return <SubscriptionAdvantages />;
      case 'LOW_RATING':
      case 'LOWEST_RATING':
      case 'HIDDEN_PROFILE':
        return (
          <Wrapper style={{ margin: '0 -16px' }}>
            <Rating type="primary" />
            <SectionHeadline>На что влияет рейтинг?</SectionHeadline>
            <ScrollableContent>
              <Accordion
                question={{
                  title: 'Если твой рейтинг ниже 30%',
                  description: [
                    'Анкету не видят другие пользователи',
                    'Пользователи не видят твоих лайков',
                    'Недоступен раздел «Гости»',
                    'Нельзя рекламировать свою анкету',
                    'Ты не можешь купить приоритет в поиске',
                    'Недоступны ежедневные задания',
                  ],
                }}
              />
              <Accordion
                question={{
                  title: 'Если твой рейтинг выше 60%',
                  description: [
                    'Тебе откроются все возможности сервиса',
                    'Забирай бонусы душкоинами каждый день',
                  ],
                }}
              />
            </ScrollableContent>
            <SectionHeadline>
              Как можно повысить рейтинг доверия?
            </SectionHeadline>

            <InstructionsContainer>
              <Instruction>
                <InstructionIcon>
                  <UserEditIcon color={colors.surfaceBrand} />
                </InstructionIcon>
                <InstructionText>
                  Заполни информацию о себе в профиле
                </InstructionText>
              </Instruction>

              <Instruction>
                <InstructionIcon>
                  <CrownIcon color={colors.surfaceBrand} />
                </InstructionIcon>
                <InstructionText>Оформи подписку</InstructionText>
              </Instruction>

              <Instruction>
                <InstructionIcon>
                  <InviteFriendsIcon color={colors.surfaceBrand} />
                </InstructionIcon>
                <InstructionText>Пригласи друзей</InstructionText>
              </Instruction>
            </InstructionsContainer>
          </Wrapper>
        );
    }
  };

  const conditionForAnotherTitle =
    [Limit[Limit.LIKES_EXCEEDED], Limit[Limit.CHATS_EXCEEDED]].includes(
      limitCause,
    ) && !userSubscription;

  const handleModalAction = () => {
    push('/shop');
    dispatch(hideModal());
  };

  return (
    <Container
      style={{
        padding: [
          'subscription_needed',
          'likes_exceeded',
          'chats_exceeded',
        ].includes(limitCause.toLowerCase())
          ? '0'
          : '0 16px',
      }}
      maxHeight={
        [
          'lowest_rating',
          'low_rating',
          'hidden_profile',
          'limit_exceeded',
        ].includes(limitCause.toLowerCase())
          ? 'calc(100svh - 120px)'
          : null
      }>
      <Wrapper>
        <HeaderContainer>
          <TextWrapper>
            <SectionText>
              {conditionForAnotherTitle ? t('title_no_sub') : t('title')}
            </SectionText>
            <SmallText>
              {conditionForAnotherTitle
                ? t('description_no_sub')
                : t('description')}
            </SmallText>
          </TextWrapper>

          <LimitIcon color={colors.surfaceBrand} />
        </HeaderContainer>

        {renderContent()}
      </Wrapper>
      <ButtonWrapper>
        <Button onClick={handleModalAction}>
          <Fragment>
            <ButtonText>{t('button_action')}</ButtonText>
            <ShopIcon color={colors.surfaceStatic} />
          </Fragment>
        </Button>
        {limitCause.toLowerCase() !== 'likes_exceeded' ||
        (limitCause.toLowerCase() === 'likes_exceeded' &&
          user.currentSubscription) ? (
          <LinkText onClick={handleSecondaryAction}>
            {t('button_cancel')}
          </LinkText>
        ) : null}
      </ButtonWrapper>
    </Container>
  );
};
