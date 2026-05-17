import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([key, val]) => `${encodeURIComponent(key)}=${encodeURIComponent(val)}`)
    .join('&')
}

function ContactForm() {
  const [fields, setFields] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setFields({ ...fields, [e.target.name]: e.target.value })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError(false)
    try {
      const response = await fetch('/contact-form.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'contact', ...fields }),
      })
      if (!response.ok) throw new Error('Submission failed')
      setSubmitted(true)
    } catch {
      setError(true)
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="text-center py-10">
        <div className="text-4xl mb-4">✉️</div>
        <h3 className="text-xl font-semibold text-slate-800 mb-2">Message received — thank you!</h3>
        <p className="text-slate-500">We'll get back to you as soon as we can.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <input type="hidden" name="form-name" value="contact" />
      <p className="hidden">
        <label>
          Don't fill this out: <input name="bot-field" />
        </label>
      </p>
      {error && (
        <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
          Something went wrong. Please try again or email us directly at contactus@maslovoralhealth.com.
        </div>
      )}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="name">
          Your name
        </label>
        <input
          id="name"
          type="text"
          name="name"
          value={fields.name}
          onChange={handleChange}
          required
          placeholder="Jane Smith"
          className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-sky-400 focus:ring-2 focus:ring-sky-100 outline-none text-slate-800 placeholder-slate-300 transition"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="email">
          Email address
        </label>
        <input
          id="email"
          type="email"
          name="email"
          value={fields.email}
          onChange={handleChange}
          required
          placeholder="jane@example.com"
          className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-sky-400 focus:ring-2 focus:ring-sky-100 outline-none text-slate-800 placeholder-slate-300 transition"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={fields.message}
          onChange={handleChange}
          required
          rows={5}
          placeholder="I'd like to learn more about..."
          className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-sky-400 focus:ring-2 focus:ring-sky-100 outline-none text-slate-800 placeholder-slate-300 transition resize-none"
        />
      </div>
      <button
        type="submit"
        disabled={submitting}
        className="w-full py-3 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-semibold transition-colors disabled:opacity-60"
      >
        {submitting ? 'Sending…' : 'Send Message'}
      </button>
    </form>
  )
}

