import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../contexts/AuthContext'

export default function Quiz() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()

  const [subject, setSubject] = useState(null)
  const [questions, setQuestions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState(null)
  const [answers, setAnswers] = useState([]) // { correct: bool }
  const [finished, setFinished] = useState(false)
  const [startedAt] = useState(Date.now())
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    async function load() {
      const { data: subj, error: subjErr } = await supabase
        .from('subjects')
        .select('id, name, slug')
        .eq('slug', slug)
        .single()

      if (subjErr || !subj) {
        setError('المادة دي مش موجودة.')
        setLoading(false)
        return
      }
      setSubject(subj)

      const { data: qs, error: qErr } = await supabase
        .from('questions')
        .select('id, question_text, choices, correct_index, explanation')
        .eq('subject_id', subj.id)

      if (qErr) {
        setError('حصل خطأ في تحميل الأسئلة.')
      } else {
        setQuestions(qs || [])
      }
      setLoading(false)
    }
    load()
  }, [slug])

  function handleSelect(index) {
    if (selected !== null) return // already answered this question
    setSelected(index)
    const q = questions[current]
    setAnswers((prev) => [...prev, { correct: index === q.correct_index }])
  }

  async function handleNext() {
    if (current + 1 < questions.length) {
      setCurrent((c) => c + 1)
      setSelected(null)
    } else {
      setFinished(true)
      await saveAttempt()
    }
  }

  async function saveAttempt() {
    if (!user || !subject) return
    setSaving(true)
    const score = answers.filter((a) => a.correct).length
    const durationSeconds = Math.round((Date.now() - startedAt) / 1000)
    await supabase.from('quiz_attempts').insert({
      user_id: user.id,
      subject_id: subject.id,
      score,
      total_questions: questions.length,
      duration_seconds: durationSeconds,
    })
    setSaving(false)
  }

  if (loading) {
    return <div className="max-w-2xl mx-auto px-6 py-20 text-paper-dim">جاري التحميل...</div>
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20">
        <p className="mb-4" style={{ color: '#e0685a' }}>{error}</p>
        <Link to="/subjects" style={{ color: 'var(--color-lamp)' }}>ارجع للمواد</Link>
      </div>
    )
  }

  if (questions.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20">
        <p className="text-paper-dim mb-4">لسه مفيش أسئلة لمادة {subject?.name}.</p>
        <Link to="/subjects" style={{ color: 'var(--color-lamp)' }}>ارجع للمواد</Link>
      </div>
    )
  }

  if (finished) {
    const score = answers.filter((a) => a.correct).length
    const pct = Math.round((score / questions.length) * 100)
    return (
      <div className="max-w-lg mx-auto px-6 py-20 text-center">
        <h1 className="text-2xl font-bold mb-2" style={{ fontFamily: 'var(--font-display)' }}>
          خلصت الاختبار!
        </h1>
        <p
          className="text-5xl font-bold my-6"
          style={{ fontFamily: 'var(--font-data)', color: 'var(--color-lamp)' }}
        >
          {score}/{questions.length}
        </p>
        <p className="text-paper-dim mb-8">نسبة الإجابات الصح: {pct}%</p>
        {saving && <p className="text-sm text-paper-dim mb-4">جاري حفظ النتيجة...</p>}
        <div className="flex gap-4 justify-center">
          <Link
            to="/subjects"
            className="px-5 py-2.5 rounded font-semibold focus-ring"
            style={{ backgroundColor: 'var(--color-lamp)', color: 'var(--color-ink)' }}
          >
            مادة تانية
          </Link>
          <Link
            to="/dashboard"
            className="px-5 py-2.5 rounded font-semibold border focus-ring"
            style={{ borderColor: 'var(--color-rule)' }}
          >
            لوحتي
          </Link>
        </div>
      </div>
    )
  }

  const q = questions[current]

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <div className="flex items-center justify-between mb-6 text-sm text-paper-dim">
        <span>{subject.name}</span>
        <span style={{ fontFamily: 'var(--font-data)' }}>
          {current + 1} / {questions.length}
        </span>
      </div>

      <div className="notebook-card rounded-lg p-6 mb-6">
        <p className="text-lg font-semibold leading-relaxed">{q.question_text}</p>
      </div>

      <div className="space-y-3 mb-6">
        {q.choices.map((choice, i) => {
          const isSelected = selected === i
          const isCorrect = i === q.correct_index
          let borderColor = 'var(--color-rule)'
          if (selected !== null) {
            if (isCorrect) borderColor = 'var(--color-sage)'
            else if (isSelected) borderColor = '#e0685a'
          }
          return (
            <button
              key={i}
              onClick={() => handleSelect(i)}
              disabled={selected !== null}
              className="w-full text-right px-4 py-3 rounded-lg border focus-ring transition"
              style={{
                borderColor,
                backgroundColor: 'var(--color-ink-card)',
                opacity: selected !== null && !isSelected && !isCorrect ? 0.6 : 1,
              }}
            >
              {choice}
            </button>
          )
        })}
      </div>

      {selected !== null && q.explanation && (
        <div className="notebook-card rounded-lg p-4 mb-6 text-sm text-paper-dim">
          {q.explanation}
        </div>
      )}

      {selected !== null && (
        <button
          onClick={handleNext}
          className="px-6 py-2.5 rounded font-semibold focus-ring"
          style={{ backgroundColor: 'var(--color-lamp)', color: 'var(--color-ink)' }}
        >
          {current + 1 < questions.length ? 'السؤال اللي بعده' : 'خلّص الاختبار'}
        </button>
      )}
    </div>
  )
}
