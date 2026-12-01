
import { Brand } from '../../ui/Brand.jsx'
import './AuthLayout.css'

export function AuthLayout({ titleId, title, description, children }) {
  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby={titleId}>
        <Brand />
        <h1 id={titleId}>{title}</h1>
        <p>{description}</p>
        {children}
      </section>
    </main>
  )
}
