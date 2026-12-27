import type { QueueGameKey, QueueSettings } from '../features/queue-settings/types.ts'
import type { QueuePlayerSource } from '../features/queue/types.ts'
import { getMessages } from '../features/locale/store/localeStore.ts'

/**
 * Источники появления игрока в очереди.
 */
export const QUEUE_PLAYER_SOURCE = {
  APP: 'app',
  MOD_CMD: 'mod_cmd',
  USER_CMD: 'user_cmd',
} as const

/**
 * Типы очередей в приложении.
 */
export const QUEUE_TYPES = {
  ACTIVE: 'active',
  WAITING: 'waiting',
  HISTORY: 'history',
} as const

/** Префикс уникального идентификатора записи в очереди. */
export const QUEUE_ENTRY_ID_PREFIX = 'queue-entry'

/** Префикс уникального идентификатора завершённой сессии. */
export const QUEUE_SESSION_ID_PREFIX = 'session'

/** Максимум игровых сессий в истории — ограничивает рост `twitch_queue_data`. */
export const QUEUE_HISTORY_LIMIT = 100

/** Максимум игроков в истории кулдаунов — ограничивает рост `twitch_queue_data`. */
export const PLAYER_HISTORY_LIMIT = 1000

/**
 * Результат попытки присоединения игрока к очереди.
 */
export const QUEUE_JOIN_STATUSES = {
  JOINED: 'joined',
  WAITING: 'waiting',
  DENIED: 'denied',
} as const

/**
 * Оформление бейджа для источника появления игрока.
 */
interface QueuePlayerSourceMeta {
  /** CSS-классы бейджа. */
  badgeClass: string;
}

/**
 * Отображаемые названия и стили бейджей для источников появления игрока.
 */
export const QUEUE_PLAYER_SOURCE_META: Record<QueuePlayerSource, QueuePlayerSourceMeta> = {
  app: {
    badgeClass: 'badge-info text-info-content',
  },
  mod_cmd: {
    badgeClass: 'badge-secondary text-secondary-content',
  },
  user_cmd: {
    badgeClass: 'badge-accent text-accent-content',
  },
}

/**
 * Отображаемые названия поддерживаемых игр.
 */
export const QUEUE_GAME_DISPLAY_NAMES: Record<QueueGameKey, string> = {
  RIOT: 'Riot Games',
  STEAM: 'Steam',
  UBISOFT: 'Ubisoft Connect',
  BATTLE_NET: 'Battle.net',
  APEX: 'Apex Legends',
  PUBG: 'PUBG: Battlegrounds',
  FORTNITE: 'Fortnite',
  NARAKA: 'Naraka: Bladepoint',
  GOOSE_GOOSE: 'Goose Goose Duck',
  AMONG_US: 'Among Us',
}

/**
 * Регулярные выражения для проверки игровых никнеймов.
 */
export const QUEUE_GAME_NICKNAME_PATTERNS: Record<QueueGameKey, string> = {
  RIOT: '^.{3,16}#[a-zA-Z0-9]{3,5}$',
  STEAM: '^.{2,32}$',
  UBISOFT: '^[a-zA-Z0-9._-]{3,15}$',
  BATTLE_NET: '^(?![0-9]).{3,12}#[0-9]+$',
  APEX: '^[a-zA-Z0-9_-]{4,16}$',
  PUBG: '^[a-zA-Z0-9]{4,16}$',
  FORTNITE: '^[a-zA-Z0-9а-яА-ЯёЁ_\\s-]{3,16}$',
  NARAKA: '^.{1,14}$',
  GOOSE_GOOSE: '^[a-zA-Z0-9а-яА-ЯёЁ]{1,16}$',
  AMONG_US: '^.{1,10}$',
}

/**
 * Максимальная длина слова, которое проверяется правилом игры.
 * Все встроенные правила ограничены 32 символами, поэтому более длинные слова не проверяются.
 */
export const QUEUE_NICKNAME_MAX_LENGTH = 64

/**
 * Максимальная длина названия команды чата.
 */
export const QUEUE_COMMAND_NAME_MAX_LENGTH = 20

/**
 * Максимальная длина префикса автоматических сообщений.
 */
