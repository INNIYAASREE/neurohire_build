import { useNavigate } from 'react-router-dom'
import { ArrowRight, Zap, Shield, BarChart3, Mic, Star, CheckCircle } from 'lucide-react'
import styles from './Landing.module.css'

const FEATURES = [
  { icon: <Mic size={20} />, title: 'AI-Powered Questions', desc: 'Adaptive questions tailored to your role and experience level.' },
  { icon: <BarChart3 size={20} />, title: 'Real-Time Scoring', desc: 'Instant feedback on clarity, structure, relevance and depth.' },
  { icon: <Shield size={20} />, title: 'Expert Frameworks', desc: 'Coached on STAR, SOAR, and industry-proven techniques.' },
  { icon: <Zap size={20} />, title: 'Progress Tracking', desc: 'Track improvement across sessions and identify weak spots.' },
]

const TESTIMONIALS = [
  { name: 'Arjun M.', role: 'Software Engineer @ Google', text: 'Landed my dream job after 3 weeks of NeuroHire sessions. The feedback is incredibly precise.', score: 94 },
  { name: 'Priya S.', role: 'Product Manager @ Flipkart', text: 'The behavioral coaching alone was worth it. I went from fumbling to nailing every STAR answer.', score: 89 },
  { name: 'Rahul K.', role: 'Data Scientist @ Microsoft', text: 'Nothing comes close to this level of AI-driven interview prep. Game changer.', score: 91 },
]

export default function Landing() {
  const navigate = useNavigate()
  return (
    <div className={styles.page}>
      {/* BG grid */}
      <div className={styles.bgGrid} />
      <div className={styles.bgBlur1} />
      <div className={styles.bgBlur2} />

      {/* Navbar */}
      <nav className={styles.nav}>
        <div className={styles.navLogo}>
          <div className={styles.navLogoIcon}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" stroke="#00D4FF" strokeWidth="1.5"/>
              <circle cx="12" cy="12" r="3" fill="#00D4FF"/>
              <line x1="12" y1="3" x2="12" y2="7" stroke="#00D4FF" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="12" y1="17" x2="12" y2="21" stroke="#00D4FF" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="3" y1="12" x2="7" y2="12" stroke="#00D4FF" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="17" y1="12" x2="21" y2="12" stroke="#00D4FF" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <span>NeuroHire AI</span>
        </div>
        <div className={styles.navLinks}>
          <a href="#features">Features</a>
          <a href="#testimonials">Reviews</a>
          <a href="/login" onClick={e => { e.preventDefault(); navigate('/login') }} style={{ color: 'var(--text-dim)' }}>Sign in</a>
        </div>
        <button className={styles.navCta} onClick={() => navigate('/register')}>
          Get Started <ArrowRight size={15} />
        </button>
      </nav>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBadge}>
          <div className={styles.heroBadgeDot} />
          <span>AI Mock Interviewer — Live Now</span>
        </div>

        <h1 className={styles.heroTitle}>
          Ace every interview<br />
          <span className={styles.heroAccent}>with AI coaching</span>
        </h1>

        <p className={styles.heroSub}>
          Practice with an intelligent AI that gives you real-time feedback on your answers.
          Master behavioral, technical, HR, and leadership rounds.
        </p>

        <div className={styles.heroCtas}>
          <button className={styles.ctaPrimary} onClick={() => navigate('/register')}>
            Start Practicing Free
            <ArrowRight size={18} />
          </button>
          <button className={styles.ctaSecondary} onClick={() => navigate('/practice')}>
            Browse Questions
          </button>
        </div>

        <div className={styles.heroStats}>
          {[['10,000+', 'Interviews practiced'], ['92%', 'Success rate'], ['4.9★', 'User rating']].map(([val, label]) => (
            <div key={label} className={styles.heroStat}>
              <span className={styles.heroStatVal}>{val}</span>
              <span className={styles.heroStatLabel}>{label}</span>
            </div>
          ))}
        </div>

        {/* Mock interview UI preview */}
        <div className={styles.heroPreview}>
          <div className={styles.previewHeader}>
            <div className={styles.previewDots}>
              <span style={{ background: '#FF5F57' }} />
              <span style={{ background: '#FFBD2E' }} />
              <span style={{ background: '#28CA40' }} />
            </div>
            <span className={styles.previewTitle}>NeuroHire — Live Session</span>
            <span className={styles.previewBadge}>● REC</span>
          </div>
          <div className={styles.previewBody}>
            <div className={styles.previewQuestion}>
              <div className={styles.previewQBadge}>Question 2 of 5</div>
              <p>"Tell me about a time you led a cross-functional team through a difficult product launch."</p>
            </div>
            <div className={styles.previewRecording}>
              <div className={styles.previewMic}>
                <Mic size={16} />
              </div>
              <div className={styles.previewWave}>
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="wave-bar" style={{ animationDelay: `${i * 0.08}s` }} />
                ))}
              </div>
              <span className={styles.previewTimer}>0:32</span>
            </div>
            <div className={styles.previewScores}>
              {[['Clarity', 88], ['Structure', 76], ['Depth', 82]].map(([label, val]) => (
                <div key={label} className={styles.previewScore}>
                  <span>{label}</span>
                  <div className="progress-bar" style={{ flex: 1 }}>
                    <div className="progress-fill" style={{ width: `${val}%`, background: val >= 80 ? 'var(--green)' : 'var(--accent)' }} />
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--accent)' }}>{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className={styles.features} id="features">
        <div className={styles.sectionTag}>CAPABILITIES</div>
        <h2 className={styles.sectionTitle}>Everything you need to interview confidently</h2>
        <div className={styles.featureGrid}>
          {FEATURES.map((f) => (
            <div key={f.title} className={styles.featureCard}>
              <div className={styles.featureIcon}>{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className={styles.testimonials} id="testimonials">
        <div className={styles.sectionTag}>REVIEWS</div>
        <h2 className={styles.sectionTitle}>Candidates who landed their dream job</h2>
        <div className={styles.testimonialGrid}>
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className={styles.testimonialCard}>
              <div className={styles.testimonialTop}>
                <div className={styles.testimonialAvatar}>{t.name[0]}</div>
                <div>
                  <div className={styles.testimonialName}>{t.name}</div>
                  <div className={styles.testimonialRole}>{t.role}</div>
                </div>
                <div className={styles.testimonialScore}>{t.score}</div>
              </div>
              <p className={styles.testimonialText}>"{t.text}"</p>
              <div style={{ display: 'flex', gap: 2, marginTop: 12 }}>
                {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="#FFB800" color="#FFB800" />)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <h2 className={styles.ctaTitle}>Ready to ace your next interview?</h2>
        <p className={styles.ctaSub}>Join thousands of candidates who practice smarter with AI.</p>
        <button className={styles.ctaPrimary} onClick={() => navigate('/register')}>
          Start Your Free Session <ArrowRight size={18} />
        </button>
        <div className={styles.ctaChecks}>
          {['No credit card required', 'Free forever plan', '5-minute setup'].map(item => (
            <span key={item} className={styles.ctaCheck}>
              <CheckCircle size={14} style={{ color: 'var(--green)' }} /> {item}
            </span>
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>NeuroHire AI</span>
        <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>© 2025 — Built with React + Vite</span>
      </footer>
    </div>
  )
}
