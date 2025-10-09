import { SQLiteDatabase } from 'expo-sqlite';

import { Marker } from '@/types/Marker.type';

/**
 * Сервис для работы с маркерами в базе данных.
 */
const MarkerService = {
  /**
   * Получает все маркеры с связанными изображениями.
   * @param db - Экземпляр базы данных.
   * @returns Промис с массивом маркеров.
   */
  getMarkerAsync: async (db: SQLiteDatabase): Promise<Marker[]> => {
    return db.getAllAsync<Marker>('SELECT * FROM marker LEFT JOIN marker_image ON marker.id = marker_image.markerId');
  },

  /**
   * Создает новый маркер.
   * @param db - Экземпляр базы данных.
   * @param data - Данные для создания маркера.
   * @returns Идентификатор созданного маркера.
   * @throws {Error} Если не указаны широта или долгота.
   */
  createMarkerAsync: async (db: SQLiteDatabase, data: Partial<Marker>): Promise<number> => {
    const { latitude, longitude } = data;

    if (!latitude || !longitude) {
      throw new Error('Широта и долгота обязательны для создания маркера.');
    }

    const result = await db.runAsync('INSERT INTO marker (latitude, longitude) VALUES (?, ?)', [latitude, longitude]);
    return result.lastInsertRowId;
  },

  /**
   * Удаляет маркер по идентификатору.
   * @param db - Экземпляр базы данных.
   * @param id - Идентификатор маркера.
   */
  deleteMarkerAsync: async (db: SQLiteDatabase, id: number): Promise<void> => {
    await db.runAsync('DELETE FROM marker WHERE id = ?', [id]);
  },
};

export default MarkerService;