export const QUEUE_MESSAGE_PREFIX_MAX_LENGTH = 20

/**
 * Максимальная длина маркера статуса участника.
 */
export const QUEUE_MARK_MAX_LENGTH = 3

/**
 * Настройки очереди по умолчанию.
 */
export const DEFAULT_QUEUE_SETTINGS: QueueSettings = {
  maxQueueSize: 4,
  allowPreJoin: false,
  allowMultipleEntries: false,
  moveOnSizeChange: true,
  botMessageCooldown: 5,
  sessionHistoryCooldown: 0,
  gamesPlayedCooldown: 0,
  messagePrefix: '🟢🟡🔴 [PartyBot]',
  marks: {
    active: '🟢',
    waiting: '🟡',
    removed: '🔴',
  },
  commands: {
    join: { name: '!join', isModeratorOnly: false },
    leave: { name: '!leave', isModeratorOnly: false },
    show: { name: '!show', isModeratorOnly: false },
    clear: { name: '!clear', isModeratorOnly: true },
    add: { name: '!add', isModeratorOnly: true },
    delete: { name: '!delete', isModeratorOnly: true },
    start: { name: '!open', isModeratorOnly: true },
    stop: { name: '!close', isModeratorOnly: true },
    play: { name: '!play', isModeratorOnly: true },
  },
  chatNotificationPermissions: {
    allowSending: false,
    onQueueOpen: true,
    onQueueClose: true,
    onMemberAdd: false,
    onMemberMove: false,
    onMemberRemove: false,
    onQueueFull: false,
    onClearActive: false,
    onClearWaiting: false,
  },
  banList: [],
  currentGame: undefined,
  subscribersOnly: false,
  prioritizeSubscribers: false,
  maxGamesPerUser: 0,
}

/** Значения по умолчанию для журнала настроек из интерфейса. */
export const QUEUE_SETTINGS_FALLBACKS = {
  get ACTOR() { return getMessages().appLogs.fallbackActor },
  get GAME() { return getMessages().queue.logs.fallbackGame },
} as const

/** Тексты системных сообщений об открытии, закрытии и завершении очереди. */
export const QUEUE_SESSION_LOG_MESSAGES = {
  get OPENED() { return getMessages().queue.logs.session.opened },
  get ALREADY_OPENED() { return getMessages().queue.logs.session.alreadyOpened },
  get CLOSED() { return getMessages().queue.logs.session.closed },
  get ALREADY_CLOSED() { return getMessages().queue.logs.session.alreadyClosed },
  FINISHED: (sessionNumber: number, playersCount: number): string => getMessages().queue.logs.session.finished(sessionNumber, playersCount),
  get FINISHED_EMPTY() { return getMessages().queue.logs.session.finishedEmpty },
  get AUTO_CLOSED_ON_FINISH() { return getMessages().queue.logs.session.autoClosedOnFinish },
  get AUTO_CLOSED_ON_CHANNEL_CHANGE() { return getMessages().queue.logs.session.autoClosedOnChannelChange },
} as const

/** Тексты журнала для команд чата. */
export const QUEUE_CHAT_COMMAND_LOG_MESSAGES = {
  ACCESS_DENIED: (commandName: string): string => getMessages().queue.logs.chatCommand.accessDenied(commandName),
  MISSING_TARGET: (commandName: string): string => getMessages().queue.logs.chatCommand.missingTarget(commandName),
  INVALID_TARGET: (commandName: string): string => getMessages().queue.logs.chatCommand.invalidTarget(commandName),
  get STATUS_SHOWN() { return getMessages().queue.logs.chatCommand.statusShown },
  get CLEARED_ALL() { return getMessages().queue.logs.chatCommand.clearedAll },
} as const

/** Тексты системных сообщений об очистке очередей для журнала приложения. */
export const QUEUE_CLEAR_MESSAGES = {
  get ACTIVE() { return getMessages().queue.logs.clear.active },
  get WAITING() { return getMessages().queue.logs.clear.waiting },
  get HISTORY() { return getMessages().queue.logs.clear.history },
  get CHANNEL_CHANGE() { return getMessages().queue.logs.clear.channelChange },
  REMOVED_PLAYERS: (count: number): string => getMessages().queue.logs.clear.removedPlayers(count),
} as const

