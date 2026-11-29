/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_AMPLITUDE_API_KEY?: string;
  /** адрес регистрации Proji; для проверки на тестовом сервере — его /register */
  readonly VITE_REGISTER_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
