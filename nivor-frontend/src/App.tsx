import { AppRoutes } from './routes/AppRoutes'
import { AppErrorBoundary } from './components/common/AppErrorBoundary'
import { NetworkStatus } from './components/common/NetworkStatus'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useUIStore } from './store/uiStore'

const pageTitles: Record<string, string> = {
  '/': 'Personal planning workspace', '/login': 'Sign in', '/register': 'Create account',
  '/privacy': 'Privacy Policy', '/terms': 'Terms of Use', '/home': 'Your day',
  '/app': 'Your day', '/planner': 'Planner', '/tasks': 'Tasks', '/focus': 'Focus',
  '/workspace': 'Workspace', '/notes': 'Notes', '/goals': 'Goals', '/habits': 'Habits',
  '/journal': 'Journal', '/files': 'Files', '/finance': 'Finance', '/health': 'Health',
  '/analytics': 'Analytics', '/profile': 'Profile',
}
export default function App() {
  const theme = useUIStore(state => state.theme)
  const { pathname } = useLocation()
  useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])
  useEffect(() => { document.title = `NIVOR | ${pageTitles[pathname] ?? 'Page not found'}` }, [pathname])
  return <AppErrorBoundary><NetworkStatus/><AppRoutes/></AppErrorBoundary>
}
