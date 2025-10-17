import { useQuery } from '@tanstack/react-query';

import { useDbContext } from '@/database';
import MarkerImage from '@/services/MarkerImage.service';
import { MarkerImageRead } from '@/types/MarkerImage.type';

/** Результат работы хука `useGetMarkers`. */
interface UseGetMarkerImagesResult {
  /** Список изображений. */
  data: MarkerImageRead[];

  /** Флаг загрузки маркеров. */
  isLoading: boolean;

  /** Флаг ошибки загрузки маркеров. */
  isError: boolean;
}

/** Пропсы хука получения изображений, связанных с маркером. */
interface UseGetMarkerImagesProps {
  /** Идентификатор маркера. */
  markerId: number;
}

/**
 * Хук для получения списка изображений.
 * @returns {UseGetMarkerImagesResult} Массив изображений, состояние загрузки и ошибки.
 */
const useGetMarkerImages = ({ markerId }: UseGetMarkerImagesProps): UseGetMarkerImagesResult => {
  const db = useDbContext();

  const { data, isLoading, isError } = useQuery<MarkerImageRead[]>({
    queryKey: ['markerImage'],
    queryFn: async () => await MarkerImage.getMarkerImageAsync(db, markerId),
    enabled: true,
  });

  return {
    data: data ?? [],
    isLoading,
    isError,
  };
};

export default useGetMarkerImages;
