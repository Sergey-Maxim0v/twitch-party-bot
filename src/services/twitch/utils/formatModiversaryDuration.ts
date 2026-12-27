import type { Messages } from '../../../features/locale/locales/index.ts'

/**
 * Количество месяцев в году.
 */
const MONTHS_IN_YEAR = 12

/**
 * Форматирует длительность пребывания в роли модератора из тега `msg-param-months`
 * для уведомления `modiversary`.
 *
 * @param months - Количество месяцев в роли модератора в канале.
 * @param messages - Локализованные формы длительности.
 * @returns Локализованная длительность.
 * @see https://dev.twitch.tv/docs/chat/irc/#usernotice-tags
 */
export const formatModiversaryDuration = (
  months: number,
  messages: Messages['twitchChat']['modiversary'],
): string => {
  if (months >= MONTHS_IN_YEAR && months % MONTHS_IN_YEAR === 0) {
    return messages.year(months / MONTHS_IN_YEAR)
  }

  return messages.month(months)
}
