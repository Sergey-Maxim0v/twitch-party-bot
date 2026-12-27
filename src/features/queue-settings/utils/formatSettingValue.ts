import { isUnlimitedQueueSize } from '../../queue/utils/isUnlimitedQueueSize.ts'
import type { QueueSettings } from '../types.ts'

/** Аргументы форматирования значения настройки для журнала. */
interface FormatSettingValueArgs {
  /** Ключ основной настройки, если значение требует специального форматирования. */
  settingKey?: keyof QueueSettings;
  /** Форматируемое значение. */
  value: unknown;
  /** Локализованные подписи значений. */
  labels: {
    disabled: string;
    enabled: string;
    unlimited: string;
    unset: string;
  };
}

/** Форматирует значение настройки для записи в журнал. */
export const formatSettingValue = ({ settingKey, value, labels }: FormatSettingValueArgs): string => {
  if (settingKey === 'maxQueueSize' && typeof value === 'number' && isUnlimitedQueueSize(value)) {
    return labels.unlimited
  }

  if (typeof value === 'boolean') {
    return value ? labels.enabled : labels.disabled
  }

  return String(value ?? labels.unset)
}
