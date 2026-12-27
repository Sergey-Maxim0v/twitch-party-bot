/** Режим темы: конкретная тема или следование системным настройкам. */
export type ThemeMode = 'nord' | 'dim' | 'system'

/** Вариант темы для переключателя. */
export interface ThemeConfig {
  id: ThemeMode;
}
