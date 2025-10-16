import { useEffect } from 'react';
import { useGeolocated } from 'react-geolocated';
import { useDispatch } from 'react-redux';
import { Button, SectionText, SmallText, TinyText } from '@/shared/ui';
import geo from 'public/location.svg';
import { LoginIcon } from '@/features/login-screen/ui/styled';
import { Container, DescriptionContainer, TextContainer } from './styled';
import { hideModal } from '@/entities/modal';
import { matchingAPI } from '@/app/people/api';

interface GeoProps {
  setCoordinates?: ([lat, long]) => void;
}

export const GeolocationAccess = ({ setCoordinates }: GeoProps) => {
  const dispatch = useDispatch();

  const { coords, isGeolocationAvailable, isGeolocationEnabled, getPosition } =
    useGeolocated({
      positionOptions: {
        enableHighAccuracy: true,
      },
      userDecisionTimeout: 6000,
    });

  const handlePosition = () => {
    if (coords) {
      setCoordinates?.([coords.latitude, coords.longitude]);
      dispatch(hideModal());
    }
  };

  const sendUserData = async () => {
    try {
      if (!coords) {
        return;
      }

      await matchingAPI.coordinates({
        latitude: coords.latitude,
        longitude: coords.longitude,
      });
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };

  useEffect(() => {
    if (coords) {
      sendUserData();
    }
  }, [coords]);

  const getButtonText = () => {
    if (!isGeolocationAvailable) return 'Геолокация недоступна';
    if (!isGeolocationEnabled) return 'Геолокация отключена';
    if (!coords) return 'Ожидаем геопозицию...';
    return 'Отправить геопозицию';
  };

  const isButtonDisabled =
    !isGeolocationAvailable || !isGeolocationEnabled || !coords;

  return (
    <Container>
      <TextContainer>
        <SectionText>Люди рядом</SectionText>
        <SmallText>
          Поделись своей геопозицией, чтобы увидеть людей рядом с тобой
        </SmallText>
      </TextContainer>

      <DescriptionContainer>
        <Button onClick={handlePosition} disabled={isButtonDisabled}>
          {getButtonText()}
          <LoginIcon src={geo} alt="Геопозиция" />
        </Button>
        <TinyText>
          *Если при нажатии на кнопку ничего не происходит, проверь разрешения
          своего браузера
        </TinyText>
      </DescriptionContainer>
    </Container>
  );
};
