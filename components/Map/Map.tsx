import { useState } from 'react';
import MapView, { LongPressEvent } from 'react-native-maps';

import { MarkerList } from '@/components/MarkerList.tsx';
import { Marker } from '@/types/Marker.type';

import styles from './styles';

/** Начальное положение на карте. */
const initialRegion = {
  latitude: 37.78825,
  longitude: -122.4324,
  latitudeDelta: 0.0922,
  longitudeDelta: 0.0421,
};

const initialMarkers: Marker[] = [
  {
    id: 1,
    latitude: 37.78825,
    longitude: -122.4324,
    createdAt: new Date(),
    markerImages: [],
  },
];

/**
 * Компонент для отображения карты.
 * @component
 */
const Map: React.FC = () => {
  const [markers, setMarkers] = useState<Marker[]>(initialMarkers);

  const handleDoublePress = (event: LongPressEvent) => {
    const { latitude, longitude } = event.nativeEvent.coordinate;

    const newMarkerId = Math.max(...markers.map((marker) => marker.id));

    setMarkers((prev) => [
      ...prev,
      {
        id: newMarkerId + 1,
        latitude: latitude,
        longitude: longitude,
        createdAt: new Date(),
        markerImages: [],
      },
    ]);
  };

  return (
    <MapView style={styles.map} initialRegion={initialRegion} onLongPress={handleDoublePress}>
      <MarkerList markers={markers} />
    </MapView>
  );
};

export default Map;
