import { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { usePersonCard } from '@/shared/lib/hooks';
import { useTheme } from 'styled-components';
import { feedAPI } from '@/features/feed/api';
import { FeedMessageCard } from '@/ui/feed-message-card';
import { Button, Loader, SectionText, SmallText } from '@/shared/ui';
import { handleVerificationLinking } from '@/app/apiConfig';
import { UserVerificationStatus } from '@/shared/types/profile';
import { getFormattedDate, mergeArraysById } from '@/shared/lib/helpers';
import { toastService } from '@/shared/lib/toast';
import { hideModal, showModal } from '@/entities/modal';
import { initialMeta } from '@/shared/types/global';
import {
  AuthorName,
  Avatar,
  Badge,
  CommentBody,
  CommentContainer,
  CommentHeader,
  Comments,
  CommentText,
  Container,
  FakeInput,
  FeedMessageCardContainer,
  Input,
  InputSection,
  InputSectionLayout,
  ReactionWrapper,
  ScrollableContainer,
  SendButton,
  TextContainer,
  TimeText,
  VerificationNeeded,
  VerificationText,
} from './styled';

export const CommentsModal = ({ message }) => {
  const dispatch = useDispatch();
  const { colors } = useTheme();

  const onOpenCard = usePersonCard();

  const endOfCommentsRef = useRef(null);

  const user = useSelector(state => state.profile.user);

  const [messageState, setMessageState] = useState(message);
  const [comments, setComments] = useState([]);
  const [commentsMeta, setCommentsMeta] = useState(initialMeta);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [newComment, setNewComment] = useState('');

  const handleSendComment = async comment => {
    if (!comment.trim()) return;

    try {
      const { data } = await feedAPI.postComment(
        { content: comment },
        { messageId: message.messageId },
      );

      setComments(prev => [...prev, data[0]]);

      if (!endOfCommentsRef.current) {
        return;
      }

      setNewComment('');

      setTimeout(() => {
        endOfCommentsRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'nearest',
        });
      }, 150);
    } catch (e) {
      console.error('Ошибка при отправке комментария:', e);
    }
  };

  const handleCommentReaction = async (commentId, reactionId) => {
    try {
      setComments(prev =>
        prev.map(c => {
          if (c.commentId !== commentId) return c;
          const reactions = { ...c.reactions };
          const userReaction = { ...c.userReaction };
          const isLiked = userReaction[reactionId];

          reactions[reactionId] =
            (reactions[reactionId] || 0) + (isLiked ? -1 : 1);
          userReaction[reactionId] = !isLiked;

          return { ...c, reactions, userReaction };
        }),
      );

      await feedAPI.reactOnComment(
        { reaction_id: reactionId },
        { messageId: commentId },
      );
    } catch (e) {
      console.error('Ошибка при лайке комментария:', e);
    }
  };

  const onLoadComments = async () => {
    if (!commentsMeta.nextPage) return;
    setIsLoading(true);
    try {
      const { data, meta } = await feedAPI.comments(
        {},
        { messageId: message.messageId, page: commentsMeta.nextPage },
        {
          forceRefresh: true,
          // onSoftRefresh: newData => {
          //   setComments(prev => {
          //     const merged = mergeArraysById(
          //       prev,
          //       newData.data ?? [],
          //       'createdAt',
          //     );
          //
          //     merged.sort(
          //       (a, b) =>
          //         new Date(b.createdAt).getTime() -
          //         new Date(a.createdAt).getTime(),
          //     );
          //     return merged;
          //   });
          //   setCommentsMeta(newData.meta ?? initialMeta);
          // },
        },
      );
      // setComments(prev => {
      //   const merged = mergeArraysById(prev, data ?? [], 'userId');
      //
      //   merged.sort(
      //     (a, b) =>
      //       new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      //   );
      //   return merged;
      // });
      setComments(prev => [...prev, ...data]);
      setCommentsMeta(meta);
      setIsLoaded(true);
      setIsLoading(false);
    } catch (e) {
      if (e.response.status === 423) {
        setIsLoading(false);
        toastService.show({
          type: 'error',
          title: 'Ошибка',
          description: 'Комментарии можно смотреть только с активной анкетой',
        });
        dispatch(hideModal());
      }
    }
  };

  const handleReaction = async (messageId, reactionId) => {
    try {
      if (typeof window !== 'undefined' && window.Telegram.WebApp) {
        window.Telegram.WebApp.HapticFeedback.selectionChanged();
      }

      setMessageState(prev => {
        if (!prev || prev.messageId !== messageId) return prev;

        const updatedReactions = { ...prev.reactions };
        const updatedUserReaction = { ...prev.userReaction };

        if (updatedUserReaction[reactionId]) {
          updatedReactions[reactionId] -= 1;
          updatedUserReaction[reactionId] = false;
        } else {
          updatedReactions[reactionId] =
            (updatedReactions[reactionId] || 0) + 1;
          updatedUserReaction[reactionId] = true;
        }

        return {
          ...prev,
          reactions: updatedReactions,
          userReaction: updatedUserReaction,
        };
      });

      await feedAPI.react(
        { reaction_id: reactionId },
        { messageID: messageId },
      );
    } catch (error) {
      console.error('Failed to react:', error);
    }
  };

  useEffect(() => {
    setMessageState(message);
  }, [message]);

  useEffect(() => {
    onLoadComments();
  }, []);

  return (
    <Container>
      <div style={{ marginBottom: '8px' }}>
        <SectionText>Комментарии</SectionText>
      </div>
      <ScrollableContainer>
        <FeedMessageCardContainer>
          <FeedMessageCard
            onPress={() => null}
            person={messageState}
            isCommentsMode
            onReaction={handleReaction}
          />
        </FeedMessageCardContainer>
        <Badge>
          {message.commentsCount > 0
            ? 'Обсуждение началось'
            : 'Комментариев пока нет...'}
        </Badge>

        <Comments
          loader={<Loader size={50} />}
          hasMore={commentsMeta.hasMorePages}
          next={onLoadComments}
          style={{
            overflow: 'scroll !important',
          }}
          dataLength={comments.length}>
          {comments.map(comment => (
            <CommentContainer key={comment.commentId}>
              <Avatar
                onClick={onOpenCard(comment.userId, 'all')}
                src={comment.photo}
                width={50}
                height={50}
                alt={comment.name}
              />
              <CommentBody>
                <CommentHeader>
                  <AuthorName onClick={onOpenCard(comment.userId, 'all')}>
                    {comment.name}
                  </AuthorName>
                  <TimeText>{getFormattedDate(comment.createdAt)}</TimeText>
                </CommentHeader>

                <CommentText
                  dangerouslySetInnerHTML={{
                    __html: comment.content
                      .replace(/\n\n/g, '<br /><br />')
                      .replace(/\n/g, '<br />'),
                  }}
                />

                <ReactionWrapper
                  onClick={() => handleCommentReaction(comment.commentId, 0)}>
                  <HeartIcon
                    fill={
                      comment.userReaction?.[0]
                        ? colors.surfaceError
                        : colors.textSecondary
                    }
                    color={
                      comment.userReaction?.[0]
                        ? colors.surfaceError
                        : colors.surfaceLight
                    }
                  />
                  {comment.reactions?.[0] ?? 0}
                </ReactionWrapper>
              </CommentBody>
            </CommentContainer>
          ))}
          {comments.length > 0 && commentsMeta.hasMorePages && (
            <Button
              onClick={onLoadComments}
              buttonTheme="auxiliary"
              disabled={isLoading}>
              Показать еще
            </Button>
          )}
          <div
            ref={endOfCommentsRef}
            style={{ minHeight: '1px', width: '100%' }}
          />
        </Comments>
      </ScrollableContainer>

      {user.verificationStatus === UserVerificationStatus.VERIFIED ? (
        <InputSection>
          <form
            onSubmit={e => {
              e.preventDefault();
              handleSendComment(newComment);
            }}>
            <InputSectionLayout>
              <Avatar
                src={user.photos[0].photo}
                width={50}
                height={50}
                alt={user.name}
              />
              <FakeInput
                onClick={() =>
                  dispatch(
                    showModal({
                      component: InputModal,
                      props: {
                        user,
                        newComment,
                        setNewComment,
                        handleSendComment,
                      },
                    }),
                  )
                }>
                {newComment === '' ? 'Твой комментарий' : newComment}
              </FakeInput>
              <SendButton type="submit">
                <SendIcon />
              </SendButton>
            </InputSectionLayout>
          </form>
        </InputSection>
      ) : (
        <VerificationNeeded onClick={handleVerificationLinking}>
          <TextContainer>
            <VerificationText>Необходима верификация</VerificationText>
            <SmallText style={{ color: 'white', opacity: 0.6 }}>
              Это необходимо для того, чтобы оставлять комментарии
            </SmallText>
          </TextContainer>
          <ArrowIcon />
        </VerificationNeeded>
      )}
    </Container>
  );
};

