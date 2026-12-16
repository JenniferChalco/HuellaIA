import { ReporteMascota } from '@/features/mascotas/types/mascota.types';
import { AnalisisGeminiResponse, generarFallbackAnalisis } from './geminiFallback';

export async function analizarMascotaConGemini(
  imageBase64: string,
  reportesActivos: ReporteMascota[]
): Promise<AnalisisGeminiResponse> {
  const apiKey = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
  if (!apiKey) return generarFallbackAnalisis(reportesActivos);

  try {
    const prompt = `Analiza la imagen de esta mascota y compárala con los reportes activos: ${JSON.stringify(
      reportesActivos.map((r) => ({ id: r.id, nombre: r.nombre, especie: r.especie, color: r.color, zona: r.zona, desc: r.descripcion }))
    )}. Devuelve JSON exacto: {"especie": "perro"|"gato"|"otro", "rasgos": ["rasgo1", "rasgo2"], "coincidencias": [{"reporteId": "string", "similitud": number, "motivo": "string"}]}`;

    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: prompt },
                { inlineData: { mimeType: 'image/jpeg', data: imageBase64 } },
              ],
            },
          ],
          generationConfig: { responseMimeType: 'application/json' },
        }),
      }
    );

    if (!resp.ok) throw new Error(`HTTP Error: ${resp.status}`);
    const data = await resp.json();
    const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) throw new Error('Respuesta de Gemini vacía');

    return JSON.parse(rawText) as AnalisisGeminiResponse;
  } catch (err) {
    console.warn('Fallback por error Gemini:', err);
    return generarFallbackAnalisis(reportesActivos);
  }
}
