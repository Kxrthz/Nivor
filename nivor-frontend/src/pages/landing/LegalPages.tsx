import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

function LegalFrame({title, children}: {title: string; children: ReactNode}) {
  return <div className="public-site"><header className="public-header"><Link to="/" className="nivor-brand">NIVOR</Link><nav><Link to="/login">Sign in</Link><Link to="/register" className="public-button public-button-small">Create account</Link></nav></header><main className="legal-main"><Link className="legal-back" to="/"><ArrowLeft size={17}/> Back to NIVOR</Link><p className="legal-draft">Draft for review</p><h1>{title}</h1>{children}</main><footer className="public-footer"><Link to="/" className="nivor-brand">NIVOR</Link><nav><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms</Link><Link to="/register">Create account</Link></nav></footer></div>
}

export function PrivacyPage() {
  return <LegalFrame title="Privacy Policy">
    <p>This draft describes the current NIVOR code and deployment configuration. NIVOR stores personal information you enter so your account and workspace can work.</p>
    <h2>Information NIVOR stores</h2><p>Account name, email address, and a password hash are stored by the backend. Your password is not stored as plain text. The app can also store profile details, tasks, calendar events, focus sessions, notes, journal entries, goals, habits, projects, uploaded file records, finance entries, and health records that you choose to add.</p>
    <h2>Browser storage</h2><p>Your sign-in token and basic account details are stored in browser session storage. They are cleared when the session is cleared or you sign out. NIVOR uses browser storage for this session state; no analytics or advertising tracker was found in the frontend code.</p>
    <h2>Where information is processed</h2><p>The website is hosted by Vercel. The API and PostgreSQL database are configured on Render. Uploaded file contents are configured to use a local folder at <code>/tmp/nivor-uploads</code> on the Render service. That temporary storage can be cleared when the service restarts or is redeployed. The current Render free PostgreSQL plan expires 30 days after database creation. Keep your own copies of important information.</p>
    <h2>AI processing</h2><p>The AI assistant is currently switched off in the deployment configuration. If an operator later enables the OpenAI provider, NIVOR can send the prompt and any workspace context you enabled for that request, including file text for file analysis, to the configured OpenAI API. Do not enter information you do not want processed by that provider.</p>
    <h2>Sharing and security</h2><p>NIVOR does not include advertising or analytics code in the reviewed frontend. Data is sent to the NIVOR API to provide the features you use. The current app does not provide an account deletion control, so you cannot delete an account in the app. This draft needs review before launch.</p>
    <h2>Review</h2><p>This policy is a draft for operator review. It describes the current code and deployment configuration and should be checked again if those change.</p>
  </LegalFrame>
}

export function TermsPage() {
  return <LegalFrame title="Terms of Use">
    <p>This draft covers the early NIVOR personal planning app. It is provided for people in any location. These terms are governed by the laws of India, subject to review before launch.</p>
    <h2>Using NIVOR</h2><p>You are responsible for your account credentials and for the information you add. Use the app lawfully and do not use it to access another person’s account or data.</p>
    <h2>Early service and data</h2><p>NIVOR is an early version and may change or be unavailable. Data may be lost. Uploaded files use temporary local storage on Render and can disappear after a service restart or redeploy. The current Render free PostgreSQL database expires 30 days after creation. Keep independent copies of important information.</p>
    <h2>Health and finance</h2><p>Health and finance sections store records you enter for personal organization. NIVOR does not provide medical, legal, tax, or financial advice. Check important decisions with an appropriate professional.</p>
    <h2>Account closure</h2><p>The current app does not provide an account deletion control. You cannot delete your account in the app. This draft needs operator review for any account closure process outside the app.</p>
    <h2>Changes and governing law</h2><p>The operator may update the service or these terms. These terms are governed by the laws of India. This page remains a draft until reviewed by the operator.</p>
  </LegalFrame>
}

