import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

function LegalFrame({ title, children }: { title: string; children: ReactNode }) {
  return <div className="public-site">
    <header className="public-header">
      <Link to="/" className="nivor-brand">NIVOR</Link>
      <nav><Link to="/login">Sign in</Link><Link to="/register" className="public-button public-button-small">Create account</Link></nav>
    </header>
    <main className="legal-main">
      <Link className="legal-back" to="/"><ArrowLeft size={17} aria-hidden="true"/> Back to NIVOR</Link>
      <h1>{title}</h1>{children}
    </main>
    <footer className="public-footer">
      <Link to="/" className="nivor-brand">NIVOR</Link>
      <nav><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms</Link><Link to="/register">Create account</Link></nav>
    </footer>
  </div>
}

export function PrivacyPage() {
  return <LegalFrame title="Privacy Policy">
    <p>NIVOR stores information you enter to provide your personal account and workspace.</p>
    <h2>Information we store</h2>
    <p>We store your account name, email address and a hash of your password. Your password is not stored as plain text. You can also add profile details, tasks, calendar events, focus sessions, notes, journal entries, goals, habits, projects, files, finance entries and health records.</p>
    <h2>Browser storage</h2>
    <p>Your sign-in token and basic account details are stored in your browser's session storage. They are cleared when you sign out or the session is cleared. Appearance preferences are stored in local storage. NIVOR's frontend does not include advertising or analytics trackers.</p>
    <h2>Hosting and files</h2>
    <p>Vercel hosts the website. The API and PostgreSQL database run on Render. Uploaded file contents are stored in the API service's temporary local folder, <code>/tmp/nivor-uploads</code>. Files can disappear when the service restarts or is redeployed. The Render free database plan has a 30-day lifetime from creation. Keep independent copies of important information.</p>
    <h2>How information is used</h2>
    <p>Your workspace information is sent to the NIVOR API to provide the features you use. AI features are disabled in the current deployment, so workspace data is not sent to an AI provider.</p>
    <h2>Account deletion</h2>
    <p>You cannot delete your account in the app. There is currently no account deletion control.</p>
  </LegalFrame>
}

export function TermsPage() {
  return <LegalFrame title="Terms of Use">
    <p>These terms cover NIVOR, an early personal planning app available to people in any location.</p>
    <h2>Using NIVOR</h2>
    <p>You are responsible for your account credentials and the information you add. Use NIVOR lawfully and do not use it to access another person's account or data.</p>
    <h2>Service and data</h2>
    <p>NIVOR may change or be unavailable, and data may be lost. Uploaded files use temporary storage on Render and can disappear after a service restart or redeploy. The Render free PostgreSQL database has a 30-day lifetime from creation. Keep independent copies of important information.</p>
    <h2>Health and finance</h2>
    <p>Health and finance sections store records you enter for personal organization. NIVOR does not provide medical, legal, tax or financial advice. Consult an appropriate professional about important decisions.</p>
    <h2>Account closure</h2>
    <p>You cannot delete your account in the app. There is currently no account deletion control.</p>
    <h2>Changes and governing law</h2>
    <p>The operator may update the service or these terms. These terms are governed by the laws of India.</p>
  </LegalFrame>
}
