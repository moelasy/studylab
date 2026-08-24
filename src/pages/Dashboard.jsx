import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../contexts/AuthContext'

export default function Dashboard() {
  const { user, profile } = useAuth()
  const [stats, setStats] = useState({ studyMinutes: 0, questionsAnswered: 0, correctPct: null })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return
    async function load() {
      const [{ data: sessions }, { data: attempts }] = await Promise.all([
        supabase.from('pomodoro_sessions').select('duration_minutes').eq('user_id', user.id),
        supabase.from('quiz_attempts').select('score, total_questions').eq('user_id', user.id),
      ])

      const studyMinutes = (sessions || []).reduce((sum, s) => sum + s.duration_minutes, 0)
      const questionsAnswered = (attempts || []).reduce((sum, a) => sum + a.total_questions, 0)
      const totalCorrect = (attempts || []).reduce((sum, a) => sum + a.score, 0)
      const correctPct = questionsAnswered > 0 ? Math.round((totalCorrect / questionsAnswered) * 100) : null

      setStats({ studyMinutes, questionsAnswered, correctPct })
      setLoading(false)
    }
    load()
  }, [user])

  const statCards = [
    { label: 'وقت المذاكرة', value: loading ? '—' : Math.round(stats.studyMinutes / 60 * 10) / 10, unit: 'ساعة' },
    { label: 'أسئلة اتحلت', value: loading ? '—' : stats.questionsAnswered, unit: 'سؤال' },
    { label: 'نسبة الإجابات الصح', value: loading ? '—' : (stats.correctPct === null ? '—' : stats.correctPct), unit: stats.correctPct === null ? '' : '%' },
  ]

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold mb-1" style={{ fontFamily: 'var(--font-display)' }}>
        أهلاً {profile?.full_name || ''} 👋
      </h1>
      <p className="text-paper-dim mb-10">كده كده تقدمك لحد دلوقتي.</p>

      <div className="grid md:grid-cols-3 gap-5 mb-10">
        {statCards.map((s) => (
          <div key={s.label} className="notebook-card rounded-lg p-6">
            <p
              className="text-3xl font-bold mb-1"
              style={{ fontFamily: 'var(--font-data)', color: 'var(--color-lamp)' }}
            >
              {s.value} <span className="text-base font-normal text-paper-dim">{s.unit}</span>
            </p>
            <p className="text-sm text-paper-dim">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        <Link to="/subjects" className="notebook-card rounded-lg p-6 hover:opacity-90 focus-ring transition">
          <h3 className="font-bold mb-1" style={{ fontFamily: 'var(--font-display)' }}>اختبر نفسك</h3>
          <p className="text-sm text-paper-dim">ابدأ اختبار في أي مادة</p>
        </Link>
        <Link to="/subjects" className="notebook-card rounded-lg p-6 hover:opacity-90 focus-ring transition">
          <h3 className="font-bold mb-1" style={{ fontFamily: 'var(--font-display)' }}>راجع بطاقات</h3>
          <p className="text-sm text-paper-dim">مراجعة سريعة بالفلاش كاردز</p>
        </Link>
        <Link to="/pomodoro" className="notebook-card rounded-lg p-6 hover:opacity-90 focus-ring transition">
          <h3 className="font-bold mb-1" style={{ fontFamily: 'var(--font-display)' }}>ابدأ مذاكرة</h3>
          <p className="text-sm text-paper-dim">مؤقت بومودورو ٢٥ دقيقة</p>
        </Link>
      </div>
    </div>
  )
}
