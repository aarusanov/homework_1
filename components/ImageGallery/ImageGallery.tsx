import { useCallback, useMemo } from 'react';
import { FlatList, Image, TouchableOpacity, View } from 'react-native';

import { MarkerImageRead } from '@/types/MarkerImage.type';

import styles from './ImageGallery.styles';
import ImagePicker from './ImagePicker';

/** Тип элемента галереи: изображение, кнопка выбора или пустой элемент. */
type GalleryItemType = MarkerImageRead | { type: 'picker' | 'blank' };

/** Props компонента галереи изображений. */
interface ImageGalleryProps {
  /** Массив изображений для отображения. */
  images: MarkerImageRead[];

  /**
   * Количество колонок в галерее.
   * @default 3
   */
  numColumns?: number;

  /**
   * Колбэк, вызываемый при добавлении нового изображения.
   * @param uri  URI добавленного изображения.
   */
  onPick: (uri: string) => void;

  /**
   * Колбэк, вызываемый при удалении изображения.
   * @param id Id изображения.
   */
  onDelete: (id: number) => void;
}

/**
 * Компонент галереи изображений с поддержкой добавления и удаления.
 * @component
 */
const ImageGallery: React.FC<ImageGalleryProps> = ({ images, numColumns = 3, onPick, onDelete }) => {
  /** Формирует данные для FlatList, добавляя кнопку выбора и пустые элементы для выравнивания сетки. */
  const flatListData: GalleryItemType[] = useMemo(() => {
    const data: GalleryItemType[] = [{ type: 'picker' }, ...images];
    const emptyItemsCount = (numColumns - (data.length % numColumns)) % numColumns;
    return [...data, ...Array(emptyItemsCount).fill({ type: 'blank' })];
  }, [images, numColumns]);

  /**
   * Рендерит элемент галереи в зависимости от его типа.
   * @param item Элемент галереи.
   */
  const renderItem = useCallback(
    (item: GalleryItemType): React.ReactElement => {
      if ('type' in item && item.type === 'picker') {
        return <ImagePicker onPick={onPick} />;
      }

      if ('type' in item && item.type === 'blank') {
        return <View style={styles.listItem} />;
      }

      const imageItem = item as MarkerImageRead;
      return (
        <TouchableOpacity style={styles.listItem} onLongPress={() => onDelete(imageItem.id)}>
          <Image style={styles.listItem} source={{ uri: imageItem.uri }} />
        </TouchableOpacity>
      );
    },
    [onDelete, onPick]
  );

  /** Получает уникальный ключ для каждого элемента FlatList. */
  const extractKey = useCallback((item: GalleryItemType, index: number): string => {
    if ('type' in item) {
      return `${item.type}-${index}`;
    }

    const itemImage = item as MarkerImageRead;
    return itemImage.id.toString();
  }, []);

  return (
    <FlatList
      data={flatListData}
      numColumns={numColumns}
      horizontal={false}
      contentContainerStyle={{ alignItems: 'stretch' }}
      showsVerticalScrollIndicator={false}
      showsHorizontalScrollIndicator={false}
      renderItem={({ item }) => renderItem(item)}
      keyExtractor={extractKey}
    />
  );
};

export default ImageGallery;
