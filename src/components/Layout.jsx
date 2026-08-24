import { Link, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Layout() {
  const { user, profile, signOut } = useAuth()
  const navigate = useNavigate()

  async function handleSignOut() {
    await signOut()
    navigate('/')
  }

  return (
    <div className="min-h-screen flex flex-col bg-ink text-paper" style={{ fontFamily: 'var(--font-body)' }}>
      <header className="border-b" style={{ borderColor: 'var(--color-rule)' }}>
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            to="/"
            className="text-xl font-bold tracking-tight focus-ring rounded"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--color-lamp)' }}
          >
            StudyLab
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            {user ? (
              <>
                <Link to="/dashboard" className="hover:opacity-80 focus-ring rounded px-1">
                  لوحتي
                </Link>
                <Link to="/subjects" className="hover:opacity-80 focus-ring rounded px-1">
                  المواد
                </Link>
                <Link to="/pomodoro" className="hover:opacity-80 focus-ring rounded px-1">
                  مؤقت
                </Link>
                <span className="text-paper-dim hidden md:inline">
                  {profile?.full_name || user.email}
                </span>
                <button
                  onClick={handleSignOut}
                  className="hover:opacity-80 focus-ring rounded px-1"
                >
                  خروج
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:opacity-80 focus-ring rounded px-1">
                  دخول
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-1.5 rounded font-medium focus-ring"
                  style={{ backgroundColor: 'var(--color-lamp)', color: 'var(--color-ink)' }}
                >
                  ابدأ مجانًا
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t py-6 text-center text-sm text-paper-dim" style={{ borderColor: 'var(--color-rule)' }}>
        StudyLab — منصة مذاكرة لطلاب الكليات العلمية
      </footer>
    </div>
  )
}