/** Цели очистки очереди из панели настроек. */
export const QUEUE_CLEAR_TARGETS = ['active', 'waiting', 'history'] as const

/** Цель очистки очереди. */
export type QueueClearTarget = typeof QUEUE_CLEAR_TARGETS[number]

/** Разделитель блоков в сообщениях бота. */
export const QUEUE_CHAT_MESSAGE_SEPARATOR = ' | '

/** Разделитель элементов списка в сообщениях бота. */
export const QUEUE_LIST_SEPARATOR = ', '

/** Маркер количества скрытых участников. */
export const QUEUE_HIDDEN_MEMBERS_MARK = '+'

/** Префиксы сообщений журнала приложения по операциям со списками очереди. */
export const QUEUE_LOG_PREFIXES = {
  get JOIN() { return getMessages().queue.logs.prefixesForOperations.join },
  get REMOVE() { return getMessages().queue.logs.prefixesForOperations.remove },
  get REMOVE_ALL() { return getMessages().queue.logs.prefixesForOperations.removeAll },
  get MOVE() { return getMessages().queue.logs.prefixesForOperations.move },
} as const

/** Подпись резервного имени, когда известен только ID игрока. */
export const QUEUE_PLAYER_ID_LABEL = 'ID'

/** Префикс сообщения об ошибке в правиле проверки игрового ника. */
export const QUEUE_INVALID_GAME_PATTERN_LOG = (): string => getMessages().queue.logs.invalidGamePattern

/** Шаблоны сообщений журнала при удалении игрока из очередей. */
export const QUEUE_REMOVE_LOG_MESSAGES = {
  NOT_FOUND: (name: string, queueLabel: string): string => `${QUEUE_LOG_PREFIXES.REMOVE}: ${getMessages().queue.logs.remove.notFound(name, queueLabel)}`,
  REMOVED: (name: string, queueLabel: string): string => `${QUEUE_LOG_PREFIXES.REMOVE}: ${getMessages().queue.logs.remove.removed(name, queueLabel)}`,
  HISTORY_FORBIDDEN: (): string => `${QUEUE_LOG_PREFIXES.REMOVE}: ${getMessages().queue.logs.remove.historyForbidden}`,
  NOT_FOUND_ANYWHERE: (name: string): string => `${QUEUE_LOG_PREFIXES.REMOVE_ALL}: ${getMessages().queue.logs.remove.notFoundAnywhere(name)}`,
  REMOVED_FROM_ALL: (name: string, removedFrom: string): string => `${QUEUE_LOG_PREFIXES.REMOVE_ALL}: ${getMessages().queue.logs.remove.removedFromAll(name, removedFrom)}`,
  get QUEUE_TYPES_SEPARATOR() { return getMessages().queue.logs.remove.queueTypesSeparator },
} as const

