import {
  FriendshipIcon,
  InfoIcon,
  LoveIcon,
  PassionIcon,
  SkipIcon,
} from './ui/static/icons';

export const availableEmotions = [
  // { id: 10000, title: 'Инфо' },
  {
    id: 2,
    title: 'passion',
  },
  {
    id: 1,
    title: 'harmony',
  },
  {
    id: 3,
    title: 'respect',
  },
];

export const emotionIcon = colors => ({
  0: { Icon: SkipIcon, color: colors.surfaceEdge },
  1: { Icon: LoveIcon, color: colors.surfaceBrand },
  2: { Icon: PassionIcon, color: colors.surfaceEdge },
  3: { Icon: FriendshipIcon, color: colors.surfaceBrand },
  10000: { Icon: InfoIcon, color: colors.surfaceEdge },
});
