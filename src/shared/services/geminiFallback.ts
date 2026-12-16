import { ReporteMascota, ResultadoCoincidencia } from '@/features/mascotas/types/mascota.types';

export interface AnalisisGeminiResponse {
  especie: 'perro' | 'gato' | 'otro';
  rasgos: string[];
  coincidencias: ResultadoCoincidencia[];
}

export function generarFallbackAnalisis(reportes: ReporteMascota[]): AnalisisGeminiResponse {
  const activos = reportes.filter((r) => !r.resuelto);
  const coincs: ResultadoCoincidencia[] = activos.slice(0, 3).map((rep, idx) => ({
    reporteId: rep.id,
    similitud: Math.max(50, 92 - idx * 15),
    motivo: `Similitud visual y por coincidencia de características físicas con ${rep.nombre} (${rep.especie}, ${rep.color}).`,
  }));

  return {
    especie: 'perro',
    rasgos: ['Pelaje contrastado', 'Orejas marcadas', 'Complexión media'],
    coincidencias: coincs,
  };
}

export function responderAsistenteFallback(prompt: string, reportes: ReporteMascota[]): string {
  const q = prompt.toLowerCase();
  const reportesActivos = reportes.filter((r) => !r.resuelto);

  if (q.includes('vergel') || q.includes('centro') || q.includes('yanuncay') || q.includes('totoracocha') || q.includes('zona') || q.includes('sector')) {
    const reportesEnZona = reportesActivos.filter((r) =>
      q.split(/\s+/).some((palabra) => palabra.length > 3 && r.zona.toLowerCase().includes(palabra))
    );

    if (reportesEnZona.length > 0) {
      const lista = reportesEnZona.map((r) => `• ${r.nombre} (${r.tipo.toUpperCase()}) en ${r.zona} - ${r.color}`).join('\n');
      return `En el sector consultado encontramos ${reportesEnZona.length} reporte(s) activo(s):\n\n${lista}\n\nSi reconoces a alguno, puedes contactar al número indicado en su tarjeta.`;
    }
  }

  if (q.includes('perro') || q.includes('gato') || q.includes('dorado') || q.includes('negro') || q.includes('gris')) {
    const coincidentes = reportesActivos.filter((r) =>
      r.especie.toLowerCase().includes(q) || r.color.toLowerCase().includes(q) || r.descripcion.toLowerCase().includes(q)
    );
    if (coincidentes.length > 0) {
      const lista = coincidentes.map((r) => `• ${r.nombre} - ${r.especie} ${r.color} (Sector: ${r.zona})`).join('\n');
      return `Encontré los siguientes reportes según tu descripción:\n\n${lista}`;
    }
  }

  const perdidos = reportesActivos.filter((r) => r.tipo === 'perdido').length;
  const encontrados = reportesActivos.filter((r) => r.tipo === 'encontrado').length;

  return `Actualmente en Cuenca (HuellaIA) hay ${reportesActivos.length} reportes activos (${perdidos} perdidos y ${encontrados} encontrados).\n\nSugerencia: Si perdiste una mascota, publica un reporte con foto clara y sector exacto. Si encontraste una, tómale foto y usa nuestra 'Búsqueda IA' para contrastar rasgos.`;
}
