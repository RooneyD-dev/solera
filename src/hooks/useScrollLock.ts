import { useEffect } from 'react'

let lockCount = 0

/** Locks page scroll while active (supports nested consumers via a counter). */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return
    lockCount += 1
    document.documentElement.classList.add('no-scroll')
    return () => {
      lockCount = Math.max(0, lockCount - 1)
      if (lockCount === 0) document.documentElement.classList.remove('no-scroll')
    }
  }, [active])
}
