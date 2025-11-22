import { ActivityIndicator, View } from 'react-native';

import styles from './CircularLoading.styles';

/**
 * Компонент кругового индикатора загрузки.
 * @component
 */
const CircularLoading: React.FC = () => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#0000ff" />
    </View>
  );
};

export default CircularLoading;
