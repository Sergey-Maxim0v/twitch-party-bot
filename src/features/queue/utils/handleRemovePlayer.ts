import { QUEUE_TYPES, type MutableQueueType, type QueueHandlerArgs, type RemoveQueuePlayerArgs } from '../types.ts'
import { APP_LOG_SOURCES } from '../../app-logs/types.ts'
import { QUEUE_REMOVE_LOG_MESSAGES } from '../../../constants/queue.constants.ts'
import { isSameQueuePlayer } from './queuePlayers.utils.ts'
import {
  resolvePlayerName,
  toRemovePlayerResult,
  type RemoveDecision,
  type RemovePlayerResult,
} from './removePlayerResult.ts'

type HandleRemovePlayerArgs = RemoveQueuePlayerArgs & QueueHandlerArgs & {
  queueTypeLabelsLocative: Record<MutableQueueType, string>;
}

const createHistoryErrorResult = (playerName: string): RemovePlayerResult =>
  toRemovePlayerResult({
    logMessage: QUEUE_REMOVE_LOG_MESSAGES.HISTORY_FORBIDDEN(),
    isError: true,
    playerName,
  })

/** Удаляет игрока из указанной очереди и возвращает результат операции. */
export const handleRemovePlayer = ({
  userId,
  username,
  targetQueueType,
  displayedUsername,
  source,
  actorUsername,
  rawCommand,
  getState,
  setState,
  pushLog,
  queueTypeLabelsLocative,
}: HandleRemovePlayerArgs): RemovePlayerResult => {
  if (targetQueueType === QUEUE_TYPES.HISTORY) {
    const playerName = resolvePlayerName({ displayedUsername, username, userId })
    const result = createHistoryErrorResult(playerName)

    pushLog({
      message: result.message,
      status: result.logStatus,
      source: APP_LOG_SOURCES.APPLICATION,
      actorUsername,
    })

    return result
  }

  const prev = getState()
  const isTargetActive = targetQueueType === QUEUE_TYPES.ACTIVE
  const queue = isTargetActive ? prev.activeQueue : prev.waitingQueue
  const queueLabel = isTargetActive
    ? queueTypeLabelsLocative.active
    : queueTypeLabelsLocative.waiting
  const target = { userId, username }
  const index = queue.findIndex(player => isSameQueuePlayer(target, player))

  let decision: RemoveDecision

  if (index === -1) {
    const playerName = resolvePlayerName({ displayedUsername, userId })

    decision = {
      nextState: prev,
      logMessage: QUEUE_REMOVE_LOG_MESSAGES.NOT_FOUND(playerName, queueLabel),
      isError: true,
      playerName,
    }
  } else {
    const player = queue[index]
    const playerName = resolvePlayerName({ displayedUsername, username, player })
    const nextQueue = queue.filter((_, playerIndex) => playerIndex !== index)

    decision = {
      nextState: isTargetActive
        ? { ...prev, activeQueue: nextQueue }
        : { ...prev, waitingQueue: nextQueue },
      logMessage: QUEUE_REMOVE_LOG_MESSAGES.REMOVED(playerName, queueLabel),
      isError: false,
      playerName,
    }
  }

  setState(decision.nextState)

  const result = toRemovePlayerResult(decision)

  pushLog({
    message: result.message,
    status: result.logStatus,
    source,
    actorUsername,
    rawCommand,
  })

  return result
}
