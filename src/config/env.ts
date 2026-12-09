// Configuración central de variables de entorno para HUELLAIA

export const ENV = {
    geminiApiKey: process.env.EXPO_PUBLIC_GEMINI_API_KEY ?? '',
    openRouterApiKey: process.env.EXPO_PUBLIC_OPENROUTER_API_KEY ?? '',
  } as const;
  
  export function hasGeminiKey(): boolean {
    return ENV.geminiApiKey.trim().length > 0;
  }