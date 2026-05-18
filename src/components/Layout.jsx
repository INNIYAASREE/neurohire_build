import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, BookOpen, ChevronRight, Zap } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import styles from './Layout.module.css'

export default function Layout() {
  const navigate = useNavigate()
  const { user } = useAuth()

  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <div className={styles.logo} onClick={() => navigate('/')}>
          <div className={styles.logoIcon}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" stroke="#00D4FF" strokeWidth="1.5"/>
              <circle cx="12" cy="12" r="3" fill="#00D4FF"/>
              <line x1="12" y1="3" x2="12" y2="7" stroke="#00D4FF" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="12" y1="17" x2="12" y2="21" stroke="#00D4FF" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="3" y1="12" x2="7" y2="12" stroke="#00D4FF" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="17" y1="12" x2="21" y2="12" stroke="#00D4FF" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <span className={styles.logoText}>NeuroHire</span>
        </div>

        {user && (
          <div className={styles.userSection}>
            <div className={styles.sidebarAvatar}>{user.name?.[0]?.toUpperCase()}</div>
            <div className={styles.sidebarUserInfo}>
              <div className={styles.sidebarUserName}>{user.name}</div>
              <div className={styles.sidebarUserRole}>{user.role || 'Candidate'}</div>
            </div>
          </div>
        )}

        <nav className={styles.nav}>
          <NavLink to="/dashboard" className={({ isActive }) => `${styles.navItem} ${isActive ? styles.active : ''}`}>
            <LayoutDashboard size={18} /><span>Dashboard</span>
          </NavLink>
          <NavLink to="/practice" className={({ isActive }) => `${styles.navItem} ${isActive ? styles.active : ''}`}>
            <BookOpen size={18} /><span>Practice</span>
          </NavLink>
        </nav>

        <div className={styles.sidebarBottom}>
          <div className={styles.aiStatus}>
            <div className={styles.aiDot} />
            <span>AI Engine Online</span>
          </div>
          <div className={styles.proCard}>
            <Zap size={14} style={{ color: '#FFB800' }} />
            <div>
              <div className={styles.proTitle}>Go Pro</div>
              <div className={styles.proSub}>Unlimited sessions</div>
            </div>
            <ChevronRight size={14} style={{ color: 'var(--text-muted)', marginLeft: 'auto' }} />
          </div>
        </div>
      </aside>

      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  )
}
