import { UnknownOutputParams, useLocalSearchParams, useNavigation } from 'expo-router';
import { useCallback, useLayoutEffect } from 'react';
import { View } from 'react-native';

import { CircularLoading } from '@/components/CircularLoading';
import { ImageGallery } from '@/components/ImageGallery';
import { useCreateMarkerImage, useDeleteMarkerImage, useGetMarkerImages } from '@/hooks/MarkerImage';

import { formatCoordinates } from '@/utils/formatCoordinates';
import styles from './styles';

/** Параметры маршрута для страницы редактирования маркера. */
interface MarkerSearchParams extends UnknownOutputParams {
  /** Идентификатор маркера. */
  id: string;

  /** Долгота маркера. */
  longitude: string;

  /** Широта маркера. */
  latitude: string;
}

const MarkerEditPage: React.FC = () => {
  const { id: markerId, longitude, latitude } = useLocalSearchParams<MarkerSearchParams>();
  const navigation = useNavigation();

  const { data: markerImages, isLoading } = useGetMarkerImages({ markerId: Number(markerId) });
  const { createMarkerImageAsync } = useCreateMarkerImage();
  const { deleteMarkerImageAsync } = useDeleteMarkerImage();

  /** Устанавливаем заголовок с координатами. */
  useLayoutEffect(() => {
    if (latitude && longitude) {
      navigation.setOptions({
        title: formatCoordinates(latitude, longitude),
      });
    }
  }, [navigation, latitude, longitude]);

  /**
   * Обработчик выбора нового изображения.
   * @param uri — URI выбранного изображения.
   */
  const handlePick = useCallback(
    async (uri: string) => {
      await createMarkerImageAsync({ image: { markerId: Number(markerId), uri } });
    },
    [createMarkerImageAsync, markerId]
  );

  /**
   * Обработчик удаления изображения.
   * @param id — Идентификатор удаляемого изображения.
   */
  const handleDelete = useCallback(
    async (id: number) => {
      await deleteMarkerImageAsync({ id });
    },
    [deleteMarkerImageAsync]
  );

  /** Отображаем индикатор загрузки, пока данные подгружаются. */
  if (isLoading) {
    return <CircularLoading />;
  }

  return (
    <View style={styles.container}>
      <ImageGallery images={markerImages} onPick={handlePick} onDelete={handleDelete} />
    </View>
  );
};

export default MarkerEditPage;
