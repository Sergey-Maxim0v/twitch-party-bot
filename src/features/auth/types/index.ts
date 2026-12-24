import { type AUTH_STATE_VALIDATION_RESULTS, TWITCH_AUTH_STAGES } from '../../../constants/auth.constants.ts'

export { TWITCH_AUTH_STAGES }

/**
 * Результат проверки OAuth-параметра `state`.
 */
export type AuthStateValidationResult = typeof AUTH_STATE_VALIDATION_RESULTS[keyof typeof AUTH_STATE_VALIDATION_RESULTS]

/**
 * Попытка входа, сохраняемая перед редиректом на Twitch.
 */
export interface AuthAttempt {
  state: string;
  createdAt: number;
}

/**
 * Результат чтения попытки входа и сверки `state`.
 */
export interface AuthAttemptCheckResult {
  result: AuthStateValidationResult;
  attempt: AuthAttempt | null;
}

/**
 * Данные пользователя, полученные при валидации токена Twitch.
 */
export interface TwitchUserData {
  userId: string;
  login: string;
}

/**
 * Результат разбора ответа Twitch OAuth.
 */
export interface TwitchAuthResponse {
  token: string | null;
  error: string | null;
  state: string | null;
}

/**
 * Сохранённая сессия авторизованного пользователя.
 */
export interface TwitchUserSession extends TwitchUserData {
  accessToken: string;
}

/**
 * Стадия процесса авторизации.
 */
export type AuthStage = typeof TWITCH_AUTH_STAGES[keyof typeof TWITCH_AUTH_STAGES]

/**
 * Публичный контракт хука `useAuth`.
 */
export interface TwitchAuthHookResult {
  session: TwitchUserSession | null;
  isAuthenticated: boolean;
  isSessionExpired: boolean;
  isLoading: boolean;
  error: string | null;
  channelError: string | null;
  login: () => void;
  isStoragePersistent: boolean;
  logout: () => void;
  expireSession: () => void;
  dismissSessionExpired: () => void;
  isModalOpen: boolean;
  authStage: AuthStage;
  closeModal: () => void;
  activeChannel: string | null;
  hasSelectedChannel: boolean;
  activeChannelDisplayName: string | null;
  activeChannelAvatar: string | null;
  userDisplayName: string | null;
  userAvatar: string | null;
  isChannelModalOpen: boolean;
  openChannelModal: () => void;
  closeChannelModal: () => void;
  selectOwnChannel: () => void;
  selectCustomChannel: (channelName: string) => void;
  resetChannel: () => void;
}
