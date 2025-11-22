import MapView, { LongPressEvent, Marker } from 'react-native-maps';

import { MarkerRead } from '@/types/Marker.type';

import styles from './Map.styles';

/** Начальное положение на карте. */
const initialRegion = {
  latitude: 37.78825,
  longitude: -122.4324,
  latitudeDelta: 0.0922,
  longitudeDelta: 0.0421,
};

/** Props компонента карты. */
interface MapProps {
  /** Массив маркеров для отображения на карте. */
  markers: MarkerRead[];

  /**
   * Обработчик долгого нажатия на карту.
   * @param event - Событие длительного нажатия.
   */
  onLongPress: (event: LongPressEvent) => void;

  /**
   * Обработчик нажатия на маркер.
   * @param marker - Данные маркера.
   */
  onMarkerPress: (marker: MarkerRead) => void;
}

/**
 * Компонент для отображения карты из react-native-maps.
 * @component
 */
const Map: React.FC<MapProps> = ({ markers, onLongPress, onMarkerPress }) => {
  return (
    <MapView style={styles.map} initialRegion={initialRegion} onLongPress={onLongPress}>
      {markers.map((marker) => (
        <Marker
          key={marker.id}
          coordinate={{ latitude: marker.latitude, longitude: marker.longitude }}
          onPress={() => onMarkerPress(marker)}
        />
      ))}
    </MapView>
  );
};

export default Map;
