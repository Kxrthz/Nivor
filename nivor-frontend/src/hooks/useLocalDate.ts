import { useEffect, useState } from 'react'
import { localDateString } from '../lib/utils'

export function useLocalDate() {
  const [today, setToday] = useState(() => localDateString())
  useEffect(() => {
    let timer: number
    const refresh = () => {
      window.clearTimeout(timer)
      const now = new Date()
      setToday(localDateString(now))
      const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
      timer = window.setTimeout(refresh, midnight.getTime() - now.getTime() + 50)
    }
    refresh()
    window.addEventListener('focus', refresh)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('focus', refresh)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])
  return today
}

export function localDateRange(today: string, days: number) {
  const [year, month, day] = today.split('-').map(Number)
  const start = new Date(year, month - 1, day)
  start.setDate(start.getDate() - (days - 1))
  return { from: localDateString(start), to: today }
}
