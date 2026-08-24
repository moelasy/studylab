import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Signup() {
  const { signUp, signInWithGoogle } = useAuth()
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (password.length < 6) {
      setError('كلمة السر لازم تكون ٦ حروف/أرقام على الأقل.')
      return
    }
    setLoading(true)
    const { error } = await signUp({ email, password, fullName })
    setLoading(false)
    if (error) {
      setError('حصل خطأ، جرب إيميل تاني أو تأكد إن الإيميل ده مسجل قبل كده.')
      return
    }
    navigate('/dashboard')
  }

  return (
    <div className="max-w-sm mx-auto px-6 py-20">
      <h1 className="text-2xl font-bold mb-8" style={{ fontFamily: 'var(--font-display)' }}>
        حساب جديد
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm text-paper-dim mb-1">الاسم</label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded px-3 py-2 bg-transparent border focus-ring"
            style={{ borderColor: 'var(--color-rule)' }}
          />
        </div>
        <div>
          <label className="block text-sm text-paper-dim mb-1">الإيميل</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded px-3 py-2 bg-transparent border focus-ring"
            style={{ borderColor: 'var(--color-rule)' }}
          />
        </div>
        <div>
          <label className="block text-sm text-paper-dim mb-1">كلمة السر</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded px-3 py-2 bg-transparent border focus-ring"
            style={{ borderColor: 'var(--color-rule)' }}
          />
        </div>

        {error && <p className="text-sm" style={{ color: '#e0685a' }}>{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 rounded font-semibold focus-ring disabled:opacity-50"
          style={{ backgroundColor: 'var(--color-lamp)', color: 'var(--color-ink)' }}
        >
          {loading ? 'جاري الإنشاء...' : 'إنشاء الحساب'}
        </button>
      </form>

      <button
        onClick={signInWithGoogle}
        className="w-full mt-3 py-2.5 rounded font-semibold border focus-ring"
        style={{ borderColor: 'var(--color-rule)' }}
      >
        التسجيل بحساب جوجل
      </button>

      <p className="text-sm text-paper-dim mt-6 text-center">
        عندك حساب؟{' '}
        <Link to="/login" style={{ color: 'var(--color-lamp)' }}>
          سجّل دخول
        </Link>
      </p>
    </div>
  )
}
