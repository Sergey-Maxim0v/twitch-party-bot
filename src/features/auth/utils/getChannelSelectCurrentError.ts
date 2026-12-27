import { TWITCH_CHANNEL_PROFILE_STATUSES } from '../../../constants/auth.constants.ts'
import type { Messages } from '../../../features/locale/locales/index.ts'
import type { TwitchChannelProfileFailure } from './getTwitchChannelProfile.ts'
import { validateChannelName } from './validateChannelName.ts'

interface GetChannelErrorParams {
  channelError: string | null;
  channelErrors: Messages['auth']['channelErrors'];
  isValidationTriggered: boolean;
  value: string;
  profileFailure: TwitchChannelProfileFailure | null;
}

/**
 * Подбирает текст ошибки под полем ввода канала.
 * Приоритет: ошибка канала, неудачная проверка, локальная валидация.
 * Пустое значение ошибкой не считается: кнопка подключения в этом случае неактивна.
 *
 * @param params - Текущее состояние формы выбора канала.
 * @returns Текст ошибки или `null`.
 */
export const getChannelSelectCurrentError = ({
  channelError,
  channelErrors,
  isValidationTriggered,
  value,
  profileFailure,
}: GetChannelErrorParams): string | null => {
  if (channelError) return channelError
  if (profileFailure === TWITCH_CHANNEL_PROFILE_STATUSES.NOT_FOUND) return channelErrors.notFound
  if (profileFailure === TWITCH_CHANNEL_PROFILE_STATUSES.UNAVAILABLE) return channelErrors.unavailable
  if (!isValidationTriggered) return null

  const trimmed = value.trim()

  if (trimmed && !validateChannelName(trimmed)) return channelErrors.invalid

  return null
}
