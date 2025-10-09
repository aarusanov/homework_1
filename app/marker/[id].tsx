import { useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';

const MarkerEdit = (): React.JSX.Element => {
  const { id: markerId } = useLocalSearchParams();

  return (
    <View>
      <Text>{markerId}</Text>
    </View>
  );
};

export default MarkerEdit;
