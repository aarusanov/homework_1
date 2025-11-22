import { ErrorBoundaryProps } from 'expo-router';
import { Text, View } from 'react-native';

import styles from './ErrorBoundary.styles';

export default function ErrorBoundary({ error, retry }: ErrorBoundaryProps) {
  return (
    <View style={styles.container}>
      <Text>{error.message}</Text>
      <Text onPress={retry}>Попробовать снова</Text>
    </View>
  );
}
