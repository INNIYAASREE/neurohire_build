import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth, getUsers, saveUsers } from '../context/AuthContext'
import styles from './Auth.module.css'

export default function Register() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [form, setForm] = useState({
    name: '', email: '', password: '', confirm: '', role: '', experience: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function handleChange(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    setError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const { name, email, password, confirm, role, experience } = form
    if (!name || !email || !password || !confirm || !role || !experience)
      return setError('Please fill in all fields.')
    if (password.length < 6)
      return setError('Password must be at least 6 characters.')
    if (password !== confirm)
      return setError('Passwords do not match.')

    setLoading(true)
    await new Promise(r => setTimeout(r, 700))

    const users = getUsers()
    if (users[email]) { setLoading(false); return setError('An account with this email already exists.') }

    const newUser = {
      name, email, password, role, experience,
      joinedAt: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      sessions: [],
      streak: 0,
      totalSessions: 0,
    }
    users[email] = newUser
    saveUsers(users)
    login(newUser)
    navigate('/dashboard')
  }

  return (
    <div className={styles.page}>
      <div className={styles.bgGrid} />
      <div className={styles.bgBlur1} />
      <div className={styles.bgBlur2} />

      <div className={`${styles.card} ${styles.cardWide}`}>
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

        <h1 className={styles.title}>Create your account</h1>
        <p className={styles.subtitle}>Start your AI-powered interview preparation journey</p>

        <div className={styles.tabRow}>
          <Link to="/login" className={styles.tab}>Sign in</Link>
          <Link to="/register" className={`${styles.tab} ${styles.tabActive}`}>Register</Link>
        </div>

        {error && <div className={styles.errorBox}>{error}</div>}

        <form onSubmit={handleSubmit} className={styles.form}>
          <label className={styles.label}>Full name</label>
          <input
            className={styles.input} name="name"
            placeholder="Arjun Mehta"
            value={form.name} onChange={handleChange} required
          />

          <label className={styles.label}>Email address</label>
          <input
            className={styles.input} name="email" type="email"
            placeholder="you@example.com"
            value={form.email} onChange={handleChange} required
          />

          <div className={styles.row2}>
            <div>
              <label className={styles.label}>Target role</label>
              <select className={styles.select} name="role" value={form.role} onChange={handleChange} required>
                <option value="">Select a role…</option>
                <option>Software Engineer</option>
                <option>Product Manager</option>
                <option>Data Scientist</option>
                <option>UX Designer</option>
                <option>Marketing Manager</option>
                <option>Finance Analyst</option>
                <option>Business Analyst</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className={styles.label}>Experience level</label>
              <select className={styles.select} name="experience" value={form.experience} onChange={handleChange} required>
                <option value="">Select level…</option>
                <option>Student / Fresher</option>
                <option>1–3 years</option>
                <option>3–6 years</option>
                <option>6–10 years</option>
                <option>10+ years</option>
              </select>
            </div>
          </div>

          <div className={styles.row2}>
            <div>
              <label className={styles.label}>Password</label>
              <input
                className={styles.input} name="password" type="password"
                placeholder="Min 6 characters"
                value={form.password} onChange={handleChange} required
              />
            </div>
            <div>
              <label className={styles.label}>Confirm password</label>
              <input
                className={styles.input} name="confirm" type="password"
                placeholder="Repeat password"
                value={form.confirm} onChange={handleChange} required
              />
            </div>
          </div>

          <button className={styles.submitBtn} type="submit" disabled={loading}>
            {loading ? <span className={styles.spinner} /> : null}
            {loading ? 'Creating account…' : 'Create Account →'}
          </button>
        </form>

        <p className={styles.switchText}>
          Already have an account?{' '}
          <Link to="/login" className={styles.switchLink}>Sign in</Link>
        </p>
      </div>
    </div>
  )
}
