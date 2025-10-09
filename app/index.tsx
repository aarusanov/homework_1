import { Map } from '@/components/Map';
import { View } from 'react-native';

import styles from './styles';

export default function Index() {
  return (
    <View style={styles.container}>
      <Map />
    </View>
  );
}
