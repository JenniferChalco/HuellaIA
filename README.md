# 🐾 HuellaIA

Aplicación móvil comunitaria desarrollada en **React Native + Expo** que conecta a ciudadanos de **Cuenca, Ecuador** para reportar mascotas extraviadas o encontradas y acelerar su reencuentro mediante comparación visual asistida por **Inteligencia Artificial (Google Gemini)**.

---

## 👥 Integrantes

- **Tomás Matías Vera Pesantes y Jennifer Estefania Chalco Aucay** — Desarrollo Mobile, Arquitectura e Integración IA

---

## 🌍 Problemática Social que Resuelve

Cuando una mascota se extravía o es rescatada en la vía pública en Cuenca, los avisos suelen publicarse de forma desordenada en distintas redes sociales, historias temporales o chats vecinales. Esto provoca que:
- Quien encuentra un animal no sepa rápidamente si alguien ya lo está buscando.
- Los dueños de mascotas perdidas deban revisar decenas de publicaciones sin filtros ni comparación visual.
- Se pierdan horas críticas en las que el animal puede desplazarse lejos de su zona inicial.

**HuellaIA** resuelve esta fragmentación centralizando los reportes geolocalizados por sector en una sola plataforma y aplicando **visión artificial multimodal (Gemini Flash)** para identificar automáticamente especie, coloración y rasgos físicos a partir de una fotografía, mostrando el porcentaje de similitud frente a los reportes activos.

---

## ✅ Módulos y Funcionalidades Completados

1. **Módulo de Exploración Comunitaria (`src/app/(tabs)/index.tsx`)**
   - Visualización de reportes de mascotas perdidas y encontradas en Cuenca.
   - Filtrado rápido por estado (`Todos`, `Perdidos`, `Encontrados`).
   - Marcado de casos como **Resuelto** o reapertura desde cada tarjeta (`ReporteCard`).

2. **Módulo de Registro de Reportes (`src/app/(tabs)/reportar.tsx`)**
   - Selección de tipo de reporte (`Perdido` / `Encontrado`) y captura/selección de fotografía (`ImagePickerBox`).
   - Validación estricta de campos (nombre/referencia, color/pelaje, sector, descripción detallada y contacto) mediante **React Hook Form + Zod**.

3. **Módulo de Búsqueda Visual con IA (`src/app/(tabs)/buscar.tsx` & `geminiService.ts`)**
   - Envío de fotografía en Base64 junto con el catálogo de reportes activos hacia **Google Gemini API**.
   - Extracción estructurada en JSON de rasgos físicos detectados y ranking de coincidencias con porcentaje de similitud y justificación (`MatchCard`).

4. **Arquitectura y Calidad de Código**
   - Organización por **Vertical Slicing** (`src/features/mascotas/`, `src/shared/`, `src/app/`).
   - Regla de mantenibilidad estricta: **≤ 128 líneas por archivo**.
   - Interfaz minimalista **Dark Mode** de alto contraste en escala de negros, blancos y grises neutros.

---

## 🛠️ Stack Tecnológico

- **Framework:** Expo / React Native + TypeScript
- **Navegación:** Expo Router (Tabs + Stack)
- **Formularios y Validación:** React Hook Form + Zod
- **Multimedia:** `expo-image-picker`
- **Inteligencia Artificial:** Google Gemini API (`gemini-2.5-flash`)

---

## 🚀 Instalación y Ejecución Local

1. **Clonar el repositorio e ingresar a la carpeta del proyecto:**
   ```bash
   git clone <url-del-repositorio>
   cd HuellaIA
