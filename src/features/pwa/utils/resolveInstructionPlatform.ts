import { PWA_INSTRUCTION_PLATFORMS } from '../../../constants/pwa.constants.ts'
import type { PwaInstructionPlatform } from '../types/index.ts'

const IOS_USER_AGENT = /iPad|iPhone|iPod/i
const ANDROID_USER_AGENT = /Android/i
const DESKTOP_CHROMIUM_USER_AGENT = /(Chrome|Chromium|Edg|OPR|Brave)/i

/**
 * Определяет, для какого браузера можно показать понятную ручную инструкцию.
 */
export const resolveInstructionPlatform = (): PwaInstructionPlatform => {
  const userAgent = navigator.userAgent
  const isIos = IOS_USER_AGENT.test(userAgent)
    || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)

  if (isIos) return PWA_INSTRUCTION_PLATFORMS.IOS
  if (ANDROID_USER_AGENT.test(userAgent)) return PWA_INSTRUCTION_PLATFORMS.ANDROID
  if (DESKTOP_CHROMIUM_USER_AGENT.test(userAgent)) return PWA_INSTRUCTION_PLATFORMS.DESKTOP

  return PWA_INSTRUCTION_PLATFORMS.UNAVAILABLE
}
