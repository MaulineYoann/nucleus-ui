import { useCallback, useEffect, useRef, useState } from 'react'

export interface UseControllableStateOptions<T> {
  value?: T
  defaultValue: T
  onChange?: (value: T) => void
}

export function useControllableState<T>({
  value,
  defaultValue,
  onChange,
}: UseControllableStateOptions<T>): [T, (next: T) => void] {
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue)
  const controlled = value !== undefined
  const wasControlled = useRef(controlled)

  useEffect(() => {
    if (
      (globalThis as { process?: { env?: { NODE_ENV?: string } } }).process?.env?.NODE_ENV !==
        'production' &&
      wasControlled.current !== controlled
    ) {
      console.warn(
        'Nucleus UI: a component changed from controlled to uncontrolled, or the reverse. Keep the same mode for its whole lifetime.',
      )
    }
    wasControlled.current = controlled
  }, [controlled])

  const currentValue = controlled ? value : uncontrolledValue
  const setValue = useCallback(
    (next: T) => {
      if (!controlled) setUncontrolledValue(next)
      onChange?.(next)
    },
    [controlled, onChange],
  )

  return [currentValue, setValue]
}
