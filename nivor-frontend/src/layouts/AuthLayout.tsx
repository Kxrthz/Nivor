import { Link, Outlet } from 'react-router-dom'
export function AuthLayout() { return <main className="auth-page"><Link to="/" className="nivor-brand">NIVOR</Link><div className="auth-card"><Outlet /></div><nav className="auth-footer"><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms</Link><Link to="/">Home</Link></nav></main> }
