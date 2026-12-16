import AsyncStorage from '@react-native-async-storage/async-storage';
import { ReporteMascota } from '../types/mascota.types';
import { mockReportes } from '../data/mockReportes';
import { STORAGE_KEY_REPORTES, HORAS_EXPIRACION_RESUELTOS } from '../constants/storageConstants';

export async function obtenerReportesPersistidos(): Promise<ReporteMascota[]> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY_REPORTES);
    if (!data) {
      await AsyncStorage.setItem(STORAGE_KEY_REPORTES, JSON.stringify(mockReportes));
      return mockReportes;
    }
    const reportes: ReporteMascota[] = JSON.parse(data);
    const ahora = Date.now();
    const milisegundosLimite = HORAS_EXPIRACION_RESUELTOS * 60 * 60 * 1000;

    const reportesValidos = reportes.filter((r) => {
      if (!r.resuelto || !r.resueltoEn) return true;
      const fechaResuelto = new Date(r.resueltoEn).getTime();
      return ahora - fechaResuelto < milisegundosLimite;
    });

    if (reportesValidos.length !== reportes.length) {
      await AsyncStorage.setItem(STORAGE_KEY_REPORTES, JSON.stringify(reportesValidos));
    }
    return reportesValidos;
  } catch (err) {
    console.warn('Error al leer storage reportes:', err);
    return mockReportes;
  }
}

export async function guardarReportesPersistidos(reportes: ReporteMascota[]): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY_REPORTES, JSON.stringify(reportes));
  } catch (err) {
    console.warn('Error al guardar reportes:', err);
  }
}
