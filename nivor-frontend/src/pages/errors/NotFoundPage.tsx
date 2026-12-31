import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
export function NotFoundPage() { return <main className="not-found"><span className="brand-mark">N</span><span className="eyebrow">PAGE NOT FOUND</span><strong>404</strong><h1>This page does not exist.</h1><p>Check the address or return to the NIVOR home page.</p><Link to="/" className="button button-primary"><ArrowLeft size={15}/> Return home</Link></main> }
