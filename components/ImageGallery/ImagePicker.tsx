import { FontAwesome } from '@expo/vector-icons';
import { launchImageLibraryAsync } from 'expo-image-picker';
import { useCallback } from 'react';
import { TouchableOpacity } from 'react-native';

import styles from './ImageGallery.styles';

/** Props компонента выбора изображения. */
interface ImagePickerProps {
  /**
   * Колбэк, вызываемый при успешном выборе изображения.
   * @param uri URI выбранного изображения.
   */
  onPick: (uri: string) => void;
}

/**
 * Компонент для выбора изображения из галереи устройства.
 * @component
 */
const ImagePicker: React.FC<ImagePickerProps> = ({ onPick }) => {
  /**
   * Открывает системную галерею для выбора изображения.
   * При успешном выборе передаёт URI первого изображения в `onPress`.
   */
  const handlePress = useCallback(async () => {
    await launchImageLibraryAsync({ mediaTypes: ['images'] })
      .then((result) => {
        if (result.canceled) {
          return;
        }

        const firstPickedImage = result.assets.at(0);

        if (!firstPickedImage) {
          throw new Error('Не удалось получить изображение.');
        }

        onPick(firstPickedImage.uri);
      })
      .catch((error: Error) => console.warn(error.message));
  }, [onPick]);

  return (
    <TouchableOpacity style={[styles.listItem, styles.button]} onPress={handlePress}>
      <FontAwesome name="plus" color="#474A51" size={24} />
    </TouchableOpacity>
  );
};

export default ImagePicker;
