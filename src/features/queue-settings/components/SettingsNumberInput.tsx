import { type ChangeEvent, type FC, type KeyboardEvent } from 'react'
import { useSyncedInput } from '../../../hooks/useSyncedInput.ts'
import {
  PANEL_TEXT_INPUT_FOCUS_CLASS,
  PANEL_TEXT_INPUT_PLACEHOLDER_CLASS,
  PANEL_TEXT_INPUT_SURFACE_CLASS,
} from '../../../constants/ui.constants.ts'

interface SettingsNumberInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  disabled?: boolean;
  className?: string;
}

/**
 * Числовое поле настройки с ограничением диапазона.
 */
export const SettingsNumberInput: FC<SettingsNumberInputProps> = ({
  label,
  value,
  onChange,
  min = 0,
  max = 999999,
  disabled = false,
  className = '',
}) => {
  const [inputValue, setInputValue] = useSyncedInput(value, String)

  const commitValue = (stringValue: string) => {
    if (stringValue === '') {
      onChange(min)
      setInputValue(String(min))
      return
    }

    const parsedValue = parseInt(stringValue, 10)

    if (isNaN(parsedValue)) {
      setInputValue(String(value))
      return
    }

    const clampedValue = Math.max(min, Math.min(max, parsedValue))
    onChange(clampedValue)
    setInputValue(String(clampedValue))
  }

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value)
  }

  const handleBlur = () => {
    commitValue(inputValue)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      commitValue(inputValue)
      e.currentTarget.blur()
    }
  }

  return (
    <div className={`form-control w-full min-w-0 ${className}`}>
      <label
        className={`label cursor-pointer flex items-center justify-between gap-2 py-1 px-0 w-full min-w-0 
                ${disabled ? 'cursor-not-allowed' : ''}`}
      >
        <span
          className={`label-text text-sm font-medium flex-1 min-w-0 break-normal whitespace-normal pr-2 
                    ${disabled ? 'text-base-content/40' : 'text-base-content/80'}`}
        >
          {label}
        </span>

        <input
          className={`input input-bordered input-sm h-9 w-16 text-center shrink-0
            ${PANEL_TEXT_INPUT_SURFACE_CLASS} ${PANEL_TEXT_INPUT_PLACEHOLDER_CLASS} ${PANEL_TEXT_INPUT_FOCUS_CLASS}`}
          disabled={disabled}
          max={max}
          min={min}
          onBlur={handleBlur}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          type="number"
          value={inputValue}
        />
      </label>
    </div>
  )
}
