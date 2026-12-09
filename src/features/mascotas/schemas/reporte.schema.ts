import { z } from 'zod';

export const reporteSchema = z.object({
  tipo: z.enum(['perdido', 'encontrado']),
  nombre: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  especie: z.enum(['perro', 'gato', 'otro']),
  color: z.string().min(2, 'Indique el color o patrón'),
  zona: z.string().min(3, 'Indique la zona o sector'),
  descripcion: z.string().min(10, 'Describa con más detalle (mínimo 10 caracteres)'),
  contacto: z.string().min(5, 'Indique un teléfono o email de contacto válido'),
  fotoUri: z.string().min(1, 'Debe adjuntar una foto de la mascota'),
});

export type ReporteFormValues = z.infer<typeof reporteSchema>;
