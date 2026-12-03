import React, { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { HelmetProvider, Helmet } from 'react-helmet-async'
import ScrollToTop from './components/ScrollToTop.jsx'
import TopBar from './components/TopBar.jsx'
import Navbar from './components/Navbar.jsx'
import HeroSection from './components/HeroSection.jsx'
import TrustBadges from './components/TrustBadges.jsx'
import Footer from './components/Footer.jsx'
import { EnrollProvider } from './context/EnrollContext.jsx'

const CoursesSection = lazy(() => import('./components/CoursesSection.jsx'))
const WhyChooseUs = lazy(() => import('./components/WhyChooseUs.jsx'))
const PartneringSection = lazy(() => import('./components/partneringsection.jsx'))
const VideoShowcase = lazy(() => import('./components/VideoShowcase.jsx'))
const TestimonialsSection = lazy(() => import('./components/TestimonialsSection.jsx'))
const ContactForm = lazy(() => import('./components/ContactForm.jsx'))
const UpcomingBatches = lazy(() => import('./components/UpcomingBatches.jsx'))
const CorporateTraining = lazy(() => import('./components/CorporateTraining.jsx'))
const FreeResources = lazy(() => import('./components/FreeResources.jsx'))
const CareerPathQuiz = lazy(() => import('./components/CareerPathQuiz.jsx'))
const FAQAccordion = lazy(() => import('./components/FAQAccordion.jsx'))
const TrainersSection = lazy(() => import('./components/TrainersSection.jsx'))
const CourseFinderAI = lazy(() => import('./components/CourseFinderAI.jsx'))
// const AICoursesPopup = lazy(() => import('./components/AICoursesPopup.jsx'))
// const LeadPopup = lazy(() => import('./components/LeadPopup.jsx'))
// const HiringPopup = lazy(() => import('./components/HiringPopup.jsx'))
const WhatsAppPopup = lazy(() => import('./components/WhatsAppPopup.jsx'))
// const WorkshopPopup = lazy(() => import('./components/WorkshopPopup.jsx'))
const ContactCounsellorPopup = lazy(() => import('./components/ContactCounsellorPopup.jsx'))
const StickyCtaBar = lazy(() => import('./components/StickyCtaBar.jsx'))
// const WebinarPopup = lazy(() => import('./components/WebinarPopup.jsx'))

const Enroll = lazy(() => import('./components/enroll.jsx'))
const PaymentPage = lazy(() => import('./components/paymentpage.jsx'))
const CourseDetail = lazy(() => import('./components/CourseDetail.jsx'))
const AdminDashboard = lazy(() => import('./components/AdminDashboard.jsx'))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy.jsx'))
const TermsOfService = lazy(() => import('./pages/TermsOfService.jsx'))
const CookiePolicy = lazy(() => import('./pages/CookiePolicy.jsx'))
const FAQPage = lazy(() => import('./pages/FAQPage.jsx'))
const EnrollmentGuide = lazy(() => import('./pages/EnrollmentGuide.jsx'))
const ContactSupport = lazy(() => import('./pages/ContactSupport.jsx'))
const JobsPage = lazy(() => import('./pages/JobsPage.jsx'))
const AboutPage = lazy(() => import('./pages/AboutPage.jsx'))
const WebinarPage = lazy(() => import('./pages/WebinarPage.jsx'))
const WorkshopPage = lazy(() => import('./pages/WorkshopPage.jsx'))
const AiHrPage = lazy(() => import('./pages/AiHrPage.jsx'))
const CareerAcceleratorPage = lazy(() => import('./pages/CareerAcceleratorPage.jsx'))
const BlogPage = lazy(() => import('./pages/BlogPage.jsx'))
const CourseCompare = lazy(() => import('./pages/CourseCompare.jsx'))
const QuickPay = lazy(() => import('./components/QuickPay.jsx'))
const PostPaymentForm = lazy(() => import('./components/PostPaymentForm.jsx'))

class RouteErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }
  componentDidCatch(error, errorInfo) {
    console.error('Route error:', error, errorInfo)
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
          <div className="text-center max-w-md bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-2">Something went wrong</h2>
            <p className="text-gray-500 text-sm mb-6">
              {this.state.error?.message || 'Failed to load page. Please refresh to try again.'}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 bg-primary text-white font-semibold rounded-xl text-sm hover:bg-blue-800 transition-all shadow-md shadow-primary/20"
            >
              Refresh Page
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-white">
    <div className="text-center">
      <div className="inline-flex items-center justify-center rounded-full bg-white p-4 shadow-lg">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
      </div>
      <p className="mt-4 text-gray-500">Loading...</p>
    </div>
  </div>
)

