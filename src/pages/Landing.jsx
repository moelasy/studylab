import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <div>
      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-24">
        <div className="flex items-baseline gap-3 mb-6">
          <span
            className="text-xs px-2 py-1 rounded"
            style={{ backgroundColor: 'var(--color-ink-card)', color: 'var(--color-sage)', fontFamily: 'var(--font-data)' }}
          >
            الساعة ٢ الفجر
          </span>
          <span className="text-sm text-paper-dim">لسه فاضل امتحان</span>
        </div>
        <h1
          className="text-4xl md:text-5xl font-extrabold leading-tight mb-6 max-w-2xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          مذاكرة العلوم، من غير ما تحس إنك بتذاكر لوحدك
        </h1>
        <p className="text-lg text-paper-dim max-w-xl mb-10 leading-relaxed">
          بنك أسئلة، بطاقات مراجعة، ومؤقت بومودورو — كله في مكان واحد،
          مبني خصيصًا لطلاب الكليات العلمية.
        </p>
        <div className="flex gap-4">
          <Link
            to="/signup"
            className="px-6 py-3 rounded font-semibold focus-ring"
            style={{ backgroundColor: 'var(--color-lamp)', color: 'var(--color-ink)' }}
          >
            ابدأ المذاكرة الآن
          </Link>
          <Link
            to="/login"
            className="px-6 py-3 rounded font-semibold border focus-ring"
            style={{ borderColor: 'var(--color-rule)' }}
          >
            عندي حساب
          </Link>
        </div>
      </section>

      {/* Features — notebook cards */}
      <section className="max-w-5xl mx-auto px-6 pb-24 grid md:grid-cols-3 gap-5">
        {[
          {
            title: 'بنك أسئلة',
            desc: 'اختبر نفسك بأسئلة اختيار من متعدد لكل مادة، مع شرح لكل إجابة.',
          },
          {
            title: 'بطاقات مراجعة',
            desc: 'راجع المصطلحات والتعريفات بسرعة قبل الامتحان.',
          },
          {
            title: 'مؤقت بومودورو',
            desc: 'نظّم وقت مذاكرتك واتتبع كام ساعة ذاكرت فعليًا.',
          },
        ].map((f) => (
          <div key={f.title} className="notebook-card rounded-lg p-6">
            <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'var(--font-display)' }}>
              {f.title}
            </h3>
            <p className="text-sm text-paper-dim leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
