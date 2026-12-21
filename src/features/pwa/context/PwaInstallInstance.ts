import { createContext } from 'react'
import type { PwaInstallContextType } from '../types/index.ts'

/**
 * React-контекст общего управления установкой PWA.
 */
export const PwaInstallContext = createContext<PwaInstallContextType | undefined>(undefined)
