import { UseMutateAsyncFunction, useMutation, useQueryClient } from '@tanstack/react-query';

import { useDbContext } from '@/database';
import MarkerImage from '@/services/MarkerImage.service';
import { MarkerImageCreate } from '@/types/MarkerImage.type';

/** Пропсы хука создания изображения. */
interface UseCreateMarkerImageProps {
  /**
   * Вызывается при успешном создании изображения.
   * @param id Id созданного изображения.
   */
  onSuccess?: (id: number) => void;

  /**
   * Вызывается при ошибке создания.
   * @param error Объект ошибки.
   */
  onError?: (error: Error) => void;
}

/** Аргументы для создания изображения. */
type CreateRecordArgs = {
  /** DTO создания изображения. */
  image: MarkerImageCreate;
};

/** Результат работы хука создания изображения. */
interface UseCreateMarkerImageResult {
  /** Мутация для создания изображения. */
  createMarkerImageAsync: UseMutateAsyncFunction<number, Error, CreateRecordArgs>;

  /** Идет ли мутация. */
  isPending: boolean;
}

/**
 * Хук для создания изображения.
 * @returns Мутация для создания изображения.
 */
const useCreateMarkerImage = ({ onSuccess, onError }: UseCreateMarkerImageProps = {}): UseCreateMarkerImageResult => {
  const db = useDbContext();
  const queryClient = useQueryClient();

  const { mutateAsync: createMarkerImageAsync, isPending } = useMutation({
    mutationFn: async ({ image }: CreateRecordArgs) => await MarkerImage.createMarkerImageAsync(db, image),
    onSuccess: (id, { image }) => {
      queryClient.invalidateQueries({ queryKey: ['markerImage', image.markerId] });
      onSuccess?.(id);
    },
    onError: onError,
    throwOnError: true,
  });

  return { createMarkerImageAsync, isPending };
};

export default useCreateMarkerImage;
