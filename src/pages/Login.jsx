import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth, getUsers } from '../context/AuthContext'
import styles from './Auth.module.css'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function handleChange(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    setError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.email || !form.password) return setError('Please fill in all fields.')
    setLoading(true)
    await new Promise(r => setTimeout(r, 600))
    const users = getUsers()
    const user = users[form.email]
    if (!user) { setLoading(false); return setError('No account found with that email.') }
    if (user.password !== form.password) { setLoading(false); return setError('Incorrect password.') }
    login(user)
    navigate('/dashboard')
  }

  return (
    <div className={styles.page}>
      <div className={styles.bgGrid} />
      <div className={styles.bgBlur1} />
      <div className={styles.bgBlur2} />

      <div className={styles.card}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" stroke="#00D4FF" strokeWidth="1.5"/>
              <circle cx="12" cy="12" r="3" fill="#00D4FF"/>
              <line x1="12" y1="3" x2="12" y2="7" stroke="#00D4FF" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="12" y1="17" x2="12" y2="21" stroke="#00D4FF" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="3" y1="12" x2="7" y2="12" stroke="#00D4FF" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="17" y1="12" x2="21" y2="12" stroke="#00D4FF" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <span className={styles.logoText}>NeuroHire AI</span>
        </div>

        <h1 className={styles.title}>Welcome back</h1>
        <p className={styles.subtitle}>Sign in to continue your interview prep journey</p>

        <div className={styles.tabRow}>
          <Link to="/login" className={`${styles.tab} ${styles.tabActive}`}>Sign in</Link>
          <Link to="/register" className={styles.tab}>Register</Link>
        </div>

        {error && <div className={styles.errorBox}>{error}</div>}

        <form onSubmit={handleSubmit} className={styles.form}>
          <label className={styles.label}>Email address</label>
          <input
            className={styles.input}
            name="email" type="email"
            placeholder="you@example.com"
            value={form.email} onChange={handleChange}
            autoComplete="email" required
          />

          <label className={styles.label}>Password</label>
          <input
            className={styles.input}
            name="password" type="password"
            placeholder="••••••••"
            value={form.password} onChange={handleChange}
            autoComplete="current-password" required
          />

          <button className={styles.submitBtn} type="submit" disabled={loading}>
            {loading ? <span className={styles.spinner} /> : null}
            {loading ? 'Signing in…' : 'Sign In →'}
          </button>
        </form>

        <p className={styles.switchText}>
          Don't have an account?{' '}
          <Link to="/register" className={styles.switchLink}>Register free</Link>
        </p>
      </div>
    </div>
  )
}
