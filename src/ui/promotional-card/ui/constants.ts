import { FC } from 'react';
import {
  ReachIcon,
  ReactionIcon,
  SoulIcon,
  TopSearchIcon,
} from '@/ui/promotional-card/ui/static/icons';
import {
  getStepThreeDescription,
  PromotionCategory,
  promotionType,
} from '@/ui/promotional-card/ui/index';

export const coinsInstructions = t => [
  {
    type: 'top',
    text: t('promo.coinsInstructions.top'),
  },
  {
    type: 'feed',
    text: t('promo.coinsInstructions.feed'),
  },
  {
    type: 'contact',
    text: t('promo.coinsInstructions.contact'),
  },
  {
    type: 'priority',
    text: t('promo.coinsInstructions.priority'),
  },
];

export const promotionTexts = t => ({
  feed: {
    title: t('promo.feed.title'),
    description: t('promo.feed.description'),
    list: [
      { type: 'bigReach', text: t('promo.feed.list.bigReach') },
      { type: 'manyReactions', text: t('promo.feed.list.manyReactions') },
    ],
  },
  feedback: {
    title: t('promo.feedback.title'),
  },
  priority: {
    title: t('promo.priority.title'),
    description: t('promo.priority.description'),
    list: [
      { type: 'topSearch', text: t('promo.priority.list.topSearch') },
      { type: 'bigReach', text: t('promo.priority.list.bigReach') },
      { type: 'manyReactions', text: t('promo.priority.list.manyReactions') },
    ],
  },
  advertisement: {
    title: t('promo.advertisement.title'),
    description: t('promo.advertisement.description'),
    list: [
      { type: 'topSearch', text: t('promo.advertisement.list.topSearch') },
      {
        type: 'manyReactions',
        text: t('promo.advertisement.list.manyReactions'),
      },
      { type: 'bigReach', text: t('promo.advertisement.list.bigReach') },
      { type: 'findSoul', text: t('promo.advertisement.list.findSoul') },
    ],
  },
  subscription: {
    title: t('promo.subscription.title'),
    description: t('promo.subscription.description'),
    list: [
      t('promo.subscription.list.item1'),
      t('promo.subscription.list.item2'),
      t('promo.subscription.list.item3'),
    ],
  },
  warning: {
    title: t('promo.warning.title'),
    description: t('promo.warning.description'),
    details: [
      {
        title: t('promo.warning.details.crypto.title'),
        description: t('promo.warning.details.crypto.description'),
      },
      {
        title: t('promo.warning.details.transfers.title'),
        description: t('promo.warning.details.transfers.description'),
      },
      {
        title: t('promo.warning.details.links.title'),
        description: t('promo.warning.details.links.description'),
      },
      {
        title: t('promo.warning.details.profile.title'),
        description: t('promo.warning.details.profile.description'),
      },
    ],
    warning: t('promo.warning.warningText'),
  },
  likes: {
    title: t('promo.likes.title'),
  },
  referral: {
    title: t('promo.referral.title'),
  },
  // ... other types can remain empty if they don't contain text
});

type AdvantageType =
  | 'topSearch'
  | 'bigReach'
  | 'manyReactions'
  | 'moreChances'
  | 'findSoul';

export const advantageIcons: Record<AdvantageType, FC<{ color?: string }>> = {
  topSearch: TopSearchIcon,
  bigReach: ReachIcon,
  manyReactions: ReactionIcon,
  findSoul: SoulIcon,
};

export const promotionCategories: Record<PromotionCategory, promotionType[]> = {
  service: ['feed', 'priority', 'advertisement'],
  profile: ['verification', 'photos', 'about', 'interests', 'wishes', 'goals'],
  subscription: ['subscription'],
  warning: ['warning'],
  referral: ['referral'],
  likes: ['likes'],
  unknown: [],
};

export const IMAGE_MAPPINGS = {
  service: {
    src: require('./static/service.webp'),
    alt: 'service-promo',
  },
  feedback: {
    src: require('./static/feedback.webp'),
    alt: 'feedback',
  },
  profile: {
    src: require('./static/profile.webp'),
    alt: 'profile-promo',
  },
  likes: {
    src: require('./static/likes.webp'),
    alt: 'likes-promo',
  },
  likesGraphic: {
    src: require('./static/likes-graphic.webp'),
    alt: 'likes-graphic',
  },
};
export const getReferralDetails = (
  hasSubscription: boolean,
  colors,
  t,
  dispatch,
) => [
  {
    title: t('referral.step1.title'),
    description: hasSubscription
      ? t('referral.step1.description', {
          reward: t('referral.step1.reward.coins'),
        })
      : t('referral.step1.description', {
          reward: t('referral.step1.reward.ultra'),
        }),
  },
  {
    title: t('referral.step2.title'),
    description: t('referral.step2.description'),
  },
  {
    title: t('referral.step3.title'),
    description: getStepThreeDescription(hasSubscription, colors, dispatch, t),
  },
];
