'use client';

import { useRouter } from 'expo-router';
import { useCallback } from 'react';
import { Marker as MapMarker } from 'react-native-maps';

import { Marker } from '@/types/Marker.type';

/** Пропсы компонента `MarkerList`. */
interface MarkerListProps {
  /** Массив маркеров для отображения на карте. */
  markers: Marker[];
}

/**
 * Компонент для отображения списка маркеров на карте.
 * @component
 */
const MarkerList: React.FC<MarkerListProps> = ({ markers }) => {
  const router = useRouter();

  /**
   * Обработчик нажатия на маркер.
   * @param marker - Объект маркера.
   */
  const handleMarkerPress = useCallback(
    (marker: Marker): void => {
      router.push({
        pathname: '/marker/[id]',
        params: { id: marker.id },
      });
    },
    [router]
  );

  return (
    <>
      {markers.map((marker) => (
        <MapMarker
          key={marker.id}
          coordinate={{ latitude: marker.latitude, longitude: marker.longitude }}
          onPress={() => handleMarkerPress(marker)}
        />
      ))}
    </>
  );
};

export default MarkerList;
