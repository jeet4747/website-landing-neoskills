import emailjs from '@emailjs/browser'
import {
  EMAILJS_SERVICE,
  EMAILJS_TEMPLATE_INQUIRY,
  EMAILJS_TEMPLATE_ENROLL,
  EMAILJS_PUBLIC_KEY,
} from './emailjs'

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || ''
const BACKEND_TIMEOUT_MS = 6000

// Inquiry notifications must always land in the team's Gmail inbox.
// Enrollment receipts go to the student instead.
const LEAD_INBOX = import.meta.env.VITE_LEAD_EMAIL || 'neoskillstech@gmail.com'
const PLACEHOLDER_EMAIL = /not-provided@|@counsellor-popup|^$/i

function usableEmail(email) {
  return email && !PLACEHOLDER_EMAIL.test(email) ? email : ''
}

function buildEmailjsParams({ payload, meta, templateId, custom }) {
  const isEnrollment = templateId === EMAILJS_TEMPLATE_ENROLL
  const leadEmail = usableEmail(payload.email)
  const toEmail = isEnrollment ? payload.email : LEAD_INBOX
  const replyTo = isEnrollment ? LEAD_INBOX : leadEmail

  const common = {
    // Legacy inquiry-template variables (kept for the current dashboard template).
    name: payload.name,
    email: payload.email,
    phone: payload.phone,
    course: payload.course,
    message: payload.message,
    'g-recaptcha-response': payload['g-recaptcha-response'],

    // Explicit routing variables. Set EmailJS "To Email" to {{to_email}}.
    to_email: toEmail,
    to_name: isEnrollment ? payload.name : 'NeoSkills Team',
    reply_to: replyTo,
    from_name: isEnrollment ? 'NeoSkills Enrollments' : `NeoSkills Lead (${payload.source})`,
    lead_email: leadEmail || 'Not provided',

    // Enrollment-template aliases.
    user_name: payload.name,
    user_email: payload.email,
    user_phone: payload.phone,
    user_course: payload.course,
    user_message: payload.message,

    // Traceability for the email body.
    source: payload.source,
    page_title: meta.pageTitle || '',
    page_url: meta.fullUrl || '',
    page_path: meta.pagePath || '',
    landing_page: meta.landingPage || '',
    referrer: meta.referrer || '',
    device: meta.device || '',
    page_location: meta.fullUrl
      ? `${meta.pageTitle || meta.pagePath} — ${meta.fullUrl}`
      : '',
    utm_source: meta.utm_source || '',
    utm_medium: meta.utm_medium || '',
    utm_campaign: meta.utm_campaign || '',
    gclid: meta.gclid || '',
    fbclid: meta.fbclid || '',
  }

  return {
    ...common,
    ...(custom || {}),
    // Routing is forced so a form can never accidentally send a lead elsewhere.
    to_email: toEmail,
    reply_to: replyTo,
  }
}

function getLeadMeta() {
  if (typeof window === 'undefined') return {}
  try {
    const url = new URL(window.location.href)
    const params = url.searchParams
    return {
      landingPage: url.pathname + url.search,
      pagePath: url.pathname,
      fullUrl: window.location.href,
      pageUrl: window.location.href,
      pageTitle: document.title || '',
      referrer: document.referrer || '',
      utm_source: params.get('utm_source') || '',
      utm_medium: params.get('utm_medium') || '',
      utm_campaign: params.get('utm_campaign') || '',
      utm_term: params.get('utm_term') || '',
      utm_content: params.get('utm_content') || '',
      gclid: params.get('gclid') || '',
      fbclid: params.get('fbclid') || '',
      msclkid: params.get('msclkid') || '',
      device: /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ? 'mobile' : 'desktop',
    }
  } catch {
    return {}
  }
}

/**
 * Submit a lead.
 *
 * 1. The lead is saved on our own backend first, so it is never lost
 *    (retrievable at GET /api/leads) — see server/index.cjs.
 * 2. Email delivery goes through EmailJS (works over HTTPS). The backend only
 *    sends the email itself when an email API key is configured; otherwise
 *    EmailJS is the delivery channel. This avoids double-sending.
 *
 * @param {object} lead - { name, email, phone, course, message, captchaToken, source }
 * @param {object} [opts] - { templateId, emailjsParams, source }
 */
export async function submitLead(lead, opts = {}) {
  const { templateId = EMAILJS_TEMPLATE_INQUIRY, emailjsParams, source } = opts
  const meta = getLeadMeta()

  const payload = {
    name: lead.name || '',
    email: lead.email || '',
    phone: lead.phone || '',
    course: lead.course || '',
    message: lead.message || '',
    source: source || lead.source || 'website',
    'g-recaptcha-response': lead.captchaToken || '',
    ...meta,
  }

  const params = buildEmailjsParams({ payload, meta, templateId, custom: emailjsParams })

  // ── 1. Persist on the backend (never fail the whole submit if this hiccups) ──
  let storedOnBackend = false
  let backendHandlesEmail = false
  try {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), BACKEND_TIMEOUT_MS)
    const res = await fetch(`${BACKEND_URL}/api/leads`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })
    clearTimeout(timer)
    if (res.ok) {
      storedOnBackend = true
      const data = await res.json().catch(() => ({}))
      backendHandlesEmail = data.emailProvider === true
    }
  } catch {
    /* backend unreachable — EmailJS still delivers the lead */
  }

  // ── 2. Deliver the email via EmailJS unless the backend is doing it ──
  if (backendHandlesEmail) return { via: 'backend', stored: storedOnBackend }

  try {
    await emailjs.send(EMAILJS_SERVICE, templateId, params, EMAILJS_PUBLIC_KEY)
    return { via: 'emailjs', stored: storedOnBackend }
  } catch (err) {
    console.error('EmailJS send failed:', err?.text || err?.message || err)
    // The lead is still stored on the backend, so the submission is not lost.
    if (storedOnBackend) return { via: 'backend', emailSent: false, stored: true }
    throw err
  }
}

export default submitLead
