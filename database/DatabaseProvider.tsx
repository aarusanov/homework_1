import { SQLiteDatabase } from 'expo-sqlite';
import { createContext, use } from 'react';

import { initDatabase } from './schemas/create.schema';

/** Контекст для доступа к базе данных в компонентах. */
export const DatabaseContext = createContext<SQLiteDatabase | null>(null);

/** Интерфнйс провайдера базы данных. */
interface DatabaseProviderProps {
  children: React.JSX.Element;
}

/** Промис для инициализации базы данных. */
const databasePromise = initDatabase();

/**
 * Провайдер для работы с SQLite базой данных.
 *
 * Инициализирует БД и предоставляет доступ через контекст.
 */
const DatabaseProvider: React.FC<DatabaseProviderProps> = ({ children }) => {
  const database = use(databasePromise);
  return <DatabaseContext.Provider value={database}>{children}</DatabaseContext.Provider>;
};

export default DatabaseProvider;
