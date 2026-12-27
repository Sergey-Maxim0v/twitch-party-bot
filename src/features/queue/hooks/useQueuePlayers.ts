import { useCallback } from 'react'
import {
  QUEUE_TYPES,
  type AddQueuePlayerArgs,
  type BanQueuePlayerArgs,
  type MoveQueuePlayerArgs,
  type QueueActionLog,
  type QueueActorContext,
  type QueueJoinResult,
  type QueueStateAccess,
  type RemovePlayerEverywhereArgs,
  type RemoveQueuePlayerArgs,
  type UnbanQueuePlayerArgs,
} from '../types'
import type { BalanceQueuesArgs } from '../context/QueueInstance.ts'
import { handleJoinPlayer } from '../utils/handleJoinPlayer.ts'
import { handleRemovePlayer } from '../utils/handleRemovePlayer.ts'
import { handleRemovePlayerFromAll } from '../utils/handleRemovePlayerFromAll.ts'
import { handleBanPlayer } from '../utils/handleBanPlayer.ts'
import { handleUnbanPlayer } from '../utils/handleUnbanPlayer.ts'
import { handleMovePlayer } from '../utils/handleMovePlayer.ts'
import { useQueueSettings } from '../../queue-settings/hooks/useQueueSettings.ts'
import { useQueueNotification } from '../../queue-notification/hooks/useQueueNotification.ts'
import { notifyDisplacedPlayers } from '../../queue-notification/utils/notifyDisplacedPlayers.ts'
import { QUEUE_JOIN_STATUSES } from '../../../constants/queue.constants.ts'
import { useLocale } from '../../locale/hooks/useLocale.ts'

interface UseQueuePlayersArgs extends QueueStateAccess {
  isQueueOpen: boolean;
  balanceQueues: (args: BalanceQueuesArgs) => void;
}

/**
 * Действия над игроками очереди: добавление, удаление, бан, разбан и перемещение.
 */
export const useQueuePlayers = ({
  setState,
  getState,
  isQueueOpen,
  pushLog,
  balanceQueues,
}: UseQueuePlayersArgs) => {
  const { settings, updateSettings } = useQueueSettings()
  const { messages } = useLocale()
  const {
    addJoinedUser,
    addWaitingUser,
    addDeletedUser,
    addMovedToActiveUser,
    addMovedToWaitingUser,
    addDeniedUser,
  } = useQueueNotification()

  const balanceAfterChange = useCallback((args: QueueActorContext) => {
    if (!settings.moveOnSizeChange) return

    balanceQueues({ source: args.source, actorUsername: args.actorUsername })
  }, [settings.moveOnSizeChange, balanceQueues])

  const addPlayerToQueue = useCallback((args: AddQueuePlayerArgs): QueueJoinResult => {
    const result = handleJoinPlayer({ ...args, isQueueOpen, settings, getState, setState, pushLog })

    if (result.status === QUEUE_JOIN_STATUSES.JOINED) {
      addJoinedUser(args.playerData.username)
    } else if (result.status === QUEUE_JOIN_STATUSES.WAITING) {
      addWaitingUser(args.playerData.username)
    } else {
      addDeniedUser(args.playerData.username)
    }

    notifyDisplacedPlayers({ displaced: result.displaced, addDeletedUser, addMovedToWaitingUser })

    return result
  }, [
    isQueueOpen,
    settings,
    getState,
    setState,
    pushLog,
    addJoinedUser,
    addWaitingUser,
    addDeniedUser,
    addDeletedUser,
    addMovedToWaitingUser,
  ])

  const removePlayerFromQueue = useCallback((args: RemoveQueuePlayerArgs) => {
    const result = handleRemovePlayer({
      ...args,
      getState,
      setState,
      pushLog,
      queueTypeLabelsLocative: messages.queue.typeLabelsLocative,
    })

    if (result.isRemoved) {
      addDeletedUser(result.playerName)
    }

    balanceAfterChange(args)
  }, [getState, setState, pushLog, addDeletedUser, balanceAfterChange, messages.queue.typeLabelsLocative])

  const removePlayerFromAllQueues = useCallback((args: RemovePlayerEverywhereArgs): QueueActionLog => {
    const result = handleRemovePlayerFromAll({
      ...args,
      getState,
      setState,
      pushLog,
      queueTypeLabels: messages.queue.typeLabels,
    })

    if (result.isRemoved) {
      addDeletedUser(result.playerName)
    }

    balanceAfterChange(args)

    return result
  }, [getState, setState, pushLog, addDeletedUser, balanceAfterChange, messages.queue.typeLabels])

  const banPlayerFromQueue = useCallback((args: BanQueuePlayerArgs) => {
    const { userId = '', source, actorUsername, username, displayedUsername } = args
    handleBanPlayer({ ...args, settings, updateSettings, pushLog })

    removePlayerFromAllQueues({ userId, actorUsername, source, username, displayedUsername })
  }, [settings, updateSettings, pushLog, removePlayerFromAllQueues])

  const unbanPlayerFromQueue = useCallback((args: UnbanQueuePlayerArgs) => {
    handleUnbanPlayer({ ...args, settings, updateSettings, pushLog })
  }, [settings, updateSettings, pushLog])

  const movePlayer = useCallback((args: MoveQueuePlayerArgs) => {
    const decision = handleMovePlayer({
      ...args,
      maxQueueSize: settings.maxQueueSize,
      allowPreJoin: settings.allowPreJoin,
      getState,
      setState,
      pushLog,
      queueTypeLabels: messages.queue.typeLabels,
      queueTypeLabelsLocative: messages.queue.typeLabelsLocative,
      queueTypeLabelsAccusative: messages.queue.typeLabelsAccusative,
    })

    if (decision.isNoop) return

    if (!decision.isMoved) {
      balanceAfterChange(args)
      return
    }

    if (decision.sourceQueueType !== args.targetQueueType) {
      const username = args.displayedUsername ?? args.username
      const notify = args.targetQueueType === QUEUE_TYPES.ACTIVE ? addMovedToActiveUser : addMovedToWaitingUser

      notify(username)
    }

    notifyDisplacedPlayers({ displaced: decision, addDeletedUser, addMovedToWaitingUser })

    balanceAfterChange(args)
  }, [
    getState,
    setState,
    pushLog,
    settings.maxQueueSize,
    settings.allowPreJoin,
    addMovedToActiveUser,
    addMovedToWaitingUser,
    addDeletedUser,
    balanceAfterChange,
    messages.queue.typeLabels,
    messages.queue.typeLabelsLocative,
    messages.queue.typeLabelsAccusative,
  ])

  return {
    addPlayerToQueue,
    removePlayerFromQueue,
    removePlayerFromAllQueues,
    banPlayerFromQueue,
    unbanPlayerFromQueue,
    movePlayer,
  }
}
