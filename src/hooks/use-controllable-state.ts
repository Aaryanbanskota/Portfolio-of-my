"use client"

import { useCallback, useState } from "react"

export function useControllableState<T>({
  prop,
  defaultProp,
  onChange,
}: {
  prop?: T
  defaultProp: T
  onChange?: (value: T) => void
  caller?: string
}) {
  const [uncontrolled, setUncontrolled] = useState(defaultProp)
  const isControlled = prop !== undefined
  const value = isControlled ? prop : uncontrolled

  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      const resolved =
        typeof next === "function" ? (next as (prev: T) => T)(value) : next

      if (!isControlled) {
        setUncontrolled(resolved)
      }
      onChange?.(resolved)
    },
    [isControlled, onChange, value]
  )

  return [value, setValue] as const
}
