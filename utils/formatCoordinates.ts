/**
 * Форматирует координаты в красивый вид.
 * @param latitude - Широта
 * @param longitude - Долгота
 * @returns Отформатированная строка с координатами
 */
export const formatCoordinates = (latitude: string, longitude: string): string => {
  const lat = parseFloat(latitude);
  const lng = parseFloat(longitude);

  const latDirection = lat >= 0 ? 'с.ш.' : 'ю.ш.';
  const lngDirection = lng >= 0 ? 'в.д.' : 'з.д.';

  const latAbs = Math.abs(lat).toFixed(4);
  const lngAbs = Math.abs(lng).toFixed(4);

  return `${latAbs}° ${latDirection} ${lngAbs}° ${lngDirection}`;
};