function HomePage() {
  return (
    <div className="font-sans text-slate-800">

      {/* ── HERO ── */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 50%, #0284c7 100%)',
        }}
      >
        {/* subtle tooth pattern overlay */}
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 30%, #fff 1px, transparent 1px), radial-gradient(circle at 70% 60%, #fff 1px, transparent 1px), radial-gradient(circle at 50% 80%, #fff 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center text-white">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm mb-8 text-white/80">
            <span>🇨🇦</span>
            <span>Canada–Ukraine Partnership · Outreach 2026</span>
            <span>🇺🇦</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Helping children build<br />
            <span className="text-yellow-300">healthier smiles</span>
          </h1>
          <p className="text-lg sm:text-xl text-white/80 mb-10 leading-relaxed max-w-xl mx-auto">
            A Canada-based student initiative bringing oral hygiene education and basic supplies to
            children in Ukraine — including thousands of children displaced by war who have missed
            out on crucial health education.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="#what-we-do"
              className="px-7 py-3.5 rounded-lg bg-white text-sky-700 font-semibold hover:bg-sky-50 transition-colors"
            >
              Learn what we do
            </a>
            <a
              href="#get-involved"
              className="px-7 py-3.5 rounded-lg border border-white/40 text-white font-semibold hover:bg-white/10 transition-colors"
            >
              Get involved
            </a>
          </div>
        </div>
        <a
          href="#about"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 hover:text-white/80 transition-colors animate-bounce"
          aria-label="Scroll down"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </a>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            <div className="lg:w-1/2">
              <span className="inline-flex items-center gap-2 text-sky-600 text-sm font-semibold uppercase tracking-widest">
                <span>🇨🇦</span><span>About the initiative</span><span>🇺🇦</span>
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold mt-3 mb-6 text-slate-800">
                A Canada–Ukraine student-driven effort
              </h2>
              <p className="text-slate-600 leading-relaxed mb-5">
                The Maslov Oral Health Initiative was founded by Igor Maslov, a dental student based
                in Canada, motivated by a straightforward belief: that every child deserves access to
                basic oral health knowledge, regardless of where they live — or what they have been
                forced to leave behind.
              </p>
              <p className="text-slate-600 leading-relaxed mb-5">
                Ukraine's ongoing war has displaced millions of children, disrupting schooling and
                community life. Many of these children have missed years of routine health education —
                including the basic oral hygiene skills that most children learn at home or in school.
                This initiative exists to help close that gap.
              </p>
              <p className="text-slate-600 leading-relaxed mb-5">
                This initiative is a volunteer-led educational outreach project. It is not a registered
                charity, dental clinic, or treatment service. Our focus is prevention and education —
                equipping children and caregivers with practical knowledge and basic tools to build
                lifelong healthy habits.
              </p>
              <p className="text-slate-600 leading-relaxed">
                We work through local partnerships, community centres, and schools to deliver short,
                child-friendly oral hygiene workshops and distribute basic hygiene kits to families
                who need them most.
              </p>
            </div>
            <div className="lg:w-1/2 grid grid-cols-2 gap-4">
              {[
                { icon: '🎓', label: 'Student-led', desc: 'Founded and run by dental students and young health advocates based in Canada' },
                { icon: '📚', label: 'Education-first', desc: 'Prevention and knowledge over treatment or clinical services' },
                { icon: '🤝', label: 'Community-based', desc: 'Built on local partnerships across Canada and Ukraine' },
                { icon: '🪥', label: 'Practical support', desc: 'Hygiene kits provided alongside every educational session' },
              ].map((item) => (
                <div key={item.label} className="p-5 rounded-xl border border-slate-100 bg-slate-50">
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <div className="font-semibold text-slate-800 mb-1 text-sm">{item.label}</div>
                  <div className="text-xs text-slate-500 leading-relaxed">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FOUNDER'S STORY ── */}
      <section id="founder" className="py-24 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-2/5 flex flex-col items-center lg:items-start">
              <div className="relative">
                <div
                  className="absolute -inset-1 rounded-2xl opacity-30"
                  style={{ background: 'linear-gradient(135deg, #0284c7, #fbbf24)' }}
                />
                <img
                  src="/ihor-maslov.png"
                  alt="Igor Maslov, Founder of the Maslov Oral Health Initiative"
                  className="relative rounded-2xl w-72 h-80 object-cover object-top shadow-xl"
                />
              </div>
              <div className="mt-5 text-center lg:text-left">
                <div className="font-bold text-slate-800 text-lg">Igor Maslov</div>
                <div className="text-sky-600 text-sm font-medium mt-0.5">Founder · Biochemistry Student</div>
                <div className="flex items-center gap-1.5 mt-1.5 text-slate-400 text-xs justify-center lg:justify-start">
                  <span>🇺🇦</span>
                  <span>Kyiv, Ukraine</span>
                  <span>→</span>
                  <span>🇨🇦</span>
                  <span>Canada</span>
                </div>
              </div>
            </div>
            <div className="lg:w-3/5">
              <span className="inline-flex items-center gap-2 text-sky-600 text-sm font-semibold uppercase tracking-widest">
                <span>👤</span><span>Meet the founder</span>
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold mt-3 mb-6 text-slate-800">
                A story that started<br />
                <span className="text-sky-600">before the alarm clock</span>
              </h2>
              <p className="text-slate-600 leading-relaxed mb-5">
                Igor Maslov grew up in Ukraine the way most children do — going to school, spending
                time with friends, and imagining what the future might hold. That ordinary life ended
                when he was 14 years old. He was jolted awake one morning not by an alarm, but by the
                sound of rockets tearing through the sky above his city. In that single moment,
                everything he had known changed forever.
              </p>
              <p className="text-slate-600 leading-relaxed mb-5">
                Like millions of Ukrainians, Ihor was forced to leave the only home he had ever known.
                He arrived in Canada carrying the weight of displacement — and a sharp, personal
                understanding of what it truly means to have your education, your routine, and your
                sense of safety stripped away overnight. He knows, from lived experience, the small
                essential moments of normal life that children in conflict zones lose without warning.
              </p>
              <p className="text-slate-600 leading-relaxed mb-5">
                Now entering his second year of Biochemistry, Ihor is on a clear path toward dentistry.
                But he could not wait until graduation to act. The Maslov Oral Health Initiative was
                built on the belief that children displaced by war should not have to miss out on
                something as fundamental as knowing how to care for their teeth — and that a student
                with the right motivation can do something meaningful right now.
              </p>
              <blockquote className="border-l-4 border-sky-300 pl-5 py-1 my-6">
                <p className="text-slate-700 italic leading-relaxed">
                  "These children didn't choose this. The least we can do is make sure they don't
                  miss out on something as simple — and as important — as learning how to brush
                  their teeth."
                </p>
                <footer className="mt-2 text-sm text-slate-400 font-medium">— Igor Maslov, Founder</footer>
              </blockquote>
              <p className="text-slate-600 leading-relaxed">
                This is more than an outreach project. It is one student's way of reaching back —
                to the country, the children, and the childhood he was forced to leave behind.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT WE DO ── */}
      <section id="what-we-do" className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-sky-600 text-sm font-semibold uppercase tracking-widest">Our approach</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-3 mb-4 text-slate-800">What we do</h2>
            <p className="text-slate-500 leading-relaxed">
              Simple, consistent, evidence-based. Our activities are designed to reach all children —
              including those displaced by war who have missed years of routine health education.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🧒',
                title: 'Child-friendly workshops',
                body: 'Interactive 45–60 minute sessions covering brushing technique, the role of sugar in tooth decay, and the importance of regular dental check-ups. Sessions are adapted for different age groups and use visual aids, demonstrations, and simple activities.',
              },
              {
                icon: '🪥',
                title: 'Hygiene kit distribution',
                body: 'Each participating child receives a basic hygiene kit containing a toothbrush, toothpaste, and a simple care guide. Kits are provided free of charge and include age-appropriate materials for parents and guardians.',
              },
              {
                icon: '💬',
                title: 'Caregiver education',
                body: 'We also engage parents and teachers with short take-home materials that reinforce healthy habits at home. Good oral hygiene is a household habit, and we try to support the whole family, not just the child.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-2xl p-7 border border-slate-100 shadow-sm">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-semibold text-slate-800 mb-3">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 p-6 rounded-2xl bg-sky-50 border border-sky-100 flex gap-4 items-start">
            <div className="text-2xl shrink-0 mt-0.5">ℹ️</div>
            <div>
              <p className="text-sky-800 font-semibold mb-1">Important note</p>
              <p className="text-sky-700 text-sm leading-relaxed">
                The Maslov Oral Health Initiative does not provide dental treatment, diagnosis, or clinical
                services of any kind. We are an educational outreach programme. Participants are always
                encouraged to seek regular professional dental care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── UKRAINE OUTREACH 2026 ── */}
      <section id="outreach-2026" className="py-24 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            <div className="lg:w-1/2 order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { number: '3', label: 'Target regions', sublabel: 'Across Ukraine' },
                  { number: '500+', label: 'Children', sublabel: 'Planned to reach' },
                  { number: '15+', label: 'Sessions', sublabel: 'Workshops planned' },
                  { number: '2026', label: 'Launch year', sublabel: 'Summer programme' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="p-5 rounded-xl text-center"
                    style={{ background: 'linear-gradient(135deg, #0c4a6e10, #0284c715)' }}
                  >
                    <div className="text-3xl font-bold text-sky-700 mb-1">{stat.number}</div>
                    <div className="text-sm font-semibold text-slate-700">{stat.label}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{stat.sublabel}</div>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-5 rounded-xl bg-amber-50 border border-amber-200 flex gap-3 items-start">
                <div className="text-xl shrink-0 mt-0.5">🕊️</div>
                <div>
                  <p className="text-amber-800 font-semibold text-sm mb-1">Reaching children of war</p>
                  <p className="text-amber-700 text-xs leading-relaxed">
                    A priority focus of the 2026 programme is children displaced by the conflict —
                    many of whom have missed years of school and basic health education through no
                    fault of their own. We want to reach them wherever they are now.
                  </p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-3 text-xs text-slate-400 font-medium">
                <span>🇨🇦 Coordinated from Canada</span>
                <span className="text-slate-200">·</span>
                <span>🇺🇦 Delivered in Ukraine</span>
              </div>
            </div>
            <div className="lg:w-1/2 order-1 lg:order-2">
              <span className="inline-flex items-center gap-1.5 text-sky-600 text-sm font-semibold uppercase tracking-widest">
                <span>🇨🇦</span>
                <span>Canada–Ukraine Outreach 2026</span>
                <span>🇺🇦</span>
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold mt-3 mb-6 text-slate-800">
                Our first structured field programme
              </h2>
              <p className="text-slate-600 leading-relaxed mb-5">
                In summer 2026, the initiative plans its first coordinated outreach programme in Ukraine.
                Led from Canada, the team will work alongside local community organisations and schools
                to deliver oral health education workshops targeting children aged 5–14 across three regions.
              </p>
              <p className="text-slate-600 leading-relaxed mb-5">
                A core focus of this programme is reaching children who have been displaced by the ongoing
                war — children who have moved between cities, lost access to stable schooling, and missed
                the routine moments when basic health habits are normally taught. For many, this will be
                their first structured introduction to oral hygiene.
              </p>
              <p className="text-slate-600 leading-relaxed mb-5">
                Sessions are designed to work in community centres, temporary accommodations, classrooms,
                and informal settings — without requiring dedicated equipment or clinical infrastructure,
                so they can meet children wherever they are.
              </p>
              <p className="text-slate-600 leading-relaxed">
                The 2026 programme is still in its planning and partnership-building phase. If you are
                based in Ukraine or Canada and have connections to local organisations that work with
                children — especially displaced communities — we'd welcome the conversation.
              </p>
              <a
                href="#contact"
                className="inline-block mt-6 px-6 py-3 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-semibold transition-colors text-sm"
              >
                Get in touch about the programme →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── GET INVOLVED ── */}
      <section id="get-involved" className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="inline-flex items-center justify-center gap-2 text-sky-600 text-sm font-semibold uppercase tracking-widest">
              <span>🇨🇦</span><span>Join us</span><span>🇺🇦</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-3 mb-4 text-slate-800">Get involved</h2>
            <p className="text-slate-500 leading-relaxed">
              This initiative runs on goodwill, time, and community support — from Canada and beyond.
              There are several ways to contribute to the children who need it most.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: '🙋',
                title: 'Volunteer',
                body: 'If you are a dental student, health professional, or experienced educator, we welcome your involvement. Help facilitate workshops, develop materials, or support planning and coordination.',
                action: { label: 'Express interest', href: '#contact' },
              },
              {
                icon: '📦',
                title: 'Donate hygiene supplies',
                body: 'We are always looking for toothbrushes, toothpaste, and basic dental hygiene supplies to include in kit distributions. In-kind donations help us reach more children at lower cost.',
                action: { label: 'Get in touch', href: '#contact' },
              },
              {
                icon: '🌐',
                title: 'Spread the word',
                body: 'Share what we are doing with your networks — especially if you have connections in Canada, Ukraine, dental schools, humanitarian organisations, or community groups working with displaced children.',
                action: null,
              },
              {
                icon: '🤝',
                title: 'Partner with us',
                body: 'Schools, community centres, NGOs, and diaspora organisations in Canada or Ukraine are potential programme partners. We are especially looking for groups already working with war-displaced children and families.',
                action: { label: 'Discuss partnership', href: '#contact' },
              },
              {
                icon: '💰',
                title: 'Financial support',
                body: 'While we are not a registered charity, individuals and organisations can contribute financially toward hygiene kit production and workshop materials. All funds go directly to programme costs.',
                action: { label: 'Learn more', href: '#contact' },
              },
              {
                icon: '🎓',
                title: 'Academic collaboration',
                body: 'If you are a dental school, public health programme, or research institution interested in supporting or studying oral health outreach initiatives, we would like to hear from you.',
                action: { label: 'Reach out', href: '#contact' },
              },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex flex-col">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="text-base font-semibold text-slate-800 mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed flex-1">{item.body}</p>
                {item.action && (
                  <a
                    href={item.action.href}
                    className="mt-4 text-sky-600 text-sm font-medium hover:text-sky-700 transition-colors"
                  >
                    {item.action.label} →
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="py-24 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            <div className="lg:w-2/5">
              <span className="text-sky-600 text-sm font-semibold uppercase tracking-widest">Contact</span>
              <h2 className="text-3xl sm:text-4xl font-bold mt-3 mb-6 text-slate-800">
                Get in touch
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Whether you are interested in volunteering, partnering, contributing supplies,
                or just want to learn more about what we do — we would love to hear from you.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-xl shrink-0 mt-0.5">📬</span>
                  <div>
                    <div className="text-sm font-semibold text-slate-700">Email</div>
                    <div className="text-sm text-slate-500">contactus@maslovoralhealth.com</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-xl shrink-0 mt-0.5">🌍</span>
                  <div>
                    <div className="text-sm font-semibold text-slate-700">Based in</div>
                    <div className="text-sm text-slate-500">🇨🇦 Canada, with outreach focus in 🇺🇦 Ukraine</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-xl shrink-0 mt-0.5">⏱️</span>
                  <div>
                    <div className="text-sm font-semibold text-slate-700">Response time</div>
                    <div className="text-sm text-slate-500">We aim to respond within a few days</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:w-3/5 w-full">
              <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-slate-900 text-slate-400 py-10 px-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-lg">🦷</span>
              <span className="text-white font-semibold text-sm">Maslov Oral Health Initiative</span>
              <span className="text-base">🇨🇦🇺🇦</span>
            </div>
            <p className="text-xs leading-relaxed max-w-sm">
              A Canada-based student-led oral health education outreach project supporting children
              in Ukraine, including those displaced by war. Not a registered charity, dental clinic,
              or treatment service.
            </p>
          </div>
          <div className="text-xs text-slate-500">
            <p>© {new Date().getFullYear()} Maslov Oral Health Initiative</p>
            <p className="mt-1">Founded by Igor Maslov</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
