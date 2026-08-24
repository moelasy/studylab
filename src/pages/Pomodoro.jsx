import { useEffect, useRef, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../contexts/AuthContext'

const FOCUS_MINUTES = 25
const BREAK_MINUTES = 5

export default function Pomodoro() {
  const { user } = useAuth()
  const [mode, setMode] = useState('focus') // focus | break
  const [secondsLeft, setSecondsLeft] = useState(FOCUS_MINUTES * 60)
  const [running, setRunning] = useState(false)
  const [saved, setSaved] = useState(false)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (!running) return
    intervalRef.current = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          handleSessionEnd()
          return 0
        }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(intervalRef.current)
  }, [running, mode])

  async function handleSessionEnd() {
    clearInterval(intervalRef.current)
    setRunning(false)

    if (mode === 'focus' && user) {
      await supabase.from('pomodoro_sessions').insert({
        user_id: user.id,
        duration_minutes: FOCUS_MINUTES,
      })
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    }

    if (mode === 'focus') {
      setMode('break')
      setSecondsLeft(BREAK_MINUTES * 60)
    } else {
      setMode('focus')
      setSecondsLeft(FOCUS_MINUTES * 60)
    }
  }

  function toggle() {
    setRunning((r) => !r)
  }

  function reset() {
    setRunning(false)
    setMode('focus')
    setSecondsLeft(FOCUS_MINUTES * 60)
  }

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const seconds = String(secondsLeft % 60).padStart(2, '0')

  return (
    <div className="max-w-md mx-auto px-6 py-20 text-center">
      <h1 className="text-2xl font-bold mb-2" style={{ fontFamily: 'var(--font-display)' }}>
        مؤقت المذاكرة
      </h1>
      <p className="text-paper-dim mb-10">
        {mode === 'focus' ? 'وقت التركيز — بلاش موبايل 📵' : 'خد راحة صغيرة ☕'}
      </p>

      <div
        className="notebook-card rounded-lg py-16 mb-8"
        style={{ borderInlineStartColor: mode === 'focus' ? 'var(--color-lamp)' : 'var(--color-sage)' }}
      >
        <p
          className="text-6xl font-bold"
          style={{ fontFamily: 'var(--font-data)', color: mode === 'focus' ? 'var(--color-lamp)' : 'var(--color-sage)' }}
        >
          {minutes}:{seconds}
        </p>
      </div>

      {saved && (
        <p className="text-sm mb-4" style={{ color: 'var(--color-sage)' }}>
          تم حفظ جلسة المذاكرة ✓
        </p>
      )}

      <div className="flex gap-4 justify-center">
        <button
          onClick={toggle}
          className="px-8 py-2.5 rounded font-semibold focus-ring"
          style={{ backgroundColor: 'var(--color-lamp)', color: 'var(--color-ink)' }}
        >
          {running ? 'إيقاف مؤقت' : 'ابدأ'}
        </button>
        <button
          onClick={reset}
          className="px-6 py-2.5 rounded font-semibold border focus-ring"
          style={{ borderColor: 'var(--color-rule)' }}
        >
          إعادة
        </button>
      </div>

      {!user && (
        <p className="text-xs text-paper-dim mt-8">
          سجّل دخول عشان جلسات المذاكرة تتحفظلك في لوحتك.
        </p>
      )}
    </div>
  )
}
