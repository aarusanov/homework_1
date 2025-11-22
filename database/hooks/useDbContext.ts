import { SQLiteDatabase } from 'expo-sqlite';
import { useContext } from 'react';

import { DatabaseContext } from '../DatabaseProvider';

/**
 * Хук для доступа к контексту базы данных.
 * @throws {Error} Если используется вне `DatabaseProvider`.
 */
export const useDbContext = (): SQLiteDatabase => {
  const context = useContext(DatabaseContext);

  if (context === null) {
    throw new Error('Хук `useDatabase` должен использоваться внутри `DatabaseProvider`.');
  }

  return context;
};

export default useDbContext;
