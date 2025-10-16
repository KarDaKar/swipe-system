import { Limit } from '@/shared/types/matching';

export const sections = ['events', 'restaurant', 'breakfast', 'sport'];

export const placesAccesses = {
  events: Limit.ALLOWED,
  breakfast: Limit.ALLOWED,
  sport: Limit.ALLOWED,
  restaurant: Limit.ALLOWED,
};
