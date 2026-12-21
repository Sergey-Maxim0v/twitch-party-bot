import {
  type PWA_INSTALL_STATUSES,
  type PWA_INSTALL_VARIANTS,
  type PWA_INSTRUCTION_PLATFORMS,
} from '../../../constants/pwa.constants.ts'

/** Статус доступности установки PWA. */
export type PwaInstallStatus = typeof PWA_INSTALL_STATUSES[keyof typeof PWA_INSTALL_STATUSES]

/** Платформа, для которой показывается ручная инструкция. */
export type PwaInstructionPlatform = typeof PWA_INSTRUCTION_PLATFORMS[keyof typeof PWA_INSTRUCTION_PLATFORMS]

/** Вариант отображения кнопки установки. */
export type PwaInstallVariant = typeof PWA_INSTALL_VARIANTS[keyof typeof PWA_INSTALL_VARIANTS]

/** Результат выбора пользователя в системном диалоге установки. */
export interface BeforeInstallPromptChoice {
  outcome: 'accepted' | 'dismissed';
  platform: string;
}

/** Событие браузера, готовое показать системный диалог установки PWA. */
export interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<BeforeInstallPromptChoice>;
  prompt: () => Promise<void>;
}

/** Снимок состояния установки PWA, общий для всех точек UI. */
export interface PwaInstallSnapshot {
  promptEvent: BeforeInstallPromptEvent | null;
  isInstalled: boolean;
  isInstructionsOpen: boolean;
  platform: PwaInstructionPlatform;
}

/** Публичный контракт контекста управления установкой PWA. */
export interface PwaInstallContextType {
  status: PwaInstallStatus;
  canInstall: boolean;
  isInstalled: boolean;
  needsManualInstructions: boolean;
  platform: PwaInstructionPlatform;
  isInstructionsOpen: boolean;
  promptInstall: () => Promise<void>;
  openInstructions: () => void;
}
