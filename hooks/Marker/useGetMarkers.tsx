import { useQuery } from '@tanstack/react-query';

import { useDbContext } from '@/database';
import MarkerService from '@/services/Marker.service';
import { MarkerRead } from '@/types/Marker.type';

/** Результат работы хука `useGetMarkers`. */
interface UseGetMarkersResult {
  /** Список маркеров. */
  data: MarkerRead[];

  /** Флаг загрузки маркеров. */
  isLoading: boolean;

  /** Флаг ошибки загрузки маркеров. */
  isError: boolean;
}

/**
 * Хук для получения списка маркеров
 * @returns {UseGetMarkersResult} Массив маркеров, состояние загрузки и ошибки.
 */
const useGetMarkers = (): UseGetMarkersResult => {
  const db = useDbContext();

  const { data, isLoading, isError } = useQuery<MarkerRead[]>({
    queryKey: ['marker'],
    queryFn: async () => await MarkerService.getMarkerAsync(db),
    enabled: true,
  });

  return {
    data: data ?? [],
    isLoading,
    isError,
  };
};

export default useGetMarkers;
