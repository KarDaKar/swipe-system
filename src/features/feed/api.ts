import { createEndpoint } from '@/shared/lib/api';
import { IShortPerson } from '@/shared/types/matching';
import { IOffsetPagination } from '@/shared/types/global';

export const feedAPI = {
  currentFeed: createEndpoint<
    IOffsetPagination<IShortPerson>,
    {},
    {
      page: number;
      type: 'city' | 'global';
    }
  >('matching/people/feed?v=2&type={type}&page={page}'),
  react: createEndpoint<
    {
      userReaction: boolean;
      reactions: {
        0: number;
        1: number;
        2: number;
      };
    },
    { reaction_id: number },
    { messageID: number }
  >('profile/feed-react/{messageID}', 'POST'),
  comments: createEndpoint<
    IOffsetPagination<IShortPerson>,
    {},
    { messageId: number; page: number }
  >('profile/feed-comments/{messageId}?page={page}'),
  postComment: createEndpoint<{}, { content: string }, { messageId: number }>(
    'profile/feed-comments/{messageId}',
    'POST',
  ),
  reactOnComment: createEndpoint<
    {},
    { reaction_id: number },
    { messageId: number }
  >('profile/comment-react/{messageId}', 'POST'),
};
