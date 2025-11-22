import { UseMutateAsyncFunction, useMutation, useQueryClient } from '@tanstack/react-query';

import { useDbContext } from '@/database';
import MarkerImage from '@/services/MarkerImage.service';

/** Пропсы хука удаления изображения. */
interface UseDeleteMarkerImageProps {
  /** Вызывается при успешном удаления изображения. */
  onSuccess?: () => void;

  /**
   * Вызывается при ошибке удаления.
   * @param error Объект ошибки.
   */
  onError?: (error: Error) => void;
}

/** Аргументы для удаления изображения. */
type DeleteRecordArgs = {
  /** DTO создания изображения. */
  id: number;
};

/** Результат работы хука удаления изображения. */
interface UseDeleteMarkerImageResult {
  /** Мутация для удаления изображения. */
  deleteMarkerImageAsync: UseMutateAsyncFunction<void, Error, DeleteRecordArgs>;

  /** Идет ли мутация. */
  isPending: boolean;
}

/**
 * Хук для удаления изображения.
 * @returns Мутация для удаления изображения.
 */
const useDeleteMarkerImage = ({ onSuccess, onError }: UseDeleteMarkerImageProps = {}): UseDeleteMarkerImageResult => {
  const db = useDbContext();
  const queryClient = useQueryClient();

  const { mutateAsync: deleteMarkerImageAsync, isPending } = useMutation({
    mutationFn: async ({ id }: DeleteRecordArgs) => await MarkerImage.deleteMarkerImageAsync(db, id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['markerImage'] });
      onSuccess?.();
    },
    onError: onError,
    throwOnError: true,
  });

  return { deleteMarkerImageAsync, isPending };
};

export default useDeleteMarkerImage;
