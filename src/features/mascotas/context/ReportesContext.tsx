import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { ReporteMascota, ResultadoCoincidencia } from '../types/mascota.types';
import { obtenerReportesPersistidos, guardarReportesPersistidos } from '../services/storageService';
import { analizarMascotaConGemini, AnalisisGeminiResponse } from '@/shared/services/geminiService';

interface ReportesContextType {
  reportes: ReporteMascota[];
  cargando: boolean;
  cargandoIA: boolean;
  ultimoAnalisis: AnalisisGeminiResponse | null;
  agregarReporte: (nuevo: Omit<ReporteMascota, 'id' | 'fecha' | 'resuelto' | 'resueltoEn'>) => Promise<void>;
  marcarResuelto: (id: string) => Promise<void>;
  analizarFoto: (base64: string) => Promise<AnalisisGeminiResponse>;
  recargarReportes: () => Promise<void>;
}

const ReportesContext = createContext<ReportesContextType | undefined>(undefined);

export function ReportesProvider({ children }: { children: ReactNode }) {
  const [reportes, setReportes] = useState<ReporteMascota[]>([]);
  const [cargando, setCargando] = useState(true);
  const [cargandoIA, setCargandoIA] = useState(false);
  const [ultimoAnalisis, setUltimoAnalisis] = useState<AnalisisGeminiResponse | null>(null);

  const cargar = useCallback(async () => {
    setCargando(true);
    const lista = await obtenerReportesPersistidos();
    setReportes(lista);
    setCargando(false);
  }, []);

  useEffect(() => { cargar(); }, [cargar]);

  const agregarReporte = useCallback(async (nuevo: Omit<ReporteMascota, 'id' | 'fecha' | 'resuelto' | 'resueltoEn'>) => {
    const item: ReporteMascota = {
      ...nuevo,
      id: Date.now().toString(),
      fecha: new Date().toISOString().split('T')[0],
      resuelto: false,
    };
    const nuevaLista = [item, ...reportes];
    setReportes(nuevaLista);
    await guardarReportesPersistidos(nuevaLista);
  }, [reportes]);

  const marcarResuelto = useCallback(async (id: string) => {
    const nuevaLista = reportes.map((r) => {
      if (r.id !== id) return r;
      const nuevoEstado = !r.resuelto;
      return {
        ...r,
        resuelto: nuevoEstado,
        resueltoEn: nuevoEstado ? new Date().toISOString() : undefined,
      };
    });
    setReportes(nuevaLista);
    await guardarReportesPersistidos(nuevaLista);
  }, [reportes]);

  const analizarFoto = useCallback(async (base64: string) => {
    setCargandoIA(true);
    try {
      const res = await analizarMascotaConGemini(base64, reportes);
      setUltimoAnalisis(res);
      return res;
    } finally {
      setCargandoIA(false);
    }
  }, [reportes]);

  return (
    <ReportesContext.Provider
      value={{
        reportes,
        cargando,
        cargandoIA,
        ultimoAnalisis,
        agregarReporte,
        marcarResuelto,
        analizarFoto,
        recargarReportes: cargar,
      }}
    >
      {children}
    </ReportesContext.Provider>
  );
}

export function useReportesContext() {
  const ctx = useContext(ReportesContext);
  if (!ctx) throw new Error('useReportesContext debe usarse dentro de ReportesProvider');
  return ctx;
}
