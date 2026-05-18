import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Mic, MicOff, ChevronRight, RotateCcw, Lightbulb, X, Check, Send } from 'lucide-react'
import { QUESTION_BANKS, INTERVIEW_TYPES, generateAIFeedback } from '../data/mockData'
import { useAuth } from '../context/AuthContext'
import styles from './Interview.module.css'

export default function Interview() {
  const { type } = useParams()
  const navigate = useNavigate()
  const { user, updateUser } = useAuth()

  const questions = QUESTION_BANKS[type] || QUESTION_BANKS.behavioral
  const interviewType = INTERVIEW_TYPES.find(t => t.id === type) || INTERVIEW_TYPES[0]

  const [currentIdx, setCurrentIdx] = useState(0)
  const [answer, setAnswer] = useState('')
  const [isRecording, setIsRecording] = useState(false)
  const [showTip, setShowTip] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [feedback, setFeedback] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [allResults, setAllResults] = useState([])
  const [elapsed, setElapsed] = useState(0)
  const [speechError, setSpeechError] = useState('')
  const [browserSupported, setBrowserSupported] = useState(true)
  const timerRef = useRef(null)
  const sessionStartRef = useRef(Date.now())
  const recognitionRef = useRef(null)
  const interimRef = useRef('')
  const currentQ = questions[currentIdx]
  const progress = (currentIdx / questions.length) * 100

  useEffect(() => {
    timerRef.current = setInterval(() => setElapsed(e => e + 1), 1000)
    return () => clearInterval(timerRef.current)
  }, [currentIdx])

  // Stop recognition when question changes or component unmounts
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.onend = null
        recognitionRef.current.stop()
        recognitionRef.current = null
      }
    }
  }, [currentIdx])

  function formatTime(s) {
    const m = Math.floor(s / 60)
    return `${m}:${String(s % 60).padStart(2, '0')}`
  }

  async function handleSubmit() {
    if (!answer.trim()) return
    setIsAnalyzing(true)
    clearInterval(timerRef.current)
    await new Promise(r => setTimeout(r, 2000))
    const fb = generateAIFeedback(answer, currentQ.question)
    setFeedback(fb)
    setIsAnalyzing(false)
    setSubmitted(true)
    setAllResults(prev => [...prev, { question: currentQ, answer, feedback: fb }])
  }

  function handleNext() {
    if (currentIdx + 1 >= questions.length) {
      const results = [...allResults]
      // Save session to user profile
      const overallScore = Math.round(results.reduce((a, r) => a + r.feedback.overall, 0) / results.length)
      const avgScores = {}
      ;['clarity','relevance','structure','confidence','depth'].forEach(k => {
        avgScores[k] = Math.round(results.reduce((a, r) => a + (r.feedback.scores[k] || 70), 0) / results.length)
      })
      const durationMinutes = Math.round((Date.now() - sessionStartRef.current) / 60000) || questions.length * 4
      const newSession = {
        id: 'sess-' + Date.now(),
        type,
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
        durationMinutes,
        questionsAnswered: results.length,
        overallScore,
        scores: avgScores,
      }
      const updatedSessions = [...(user?.sessions || []), newSession]
      updateUser({ ...user, sessions: updatedSessions, streak: (user?.streak || 0) + 1 })

      // Store results for Results page
      sessionStorage.setItem('neurohire_results', JSON.stringify({ results, type }))
      navigate('/results/live')
      return
    }
    setCurrentIdx(i => i + 1)
    setAnswer('')
    setFeedback(null)
    setSubmitted(false)
    setShowTip(false)
    setElapsed(0)
  }

  function toggleRecording() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) {
      setBrowserSupported(false)
      setSpeechError('Speech recognition is not supported in this browser. Please use Chrome or Edge, or type your answer.')
      return
    }

    if (isRecording) {
      // Stop recording
      if (recognitionRef.current) {
        recognitionRef.current.stop()
        recognitionRef.current = null
      }
      setIsRecording(false)
      return
    }

    // Start recording
    setSpeechError('')
    const recognition = new SpeechRecognition()
    recognition.continuous = true
    recognition.interimResults = true
    recognition.lang = 'en-US'
    recognition.maxAlternatives = 1
    recognitionRef.current = recognition

    const baseAnswer = answer

    recognition.onstart = () => {
      setIsRecording(true)
      interimRef.current = ''
    }

    recognition.onresult = (event) => {
      let interim = ''
      let final = ''
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript
        if (event.results[i].isFinal) {
          final += transcript + ' '
        } else {
          interim += transcript
        }
      }
      if (final) {
        interimRef.current = interimRef.current + final
      }
      // Show base + confirmed finals + current interim
      const combined = (baseAnswer ? baseAnswer + ' ' : '') + interimRef.current + interim
      setAnswer(combined.trim())
    }

    recognition.onerror = (event) => {
      if (event.error === 'not-allowed') {
        setSpeechError('Microphone access denied. Please allow microphone permission in your browser and try again.')
      } else if (event.error === 'no-speech') {
        setSpeechError('No speech detected. Please speak clearly and try again.')
      } else if (event.error === 'network') {
        setSpeechError('Network error. Speech recognition requires an internet connection.')
      } else {
        setSpeechError('Microphone error: ' + event.error + '. Please type your answer instead.')
      }
      setIsRecording(false)
      recognitionRef.current = null
    }

    recognition.onend = () => {
      // Auto-restart if still supposed to be recording (continuous mode sometimes stops)
      if (recognitionRef.current) {
        try { recognition.start() } catch(e) { /* already started */ }
      } else {
        setIsRecording(false)
      }
    }

    try {
      recognition.start()
    } catch(e) {
      setSpeechError('Could not start microphone. Please try again.')
    }
  }

  const scoreColor = (s) => s >= 80 ? 'var(--green)' : s >= 65 ? 'var(--accent)' : 'var(--amber)'

  return (
    <div className={styles.page}>
      <div className={styles.topBar}>
        <div className={styles.topLeft}>
          <div className={styles.typeBadge} style={{ color: interviewType.color, borderColor: interviewType.color + '30', background: interviewType.color + '10' }}>
            {interviewType.icon} {interviewType.label}
          </div>
          <span className={styles.topProgress}>{currentIdx + 1} / {questions.length}</span>
        </div>
        <div className={styles.progressTrack}>
          <div className={styles.progressFill} style={{ width: `${progress}%`, background: interviewType.color }} />
        </div>
        <div className={styles.topRight}>
          <span className={styles.timer}>{formatTime(elapsed)}</span>
          <button className={styles.exitBtn} onClick={() => navigate('/dashboard')}>
            <X size={16} /> Exit
          </button>
        </div>
      </div>

      <div className={styles.body}>
        <div className={styles.questionPanel}>
          <div className={styles.questionMeta}>
            <span className="tag tag-accent">Question {currentIdx + 1}</span>
            {currentQ.tags.map(t => <span key={t} className="tag tag-muted">{t}</span>)}
          </div>

          <h2 className={styles.questionText}>{currentQ.question}</h2>

          <button className={styles.tipBtn} onClick={() => setShowTip(s => !s)}>
            <Lightbulb size={14} style={{ color: 'var(--amber)' }} />
            {showTip ? 'Hide tip' : 'Show tip'}
          </button>

          {showTip && (
            <div className={styles.tip}>
              <Lightbulb size={14} style={{ color: 'var(--amber)', flexShrink: 0 }} />
              <span>{currentQ.tip}</span>
            </div>
          )}

          {!submitted && (
  <>
    <div className={styles.recordSection}>
      <button
        className={`${styles.micBtn} ${isRecording ? styles.micActive : ''}`}
        onClick={toggleRecording}
      >
        {isRecording ? (
          <><div className={styles.micRing} /><MicOff size={22} /></>
        ) : (
          <Mic size={22} />
        )}
      </button>

      {isRecording && (
        <div className={styles.waveContainer}>
          <div className={styles.recordingLabel}>🔴 Listening — speak now...</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 3, height: 28 }}>
            {[...Array(9)].map((_, i) => (
              <div key={i} className="wave-bar" style={{ animationDelay: `${i * 0.09}s` }} />
            ))}
          </div>
        </div>
      )}

      {!isRecording && <span className={styles.orLabel}>or type your answer below</span>}
    </div>

    {speechError && (
      <div style={{ background: 'rgba(255,71,87,0.08)', border: '1px solid rgba(255,71,87,0.25)', borderRadius: 8, padding: '10px 14px', fontSize: 12, color: '#FCA5A5', lineHeight: 1.6, marginTop: 10 }}>
        ⚠️ {speechError}
      </div>
    )}

    {!browserSupported && (
      <div style={{ background: 'rgba(255,184,0,0.07)', border: '1px solid rgba(255,184,0,0.2)', borderRadius: 8, padding: '10px 14px', fontSize: 12, color: '#FCD34D', lineHeight: 1.6, marginTop: 10 }}>
        💡 Tip: Speech recognition works best in Google Chrome or Microsoft Edge.
      </div>
    )}
  </>
)}
          
        </div>

        <div className={styles.answerPanel}>
          {!submitted ? (
            <>
              <div className={styles.answerHeader}>
                <span className={styles.answerLabel}>Your Answer</span>
                <span className={styles.wordCount}>{answer.trim() ? answer.trim().split(/\s+/).length : 0} words</span>
              </div>
              <textarea
                className={styles.textarea}
                placeholder="Start speaking or type your answer here. Be specific — use real examples with measurable outcomes..."
                value={answer}
                onChange={e => setAnswer(e.target.value)}
                rows={10}
              />
              <div className={styles.answerActions}>
                <button className={styles.clearBtn} onClick={() => setAnswer('')}>
                  <RotateCcw size={14} /> Clear
                </button>
                <button
                  className={styles.submitBtn}
                  onClick={handleSubmit}
                  disabled={!answer.trim() || isAnalyzing}
                >
                  {isAnalyzing ? (
                    <><div className={styles.spinner} /> Analyzing...</>
                  ) : (
                    <><Send size={15} /> Submit Answer</>
                  )}
                </button>
              </div>
            </>
          ) : (
            <div className={styles.feedbackPanel}>
              <div className={styles.overallScore}>
                <ScoreRing score={feedback.overall} />
                <div>
                  <div className={styles.overallLabel}>Overall Score</div>
                  <div className={styles.overallSub}>{feedback.wordCount} words · {formatTime(feedback.timeToAnswer)}</div>
                </div>
              </div>

              <div className={styles.scoreGrid}>
                {Object.entries(feedback.scores).map(([key, val]) => (
                  <div key={key} className={styles.scoreItem}>
                    <div className={styles.scoreItemTop}>
                      <span className={styles.scoreItemLabel}>{key}</span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: scoreColor(val) }}>{val}</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${val}%`, background: scoreColor(val) }} />
                    </div>
                  </div>
                ))}
              </div>

              {feedback.strengths.length > 0 && (
                <div className={styles.feedbackSection}>
                  <div className={styles.feedbackSectionTitle} style={{ color: 'var(--green)' }}>
                    <Check size={14} /> Strengths
                  </div>
                  {feedback.strengths.map((s, i) => (
                    <div key={i} className={styles.feedbackItem} style={{ borderColor: 'rgba(0,255,136,0.15)' }}>
                      <div className={styles.feedbackDot} style={{ background: 'var(--green)' }} />
                      {s}
                    </div>
                  ))}
                </div>
              )}

              {feedback.improvements.length > 0 && (
                <div className={styles.feedbackSection}>
                  <div className={styles.feedbackSectionTitle} style={{ color: 'var(--amber)' }}>
                    <Lightbulb size={14} /> Improve
                  </div>
                  {feedback.improvements.map((s, i) => (
                    <div key={i} className={styles.feedbackItem} style={{ borderColor: 'rgba(255,184,0,0.15)' }}>
                      <div className={styles.feedbackDot} style={{ background: 'var(--amber)' }} />
                      {s}
                    </div>
                  ))}
                </div>
              )}

              <button className={styles.nextBtn} onClick={handleNext}>
                {currentIdx + 1 >= questions.length ? 'View Full Results' : 'Next Question'}
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function ScoreRing({ score }) {
  const r = 38
  const circ = 2 * Math.PI * r
  const offset = circ - (score / 100) * circ
  const color = score >= 80 ? '#00FF88' : score >= 65 ? '#00D4FF' : '#FFB800'
  return (
    <div style={{ position: 'relative', width: 88, height: 88, flexShrink: 0 }}>
      <svg width="88" height="88" viewBox="0 0 88 88">
        <circle cx="44" cy="44" r={r} fill="none" stroke="var(--border)" strokeWidth="6" />
        <circle cx="44" cy="44" r={r} fill="none" stroke={color} strokeWidth="6" strokeLinecap="round"
          strokeDasharray={circ} strokeDashoffset={offset}
          style={{ transform: 'rotate(-90deg)', transformOrigin: 'center', transition: 'stroke-dashoffset 1.2s cubic-bezier(.4,0,.2,1)' }}
        />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, color }}>
        {score}
      </div>
    </div>
  )
}
