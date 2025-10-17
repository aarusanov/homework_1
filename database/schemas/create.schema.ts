import { openDatabaseAsync, SQLiteDatabase } from 'expo-sqlite';

/**
 * Создает схему базы данных при инициализации.
 */
export const initDatabase = async (): Promise<SQLiteDatabase> => {
  try {
    const db = await openDatabaseAsync('markers.db');

    await db.withTransactionAsync(async () => {
      // Создание таблицы маркеров.
      await db.execAsync(
        `CREATE TABLE IF NOT EXISTS marker (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          latitude REAL NOT NULL,
          longitude REAL NOT NULL,
          createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
        );`
      );

      // Создание таблицы изображений.
      await db.execAsync(
        `CREATE TABLE IF NOT EXISTS markerImage (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          markerId INTEGER NOT NULL,
          uri TEXT NOT NULL,
          createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (markerId) REFERENCES marker (id) ON DELETE CASCADE
        );`
      );

      // Создание индексов.
      await db.execAsync(`CREATE INDEX IF NOT EXISTS idx_markerImage_markerId ON markerImage (markerId);`);
    });

    return db;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
