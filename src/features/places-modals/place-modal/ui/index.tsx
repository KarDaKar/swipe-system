import { Place } from '@/ui/place';
import { IPlace } from '@/shared/types/places';
import { FC } from 'react';

interface PlaceModalProps {
  place: IPlace;
}

export const PlaceModal: FC<PlaceModalProps> = ({ place }) => {
  return (
    <div>
      <Place place={place} />
    </div>
  );
};
