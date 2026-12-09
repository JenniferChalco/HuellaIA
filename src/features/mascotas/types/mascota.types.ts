export type TipoReporte = 'perdido' | 'encontrado';
export type EspecieMascota = 'perro' | 'gato' | 'otro';

export interface ReporteMascota {
  id: string;
  tipo: TipoReporte;
  nombre: string;
  especie: EspecieMascota;
  color: string;
  zona: string;
  descripcion: string;
  contacto: string;
  fotoUri: string;
  fecha: string;
  resuelto: boolean;
}

export interface ResultadoCoincidencia {
  reporteId: string;
  similitud: number;
  motivo: string;
}
