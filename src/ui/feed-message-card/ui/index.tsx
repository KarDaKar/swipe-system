import { FC, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useTheme } from 'styled-components';
import Image from 'next/image';
import { IShortPerson, Limit } from '@/shared/types/matching';
import { TelegramIcon } from '@/ui/place/ui/static/icons';
import { InstagramIcon } from '@/features/common-modals/contact-purchased-modal/ui/static/icons';
import { SectionText } from '@/shared/ui';
import { getFormattedDate } from '@/shared/lib/helpers';
import { LikesIcon } from '@/ui/feed-message-card/ui/likes-icon';
import { EyeIcon } from './static/eye-icon';
import { LocationIcon } from './location-icon';
import {
  Wrapper,
  Container,
  MessageText,
  MessageHeader,
  LocationText,
  Avatar,
  TextContainer,
  AvatarContainer,
  GraphicsImage,
  InfoContainer,
  InfoLabel,
  PlaceWrapper,
  ReactionsBar,
  ReactionButton,
  ReactionText,
  ContactsContainer,
  ContactButton,
  BottomPart,
  ReactionsPlug,
  AnimatedWrapper,
  ReactionsContacts,
  NameContainer,
  Name,
  OnlineIndicator,
  CommentsContainer,
  CommentsCounter,
} from './styled';
import { commonModals } from '@/features/common-modals';
import { showModal } from '@/entities/modal';
import { CommentsIcon } from '@/ui/feed-message-card/ui/static/comments-icon';
import { CommentsModal } from '@/ui/comments-modal';
import { UserVerificationStatus } from '@/shared/types/profile';
import { ServiceAccess } from '@/shared/types/shop';
import { ArrowRightIcon } from '@/shared/ui/static/icons';

interface FeedMessageCardProps {
  person: IShortPerson;
  onPress: () => void;
  onReaction?: (messageId: any, reactionId: any) => Promise<void>;
  type?: 'primary' | 'secondary';
  section?: 'feed' | 'mutual' | 'contacts' | 'best' | 'blocks';
  isTop?: boolean;
  isCommentsMode?: boolean;
}

