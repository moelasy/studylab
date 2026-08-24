import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'

export default function Subjects() {
  const [subjects, setSubjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    supabase
      .from('subjects')
      .select('id, name, slug')
      .order('name')
      .then(({ data, error }) => {
        if (error) setError('حصل خطأ في تحميل المواد.')
        else setSubjects(data || [])
        setLoading(false)
      })
  }, [])

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold mb-1" style={{ fontFamily: 'var(--font-display)' }}>
        المواد الدراسية
      </h1>
      <p className="text-paper-dim mb-8">اختار مادة وابدأ اختبار أو راجع بطاقات.</p>

      {loading && <p className="text-paper-dim">جاري التحميل...</p>}
      {error && <p style={{ color: '#e0685a' }}>{error}</p>}

      {!loading && subjects.length === 0 && !error && (
        <div className="notebook-card rounded-lg p-6 text-paper-dim text-sm">
          لسه مفيش مواد مضافة. أضف مواد من Supabase (جدول subjects) عشان تظهر هنا.
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-5">
        {subjects.map((s) => (
          <div key={s.id} className="notebook-card rounded-lg p-6">
            <h3 className="font-bold text-lg mb-3" style={{ fontFamily: 'var(--font-display)' }}>
              {s.name}
            </h3>
            <div className="flex gap-3 text-sm">
              <Link
                to={`/quiz/${s.slug}`}
                className="focus-ring rounded px-1"
                style={{ color: 'var(--color-lamp)' }}
              >
                اختبار
              </Link>
              <span className="text-paper-dim">•</span>
              <Link
                to={`/flashcards/${s.slug}`}
                className="focus-ring rounded px-1"
                style={{ color: 'var(--color-sage)' }}
              >
                بطاقات مراجعة
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
