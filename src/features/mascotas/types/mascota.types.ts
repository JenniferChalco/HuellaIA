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
  resueltoEn?: string;
}

export interface ResultadoCoincidencia {
  reporteId: string;
  similitud: number;
  motivo: string;
}

export interface MensajeAsistente {
  id: string;
  rol: 'usuario' | 'asistente';
  texto: string;
  timestamp: string;
  reportesRelacionados?: ReporteMascota[];
}
