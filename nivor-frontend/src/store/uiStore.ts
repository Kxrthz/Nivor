import { create } from 'zustand'
import { persist } from 'zustand/middleware'
type UIState = { sidebarCollapsed: boolean; focusMinutes: number; theme: 'light' | 'dark'; toggleSidebar: () => void; setFocusMinutes: (minutes: number) => void; setTheme: (theme: 'light' | 'dark') => void }
export const useUIStore = create<UIState>()(persist((set) => ({ sidebarCollapsed: false, focusMinutes: 25, theme: 'light', toggleSidebar: () => set(s => ({ sidebarCollapsed: !s.sidebarCollapsed })), setFocusMinutes: focusMinutes => set({ focusMinutes }), setTheme: theme => set({ theme }) }), { name: 'nivor-preferences' }))
