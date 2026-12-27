import type { MutableQueueType, MoveDecision } from '../types'
import {
  QUEUE_MOVE_LOG_MESSAGES,
  QUEUE_MOVE_LOG_POSITIONS,
} from '../../../constants/queue.constants.ts'
import { formatDisplacedLog } from './formatDisplacedLog.ts'
import { getQueueByType } from './queuePlayers.utils.ts'

/** Формирует текст записи журнала о перемещении игрока. */
export const formatMoveLog = (
  decision: MoveDecision,
  targetQueueType: MutableQueueType,
  queueTypeLabels: Record<MutableQueueType, string>,
  queueTypeLabelsAccusative: Record<MutableQueueType, string>,
): string => {
  const fromLabel = decision.sourceQueueType ? queueTypeLabels[decision.sourceQueueType] : ''
  const toLabel = queueTypeLabelsAccusative[targetQueueType]
  const finalQueue = getQueueByType(
    decision.nextState.activeQueue,
    decision.nextState.waitingQueue,
    targetQueueType,
  )
  const finalQueueLength = finalQueue.length
  const isAtEnd = decision.insertIndex !== null && decision.insertIndex === finalQueueLength - 1
  const positionLabel = isAtEnd
    ? QUEUE_MOVE_LOG_POSITIONS.END
    : QUEUE_MOVE_LOG_POSITIONS.AT((decision.insertIndex ?? 0) + 1)

  const baseMessage = decision.sourceQueueType === targetQueueType
    ? QUEUE_MOVE_LOG_MESSAGES.WITHIN(decision.playerName, fromLabel, positionLabel)
    : QUEUE_MOVE_LOG_MESSAGES.CROSS(decision.playerName, fromLabel, toLabel, positionLabel)

  return [baseMessage, ...formatDisplacedLog(decision)].join(' ')
}
