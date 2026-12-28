import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, CalendarDays, ChartNoAxesCombined, CheckSquare, FileText, Flag, FolderKanban, HeartPulse, Repeat2, Timer, Wallet } from 'lucide-react'

const groups = [
  { title: 'Plan', text: 'Organize the day and make time for your work.', items: [{title:'Tasks', icon:CheckSquare, href:'/tasks'}, {title:'Calendar', icon:CalendarDays, href:'/planner'}, {title:'Focus timer', icon:Timer, href:'/focus'}] },
  { title: 'Write', text: 'Keep notes and journal entries together.', items: [{title:'Notes', icon:FileText, href:'/notes'}, {title:'Journal', icon:BookOpen, href:'/journal'}, {title:'Files', icon:FolderKanban, href:'/files'}] },
  { title: 'Track', text: 'Record goals, routines, projects, finance, and health.', items: [{title:'Goals', icon:Flag, href:'/goals'}, {title:'Habits', icon:Repeat2, href:'/habits'}, {title:'Projects', icon:FolderKanban, href:'/workspace'}, {title:'Finance', icon:Wallet, href:'/finance'}, {title:'Health', icon:HeartPulse, href:'/health'}, {title:'Analytics', icon:ChartNoAxesCombined, href:'/analytics'}] },
]

function Brand() {
  return <Link to="/" className="nivor-brand" aria-label="NIVOR home">NIVOR</Link>
}

export function LandingPage() {
  return <div className="public-site">
    <header className="public-header"><Brand/><nav aria-label="Main navigation"><Link to="/login">Sign in</Link><Link to="/register" className="public-button public-button-small">Create account</Link></nav></header>
    <main>
      <section className="public-hero">
        <div className="public-hero-copy">
          <p className="public-eyebrow">A personal planning workspace</p>
          <h1>Keep your plans, notes, and routines in one place.</h1>
          <p className="public-lede">NIVOR helps you manage everyday tasks, calendar events, notes, habits, and goals in a private personal account.</p>
          <Link to="/register" className="public-button">Create your account <ArrowRight size={18} aria-hidden="true"/></Link>
          <p className="public-login-prompt">Already have an account? <Link to="/login">Sign in</Link></p>
        </div>
        <div className="public-summary" aria-label="What you can manage with NIVOR">
          <h2>Your workspace</h2>
          <ul>{groups.map(({title, items}) => <li key={title}><span>{title}</span><small>{items.map(item=>item.title).join(' · ')}</small></li>)}</ul>
        </div>
      </section>
      <section className="public-features" aria-labelledby="features-title">
        <div className="public-section-heading"><p className="public-eyebrow">Made for one person</p><h2 id="features-title">A place for the parts of your day.</h2></div>
        <div className="public-feature-grid">{groups.map(({title, text, items}) => <article className="public-feature-card" key={title}><h3>{title}</h3><p>{text}</p><ul>{items.map(({title:label,icon:Icon,href})=><li key={label}><Icon size={17} aria-hidden="true"/><Link to={href}>{label}</Link></li>)}</ul></article>)}</div>
      </section>
      <section className="public-faq"><div className="public-section-heading"><p className="public-eyebrow">Before you start</p><h2>Common questions.</h2></div><details><summary>Is NIVOR ready for important records?</summary><p>NIVOR is an early version. Keep independent copies of anything important. Uploaded files use temporary server storage and can be lost when the service restarts or is redeployed. The free database also has plan limits and an expiration.</p></details><details><summary>Does NIVOR use an AI assistant?</summary><p>No. The AI assistant is switched off in the current deployment configuration.</p></details><details><summary>Can I delete my account in the app?</summary><p>No. The current app does not have an account deletion control.</p></details></section>
    </main>
    <footer className="public-footer"><Brand/><p>Personal planning for your everyday life.</p><nav aria-label="Legal"><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms</Link><Link to="/register">Create account</Link></nav></footer>
  </div>
}
