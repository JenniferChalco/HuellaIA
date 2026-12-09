import { useState, useCallback } from 'react';
import { ReporteMascota, ResultadoCoincidencia } from '../types/mascota.types';
import { mockReportes } from '../data/mockReportes';
import { analizarMascotaConGemini, AnalisisGeminiResponse } from '@/shared/services/geminiService';

export function useReportes() {
  const [reportes, setReportes] = useState<ReporteMascota[]>(mockReportes);
  const [filtro, setFiltro] = useState<'todos' | 'perdido' | 'encontrado'>('todos');
  const [cargandoIA, setCargandoIA] = useState<boolean>(false);
  const [ultimoAnalisis, setUltimoAnalisis] = useState<AnalisisGeminiResponse | null>(null);

  const reportesFiltrados = reportes.filter((r) => {
    if (filtro === 'todos') return true;
    return r.tipo === filtro;
  });

  const agregarReporte = useCallback((nuevo: Omit<ReporteMascota, 'id' | 'fecha' | 'resuelto'>) => {
    const reporteCompleto: ReporteMascota = {
      ...nuevo,
      id: Date.now().toString(),
      fecha: new Date().toISOString().split('T')[0],
      resuelto: false,
    };
    setReportes((prev) => [reporteCompleto, ...prev]);
  }, []);

  const marcarResuelto = useCallback((id: string) => {
    setReportes((prev) =>
      prev.map((r) => (r.id === id ? { ...r, resuelto: !r.resuelto } : r))
    );
  }, []);

  const analizarFoto = useCallback(async (imageBase64: string) => {
    setCargandoIA(true);
    try {
      const resultado = await analizarMascotaConGemini(imageBase64, reportes);
      setUltimoAnalisis(resultado);
      return resultado;
    } finally {
      setCargandoIA(false);
    }
  }, [reportes]);

  return {
    reportes: reportesFiltrados,
    todosReportes: reportes,
    filtro,
    setFiltro,
    agregarReporte,
    marcarResuelto,
    analizarFoto,
    cargandoIA,
    ultimoAnalisis,
  };
}
