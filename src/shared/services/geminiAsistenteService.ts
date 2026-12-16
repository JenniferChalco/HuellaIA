import { ReporteMascota } from '@/features/mascotas/types/mascota.types';
import { responderAsistenteFallback } from './geminiFallback';

export async function consultarAsistenteGemini(
  pregunta: string,
  reportesActivos: ReporteMascota[]
): Promise<string> {
  const apiKey = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
  if (!apiKey) return responderAsistenteFallback(pregunta, reportesActivos);

  try {
    const contextoReportes = JSON.stringify(
      reportesActivos.map((r) => ({
        nombre: r.nombre,
        tipo: r.tipo,
        especie: r.especie,
        color: r.color,
        zona: r.zona,
        descripcion: r.descripcion,
        resuelto: r.resuelto,
      }))
    );

    const prompt = `Eres el asistente inteligente de 'HuellaIA' para la ciudad de Cuenca, Ecuador.
Tu objetivo es responder de forma clara, empática y concisa en texto plano sobre mascotas perdidas/encontradas y sectores/zonas de Cuenca.
Contexto de reportes actuales en la app:
${contextoReportes}

Pregunta del usuario: "${pregunta}"
Responde brevemente brindando la información relevante solicitada.`;

    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
        }),
      }
    );

    if (!resp.ok) throw new Error(`HTTP Error: ${resp.status}`);
    const data = await resp.json();
    const texto = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!texto) throw new Error('Respuesta vacía');

    return texto.trim();
  } catch (err) {
    console.warn('Fallback en Asistente Gemini:', err);
    return responderAsistenteFallback(pregunta, reportesActivos);
  }
}
