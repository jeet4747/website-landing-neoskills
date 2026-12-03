import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import {
  ArrowRight, Phone, CheckCircle, FileText, Linkedin, Search,
  Target, MessageSquare, Calendar, Sparkles, TrendingUp, ShieldCheck,
} from 'lucide-react'
import { submitLead } from '../config/leads'
import RecaptchaCheckbox from '../components/RecaptchaCheckbox'

const PROGRAM = 'NeoSkills Career Accelerator'
const BASE_FEE = 25000
const GST_RATE = 18
const GST_AMOUNT = 4500
const TOTAL_FEE = 29500
const PHONE_DISPLAY = '+91 99752 14585'
const PHONE_HREF = 'tel:+919975214585'

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
}

const services = [
  {
    number: 'Service 1',
    icon: FileText,
    title: 'Professional resume development',
    points: [
      'Professionally designed, ATS-friendly resume',
      'Content rewritten to highlight your achievements',
      'Industry-specific keywords aligned to your target role',
    ],
  },
  {
    number: 'Service 2',
    icon: Linkedin,
    title: 'LinkedIn profile optimisation',
    points: [
      'Professional headline and About section',
      'Experience and skills optimised',
      'Better visibility and discoverability for recruiters',
    ],
  },
  {
    number: 'Service 3',
    icon: Search,
    title: 'Naukri profile optimisation',
    points: [
      'Complete Naukri profile enhancement',
      'Keywords matched to your target job roles',
      'Optimised for recruiter search, with guidance on profile updates and activity',
    ],
  },
  {
    number: 'Service 4',
    icon: Target,
    title: 'Job search assistance',
    points: [
      'Identification of relevant job opportunities',
      'Target company and job role mapping',
      'Job application guidance and a recruiter networking strategy',
    ],
  },
  {
    number: 'Service 5',
    icon: MessageSquare,
    title: 'Interview preparation & career guidance',
    points: [
      'Interview preparation, including frequently asked questions based on your profile',
      'Career transition guidance',
      'Professional positioning and salary negotiation guidance',
    ],
  },
]

const steps = [
  { number: '1', title: 'Career consultation', desc: 'We understand your experience, goals and target roles.' },
  { number: '2', title: 'Resume and profiles', desc: 'We build your resume and optimise your LinkedIn and Naukri profiles.' },
  { number: '3', title: 'Job search plan', desc: 'We map target companies and roles, and guide your applications.' },
  { number: '4', title: 'Interview readiness', desc: 'We prepare you for interviews and salary discussions.' },
]

const audience = [
  'Professionals planning a job change',
  'Professionals exploring better opportunities',
  'Professionals moving to the next career level',
  'Professionals who want stronger recruiter visibility',
  'Professionals preparing for a career transition',
]

