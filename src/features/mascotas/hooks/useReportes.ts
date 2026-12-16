import { useState, useMemo } from 'react';
import { useReportesContext } from '../context/ReportesContext';

export function useReportes() {
  const ctx = useReportesContext();
  const [filtroTipo, setFiltroTipo] = useState<'todos' | 'perdido' | 'encontrado'>('todos');
  const [busqueda, setBusqueda] = useState('');

  const reportesFiltrados = useMemo(() => {
    return ctx.reportes.filter((r) => {
      const coincideTipo = filtroTipo === 'todos' || r.tipo === filtroTipo;
      if (!coincideTipo) return false;
      if (!busqueda.trim()) return true;

      const q = busqueda.toLowerCase().trim();
      return (
        r.nombre.toLowerCase().includes(q) ||
        r.zona.toLowerCase().includes(q) ||
        r.color.toLowerCase().includes(q) ||
        r.especie.toLowerCase().includes(q) ||
        r.descripcion.toLowerCase().includes(q)
      );
    });
  }, [ctx.reportes, filtroTipo, busqueda]);

  return {
    ...ctx,
    reportes: reportesFiltrados,
    todosReportes: ctx.reportes,
    filtro: filtroTipo,
    setFiltro: setFiltroTipo,
    busqueda,
    setBusqueda,
    limpiarBusqueda: () => setBusqueda(''),
  };
}
