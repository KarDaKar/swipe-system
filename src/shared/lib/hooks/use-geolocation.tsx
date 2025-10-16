import { useEffect, useState, useCallback } from 'react';
import { locationManager } from '@telegram-apps/sdk';
import { useGeolocated } from 'react-geolocated';
import { useTelegramMiniApp } from '@/shared/lib/hooks/use-telegram-mini-app';
import { matchingAPI } from '@/app/people/api';
import { useSelector } from 'react-redux';

interface Coordinates {
  lat: number;
  lon: number;
}

export const useGeolocation = () => {
  const [coordinates, setCoordinates] = useState<Coordinates | null>(null);
  const [isGeoGranted, setIsGeoGranted] = useState<boolean | null>(null);

  const user = useSelector(state => state.profile.user);

  const { isTelegramMiniApp } = useTelegramMiniApp();

  const { coords, isGeolocationAvailable, isGeolocationEnabled } =
    useGeolocated({
      positionOptions: { enableHighAccuracy: true },
      userDecisionTimeout: 6000,
    });

  const sendUserData = useCallback(
    async (lat: number, lon: number) => {
      if (user.userId) return;

      try {
        await matchingAPI.coordinates({
          latitude: lat,
          longitude: lon,
        });
      } catch (error) {
        console.error('Failed to send user location:', error);
      }
    },
    [user],
  );

  const checkTelegramLocationPermission = useCallback(async () => {
    if (!isTelegramMiniApp) return false;

    try {
      const location = await locationManager.getLocation();
      if (location) {
        const { lat, lon } = location;
        setCoordinates({ lat, lon });
        await sendUserData(lat, lon);
        setIsGeoGranted(true);
        return true;
      }
    } catch (error) {
      console.warn('Telegram location permission not granted:', error);
    }

    setIsGeoGranted(false);
    return false;
  }, [isTelegramMiniApp, sendUserData]);

  const requestTelegramLocation = useCallback(async () => {
    if (!isTelegramMiniApp || isGeoGranted === false) return;

    try {
      const location = await locationManager.requestLocation();
      if (!location) return;

      const { lat, lon } = location;
      setCoordinates({ lat, lon });
      await sendUserData(lat, lon);
      setIsGeoGranted(true);
    } catch (error) {
      console.error('Telegram location request failed:', error);
      setIsGeoGranted(false);
    }
  }, [isTelegramMiniApp, isGeoGranted, sendUserData]);

  const requestBrowserLocation = useCallback(() => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      console.error('Geolocation is not supported in this environment');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const { latitude: lat, longitude: lon } = coords;
        setCoordinates({ lat, lon });
        sendUserData(lat, lon);
      },
      error => console.error('Geolocation error:', error),
      { enableHighAccuracy: true },
    );
  }, [sendUserData]);

  useEffect(() => {
    if (isTelegramMiniApp) {
      checkTelegramLocationPermission().then(hasPermission => {
        if (!hasPermission) requestTelegramLocation();
      });
      return;
    }

    if (coords) {
      const { latitude: lat, longitude: lon } = coords;
      setCoordinates({ lat, lon });
      sendUserData(lat, lon);
    }
  }, [
    isTelegramMiniApp,
    coords,
    checkTelegramLocationPermission,
    requestTelegramLocation,
    sendUserData,
  ]);

  return {
    coordinates,
    isGeolocationAvailable,
    isGeolocationEnabled,
    requestLocation: isTelegramMiniApp
      ? requestTelegramLocation
      : requestBrowserLocation,
    isGeoGranted,
  };
};
