import { UseMutateAsyncFunction, useMutation, useQueryClient } from '@tanstack/react-query';

import { useDbContext } from '@/database';
import MarkerService from '@/services/Marker.service';
import { MarkerCreate } from '@/types/Marker.type';

/** Пропсы хука создания маркера. */
interface UseCreateMarkerProps {
  /**
   * Вызывается при успешном создании маркера.
   * @param id Id созданного маркера.
   */
  onSuccess?: (id: number) => void;

  /**
   * Вызывается при ошибке создания.
   * @param error Объект ошибки.
   */
  onError?: (error: Error) => void;
}

/** Аргументы для создания маркера. */
type CreateRecordArgs = {
  /** DTO создания маркера. */
  marker: MarkerCreate;
};

/** Результат работы хука создания маркера. */
interface UseCreateMarkerResult {
  /** Мутация для создания маркера. */
  createMarkerAsync: UseMutateAsyncFunction<number, Error, CreateRecordArgs>;

  /** Идет ли мутация. */
  isPending: boolean;
}

/**
 * Хук для создания маркера.
 * @returns Мутация для создания маркера.
 */
const useCreateMarker = ({ onSuccess, onError }: UseCreateMarkerProps = {}): UseCreateMarkerResult => {
  const db = useDbContext();
  const queryClient = useQueryClient();

  const { mutateAsync: createMarkerAsync, isPending } = useMutation({
    mutationFn: async ({ marker }: CreateRecordArgs) => await MarkerService.createMarkerAsync(db, marker),
    onSuccess: (id: number) => {
      queryClient.invalidateQueries({ queryKey: ['marker'] });
      onSuccess?.(id);
    },
    onError: onError,
    throwOnError: true,
  });

  return { createMarkerAsync, isPending };
};

export default useCreateMarker;
