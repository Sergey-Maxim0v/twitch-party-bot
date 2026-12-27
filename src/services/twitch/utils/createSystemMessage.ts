import {
  TWITCH_IRC_COMMANDS,
  TWITCH_IRC_MSG_IDS,
  TWITCH_IRC_MSG_PARAMS,
  TWITCH_IRC_TAG_ENABLED,
  TWITCH_IRC_TAGS,
  TWITCH_ROOM_STATE_NOTICE_IDS,
  TWITCH_ROOM_STATE_NOTICE_TEXTS,
} from '../../../constants/twitch.constants.ts'
import type { Messages } from '../../../features/locale/locales/index.ts'
import type { ParsedIrcMessage } from '../types.ts'
import { getChatSendError } from './chatSendErrors.ts'
import { formatModiversaryDuration } from './formatModiversaryDuration.ts'
import { isRoomStateInitialization, parseRoomStateRestrictions, ROOM_STATE_MESSAGE_PRIORITY } from './roomState.ts'

/**
 * Создает структурированное системное сообщение на основе служебных команд Twitch.
 *
 * @param message - Входящее IRC-сообщение.
 * @param localeMessages - Словарь текущего языка интерфейса.
 * @returns Системное сообщение или null, если команда не является системной.
 */
export const createSystemMessage = (
  message: ParsedIrcMessage,
  localeMessages: Messages['twitchChat'],
): ParsedIrcMessage | null => {
  const { command, text, tags, timestamp } = message
  const systemMessages = localeMessages.system

  const buildSystemPayload = (systemText: string): ParsedIrcMessage => ({
    id: message.id,
    user: {
      nick: systemMessages.author.nick,
      displayName: systemMessages.author.displayName,
    },
    text: systemText,
    command,
    timestamp,
    tags: { [TWITCH_IRC_TAGS.IS_SYSTEM]: TWITCH_IRC_TAG_ENABLED, ...tags },
    isSystem: true,
    isChannelEvent: true,
  })

  if (command === TWITCH_IRC_COMMANDS.CLEAR_CHAT && !text?.trim()) {
    return buildSystemPayload(systemMessages.chatCleared)
  }

  if (command === TWITCH_IRC_COMMANDS.CLEAR_CHAT) {
    const bannedUser = text?.trim() ?? ''
    const duration = tags[TWITCH_IRC_TAGS.BAN_DURATION]
    const actionText = duration
      ? systemMessages.userTimedOut(bannedUser, duration)
      : systemMessages.userBanned(bannedUser)

    return buildSystemPayload(actionText)
  }

  if (command === TWITCH_IRC_COMMANDS.CLEAR_MSG) {
    const targetUser = tags[TWITCH_IRC_TAGS.LOGIN] || systemMessages.unknownUser
    return buildSystemPayload(systemMessages.messageDeleted(targetUser))
  }

  if (command === TWITCH_IRC_COMMANDS.USER_NOTICE) {
    return createUserNoticeMessage(message, buildSystemPayload, localeMessages)
  }

  if (command === TWITCH_IRC_COMMANDS.ROOM_STATE && isRoomStateInitialization(tags)) {
    return null
  }

  if (command === TWITCH_IRC_COMMANDS.ROOM_STATE) {
    const restrictions = parseRoomStateRestrictions(tags, localeMessages.roomState)

    const changedRestriction = ROOM_STATE_MESSAGE_PRIORITY
      .map(tag => restrictions[tag])
      .find(restriction => restriction !== undefined)

    if (changedRestriction) {
      return buildSystemPayload(changedRestriction.message)
    }
  }

  if (command === TWITCH_IRC_COMMANDS.NOTICE) {
    const msgId = tags[TWITCH_IRC_TAGS.MSG_ID] || ''
    const cleanText = text?.trim() || ''

    const isEnglishDuplicate = TWITCH_ROOM_STATE_NOTICE_TEXTS.some(notice => cleanText.includes(notice))

    if (TWITCH_ROOM_STATE_NOTICE_IDS.includes(msgId) || isEnglishDuplicate) {
      return null
    }

    const sendError = getChatSendError(msgId, localeMessages.sendErrors)

    return buildSystemPayload(sendError?.logMessage || text || systemMessages.noticeFallback)
  }

  if (command === TWITCH_IRC_COMMANDS.GLOBAL_USER_STATE) {
    return buildSystemPayload(systemMessages.globalUserState)
  }

  if (command === TWITCH_IRC_COMMANDS.RECONNECT) {
    return buildSystemPayload(systemMessages.reconnect)
  }

  return null
}

