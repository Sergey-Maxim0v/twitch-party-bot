import { type MoveDecision, type MutableQueueType, type QueueHandlerArgs } from '../types'
import { APP_LOG_STATUSES } from '../../app-logs/types.ts'
import { QUEUE_MOVE_LOG_MESSAGES } from '../../../constants/queue.constants.ts'
import { decideMove, type MovePlayerArgs } from './decideMove.ts'
import { formatMoveLog } from './formatMoveLog.ts'
import { hasSameQueueOrder } from './queuePlayers.utils.ts'

type HandleMovePlayerArgs = QueueHandlerArgs & MovePlayerArgs & {
  queueTypeLabels: Record<MutableQueueType, string>;
  queueTypeLabelsLocative: Record<MutableQueueType, string>;
  queueTypeLabelsAccusative: Record<MutableQueueType, string>;
}

export const handleMovePlayer = ({
  queueEntryId,
  userId,
  sourceQueueType,
  targetQueueType,
  targetIndex,
  displayedUsername,
  maxQueueSize,
  allowPreJoin,
  source,
  actorUsername,
  getState,
  setState,
  pushLog,
  queueTypeLabels,
  queueTypeLabelsLocative,
  queueTypeLabelsAccusative,
}: HandleMovePlayerArgs): MoveDecision => {
  const prev = getState()
  const decision = decideMove({
    prev,
    queueEntryId,
    userId,
    sourceQueueType,
    targetQueueType,
    targetIndex,
    displayedUsername,
    maxQueueSize,
    allowPreJoin,
  })

  if (decision.isMoved && hasSameQueueOrder(prev, decision.nextState)) {
    return { ...decision, isMoved: false, isNoop: true }
  }

  setState(decision.nextState)

  if (decision.isMoved) {
    pushLog({
      message: formatMoveLog(decision, targetQueueType, queueTypeLabels, queueTypeLabelsAccusative),
      status: APP_LOG_STATUSES.INFO,
      source,
      actorUsername,
    })
    return decision
  }

  if (decision.isBlockedByDuplicate) {
    pushLog({
      message: QUEUE_MOVE_LOG_MESSAGES.DUPLICATE(
        decision.playerName,
        queueTypeLabelsLocative[targetQueueType],
      ),
      status: APP_LOG_STATUSES.ERROR,
      source,
      actorUsername,
    })
    return decision
  }

  if (decision.isBlockedByDisabledWaiting) {
    pushLog({
      message: QUEUE_MOVE_LOG_MESSAGES.WAITING_DISABLED(),
      status: APP_LOG_STATUSES.ERROR,
      source,
      actorUsername,
    })
    return decision
  }

  pushLog({
    message: QUEUE_MOVE_LOG_MESSAGES.NOT_FOUND(),
    status: APP_LOG_STATUSES.ERROR,
    source,
    actorUsername,
  })

  return decision
}