export default function CareerAcceleratorPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', targetRole: '' })
  const [captchaToken, setCaptchaToken] = useState('')
  const [captchaError, setCaptchaError] = useState('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [booked, setBooked] = useState(false)

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setCaptchaError('')
    if (!captchaToken) {
      setCaptchaError('Please complete the reCAPTCHA to continue.')
      return
    }

    const message = `Book a career consultation. Target role: ${form.targetRole || 'Not specified'}`
    setSending(true)
    try {
      await submitLead(
        {
          name: form.name,
          email: form.email,
          phone: form.phone,
          course: PROGRAM,
          message,
          captchaToken,
          source: 'career-accelerator',
        },
        {
          emailjsParams: {
            name: form.name,
            email: form.email,
            phone: form.phone,
            course: PROGRAM,
            message,
            target_role: form.targetRole || 'Not specified',
            'g-recaptcha-response': captchaToken,
          },
        }
      )
      setBooked(true)
    } catch {
      setError('Something went wrong. Please try again or call us at ' + PHONE_DISPLAY + '.')
      setCaptchaToken('')
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      <Helmet>
        <title>NeoSkills Career Accelerator | Complete Career Transformation Package</title>
        <meta name="description" content="Professional branding and job search support for working professionals. ATS-friendly resume, LinkedIn and Naukri optimisation, job search assistance, interview preparation and career guidance. ₹29,500 total." />
        <meta name="keywords" content="career accelerator, professional resume writing, LinkedIn profile optimisation, Naukri profile optimisation, job search assistance, interview preparation, career guidance, NeoSkills" />
        <meta property="og:title" content="NeoSkills Career Accelerator | Complete Career Transformation Package" />
        <meta property="og:description" content="Five services in one complete package: resume, LinkedIn, Naukri, job search and interview preparation. Book a career consultation." />
        <meta property="og:url" content="https://www.neoskills.co.in/career-accelerator" />
        <link rel="canonical" href="https://www.neoskills.co.in/career-accelerator" />
      </Helmet>

      <div className="min-h-screen bg-white">
        {/* Nav */}
        <div className="bg-primary border-b border-white/10">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
            <Link to="/" className="text-sm text-white/80 hover:text-white">← Home</Link>
            <span className="text-xs font-semibold text-accent bg-white/10 px-3 py-1 rounded-full text-center">
              Complete Career Transformation Package
            </span>
          </div>
        </div>

        {/* Hero */}
        <header className="bg-gradient-to-br from-primary via-primary to-blue-900 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 18% 22%, #FFC300 0, transparent 40%), radial-gradient(circle at 82% 72%, #4facfe 0, transparent 40%)' }} />
          <div className="max-w-6xl mx-auto px-4 py-14 md:py-20 relative">
            <motion.div {...fadeUp} transition={{ duration: 0.5 }}>
              <span className="inline-block text-xs md:text-sm font-bold tracking-[0.2em] text-accent mb-4 uppercase">
                NeoSkills Learning Solutions
              </span>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-4">
                NeoSkills <span className="text-accent">Career Accelerator</span>
              </h1>
              <p className="text-xl md:text-2xl font-semibold mb-4">
                Complete Career Transformation Package
              </p>
              <p className="text-white/85 max-w-3xl text-sm md:text-base leading-relaxed">
                Professional branding and job search support for working professionals ready for their next role.
              </p>

              <div className="mt-6 rounded-2xl border border-white/15 bg-white/5 p-5 md:p-6 max-w-3xl">
                <p className="font-semibold text-white mb-2">Dear Professional,</p>
                <p className="text-white/80 text-sm md:text-base leading-relaxed">
                  Are you planning to change jobs, explore better career opportunities or move to the next level in your professional journey?
                </p>
                <p className="text-white/80 text-sm md:text-base leading-relaxed mt-3">
                  Your experience and skills deserve the right visibility in today&apos;s competitive job market. But a strong background is not enough if recruiters can&apos;t find your profile or understand your value.
                </p>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:items-center">
                <a href="#consultation" className="inline-flex items-center justify-center gap-2 bg-accent text-primary font-bold px-7 py-3.5 rounded-xl hover:bg-yellow-400 transition-all shadow-lg shadow-black/20">
                  Get Started <ArrowRight size={18} />
                </a>
                <a href={PHONE_HREF} className="inline-flex items-center justify-center gap-2 border-2 border-white/40 text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-white/10 transition-all">
                  <Phone size={18} /> Call {PHONE_DISPLAY}
                </a>
                <span className="text-sm text-white/90">
                  <span className="text-accent font-extrabold text-lg">₹29,500</span> total investment
                </span>
              </div>
            </motion.div>
          </div>
        </header>

        {/* What's included */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <motion.div {...fadeUp} className="text-center mb-12">
              <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-primary uppercase mb-3">
                <Sparkles size={14} /> End-to-end support
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-dark mb-3">What&apos;s included</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Five focused services working together to strengthen your professional presence and your next career move.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {services.map((service, index) => {
                const Icon = service.icon
                return (
                  <motion.article
                    key={service.title}
                    {...fadeUp}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="rounded-2xl border border-gray-200 bg-white p-6 md:p-7 shadow-sm hover:shadow-lg hover:border-primary/30 transition-all"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                        <Icon size={24} />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-accent uppercase tracking-wider">{service.number}</span>
                        <h3 className="text-lg md:text-xl font-bold text-dark mt-1">{service.title}</h3>
                      </div>
                    </div>
                    <ul className="mt-5 space-y-3">
                      {service.points.map((point) => (
                        <li key={point} className="flex items-start gap-3 text-sm text-gray-600 leading-relaxed">
                          <CheckCircle size={17} className="text-green-500 mt-0.5 flex-shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.article>
                )
              })}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <motion.div {...fadeUp} className="text-center mb-12">
              <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-primary uppercase mb-3">
                <TrendingUp size={14} /> Simple process
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-dark mb-3">How it works</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">A clear path from understanding your goals to feeling ready for your next interview.</p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  {...fadeUp}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="relative bg-white rounded-2xl border border-gray-200 p-6 shadow-sm"
                >
                  <div className="w-10 h-10 rounded-full bg-primary text-white font-extrabold flex items-center justify-center mb-4">
                    {step.number}
                  </div>
                  <h3 className="font-bold text-dark text-lg mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{step.desc}</p>
                  {index < steps.length - 1 && (
                    <ArrowRight size={18} className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 text-primary/40 z-10" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Who it's for */}
        <section className="py-14 bg-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <motion.div {...fadeUp}>
              <h2 className="text-2xl md:text-3xl font-extrabold text-dark mb-5">This package is for you if you want to</h2>
              <div className="flex flex-wrap justify-center gap-3">
                {audience.map((item) => (
                  <span key={item} className="inline-flex items-center gap-2 rounded-full bg-primary/5 border border-primary/15 text-primary px-4 py-2 text-sm font-medium">
                    <CheckCircle size={15} /> {item}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Investment */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-primary to-blue-900 text-white">
          <div className="max-w-4xl mx-auto px-4">
            <motion.div {...fadeUp} className="text-center mb-10">
              <span className="inline-block text-xs font-bold tracking-[0.2em] text-accent uppercase mb-3">Your investment</span>
              <h2 className="text-3xl md:text-4xl font-extrabold mb-3">All five services in one complete package</h2>
              <p className="text-white/80">Professional positioning, recruiter visibility and a structured job search plan.</p>
            </motion.div>

            <motion.div {...fadeUp} transition={{ duration: 0.4, delay: 0.1 }} className="bg-white text-dark rounded-3xl shadow-2xl p-7 md:p-10 max-w-xl mx-auto">
              <div className="text-center border-b border-gray-100 pb-6">
                <p className="text-gray-500 text-sm font-medium uppercase tracking-wider">Package fee</p>
                <p className="text-5xl md:text-6xl font-extrabold text-primary mt-2">₹29,500</p>
                <p className="text-gray-500 mt-2 text-sm">₹25,000 + 18% GST (₹4,500)</p>
              </div>
              <div className="space-y-3 py-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Professional resume development</span>
                  <CheckCircle size={17} className="text-green-500" />
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">LinkedIn profile optimisation</span>
                  <CheckCircle size={17} className="text-green-500" />
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Naukri profile optimisation</span>
                  <CheckCircle size={17} className="text-green-500" />
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Job search assistance</span>
                  <CheckCircle size={17} className="text-green-500" />
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Interview preparation &amp; career guidance</span>
                  <CheckCircle size={17} className="text-green-500" />
                </div>
              </div>
              <a href="#consultation" className="w-full inline-flex items-center justify-center gap-2 btn-primary py-3.5 rounded-xl font-bold">
                Get Started <ArrowRight size={18} />
              </a>
              <p className="text-center text-xs text-gray-400 mt-4">Start with a career consultation to discuss your goals.</p>
            </motion.div>
          </div>
        </section>

        {/* Consultation form */}
        <section id="consultation" className="py-16 md:py-24 bg-white scroll-mt-20">
          <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-start">
            <motion.div {...fadeUp}>
              <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-primary uppercase mb-3">
                <Calendar size={14} /> Book a career consultation
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-dark mb-4">Take the next step in your career</h2>
              <p className="text-gray-600 leading-relaxed mb-5">
                Let NeoSkills help you present your experience effectively and navigate your career transition. Start with a career consultation to discuss your goals.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                We will understand your experience, target roles and the kind of opportunities you are looking for before recommending the right next steps.
              </p>
              <div className="rounded-2xl bg-primary/5 border border-primary/15 p-5">
                <p className="font-semibold text-dark mb-2">Prefer to speak now?</p>
                <a href={PHONE_HREF} className="inline-flex items-center gap-2 text-primary font-bold hover:underline">
                  <Phone size={17} /> {PHONE_DISPLAY}
                </a>
              </div>
              <div className="mt-5 flex items-start gap-2 text-xs text-gray-500">
                <ShieldCheck size={15} className="text-green-500 mt-0.5 flex-shrink-0" />
                Your details are used only to contact you about this career consultation.
              </div>
            </motion.div>

            <motion.div {...fadeUp} transition={{ duration: 0.4, delay: 0.1 }} className="rounded-3xl border border-gray-200 bg-white p-6 md:p-8 shadow-xl">
              {booked ? (
                <div className="text-center py-10">
                  <CheckCircle size={64} className="text-green-500 mx-auto mb-5" />
                  <h3 className="text-2xl font-bold text-dark mb-2">Consultation requested</h3>
                  <p className="text-gray-600 max-w-sm mx-auto">
                    Thank you. Our team will contact you to schedule your career consultation.
                  </p>
                  <button
                    type="button"
                    onClick={() => { setBooked(false); setForm({ name: '', email: '', phone: '', targetRole: '' }) }}
                    className="mt-6 text-primary font-semibold hover:underline"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-dark mb-2" htmlFor="ca-name">Full Name</label>
                    <input
                      id="ca-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-dark mb-2" htmlFor="ca-email">Email Address</label>
                    <input
                      id="ca-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-dark mb-2" htmlFor="ca-phone">Phone Number</label>
                    <input
                      id="ca-phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      pattern="[0-9+\-\s()]{7,15}"
                      placeholder="+91 XXXXXXXXXX"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-dark mb-2" htmlFor="ca-role">Target Role <span className="font-normal text-gray-400">(optional)</span></label>
                    <input
                      id="ca-role"
                      name="targetRole"
                      type="text"
                      value={form.targetRole}
                      onChange={handleChange}
                      placeholder="e.g. Senior Product Manager"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15 transition-all"
                    />
                  </div>

                  <RecaptchaCheckbox onChange={setCaptchaToken} />

                  {captchaError && <p className="text-red-500 text-xs text-center">{captchaError}</p>}
                  {error && <p className="text-red-500 text-xs text-center">{error}</p>}

                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full inline-flex items-center justify-center gap-2 btn-primary py-3.5 rounded-xl font-bold disabled:opacity-70"
                  >
                    {sending ? 'Sending...' : 'Book a Career Consultation'}
                    {!sending && <ArrowRight size={18} />}
                  </button>
                  <p className="text-center text-xs text-gray-400">Or call us on {PHONE_DISPLAY}</p>
                </form>
              )}
            </motion.div>
          </div>
        </section>
      </div>
    </>
  )
}
