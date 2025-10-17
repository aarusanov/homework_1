import { SQLiteDatabase } from 'expo-sqlite';

import { MarkerImageCreate, MarkerImageRead } from '@/types/MarkerImage.type';

/**
 * Сервис для работы с изображениями маркеров в базе данных.
 */
const MarkerImageService = {
  /**
   * Получает все изображения маркеров.
   * @param db - Экземпляр базы данных.
   * @param markerId - Идентификатор маркера.
   * @returns Промис с массивом изображений.
   */
  getMarkerImageAsync: async (db: SQLiteDatabase, markerId: number): Promise<MarkerImageRead[]> => {
    return db.getAllAsync<MarkerImageRead>(
      'SELECT mi.id, mi.uri, mi.createdAt FROM markerImage AS mi WHERE mi.markerId = ?;',
      [markerId]
    );
  },

  /**
   * Создает новое изображение для маркера.
   * @param db - Экземпляр базы данных.
   * @param data - Данные для создания изображения.
   * @returns Идентификатор созданного изображений.
   * @throws {Error} Если не указаны ID маркера или URI изображения.
   */
  createMarkerImageAsync: async (db: SQLiteDatabase, data: MarkerImageCreate): Promise<number> => {
    const { markerId, uri } = data;

    if (!markerId || !uri) {
      throw new Error('ID маркера и URI изображения обязательны.');
    }

    const result = await db.runAsync('INSERT INTO markerImage (markerId, uri) VALUES (?, ?)', [markerId, uri]);
    return result.lastInsertRowId;
  },

  /**
   * Удаляет изображение по идентификатору.
   * @param db - Экземпляр базы данных.
   * @param id - Идентификатор изображения.
   */
  deleteMarkerImageAsync: async (db: SQLiteDatabase, id: number): Promise<void> => {
    await db.runAsync('DELETE FROM markerImage WHERE id = ?', [id]);
  },
};

export default MarkerImageService;
