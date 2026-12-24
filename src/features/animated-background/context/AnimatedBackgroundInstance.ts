import { type Dispatch, type SetStateAction, createContext } from 'react'

export interface AnimatedBackgroundContextType {
  isEnabled: boolean;
  setIsEnabled: Dispatch<SetStateAction<boolean>>;
}

export const AnimatedBackgroundContext = createContext<AnimatedBackgroundContextType | undefined>(undefined)