/**
 * Создает системное сообщение для команды USERNOTICE.
 *
 * @param message - Входящее IRC-сообщение.
 * @param buildSystemPayload - Сборщик системного сообщения.
 * @param localeMessages - Словарь текущего языка интерфейса.
 * @returns Системное сообщение или null, если событие не требует вывода в чат.
 * @see https://dev.twitch.tv/docs/chat/irc/#usernotice-tags
 */
const createUserNoticeMessage = (
  message: ParsedIrcMessage,
  buildSystemPayload: (systemText: string) => ParsedIrcMessage,
  localeMessages: Messages['twitchChat'],
): ParsedIrcMessage | null => {
  const { text, tags } = message

  const msgId = tags[TWITCH_IRC_TAGS.MSG_ID]
  const systemMessages = localeMessages.system
  const login = tags[TWITCH_IRC_TAGS.DISPLAY_NAME] || tags[TWITCH_IRC_TAGS.LOGIN] || systemMessages.unknownUser
  const userMessage = text?.trim() ? `: "${text.trim()}"` : ''

  if (msgId === TWITCH_IRC_MSG_IDS.SUB || msgId === TWITCH_IRC_MSG_IDS.RESUB) {
    const months = tags[TWITCH_IRC_MSG_PARAMS.CUMULATIVE_MONTHS] || TWITCH_IRC_TAG_ENABLED
    return buildSystemPayload(systemMessages.subscription(login, months, userMessage))
  }

  if (msgId === TWITCH_IRC_MSG_IDS.SUBGIFT || msgId === TWITCH_IRC_MSG_IDS.ANONSUBGIFT) {
    const recipient = tags[TWITCH_IRC_MSG_PARAMS.RECIPIENT_DISPLAY_NAME]
      || tags[TWITCH_IRC_MSG_PARAMS.RECIPIENT_USER_NAME]
      || systemMessages.unknownRecipient
    return buildSystemPayload(systemMessages.subscriptionGift(login, recipient))
  }

  if (msgId === TWITCH_IRC_MSG_IDS.SUBMYSTERYGIFT) {
    const massGiftCount = tags[TWITCH_IRC_MSG_PARAMS.MASS_GIFT_COUNT] || TWITCH_IRC_TAG_ENABLED
    return buildSystemPayload(systemMessages.communityGift(login, massGiftCount))
  }

  if (msgId === TWITCH_IRC_MSG_IDS.BITSBADGETIER) {
    return buildSystemPayload(systemMessages.bitsBadge(login))
  }

  if (msgId === TWITCH_IRC_MSG_IDS.RAID) {
    const viewerCount = tags[TWITCH_IRC_MSG_PARAMS.VIEWER_COUNT] || '0'
    return buildSystemPayload(systemMessages.raid(login, viewerCount))
  }

  if (msgId === TWITCH_IRC_MSG_IDS.VIEWERMILESTONE) {
    const value = tags[TWITCH_IRC_MSG_PARAMS.VALUE] || TWITCH_IRC_TAG_ENABLED
    return buildSystemPayload(systemMessages.viewerMilestone(login, value))
  }

  if (msgId === TWITCH_IRC_MSG_IDS.MODIVERSARY) {
    const parsedMonths = Number.parseInt(tags[TWITCH_IRC_MSG_PARAMS.MOD_MONTHS] || '', 10)
    const duration = Number.isFinite(parsedMonths) && parsedMonths > 0
      ? formatModiversaryDuration(parsedMonths, localeMessages.modiversary)
      : systemMessages.veryLongTime

    return buildSystemPayload(systemMessages.modiversary(login, duration, userMessage))
  }

  if (msgId === TWITCH_IRC_MSG_IDS.ANNOUNCEMENT) {
    const announcement = buildSystemPayload(systemMessages.announcement(login, text || ''))

    return {
      ...announcement,
      user: localeMessages.system.announcementAuthor,
      isAnnouncement: true,
      tags: {
        ...announcement.tags,
        [TWITCH_IRC_TAGS.IS_ANNOUNCEMENT]: TWITCH_IRC_MSG_IDS.ANNOUNCEMENT,
      },
    }
  }

  if (!text) return null

  return buildSystemPayload(systemMessages.userNotice(login, text))
}
