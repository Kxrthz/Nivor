import { useSyncExternalStore } from 'react'

let motionQuery: MediaQueryList | undefined
const subscribers = new Set<() => void>()
const notifyMotionSubscribers = () => subscribers.forEach(subscriber => subscriber())
function subscribeToMotionPreference(subscriber: () => void) {
  motionQuery ??= window.matchMedia('(prefers-reduced-motion: reduce)')
  subscribers.add(subscriber)
  if (subscribers.size === 1) motionQuery.addEventListener('change', notifyMotionSubscribers)
  return () => {
    subscribers.delete(subscriber)
    if (subscribers.size === 0) motionQuery?.removeEventListener('change', notifyMotionSubscribers)
  }
}
const getMotionPreference = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function useReducedMotion() { return useSyncExternalStore(subscribeToMotionPreference, getMotionPreference, () => false) }
