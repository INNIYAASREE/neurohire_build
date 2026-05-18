// Mock interview questions by category
export const QUESTION_BANKS = {
  behavioral: [
    { id: 'b1', question: "Tell me about a time you faced a significant challenge at work. How did you handle it?", tip: "Use the STAR method: Situation, Task, Action, Result.", tags: ['Leadership', 'Problem-solving'] },
    { id: 'b2', question: "Describe a situation where you had to work with a difficult team member. What was your approach?", tip: "Focus on empathy, communication, and constructive outcomes.", tags: ['Teamwork', 'Communication'] },
    { id: 'b3', question: "Tell me about a time you made a mistake. How did you handle the aftermath?", tip: "Show accountability and what you learned.", tags: ['Accountability', 'Growth'] },
    { id: 'b4', question: "Describe a project where you had to manage competing priorities under a tight deadline.", tip: "Demonstrate your prioritization and time management skills.", tags: ['Time Management', 'Decision-making'] },
    { id: 'b5', question: "Give an example of a time you showed initiative beyond your job description.", tip: "Highlight proactivity and impact beyond your role.", tags: ['Initiative', 'Leadership'] },
    { id: 'b6', question: "Tell me about a time you received critical feedback. How did you respond?", tip: "Show openness to feedback and the action you took.", tags: ['Growth Mindset', 'Communication'] },
  ],
  technical: [
    { id: 't1', question: "Explain the difference between synchronous and asynchronous programming. When would you use each?", tip: "Give concrete examples from real projects.", tags: ['Programming', 'Concepts'] },
    { id: 't2', question: "Walk me through how you would design a URL shortening service like bit.ly.", tip: "Cover system design: API, DB schema, hashing, scalability.", tags: ['System Design', 'Architecture'] },
    { id: 't3', question: "What is the difference between REST and GraphQL? Which would you choose and why?", tip: "Discuss tradeoffs — not just what each is.", tags: ['API Design', 'Web'] },
    { id: 't4', question: "Explain how you would debug a performance issue in a production web application.", tip: "Mention profiling tools, metrics, and a systematic approach.", tags: ['Debugging', 'Performance'] },
    { id: 't5', question: "Describe the concept of database indexing and when you would use it.", tip: "Cover B-tree indexes, trade-offs, query optimization.", tags: ['Databases', 'Performance'] },
    { id: 't6', question: "How would you implement authentication and authorization in a web application?", tip: "Cover JWT, OAuth, session management, security best practices.", tags: ['Security', 'Auth'] },
  ],
  hr: [
    { id: 'h1', question: "Tell me about yourself and your professional journey so far.", tip: "Keep it concise — present, past, future framework.", tags: ['Introduction', 'Story'] },
    { id: 'h2', question: "Where do you see yourself in 5 years?", tip: "Align your goals with the company's growth trajectory.", tags: ['Goals', 'Vision'] },
    { id: 'h3', question: "Why do you want to leave your current position?", tip: "Stay positive — focus on growth, not negatives.", tags: ['Motivation', 'Fit'] },
    { id: 'h4', question: "What are your greatest strengths and how do they benefit this role?", tip: "Give specific, role-relevant examples.", tags: ['Self-awareness', 'Fit'] },
    { id: 'h5', question: "What is your expected salary range?", tip: "Research market rates and give a data-backed range.", tags: ['Negotiation', 'Compensation'] },
    { id: 'h6', question: "Do you have any questions for us?", tip: "Prepare 3-4 thoughtful questions about culture, team, and growth.", tags: ['Curiosity', 'Preparation'] },
  ],
  leadership: [
    { id: 'l1', question: "Describe your leadership style. How does it adapt to different team dynamics?", tip: "Show self-awareness and situational leadership.", tags: ['Leadership', 'Adaptability'] },
    { id: 'l2', question: "Tell me about a time you had to influence stakeholders without direct authority.", tip: "Focus on persuasion, data, and building coalitions.", tags: ['Influence', 'Stakeholders'] },
    { id: 'l3', question: "How do you handle underperforming team members?", tip: "Balance empathy with accountability.", tags: ['Management', 'Performance'] },
    { id: 'l4', question: "Describe a time you drove a major change initiative. What was your approach?", tip: "Cover change management, communication, and measuring success.", tags: ['Change Management', 'Strategy'] },
  ]
}

