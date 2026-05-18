import { useNavigate } from 'react-router-dom'
import { Play, Clock, TrendingUp, Award, ChevronRight, Flame, LogOut, User } from 'lucide-react'
import { INTERVIEW_TYPES } from '../data/mockData'
import { useAuth } from '../context/AuthContext'
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts'
import styles from './Dashboard.module.css'

const TYPE_COLORS = {
  behavioral: '#00D4FF',
  technical: '#00FF88',
  hr: '#FFB800',
  leadership: '#FF6B9D',
}

export default function Dashboard() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const sessions = user?.sessions || []
  const totalSessions = sessions.length
  const avgScore = totalSessions
    ? Math.round(sessions.reduce((a, s) => a + s.overallScore, 0) / totalSessions)
    : 0
  const bestScore = totalSessions ? Math.max(...sessions.map(s => s.overallScore)) : 0
  const totalMinutes = sessions.reduce((a, s) => a + (s.durationMinutes || 20), 0)

  const radarData = (() => {
    const keys = ['clarity', 'relevance', 'structure', 'confidence', 'depth']
    if (sessions.length === 0) return keys.map(k => ({ subject: k[0].toUpperCase() + k.slice(1), score: 0 }))
    const recent = sessions.slice(-3)
    return keys.map(k => ({
      subject: k[0].toUpperCase() + k.slice(1),
      score: Math.round(recent.reduce((a, s) => a + (s.scores?.[k] || 70), 0) / recent.length)
    }))
  })()

  function handleLogout() { logout(); navigate('/') }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Welcome back, {user?.name?.split(' ')[0] || 'Candidate'} 👋</h1>
          <p className={styles.subtitle}>
            {totalSessions > 0
              ? `You've completed ${totalSessions} session${totalSessions !== 1 ? 's' : ''}. Keep going!`
              : "Start your first interview to track your progress."}
          </p>
        </div>
        <div className={styles.headerRight}>
          {totalSessions > 0 && (
            <div className={styles.streak}>
              <Flame size={18} style={{ color: 'var(--amber)' }} />
              <span>{user?.streak || 1}</span>
              <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>day streak</span>
            </div>
          )}
          <div className={styles.userChip}>
            <div className={styles.avatar}>{user?.name?.[0]?.toUpperCase() || '?'}</div>
            <div className={styles.userInfo}>
              <div className={styles.userName}>{user?.name}</div>
              <div className={styles.userRole}>{user?.role || 'Candidate'}</div>
            </div>
          </div>
          <button className={styles.logoutBtn} onClick={handleLogout}>
            <LogOut size={14} /> Sign out
          </button>
        </div>
      </div>

      <div className={styles.statsRow}>
        {[
          { label: 'Sessions Done', value: totalSessions || '—', icon: <Play size={16} />, color: 'var(--accent)' },
          { label: 'Avg. Score', value: avgScore || '—', icon: <TrendingUp size={16} />, color: 'var(--green)' },
          { label: 'Total Time', value: totalMinutes ? totalMinutes + 'm' : '—', icon: <Clock size={16} />, color: 'var(--amber)' },
          { label: 'Best Score', value: bestScore || '—', icon: <Award size={16} />, color: '#FF6B9D' },
        ].map(s => (
          <div key={s.label} className={styles.statCard}>
            <div className={styles.statIcon} style={{ color: s.color, background: s.color + '15', borderColor: s.color + '25' }}>
              {s.icon}
            </div>
            <div>
              <div className={styles.statValue}>{s.value}</div>
              <div className={styles.statLabel}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.grid}>
        <div className={styles.col}>
          <h2 className={styles.sectionTitle}>Start New Interview</h2>
          <div className={styles.interviewList}>
            {INTERVIEW_TYPES.map(t => (
              <div key={t.id} className={styles.interviewCard} onClick={() => navigate('/interview/' + t.id)}>
                <div className={styles.interviewIcon} style={{ background: t.color + '12', border: '1px solid ' + t.color + '25' }}>
                  <span style={{ fontSize: 20 }}>{t.icon}</span>
                </div>
                <div className={styles.interviewInfo}>
                  <div className={styles.interviewLabel} style={{ color: t.color }}>{t.label}</div>
                  <div className={styles.interviewDesc}>{t.description}</div>
                  <div className={styles.interviewMeta}>
                    <span>{t.questionCount} questions</span><span>·</span><span>{t.avgDuration}</span>
                  </div>
                </div>
                <ChevronRight size={16} style={{ color: 'var(--text-muted)', marginLeft: 'auto', flexShrink: 0 }} />
              </div>
            ))}
          </div>
        </div>

        <div className={styles.col}>
          <h2 className={styles.sectionTitle}>Skill Overview</h2>
          <div className={styles.radarCard}>
            {sessions.length === 0 ? (
              <div className={styles.emptyRadar}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>📊</div>
                <p style={{ fontSize: 13, color: 'var(--text-muted)', textAlign: 'center' }}>Complete your first session to see your skill breakdown</p>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={220}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="rgba(30,45,69,0.8)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text-dim)', fontSize: 12, fontFamily: 'var(--font-mono)' }} />
                  <Radar name="Score" dataKey="score" stroke="var(--accent)" fill="var(--accent)" fillOpacity={0.12} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            )}
          </div>

          <h2 className={styles.sectionTitle} style={{ marginTop: 28 }}>Recent Sessions</h2>
          <div className={styles.sessionList}>
            {sessions.length === 0 ? (
              <div className={styles.emptySessions}>
                <span style={{ fontSize: 28 }}>🎯</span>
                <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 6 }}>No sessions yet — start your first interview!</p>
              </div>
            ) : (
              sessions.slice(-5).reverse().map((s, i) => (
                <div key={i} className={styles.sessionCard} onClick={() => navigate('/results/live')}>
                  <div className={styles.sessionLeft}>
                    <div className={styles.sessionType} style={{ color: TYPE_COLORS[s.type] || 'var(--accent)' }}>{s.type}</div>
                    <div className={styles.sessionMeta}>{s.date} · {s.durationMinutes || 20} min · {s.questionsAnswered}Q</div>
                  </div>
                  <div className={styles.sessionScore}>
                    <span className={styles.sessionScoreVal}
                      style={{ color: s.overallScore >= 80 ? 'var(--green)' : s.overallScore >= 65 ? 'var(--accent)' : 'var(--amber)' }}>
                      {s.overallScore}
                    </span>
                  </div>
                  <ChevronRight size={14} style={{ color: 'var(--text-muted)' }} />
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
