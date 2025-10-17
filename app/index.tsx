import { useRouter } from 'expo-router';
import { useCallback } from 'react';
import { View } from 'react-native';
import { LongPressEvent } from 'react-native-maps';

import { CircularLoading } from '@/components/CircularLoading';
import { Map } from '@/components/Map';
import { useCreateMarker, useGetMarkers } from '@/hooks/Marker';

import { MarkerRead } from '@/types/Marker.type';
import styles from './styles';

export default function Index() {
  const router = useRouter();

  const { data: markers, isLoading } = useGetMarkers();
  const { createMarkerAsync } = useCreateMarker();

  /**
   * Обработчик долгого нажатия на карту.
   * @param marker - Объект маркера.
   */
  const handleLongPress = useCallback(
    async (event: LongPressEvent) => {
      const { latitude, longitude } = event.nativeEvent.coordinate;
      await createMarkerAsync({ marker: { longitude, latitude } });
    },
    [createMarkerAsync]
  );

  /**
   * Обработчик нажатия на маркер.
   * @param marker - Объект маркера.
   */
  const handleMarkerPress = useCallback(
    (marker: MarkerRead): void => {
      router.push({
        pathname: '/marker/[id]',
        params: {
          id: marker.id,
          longitude: marker.longitude,
          latitude: marker.latitude,
        },
      });
    },
    [router]
  );

  /** Отображаем индикатор загрузки, пока данные подгружаются. */
  if (isLoading) {
    return <CircularLoading />;
  }

  return (
    <View style={styles.container}>
      <Map markers={markers} onLongPress={handleLongPress} onMarkerPress={handleMarkerPress} />
    </View>
  );
}
