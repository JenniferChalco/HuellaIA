// Tipos de reportes de mascotas y ubicación

import { PetTraits } from './pet';

export type ReportType = 'perdido' | 'encontrado' | 'callejero';
export type ReportStatus = 'activo' | 'resuelto';

export interface GeoLocationData {
  latitude: number;
  longitude: number;
  zoneName: string;
}

export interface PetReport {
  id: string;
  type: ReportType;
  status: ReportStatus;
  petName?: string;
  traits: PetTraits;
  description: string;
  photoUri: string;
  contactPhone: string;
  location: GeoLocationData;
  createdAt: string;
}