import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Play, ChevronDown, ChevronUp, BookOpen } from 'lucide-react'
import { QUESTION_BANKS, INTERVIEW_TYPES } from '../data/mockData'
import styles from './Practice.module.css'

export default function Practice() {
  const navigate = useNavigate()
  const [activeType, setActiveType] = useState('behavioral')
  const [search, setSearch] = useState('')
  const [expandedId, setExpandedId] = useState(null)

  const questions = QUESTION_BANKS[activeType] || []
  const filtered = questions.filter(q =>
    q.question.toLowerCase().includes(search.toLowerCase()) ||
    q.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
  )

  const typeInfo = INTERVIEW_TYPES.find(t => t.id === activeType)

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Question Bank</h1>
          <p className={styles.subtitle}>Browse and practice individual questions</p>
        </div>
        <button className={styles.startBtn} onClick={() => navigate(`/interview/${activeType}`)}>
          <Play size={15} /> Start Full Session
        </button>
      </div>

      {/* Category tabs */}
      <div className={styles.tabs}>
        {INTERVIEW_TYPES.map(t => (
          <button
            key={t.id}
            className={`${styles.tab} ${activeType === t.id ? styles.tabActive : ''}`}
            style={activeType === t.id ? { color: t.color, borderColor: t.color, background: `${t.color}10` } : {}}
            onClick={() => { setActiveType(t.id); setExpandedId(null); }}
          >
            <span>{t.icon}</span>
            {t.label}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className={styles.searchRow}>
        <div className={styles.searchBox}>
          <Search size={15} style={{ color: 'var(--text-muted)' }} />
          <input
            className={styles.searchInput}
            placeholder="Search questions or tags..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className={styles.count}>{filtered.length} questions</div>
      </div>

      {/* Questions */}
      <div className={styles.questionList}>
        {filtered.map((q, i) => (
          <div key={q.id} className={styles.qCard}>
            <div className={styles.qHeader} onClick={() => setExpandedId(expandedId === q.id ? null : q.id)}>
              <div className={styles.qIndex} style={{ color: typeInfo?.color, background: `${typeInfo?.color}10` }}>
                {String(i + 1).padStart(2, '0')}
              </div>
              <div className={styles.qContent}>
                <p className={styles.qText}>{q.question}</p>
                <div className={styles.qTags}>
                  {q.tags.map(t => (
                    <span key={t} className="tag tag-muted">{t}</span>
                  ))}
                </div>
              </div>
              {expandedId === q.id
                ? <ChevronUp size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                : <ChevronDown size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
              }
            </div>

            {expandedId === q.id && (
              <div className={styles.qExpanded}>
                <div className={styles.tipBox}>
                  <BookOpen size={14} style={{ color: 'var(--amber)', flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--amber)', fontWeight: 700, marginBottom: 4 }}>COACHING TIP</div>
                    <p style={{ fontSize: 13, color: 'var(--text-dim)', lineHeight: 1.6 }}>{q.tip}</p>
                  </div>
                </div>
                <button className={styles.practiceBtn} onClick={() => navigate(`/interview/${activeType}`)}>
                  <Play size={13} /> Practice this type
                </button>
              </div>
            )}
          </div>
        ))}

        {filtered.length === 0 && (
          <div className={styles.empty}>
            <Search size={32} style={{ color: 'var(--text-muted)' }} />
            <p>No questions match your search.</p>
          </div>
        )}
      </div>
    </div>
  )
}
