import { Marker as MapMarker } from 'react-native-maps';

import { Marker } from '@/types/Marker.type';

interface MarkerListProps {
  markers: Marker[];
}

const MarkerList = ({ markers }: MarkerListProps): React.JSX.Element => {
  return (
    <>
      {markers.map((marker) => (
        <MapMarker key={marker.id} coordinate={{ latitude: marker.latitude, longitude: marker.longitude }} />
      ))}
    </>
  );
};

export default MarkerList;
