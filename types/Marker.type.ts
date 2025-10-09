import { MarkerImage } from './MarkerImage.type';

/** Интерфейс, представляющий географическую точку на карте. */
export interface Marker {
  /** Уникальный идентификатор маркера. */
  id: number;

  /** Географическая широта точки. */
  latitude: number;

  /** Географическая долгота точки градусах. */
  longitude: number;

  /** Дата и время создания объекта в системе. */
  createdAt: Date;

  /** Коллекция изображений, привязанных к данному маркеру. */
  markerImages: MarkerImage[];
}