/** Шаблоны сообщений журнала при добавлении игрока в очередь. */
export const QUEUE_JOIN_LOG_MESSAGES = {
  ACTIVE: (name: string): string => `${QUEUE_LOG_PREFIXES.JOIN}: ${getMessages().queue.logs.join.active(name)}`,
  DENIED_BANNED: (name: string): string => `${QUEUE_LOG_PREFIXES.JOIN}: ${getMessages().queue.logs.join.deniedBanned(name)}`,
  DENIED_CLOSED: (): string => `${QUEUE_LOG_PREFIXES.JOIN}: ${getMessages().queue.logs.join.deniedClosed}`,
  DENIED_SUBSCRIBERS_ONLY: (): string => `${QUEUE_LOG_PREFIXES.JOIN}: ${getMessages().queue.logs.join.deniedSubscribersOnly}`,
  DENIED_ACTIVE: (name: string): string => `${QUEUE_LOG_PREFIXES.JOIN}: ${getMessages().queue.logs.join.deniedActive(name)}`,
  DENIED_FULL: (): string => `${QUEUE_LOG_PREFIXES.JOIN}: ${getMessages().queue.logs.join.deniedFull}`,
  DENIED_REJOIN: (name: string): string => `${QUEUE_LOG_PREFIXES.JOIN}: ${getMessages().queue.logs.join.deniedRejoin(name)}`,
  DENIED_ACTIVE_AND_WAITING: (name: string): string => `${QUEUE_LOG_PREFIXES.JOIN}: ${getMessages().queue.logs.join.deniedActiveAndWaiting(name)}`,
  DENIED_WAITING: (name: string): string => `${QUEUE_LOG_PREFIXES.JOIN}: ${getMessages().queue.logs.join.deniedWaiting(name)}`,
  PREJOIN: (name: string): string => `${QUEUE_LOG_PREFIXES.JOIN}: ${getMessages().queue.logs.join.prejoin(name)}`,
  WAITING: (name: string): string => `${QUEUE_LOG_PREFIXES.JOIN}: ${getMessages().queue.logs.join.waiting(name)}`,
  DENIED_MAX_GAMES: (name: string, gamesPlayed: number, maxGames: number): string => `${QUEUE_LOG_PREFIXES.JOIN}: ${getMessages().queue.logs.join.deniedMaxGames(name, gamesPlayed, maxGames)}`,
  DENIED_TIME_COOLDOWN: (remainingMinutes: number): string => `${QUEUE_LOG_PREFIXES.JOIN}: ${getMessages().queue.logs.join.deniedTimeCooldown(remainingMinutes)}`,
  DENIED_GAMES_COOLDOWN: (remainingGames: number): string => `${QUEUE_LOG_PREFIXES.JOIN}: ${getMessages().queue.logs.join.deniedGamesCooldown(remainingGames)}`,
} as const

/** Подписи позиции игрока в сообщениях журнала о перемещении. */
export const QUEUE_MOVE_LOG_POSITIONS = {
  get END() { return getMessages().queue.logs.move.end },
  AT: (position: number): string => getMessages().queue.logs.move.at(position),
} as const

/** Шаблоны сообщений журнала при перемещении игрока между списками. */
export const QUEUE_MOVE_LOG_MESSAGES = {
  WITHIN: (name: string, queueLabel: string, position: string): string => `${QUEUE_LOG_PREFIXES.MOVE}: ${getMessages().queue.logs.move.within(name, queueLabel, position)}`,
  CROSS: (name: string, fromLabel: string, toLabel: string, position: string): string => `${QUEUE_LOG_PREFIXES.MOVE}: ${getMessages().queue.logs.move.cross(name, fromLabel, toLabel, position)}`,
  DISPLACED_TO_WAITING: (names: string): string => getMessages().queue.logs.move.displacedToWaiting(names),
  DISPLACED_REMOVED: (names: string): string => getMessages().queue.logs.move.displacedRemoved(names),
  DISPLACED_ALREADY_WAITING: (names: string): string => getMessages().queue.logs.move.displacedAlreadyWaiting(names),
  DUPLICATE: (name: string, queueLabel: string): string => `${QUEUE_LOG_PREFIXES.MOVE}: ${getMessages().queue.logs.move.duplicate(name, queueLabel)}`,
  WAITING_DISABLED: (): string => `${QUEUE_LOG_PREFIXES.MOVE}: ${getMessages().queue.logs.move.waitingDisabled}`,
  NOT_FOUND: (): string => `${QUEUE_LOG_PREFIXES.MOVE}: ${getMessages().queue.logs.move.notFound}`,
} as const

/** Шаблоны сообщений журнала при балансировке активной очереди и списка ожидающих. */
export const QUEUE_BALANCE_LOG_MESSAGES = {
  MOVED_TO_WAITING: (count: number): string => getMessages().queue.logs.balance.movedToWaiting(count),
  REMOVED_OVERFLOW: (count: number): string => getMessages().queue.logs.balance.removedOverflow(count),
  REMOVED_OVERFLOW_DUPLICATES: (count: number): string => getMessages().queue.logs.balance.removedOverflowDuplicates(count),
  MOVED_TO_ACTIVE: (count: number): string => getMessages().queue.logs.balance.movedToActive(count),
  SKIPPED_BY_RESTRICTION: (count: number): string => getMessages().queue.logs.balance.skippedByRestriction(count),
  SKIPPED_BY_SUBSCRIBERS_ONLY: (count: number): string => getMessages().queue.logs.balance.skippedBySubscribersOnly(count),
} as const