export const FeedMessageCard: FC<FeedMessageCardProps> = ({
  person,
  onPress,
  onReaction,
  type = 'primary',
  section = 'feed',
  isTop = false,
  isCommentsMode = false,
}) => {
  const dispatch = useDispatch();
  const [t] = useTranslation('feed');
  const { colors } = useTheme();

  const [showReactions, setShowReactions] = useState(false);

  const hasReactions = Object.values(person.reactions ?? {}).some(
    count => count > 0,
  );

  const user = useSelector(state => state.profile.user);

  const isMessageAccented =
    person.isPremium || (isTop && person.userId === user.userId);

  const getPlaceComponent = () => {
    const medals = {
      1: 'gold',
      2: 'silver',
      3: 'bronze',
    };
    switch (person.place) {
      case 1:
      case 2:
      case 3:
        return (
          <Image
            src={require(`./static/${medals[person.place]}.png`)}
            alt="place"
            width={42}
            height={51}
          />
        );
      default:
        return (
          <PlaceWrapper>
            <SectionText
              style={{
                color: colors.textSecondary,
              }}>
              {person.place >= 4 ? `#${person.place}` : null}
            </SectionText>
          </PlaceWrapper>
        );
    }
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

  const reactions = [
    { id: 0, reaction: 'heart' },
    { id: 1, reaction: 'thumb' },
    { id: 2, reaction: 'smile' },
  ];

  const handleToggleReactionBar = () => {
    setShowReactions(prevState => !prevState);
  };

  const handleShowReactions = () => {
    dispatch(
      showModal({
        component: commonModals.feedReactions,
        props: { messageID: person.messageId },
      }),
    );
  };

  const handleComments = () => {
    dispatch(
      showModal({
        component: CommentsModal,
        props: { message: person, hasEmptyPaddings: true },
        options: {},
      }),
    );
  };

  return (
    <Wrapper
      onClick={
        section === 'feed'
          ? e => {
              e.stopPropagation();
              handleToggleReactionBar();
            }
          : onPress
      }
      isAccentedMessage={isMessageAccented}
      hasSubscription={Boolean(person.currentSubscription)}>
      {isMessageAccented ? (
        <GraphicsImage
          src={require('@/shared/ui/static/images/accented-message.png')}
          width={500}
          height={200}
          alt="Выделенное сообщение"
        />
      ) : null}

      <Container>
        <MessageHeader
          onClick={e => {
            e.stopPropagation();
            onPress();
          }}>
          <AvatarContainer>
            <Avatar
              src={person.photo}
              width={300}
              height={300}
              alt={person.name}
              $isSmall={type === 'primary'}
            />
            {person.online && (
              <OnlineIndicator $hasOffset={type === 'primary'} />
            )}
            <TextContainer $isTop={isTop}>
              <NameContainer>
                <Name
                  $isTop={isTop}
                  style={{ fontFamily: 'Gilroy-Semibold, sans-serif' }}
                  isAccented={isMessageAccented}>
                  {person.name}
                </Name>
                <MessageText
                  style={{ fontFamily: 'Gilroy-Semibold, sans-serif' }}
                  isAccented={isMessageAccented}>
                  , {person.age}
                </MessageText>
              </NameContainer>

              <InfoContainer>
                {isTop ? (
                  <InfoLabel>
                    <LikesIcon color={colors.surfaceError} />
                    <LocationText>{person.likes}</LocationText>
                  </InfoLabel>
                ) : null}
                {isTop ? (
                  <InfoLabel>
                    <LocationIcon
                      size={16}
                      color={
                        isMessageAccented
                          ? colors.surfaceStatic
                          : colors.surfaceContrast
                      }
                    />
                    <LocationText isAccented={isMessageAccented}>
                      {person.city}
                    </LocationText>
                  </InfoLabel>
                ) : (
                  <LocationText isAccented={isMessageAccented}>
                    <LocationIcon
                      color={
                        isMessageAccented
                          ? colors.surfaceStatic
                          : colors.surfaceContrast
                      }
                    />{' '}
                    {person.city}
                  </LocationText>
                )}
              </InfoContainer>
            </TextContainer>
          </AvatarContainer>
          {isTop ? (
            getPlaceComponent()
          ) : person.createdAt ? (
            <MessageText
              isAccented={isMessageAccented}
              style={{
                fontSize: '12px',
                lineHeight: '12px',
                color: isMessageAccented
                  ? colors.textButton
                  : colors.textSecondary,
              }}>
              {getFormattedDate(person.createdAt)}
            </MessageText>
          ) : section !== 'blocks' ? (
            <ContactsContainer>
              {person.username ? (
                section === 'mutual' ? (
                  <ContactButton onClick={onPress}>
                    <ArrowRightIcon color={colors.surfaceEdge} />
                  </ContactButton>
                ) : (
                  <ContactButton
                    onClick={e => e.stopPropagation()}
                    isAccentedMessage={isMessageAccented}
                    href={`https://t.me/${person.username}`}
                    target="_blank"
                    rel="noopener noreferrer">
                    <TelegramIcon color={colors.surfaceBrand} />
                  </ContactButton>
                )
              ) : null}
              {person.instagram ? (
                <ContactButton
                  onClick={e => e.stopPropagation()}
                  isAccentedMessage={isMessageAccented}
                  href={`https://instagram.com/${getInstagramNickname()}`}
                  target="_blank"
                  rel="noopener noreferrer">
                  <InstagramIcon color={colors.surfaceBrand} />
                </ContactButton>
              ) : null}
            </ContactsContainer>
          ) : (
            <UnblockIcon />
          )}
        </MessageHeader>

        {person.description ? (
          <MessageText
            isAccented={isMessageAccented}
            dangerouslySetInnerHTML={{
              __html: person.description
                .trim()
                .replace(/\n\n/g, '<br /><br />')
                .replace(/\n/g, '<br />'),
            }}
          />
        ) : null}

        {section === 'feed' ? (
          <BottomPart>
            <AnimatedWrapper isVisible={!showReactions && !hasReactions}>
              <ReactionsBar>
                <ReactionsPlug isAccentedMessage={isMessageAccented}>
                  {t('reactions')}
                </ReactionsPlug>
                {!isCommentsMode ? (
                  <CommentsContainer onClick={handleComments}>
                    <CommentsIcon
                      color={
                        isMessageAccented
                          ? colors.surfaceStatic
                          : colors.surfaceBrand
                      }
                    />
                    {person.commentsCount > 0 && (
                      <CommentsCounter>{person.commentsCount} </CommentsCounter>
                    )}
                  </CommentsContainer>
                ) : null}
              </ReactionsBar>
            </AnimatedWrapper>
            <AnimatedWrapper isVisible={showReactions || hasReactions}>
              <ReactionsBar className="reaction-bar">
                {reactions.map(({ reaction, id }) => (
                  <ReactionButton
                    isAccentedMessage={isMessageAccented}
                    isActive={person.userReaction[id]}
                    key={id}
                    onClick={e => {
                      e.stopPropagation();
                      e.preventDefault();
                      onReaction?.(person.messageId, id);
                    }}>
                    <Image
                      src={require(`./static/${reaction}.png`)}
                      alt=""
                      width={20}
                      height={20}
                    />
                    {person.reactions[id] !== 0 && (
                      <ReactionText
                        isAccentedMessage={isMessageAccented}
                        isActive={person.userReaction[id]}>
                        {person.reactions[id]}
                      </ReactionText>
                    )}
                  </ReactionButton>
                ))}

                {!isCommentsMode ? (
                  <CommentsContainer onClick={handleComments}>
                    <CommentsIcon
                      color={
                        isMessageAccented
                          ? colors.surfaceStatic
                          : colors.surfaceBrand
                      }
                    />
                    {person.commentsCount > 0 && (
                      <CommentsCounter>{person.commentsCount} </CommentsCounter>
                    )}
                  </CommentsContainer>
                ) : null}

                {person.userId === user.userId ? (
                  <div
                    style={{
                      marginLeft: '4px',
                      display: 'flex',
                      alignItems: 'center',
                      flexDirection: 'column',
                    }}
                    onClick={handleShowReactions}>
                    <EyeIcon
                      color={
                        isMessageAccented
                          ? colors.surfaceStatic
                          : colors.surfaceEdge
                      }
                    />
                  </div>
                ) : null}
              </ReactionsBar>
            </AnimatedWrapper>
            <ReactionsContacts>
              {user.verificationStatus !== UserVerificationStatus.VERIFIED && (
                <ContactButton
                  onClick={e => {
                    e.stopPropagation();
                    dispatch(
                      showModal({
                        component: commonModals.accessLimited,
                        props: {
                          limitCause:
                            ServiceAccess[ServiceAccess.VERIFICATION_NEEDED],
                        },
                        options: {},
                      }),
                    );
                  }}
                  isAccentedMessage={isMessageAccented}>
                  <TelegramIcon color={colors.surfaceBrand} />
                </ContactButton>
              )}
              {person.username ? (
                <ContactButton
                  onClick={e => e.stopPropagation()}
                  isAccentedMessage={isMessageAccented}
                  href={`https://t.me/${person.username}`}
                  target="_blank"
                  rel="noopener noreferrer">
                  <TelegramIcon color={colors.surfaceBrand} />
                </ContactButton>
              ) : null}
              {person.instagram ? (
                <ContactButton
                  onClick={e => e.stopPropagation()}
                  isAccentedMessage={isMessageAccented}
                  href={`https://instagram.com/${getInstagramNickname()}`}
                  target="_blank"
                  rel="noopener noreferrer">
                  <InstagramIcon color={colors.surfaceBrand} />
                </ContactButton>
              ) : null}
            </ReactionsContacts>
          </BottomPart>
        ) : null}
      </Container>
    </Wrapper>
  );
};

const UnblockIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none">
    <path
      d="M9.93343 18.9584C5.0001 18.9584 0.975098 14.9417 0.975098 10.0001C0.975098 5.05841 5.0001 1.04175 9.93343 1.04175C14.8668 1.04175 18.8918 5.05841 18.8918 10.0001C18.8918 14.9417 14.8751 18.9584 9.93343 18.9584ZM9.93343 2.29175C5.68343 2.29175 2.2251 5.75008 2.2251 10.0001C2.2251 14.2501 5.68343 17.7084 9.93343 17.7084C14.1834 17.7084 17.6418 14.2501 17.6418 10.0001C17.6418 5.75008 14.1834 2.29175 9.93343 2.29175Z"
      fill="#F53333"
    />
    <path
      d="M13.2668 10.625H6.6001C6.25843 10.625 5.9751 10.3417 5.9751 10C5.9751 9.65833 6.25843 9.375 6.6001 9.375H13.2668C13.6084 9.375 13.8918 9.65833 13.8918 10C13.8918 10.3417 13.6168 10.625 13.2668 10.625Z"
      fill="#F53333"
    />
  </svg>
);
