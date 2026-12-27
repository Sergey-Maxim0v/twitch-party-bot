import { TWITCH_CHAT_ACCESS_STATUSES } from '../../../constants/socket.constants.ts'
import { TWITCH_ROOM_STATE_NOTICE_IDS } from '../../../constants/twitch.constants.ts'
import type { Messages } from '../../../features/locale/locales/index.ts'
import type { ChatAccessStatus } from '../../socket/types.ts'

/**
 * Ошибка отправки сообщения из NOTICE.
 */
export interface ChatSendErrorInfo {
  /** Статус доступа к чату, если ошибка блокирует отправку. */
  status?: ChatAccessStatus;

  /** Текст записи в журнале приложения. */
  logMessage: string;

  /** Снимать ли всю очередь сообщений. */
  rejectsAllPending: boolean;
}

interface ChatSendErrorDefinition {
  status?: ChatAccessStatus;
  messageKey: keyof Messages['twitchChat']['sendErrors'];
  rejectsAllPending: boolean;
}

/**
 * Ошибки отправки сообщений Twitch IRC.
 *
 * @see https://dev.twitch.tv/docs/chat/irc#notice
 */
const TWITCH_CHAT_SEND_ERRORS: Record<string, ChatSendErrorDefinition> = {
  msg_banned: { status: TWITCH_CHAT_ACCESS_STATUSES.BANNED, messageKey: 'banned', rejectsAllPending: true },
  msg_channel_blocked: { status: TWITCH_CHAT_ACCESS_STATUSES.BANNED, messageKey: 'channelBlocked', rejectsAllPending: true },
  msg_suspended: { status: TWITCH_CHAT_ACCESS_STATUSES.BANNED, messageKey: 'suspended', rejectsAllPending: true },
  msg_channel_suspended: { status: TWITCH_CHAT_ACCESS_STATUSES.RESTRICTED, messageKey: 'channelSuspended', rejectsAllPending: true },
  msg_timedout: { status: TWITCH_CHAT_ACCESS_STATUSES.RESTRICTED, messageKey: 'timedOut', rejectsAllPending: true },
  msg_subsonly: { status: TWITCH_CHAT_ACCESS_STATUSES.RESTRICTED, messageKey: 'subscribersOnly', rejectsAllPending: true },
  msg_followersonly: { status: TWITCH_CHAT_ACCESS_STATUSES.RESTRICTED, messageKey: 'followersOnly', rejectsAllPending: true },
  msg_followersonly_followed: { status: TWITCH_CHAT_ACCESS_STATUSES.RESTRICTED, messageKey: 'followersDuration', rejectsAllPending: true },
  msg_followersonly_zero: { status: TWITCH_CHAT_ACCESS_STATUSES.RESTRICTED, messageKey: 'followersRequired', rejectsAllPending: true },
  msg_emoteonly: { status: TWITCH_CHAT_ACCESS_STATUSES.RESTRICTED, messageKey: 'emotesOnly', rejectsAllPending: true },
  msg_r9k: { status: TWITCH_CHAT_ACCESS_STATUSES.RESTRICTED, messageKey: 'uniqueOnly', rejectsAllPending: true },
  msg_slowmode: { status: TWITCH_CHAT_ACCESS_STATUSES.RESTRICTED, messageKey: 'slowMode', rejectsAllPending: false },
  msg_requires_verified_phone_number: { status: TWITCH_CHAT_ACCESS_STATUSES.RESTRICTED, messageKey: 'phoneRequired', rejectsAllPending: true },
  msg_verified_email: { status: TWITCH_CHAT_ACCESS_STATUSES.RESTRICTED, messageKey: 'emailRequired', rejectsAllPending: true },
  msg_bad_characters: { messageKey: 'badCharacters', rejectsAllPending: false },
  msg_duplicate: { messageKey: 'duplicate', rejectsAllPending: false },
  msg_ratelimit: { messageKey: 'rateLimit', rejectsAllPending: false },
  msg_rejected: { messageKey: 'rejected', rejectsAllPending: false },
  msg_rejected_mandatory: { messageKey: 'rejectedMandatory', rejectsAllPending: false },
}

/**
 * Служебные NOTICE, не являющиеся ошибками отправки.
 */
const TWITCH_INFO_NOTICE_IDS = new Set<string>(TWITCH_ROOM_STATE_NOTICE_IDS)

/**
 * Возвращает описание известной ошибки отправки на текущем языке интерфейса.
 *
 * @param msgId - Идентификатор NOTICE из тега msg-id.
 * @param messages - Локализованные тексты ошибок отправки.
 * @returns Описание ошибки или undefined, если NOTICE не является ошибкой отправки.
 */
export const getChatSendError = (
  msgId: string | undefined,
  messages: Messages['twitchChat']['sendErrors'],
): ChatSendErrorInfo | undefined => {
  if (!msgId) return undefined

  const definition = TWITCH_CHAT_SEND_ERRORS[msgId]
  if (!definition) return undefined

  return {
    status: definition.status,
    logMessage: messages[definition.messageKey],
    rejectsAllPending: definition.rejectsAllPending,
  }
}

/**
 * Проверяет, является ли NOTICE неизвестной ошибкой отправки.
 *
 * @param msgId - Идентификатор NOTICE из тега msg-id.
 * @returns `true`, если NOTICE не относится к известным служебным или ошибкам отправки.
 */
export const isUnknownChatSendError = (msgId?: string): boolean => (
  Boolean(msgId?.startsWith('msg_')) && !TWITCH_INFO_NOTICE_IDS.has(msgId as string)
)