const InputModal = ({ newComment, setNewComment, user, handleSendComment }) => {
  const dispatch = useDispatch();

  const [localComment, setLocalComment] = useState(newComment);

  return (
    <InputSection
      style={{ position: 'relative', margin: '0 -16px -16px', width: 'auto' }}>
      <form
        onSubmit={e => {
          e.preventDefault();
          handleSendComment(localComment);
          dispatch(hideModal());
        }}>
        <InputSectionLayout>
          <Avatar
            src={user.photos[0].photo}
            width={50}
            height={50}
            alt={user.name}
          />
          <Input
            autoFocus
            placeholder="Твой комментарий"
            value={localComment}
            onChange={e => {
              setNewComment(e.target.value);
              setLocalComment(e.target.value);
            }}
          />
          <SendButton type="submit">
            <SendIcon />
          </SendButton>
        </InputSectionLayout>
      </form>
    </InputSection>
  );
};
const SendIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path
      d="M15.0579 8.60001C14.8996 8.60001 14.7413 8.54168 14.6163 8.41668L9.99961 3.80001L5.38294 8.41668C5.14128 8.65835 4.74128 8.65835 4.49961 8.41668C4.25794 8.17501 4.25794 7.77501 4.49961 7.53335L9.55794 2.47501C9.79961 2.23335 10.1996 2.23335 10.4413 2.47501L15.4996 7.53335C15.7413 7.77501 15.7413 8.17501 15.4996 8.41668C15.3829 8.54168 15.2163 8.60001 15.0579 8.60001Z"
      fill="#674CE0"
    />
    <path
      d="M10 17.7083C9.65833 17.7083 9.375 17.425 9.375 17.0833V3.05832C9.375 2.71665 9.65833 2.43332 10 2.43332C10.3417 2.43332 10.625 2.71665 10.625 3.05832V17.0833C10.625 17.425 10.3417 17.7083 10 17.7083Z"
      fill="#674CE0"
    />
  </svg>
);
const ArrowIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none">
    <path
      d="M7.42467 17.225C7.26634 17.225 7.10801 17.1667 6.98301 17.0417C6.74134 16.8 6.74134 16.4 6.98301 16.1583L12.4163 10.725C12.8163 10.325 12.8163 9.67499 12.4163 9.27499L6.98301 3.84165C6.74134 3.59999 6.74134 3.19999 6.98301 2.95832C7.22467 2.71665 7.62467 2.71665 7.86634 2.95832L13.2997 8.39165C13.7247 8.81665 13.9663 9.39165 13.9663 9.99999C13.9663 10.6083 13.733 11.1833 13.2997 11.6083L7.86634 17.0417C7.74134 17.1583 7.58301 17.225 7.42467 17.225Z"
      fill="white"
    />
  </svg>
);

const HeartIcon = ({ color, fill }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none">
    <path
      d="M10.9597 2.06665C9.75301 2.06665 8.67301 2.6533 7.99967 3.5533C7.32634 2.6533 6.24634 2.06665 5.03967 2.06665C2.99301 2.06665 1.33301 3.73331 1.33301 5.79331C1.33301 6.58665 1.45967 7.31998 1.67967 7.99998C2.73301 11.3333 5.97967 13.3266 7.58634 13.8733C7.81301 13.9533 8.18634 13.9533 8.41301 13.8733C10.0197 13.3266 13.2663 11.3333 14.3197 7.99998C14.5397 7.31998 14.6663 6.58665 14.6663 5.79331C14.6663 3.73331 13.0063 2.06665 10.9597 2.06665Z"
      fill={color}
      stroke={fill}
    />
  </svg>
);
