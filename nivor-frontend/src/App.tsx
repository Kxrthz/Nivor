import { AppRoutes } from './routes/AppRoutes'
import { AppErrorBoundary } from './components/common/AppErrorBoundary'
import { NetworkStatus } from './components/common/NetworkStatus'
export default function App() { return <AppErrorBoundary><NetworkStatus/><AppRoutes/></AppErrorBoundary> }