const SITE_URL = 'https://www.neoskills.co.in'

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />
        <EnrollProvider>
          <Helmet>
            <html lang="en" />
            <meta charSet="utf-8" />
            <title>NeoSkills Learning Solutions - IT Training & Certifications in Pune</title>
            <meta name="description" content="Transform your career with world-class IT training from NeoSkills in Pune. 95% job placement rate, 50K+ certified professionals. CompTIA, PMP, CISA, AWS, Azure, Scrum and 50+ certification courses. Available in Mumbai, Bangalore, Hyderabad, Chennai & Delhi NCR." />
            <meta name="keywords" content="IT training Pune, cybersecurity certification Pune, PMP training Pune, AWS certification Pune, CompTIA Security+ Pune, CISA training, CISM, Azure, project management, agile scrum, NeoSkills" />
            <meta property="og:title" content="NeoSkills Learning Solutions - IT Training & Certifications in Pune" />
            <meta property="og:description" content="Transform your career with world-class IT training from NeoSkills in Pune. 95% job placement. 50K+ certified professionals." />
            <meta property="og:url" content={SITE_URL} />
            <meta property="og:type" content="website" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content="NeoSkills Learning Solutions - IT Training & Certifications in Pune" />
            <meta name="twitter:description" content="Transform your career with world-class IT training from NeoSkills in Pune. 95% job placement. 50K+ certified professionals." />
            <link rel="canonical" href={SITE_URL} />
            <script type="application/ld+json">{JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'NeoSkills Learning Solutions',
              url: SITE_URL,
              description: 'IT training and certification provider in Pune. 50+ courses, live instructor-led sessions, exam prep, and career support.',
              image: 'https://www.neoskills.co.in/images/nsl-logo.svg',
              telephone: '+91 89569 63953',
              email: 'contact@neoskills.co.in',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Pune',
                addressRegion: 'Maharashtra',
                addressCountry: 'IN',
              },
              areaServed: [
                { '@type': 'City', name: 'Pune' },
                { '@type': 'City', name: 'Mumbai' },
                { '@type': 'City', name: 'Bangalore' },
                { '@type': 'City', name: 'Hyderabad' },
                { '@type': 'City', name: 'Chennai' },
                { '@type': 'City', name: 'Delhi NCR' },
                { '@type': 'City', name: 'Kolkata' },
              ],
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'IT Certification Courses',
                itemListElement: [
                  { '@type': 'Offer', itemOffered: { '@type': 'Course', name: 'PMP Certification' } },
                  { '@type': 'Offer', itemOffered: { '@type': 'Course', name: 'AWS Cloud Practitioner' } },
                  { '@type': 'Offer', itemOffered: { '@type': 'Course', name: 'CompTIA Security+' } },
                  { '@type': 'Offer', itemOffered: { '@type': 'Course', name: 'Certified Scrum Master (CSM)' } },
                  { '@type': 'Offer', itemOffered: { '@type': 'Course', name: 'ITIL 4 Foundation' } },
                ],
              },
            })}</script>
          </Helmet>
          <div className="bg-white min-h-screen">
            <TopBar />
            <Navbar />

            <RouteErrorBoundary>
              <Suspense fallback={<PageLoader />}>
                <Routes>
                <Route
                  path="/"
                  element={
                    <>
                      <section id="upcoming">
                        <UpcomingBatches />
                      </section>

                      <section id="home">
                        <HeroSection />
                      </section>

                      <TrustBadges />

                    <PartneringSection />

                    <section id="courses">
                      <CoursesSection />
                    </section>

                    <section id="quiz">
                      <CareerPathQuiz />
                    </section>

                    <VideoShowcase />

                    <section id="why-us">
                      <WhyChooseUs />
                    </section>

                    <FreeResources />

                    <TrainersSection />

                    <section id="testimonials">
                      <TestimonialsSection />
                    </section>

                    <section id="corporate">
                      <CorporateTraining />
                    </section>

                    <section id="faq">
                      <FAQAccordion />
                    </section>

                    <section id="contact">
                      <ContactForm />
                    </section>
                  </>
                }
              />
              <Route path="/enroll" element={<Enroll />} />
              <Route path="/payment" element={<PaymentPage />} />
              <Route path="/payment/success" element={<PostPaymentForm />} />
              <Route path="/quick-pay" element={<QuickPay />} />
              <Route path="/course/:slug" element={<CourseDetail />} />
              <Route path="/compare" element={<CourseCompare />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />
              <Route path="/cookie-policy" element={<CookiePolicy />} />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/enrollment-guide" element={<EnrollmentGuide />} />
              <Route path="/contact-support" element={<ContactSupport />} />
              <Route path="/contact" element={<ContactSupport />} />
              <Route path="/contact-us" element={<ContactSupport />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/placements" element={<JobsPage />} />
              <Route path="/webinar/:slug" element={<WebinarPage />} />
              <Route path="/ai-for-pm-manager" element={<WorkshopPage />} />
              <Route path="/ai-for-project-managers" element={<WorkshopPage />} />
              <Route path="/ai-powered-hr" element={<AiHrPage />} />
              <Route path="/career-accelerator" element={<CareerAcceleratorPage />} />
              <Route path="*" element={
                <main className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
                  <div className="text-center max-w-md">
                    <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
                    <p className="text-xl text-gray-700 mb-2">Page not found</p>
                    <p className="text-gray-500 mb-8">The page you're looking for doesn't exist or has been moved.</p>
                    <Link to="/" className="btn-primary inline-block">Go Home</Link>
                  </div>
                </main>
              } />
            </Routes>
          </Suspense>
          </RouteErrorBoundary>

          <Suspense fallback={null}>
            <CourseFinderAI />
            <WhatsAppPopup />
            <ContactCounsellorPopup />
          </Suspense>
          <StickyCtaBar />
          <Footer />
        </div>
      </EnrollProvider>
    </BrowserRouter>
    </HelmetProvider>
  )
}
