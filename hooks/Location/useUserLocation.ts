import {
  Accuracy,
  LocationObject,
  LocationSubscription,
  PermissionStatus,
  requestForegroundPermissionsAsync,
  watchPositionAsync,
} from 'expo-location';
import { useEffect, useState } from 'react';

const requestLocationPermissions = async (): Promise<void> => {
  const { status } = await requestForegroundPermissionsAsync();
  if (status !== PermissionStatus.GRANTED) {
    throw new Error('Доступ к местоположению не разрешён');
  }
};

const startLocationUpdates = async (onLocation: (location: LocationObject) => void): Promise<LocationSubscription> => {
  return await watchPositionAsync(
    {
      accuracy: Accuracy.Balanced,
      timeInterval: 5000,
      distanceInterval: 5,
    },
    onLocation
  );
};

export const useUserLocation = () => {
  const [location, setLocation] = useState<LocationObject | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let locationSubscription: LocationSubscription;

    const setupLocation = async () => {
      try {
        await requestLocationPermissions();
        locationSubscription = await startLocationUpdates((newLocation) => {
          setLocation(newLocation);
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Неизвестная ошибка');
      }
    };

    setupLocation();

    return () => {
      if (locationSubscription) {
        locationSubscription.remove();
      }
    };
  }, []);

  return { location, error };
};