// Mock AI feedback generator
export function generateAIFeedback(answer, question) {
  const wordCount = answer.trim().split(/\s+/).length
  
  const scores = {
    clarity: Math.min(95, 55 + Math.floor(wordCount / 3) + Math.floor(Math.random() * 20)),
    relevance: Math.min(95, 60 + Math.floor(Math.random() * 30)),
    structure: wordCount > 50 ? Math.min(95, 65 + Math.floor(Math.random() * 25)) : Math.max(30, 40 + Math.floor(Math.random() * 20)),
    confidence: Math.min(95, 58 + Math.floor(Math.random() * 30)),
    depth: Math.min(95, wordCount > 80 ? 70 + Math.floor(Math.random() * 25) : 45 + Math.floor(Math.random() * 25)),
  }

  const overall = Math.round(Object.values(scores).reduce((a, b) => a + b, 0) / Object.values(scores).length)

  const strengths = []
  const improvements = []

  if (scores.clarity >= 75) strengths.push('Clear and well-articulated response')
  if (scores.relevance >= 75) strengths.push('Directly addressed the question')
  if (scores.structure >= 70) strengths.push('Good use of structured storytelling')
  if (scores.depth >= 70) strengths.push('Provided sufficient depth and context')
  if (wordCount > 100) strengths.push('Comprehensive answer with good detail')

  if (scores.structure < 65) improvements.push('Use the STAR method (Situation, Task, Action, Result) for more structure')
  if (wordCount < 50) improvements.push('Expand your answer with specific examples and outcomes')
  if (scores.depth < 60) improvements.push('Add more specific metrics or quantifiable results')
  if (scores.confidence < 65) improvements.push('Use more assertive language — avoid "I think" or "maybe"')
  if (!answer.toLowerCase().includes('result') && !answer.toLowerCase().includes('outcome')) {
    improvements.push('Always conclude with the result or impact of your actions')
  }

  return {
    scores,
    overall,
    strengths: strengths.slice(0, 3),
    improvements: improvements.slice(0, 3),
    wordCount,
    timeToAnswer: Math.floor(Math.random() * 90) + 30,
  }
}

// Mock past sessions
export const PAST_SESSIONS = [
  {
    id: 'sess-001',
    type: 'behavioral',
    date: '2025-05-15',
    duration: '18 min',
    questionsAnswered: 5,
    overallScore: 82,
    improvement: '+7',
    scores: { clarity: 85, relevance: 88, structure: 78, confidence: 80, depth: 79 },
  },
  {
    id: 'sess-002',
    type: 'technical',
    date: '2025-05-12',
    duration: '24 min',
    questionsAnswered: 4,
    overallScore: 74,
    improvement: '+3',
    scores: { clarity: 72, relevance: 80, structure: 70, confidence: 68, depth: 80 },
  },
  {
    id: 'sess-003',
    type: 'hr',
    date: '2025-05-08',
    duration: '15 min',
    questionsAnswered: 6,
    overallScore: 88,
    improvement: '+12',
    scores: { clarity: 90, relevance: 92, structure: 85, confidence: 88, depth: 85 },
  },
]

export const INTERVIEW_TYPES = [
  {
    id: 'behavioral',
    label: 'Behavioral',
    description: 'STAR method, past experiences, soft skills',
    icon: '🧠',
    color: '#00D4FF',
    questionCount: 6,
    avgDuration: '20 min',
  },
  {
    id: 'technical',
    label: 'Technical',
    description: 'System design, coding concepts, problem-solving',
    icon: '⚙️',
    color: '#00FF88',
    questionCount: 6,
    avgDuration: '25 min',
  },
  {
    id: 'hr',
    label: 'HR Round',
    description: 'Culture fit, compensation, career goals',
    icon: '💼',
    color: '#FFB800',
    questionCount: 6,
    avgDuration: '15 min',
  },
  {
    id: 'leadership',
    label: 'Leadership',
    description: 'Management style, team dynamics, strategy',
    icon: '🎯',
    color: '#FF6B9D',
    questionCount: 4,
    avgDuration: '20 min',
  },
]
