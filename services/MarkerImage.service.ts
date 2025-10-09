import { SQLiteDatabase } from 'expo-sqlite';

import { MarkerImage } from '@/types/MarkerImage.type';

/**
 * Сервис для работы с изображениями маркеров в базе данных.
 */
const MarkerImageService = {
  /**
   * Получает все изображения маркеров.
   * @param db - Экземпляр базы данных.
   * @returns Промис с массивом изображений.
   */
  getMarkerImageAsync: async (db: SQLiteDatabase): Promise<MarkerImage[]> => {
    return db.getAllAsync<MarkerImage>('SELECT * FROM marker_image;');
  },

  /**
   * Создает новое изображение для маркера.
   * @param db - Экземпляр базы данных.
   * @param data - Данные для создания изображения.
   * @returns Идентификатор созданного изображений.
   * @throws {Error} Если не указаны ID маркера или URI изображения.
   */
  createMarkerImageAsync: async (db: SQLiteDatabase, data: Partial<MarkerImage>): Promise<number> => {
    const { markerId, uri } = data;

    if (!markerId || !uri) {
      throw new Error('ID маркера и URI изображения обязательны.');
    }

    const result = await db.runAsync('INSERT INTO marker_image (markerId, uri) VALUES (?, ?)', [markerId, uri]);
    return result.lastInsertRowId;
  },

  /**
   * Удаляет изображение по идентификатору.
   * @param db - Экземпляр базы данных.
   * @param id - Идентификатор изображения.
   */
  deleteMarkerImageAsync: async (db: SQLiteDatabase, id: number): Promise<void> => {
    await db.runAsync('DELETE FROM marker_image WHERE id = ?', [id]);
  },
};

export default MarkerImageService;
