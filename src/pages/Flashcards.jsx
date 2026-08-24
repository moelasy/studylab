import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'

export default function Flashcards() {
  const { slug } = useParams()
  const [subject, setSubject] = useState(null)
  const [cards, setCards] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [current, setCurrent] = useState(0)
  const [flipped, setFlipped] = useState(false)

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

      const { data, error: cardsErr } = await supabase
        .from('flashcards')
        .select('id, front_text, back_text')
        .eq('subject_id', subj.id)

      if (cardsErr) setError('حصل خطأ في تحميل البطاقات.')
      else setCards(data || [])
      setLoading(false)
    }
    load()
  }, [slug])

  function next() {
    setFlipped(false)
    setCurrent((c) => (c + 1) % cards.length)
  }

  function prev() {
    setFlipped(false)
    setCurrent((c) => (c - 1 + cards.length) % cards.length)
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

  if (cards.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20">
        <p className="text-paper-dim mb-4">لسه مفيش بطاقات مراجعة لمادة {subject?.name}.</p>
        <Link to="/subjects" style={{ color: 'var(--color-lamp)' }}>ارجع للمواد</Link>
      </div>
    )
  }

  const card = cards[current]

  return (
    <div className="max-w-xl mx-auto px-6 py-16">
      <div className="flex items-center justify-between mb-8 text-sm text-paper-dim">
        <span>{subject.name}</span>
        <span style={{ fontFamily: 'var(--font-data)' }}>
          {current + 1} / {cards.length}
        </span>
      </div>

      <button
        onClick={() => setFlipped((f) => !f)}
        className="w-full notebook-card rounded-lg p-10 min-h-[220px] flex items-center justify-center text-center focus-ring mb-6"
      >
        <p className="text-lg font-semibold leading-relaxed">
          {flipped ? card.back_text : card.front_text}
        </p>
      </button>

      <p className="text-center text-sm text-paper-dim mb-8">
        {flipped ? 'ده الإجابة — دوس تاني عشان ترجع للسؤال' : 'دوس على البطاقة عشان تشوف الإجابة'}
      </p>

      <div className="flex justify-between gap-4">
        <button
          onClick={prev}
          className="flex-1 py-2.5 rounded font-semibold border focus-ring"
          style={{ borderColor: 'var(--color-rule)' }}
        >
          اللي قبله
        </button>
        <button
          onClick={next}
          className="flex-1 py-2.5 rounded font-semibold focus-ring"
          style={{ backgroundColor: 'var(--color-lamp)', color: 'var(--color-ink)' }}
        >
          اللي بعده
        </button>
      </div>
    </div>
  )
}
