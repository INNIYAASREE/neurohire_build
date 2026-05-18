import { useNavigate, useParams } from 'react-router-dom'
import { Award, TrendingUp, RotateCcw, Home, ChevronDown, ChevronUp } from 'lucide-react'
import { useState } from 'react'
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts'
import styles from './Results.module.css'

export default function Results() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [expandedQ, setExpandedQ] = useState(null)

  // Load from sessionStorage (set by Interview page after finishing)
  const liveData = (() => {
    try { return JSON.parse(sessionStorage.getItem('neurohire_results') || 'null') } catch { return null }
  })()

  if (!liveData) {
    return (
      <div style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-muted)' }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>📋</div>
        <h2 style={{ color: 'var(--text)', marginBottom: 8 }}>No results found</h2>
        <p style={{ marginBottom: 24 }}>Complete an interview session to see your results here.</p>
        <button onClick={() => navigate('/dashboard')}
          style={{ background: 'var(--accent)', border: 'none', borderRadius: 8, color: '#000', padding: '10px 20px', fontWeight: 700, cursor: 'pointer' }}>
          Go to Dashboard
        </button>
      </div>
    )
  }

  const { results, type } = liveData
  const overallScore = Math.round(results.reduce((a, r) => a + r.feedback.overall, 0) / results.length)
  const avgScores = {}
  ;['clarity','relevance','structure','confidence','depth'].forEach(k => {
    avgScores[k] = Math.round(results.reduce((a, r) => a + (r.feedback.scores[k] || 70), 0) / results.length)
  })

  const radarData = Object.entries(avgScores).map(([k, v]) => ({ subject: k[0].toUpperCase() + k.slice(1), score: v }))
  const barData = Object.entries(avgScores).map(([k, v]) => ({ name: k[0].toUpperCase() + k.slice(1), score: v }))
  const scoreColor = (s) => s >= 80 ? '#00FF88' : s >= 65 ? '#00D4FF' : '#FFB800'
  const grade = overallScore >= 85 ? 'Excellent' : overallScore >= 70 ? 'Good' : 'Needs Work'

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <div className={styles.breadcrumb}>
            <span onClick={() => navigate('/dashboard')} style={{ cursor: 'pointer', color: 'var(--text-muted)' }}>Dashboard</span>
            <span style={{ color: 'var(--text-muted)' }}>/</span>
            <span>Results</span>
          </div>
          <h1 className={styles.title}>Session Results</h1>
          <p className={styles.subtitle}>
            {new Date().toLocaleDateString()} · {results.length} questions · {type} round
          </p>
        </div>
        <div className={styles.headerActions}>
          <button className={styles.secondaryBtn} onClick={() => navigate('/dashboard')}>
            <Home size={15} /> Dashboard
          </button>
          <button className={styles.primaryBtn} onClick={() => navigate('/interview/' + type)}>
            <RotateCcw size={15} /> Retry
          </button>
        </div>
      </div>

      <div className={styles.scoreHero}>
        <div className={styles.scoreMain}>
          <ScoreRing score={overallScore} size={120} />
          <div>
            <div className={styles.grade}>{grade}</div>
            <div className={styles.gradeLabel}>Overall Score</div>
            <div className={styles.improvement}>
              <TrendingUp size={14} />
              Saved to your profile
            </div>
          </div>
        </div>
        <div className={styles.heroStats}>
          {[
            { label: 'Questions', val: results.length },
            { label: 'Best Metric', val: Math.max(...Object.values(avgScores)) },
            { label: 'Weakest', val: Math.min(...Object.values(avgScores)) },
            { label: 'Grade', val: grade },
          ].map(s => (
            <div key={s.label} className={styles.heroStat}>
              <div className={styles.heroStatVal}>{s.val}</div>
              <div className={styles.heroStatLabel}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.grid}>
        <div className={styles.chartCard}>
          <h3 className={styles.cardTitle}>Skill Breakdown</h3>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(30,45,69,0.8)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text-dim)', fontSize: 11, fontFamily: 'var(--font-mono)' }} />
              <Radar dataKey="score" stroke="var(--accent)" fill="var(--accent)" fillOpacity={0.12} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className={styles.chartCard}>
          <h3 className={styles.cardTitle}>Score by Metric</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={barData} barSize={28}>
              <XAxis dataKey="name" tick={{ fill: 'var(--text-dim)', fontSize: 11, fontFamily: 'var(--font-mono)' }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 8, fontFamily: 'var(--font-mono)', fontSize: 12 }} labelStyle={{ color: 'var(--text)' }} itemStyle={{ color: 'var(--accent)' }} />
              <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                {barData.map((entry, i) => <Cell key={i} fill={scoreColor(entry.score)} fillOpacity={0.85} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className={styles.scoresCard}>
          <h3 className={styles.cardTitle}>Detailed Scores</h3>
          {Object.entries(avgScores).map(([key, val]) => (
            <div key={key} className={styles.scoreRow}>
              <span className={styles.scoreRowLabel}>{key[0].toUpperCase() + key.slice(1)}</span>
              <div className="progress-bar" style={{ flex: 1 }}>
                <div className="progress-fill" style={{ width: `${val}%`, background: scoreColor(val) }} />
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 600, color: scoreColor(val), width: 32, textAlign: 'right' }}>{val}</span>
            </div>
          ))}
        </div>

        <div className={styles.tipsCard}>
          <h3 className={styles.cardTitle}>What to Focus On</h3>
          {[
            { tip: 'Use the STAR method consistently in behavioral answers.', priority: 'high' },
            { tip: 'Quantify your results — numbers make answers memorable.', priority: 'high' },
            { tip: "Speak with confidence — avoid filler words like 'um' and 'basically'.", priority: 'medium' },
            { tip: "Practice your 2-minute 'tell me about yourself' story.", priority: 'medium' },
          ].map((t, i) => (
            <div key={i} className={styles.tipItem}>
              <div className={`tag ${t.priority === 'high' ? 'tag-amber' : 'tag-accent'}`} style={{ fontSize: 10 }}>
                {t.priority}
              </div>
              <span className={styles.tipText}>{t.tip}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.questionsSection}>
        <h3 className={styles.cardTitle}>Question Breakdown</h3>
        {results.map((r, i) => (
          <div key={i} className={styles.qItem}>
            <div className={styles.qHeader} onClick={() => setExpandedQ(expandedQ === i ? null : i)}>
              <span className={styles.qNum}>Q{i + 1}</span>
              <span className={styles.qText}>{r.question.question.slice(0, 80)}...</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: scoreColor(r.feedback.overall), marginLeft: 'auto', paddingRight: 8 }}>
                {r.feedback.overall}
              </span>
              {expandedQ === i
                ? <ChevronUp size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                : <ChevronDown size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
              }
            </div>
            {expandedQ === i && (
              <div className={styles.qExpanded}>
                <div className={styles.qAnswer}>
                  <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: 6 }}>YOUR ANSWER</div>
                  <p>{r.answer}</p>
                </div>
                <div className={styles.qScores}>
                  {Object.entries(r.feedback.scores).map(([k, v]) => (
                    <div key={k} className={styles.qScoreChip} style={{ borderColor: scoreColor(v) + '30', color: scoreColor(v) }}>
                      {k}: {v}
                    </div>
                  ))}
                </div>
                {r.feedback.strengths.length > 0 && (
                  <div style={{ marginTop: 10 }}>
                    <div style={{ fontSize: 11, color: 'var(--green)', fontWeight: 700, marginBottom: 4 }}>STRENGTHS</div>
                    {r.feedback.strengths.map((s, j) => <div key={j} style={{ fontSize: 13, color: 'var(--text-dim)', marginBottom: 2 }}>✓ {s}</div>)}
                  </div>
                )}
                {r.feedback.improvements.length > 0 && (
                  <div style={{ marginTop: 10 }}>
                    <div style={{ fontSize: 11, color: 'var(--amber)', fontWeight: 700, marginBottom: 4 }}>IMPROVE</div>
                    {r.feedback.improvements.map((s, j) => <div key={j} style={{ fontSize: 13, color: 'var(--text-dim)', marginBottom: 2 }}>⚡ {s}</div>)}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function ScoreRing({ score, size = 88 }) {
  const r = size / 2 - 8
  const circ = 2 * Math.PI * r
  const offset = circ - (score / 100) * circ
  const color = score >= 80 ? '#00FF88' : score >= 65 ? '#00D4FF' : '#FFB800'
  return (
    <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--border)" strokeWidth="7" />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth="7" strokeLinecap="round"
          strokeDasharray={circ} strokeDashoffset={offset}
          style={{ transform: 'rotate(-90deg)', transformOrigin: 'center', transition: 'stroke-dashoffset 1.2s cubic-bezier(.4,0,.2,1)' }}
        />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontSize: size * 0.22, fontWeight: 800, color }}>
        {score}
      </div>
    </div>
  )
}
