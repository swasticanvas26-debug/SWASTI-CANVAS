import type { Metadata } from 'next'
import {
  Calendar,
  Trophy,
  Image as ImageIcon,
  CheckCircle2,
  ChevronRight,
  Info,
  FileText,
  ExternalLink,
  User,
  Palette,
  Upload,
  ShieldCheck,
  ClipboardCheck,
} from 'lucide-react'
import MainLayout from '@/components/layout/MainLayout'
import Navbar from '@/components/layout/Navbar'
import MobileBottomNav from '@/components/layout/MobileBottomNav'
import { getAppUser } from '@/lib/auth'

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://swasticanvas.com'
const GOOGLE_FORM_URL = 'https://forms.gle/yDHafTH9qKYuAN6H6'

export const metadata: Metadata = {
  title: 'National Art Competition Dec 2026 – All Age Groups | Swasti Canvas',
  description:
    'Swasti Canvas presents the National Art Competition (December 2026) across Junior, Sub-Junior, Senior, and Open age groups. Open theme, cash prizes, and E-certificates for all. Register via Google Form!',
  keywords: [
    'national art competition India 2026',
    'art competition for kids India',
    'art competition online India',
    'Swasti Canvas competition',
    'art competition cash prize India',
    'drawing painting competition India',
  ],
  alternates: { canonical: `${BASE_URL}/competition` },
  openGraph: {
    title: 'National Art Competition Dec 2026 – Swasti Canvas',
    description:
      'Art competition across Junior, Sub-Junior, Senior, and Open categories. Open theme, cash prizes, and E-certificates for all. Register via Google Form.',
    url: `${BASE_URL}/competition`,
    siteName: 'Swasti Canvas',
    type: 'website',
    locale: 'en_IN',
    images: [{ url: `${BASE_URL}/logo.jpg`, alt: 'Swasti Canvas National Art Competition' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'National Art Competition Dec 2026 – Swasti Canvas',
    description: 'National art competition with cash prizes. Register via Google Form!',
    images: [`${BASE_URL}/logo.jpg`],
  },
}

const AGE_GROUPS = [
  'Junior (up to 10 years)',
  'Sub-Junior (11–14 years)',
  'Senior (15–18 years)',
  'Open (19 years and above)',
]

const ART_CATEGORIES = [
  'Drawing',
  'Painting',
  'Sketching',
  'Poster Making',
  'Digital Art',
  'Mandala / Madhubani / Folk Art',
  'Other (please specify)',
]

const MEDIUMS = [
  'Pencil',
  'Charcoal',
  'Watercolor',
  'Acrylic',
  'Oil',
  'Poster Color',
  'Digital',
  'Mixed Media',
  'Other',
]

const HEARD_ABOUT_OPTIONS = [
  'Social Media',
  'School/College',
  'Friends',
  'Poster/Banner',
  'Other',
]

const DECLARATIONS = [
  'I confirm that the information provided is correct.',
  'I confirm that the artwork is original and not copied or AI-generated.',
  'I agree to the rules and regulations of the competition.',
  'I allow the organizers to display or share my artwork for promotional purposes.',
]

export default async function CompetitionPage() {
  const user = await getAppUser()

  return (
    <MainLayout>
      <Navbar user={user} />

      <main className="min-h-screen bg-canvas-bg pb-24 md:pb-12">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-teal-900 via-teal-800 to-teal-950 text-white pt-16 sm:pt-20 pb-24 px-4 sm:px-6">
          <div className="absolute inset-0 overflow-hidden opacity-20">
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-teal-500 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-mustard rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-peach rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
          </div>

          <div className="relative max-w-4xl mx-auto text-center z-10 animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs sm:text-sm font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-mustard animate-pulse"></span>
              National Level Event
            </div>
            <h1 className="font-display font-black text-3xl sm:text-5xl md:text-6xl tracking-tight mb-4 sm:mb-6 leading-tight">
              SWASTI CANVAS <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-peach via-mustard to-yellow-300">
                NATIONAL ART COMPETITION
              </span>
            </h1>
            <p className="text-lg sm:text-2xl text-teal-100 font-medium mb-4 max-w-2xl mx-auto">
              &ldquo;Art Work for Everyone&rdquo; — December 2026
            </p>
            <p className="text-sm sm:text-base text-teal-50/90 mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed">
              Thank you for your interest! Please fill in all required fields. Entries received after the deadline will not be accepted.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <a
                href={GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-teal w-full sm:w-auto px-7 sm:px-8 py-3.5 sm:py-4 text-base sm:text-lg font-bold rounded-xl shadow-lg shadow-teal-500/30 hover:scale-105 transition-transform flex items-center justify-center gap-2"
              >
                Register on Google Form <ExternalLink className="w-5 h-5 shrink-0" />
              </a>
              <a
                href="#registration-details"
                className="w-full sm:w-auto px-7 sm:px-8 py-3.5 sm:py-4 text-base sm:text-lg font-bold rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 transition-all text-white flex items-center justify-center gap-2"
              >
                View Form Details <ChevronRight className="w-5 h-5 shrink-0" />
              </a>
            </div>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-3 sm:px-6 -mt-12 relative z-20">
          {/* Quick Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-12 sm:mb-16">
            <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-card border border-canvas-border flex flex-col items-center text-center animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-teal-pale flex items-center justify-center text-teal mb-4">
                <ImageIcon className="w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <h3 className="font-bold text-lg mb-2">Age Groups</h3>
              <p className="text-canvas-muted text-sm leading-relaxed">
                <strong className="text-canvas-dark">Junior</strong> (up to 10) • <strong className="text-canvas-dark">Sub-Junior</strong> (11–14)<br />
                <strong className="text-canvas-dark">Senior</strong> (15–18) • <strong className="text-canvas-dark">Open</strong> (19+)
              </p>
            </div>

            <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-card border border-canvas-border flex flex-col items-center text-center animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-peach-pale flex items-center justify-center text-peach mb-4">
                <Calendar className="w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <h3 className="font-bold text-lg mb-2">Important Dates</h3>
              <p className="text-canvas-muted text-sm leading-relaxed">
                Deadline: <strong className="text-canvas-dark">30.12.2026 (5:00 PM)</strong><br />
                Results: <strong className="text-canvas-dark">04.01.2027</strong>
              </p>
            </div>

            <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-card border border-canvas-border flex flex-col items-center text-center animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-mustard/20 flex items-center justify-center text-mustard mb-4">
                <Trophy className="w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <h3 className="font-bold text-lg mb-2">Prize Pool</h3>
              <p className="text-canvas-muted text-sm leading-relaxed">
                Cash prizes for top 3 winners<br />
                <strong className="text-canvas-dark">E-Certificates</strong> for all!
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 mb-12 sm:mb-16">
            {/* Left Column */}
            <div className="space-y-6 sm:space-y-10 min-w-0">
              {/* Prize Pool Details */}
              <section className="bg-white rounded-3xl p-5 sm:p-8 shadow-card border border-canvas-border relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-mustard/10 rounded-bl-full -z-10"></div>
                <h2 className="font-display font-bold text-xl sm:text-2xl text-canvas-dark mb-6 flex items-center gap-3">
                  <Trophy className="w-6 h-6 text-mustard shrink-0" /> Prize Pool & Rewards
                </h2>
                <div className="space-y-4">
                  {[
                    { rank: '1st Winner', prize: '₹1,100 Cash Prize', cert: 'Winner E-Certificate', color: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
                    { rank: '2nd Winner', prize: '₹500 Cash Prize', cert: 'Winner E-Certificate', color: 'bg-gray-100 text-gray-800 border-gray-200' },
                    { rank: '3rd Winner', prize: '₹300 Cash Prize', cert: 'Winner E-Certificate', color: 'bg-orange-100 text-orange-800 border-orange-200' },
                  ].map((p, i) => (
                    <div key={i} className={`flex flex-wrap items-center justify-between gap-2 p-4 rounded-2xl border ${p.color}`}>
                      <div>
                        <div className="font-bold text-base sm:text-lg">{p.rank}</div>
                        <div className="text-xs sm:text-sm opacity-80">+ {p.cert}</div>
                      </div>
                      <div className="font-black text-xl sm:text-2xl">{p.prize.split(' ')[0]}</div>
                    </div>
                  ))}
                  <div className="flex items-center gap-3 p-4 rounded-2xl bg-teal-pale border border-teal-100 text-teal-900 mt-2">
                    <CheckCircle2 className="w-5 h-5 text-teal shrink-0" />
                    <div>
                      <div className="font-bold">All Participants</div>
                      <div className="text-sm">Digital Participation E-Certificate</div>
                    </div>
                  </div>
                </div>
              </section>

              {/* How to Participate */}
              <section id="how-to-participate" className="bg-white rounded-3xl p-5 sm:p-8 shadow-card border border-canvas-border relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-peach-pale rounded-bl-full -z-10"></div>
                <h2 className="font-display font-bold text-xl sm:text-2xl text-canvas-dark mb-6 flex items-center gap-3">
                  <ClipboardCheck className="w-6 h-6 text-peach shrink-0" /> How to Participate
                </h2>

                <div className="space-y-6 relative before:absolute before:content-[''] before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-peach before:via-mustard before:to-teal">
                  {/* Step 1 */}
                  <div className="relative flex items-start justify-between group">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-peach text-white font-bold shrink-0 shadow-md relative z-10" style={{ backgroundColor: '#F4A47A' }}>
                      1
                    </div>
                    <div className="w-[calc(100%-3.5rem)] p-4 rounded-2xl border border-canvas-border bg-white shadow-sm">
                      <h3 className="font-bold text-base sm:text-lg mb-1">Create Your Artwork</h3>
                      <p className="text-sm text-canvas-muted">
                        Create an original artwork in your chosen category and medium (Online upload or Offline on-the-spot mode).
                      </p>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="relative flex items-start justify-between group">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-mustard text-white font-bold shrink-0 shadow-md relative z-10" style={{ backgroundColor: '#E8843A' }}>
                      2
                    </div>
                    <div className="w-[calc(100%-3.5rem)] p-4 rounded-2xl border border-canvas-border bg-white shadow-sm">
                      <h3 className="font-bold text-base sm:text-lg mb-1">Prepare Your File & Details</h3>
                      <p className="text-sm text-canvas-muted">
                        Save a clear image/scan of your artwork in <strong>JPG, PNG, or PDF</strong> format (max <strong>10 MB</strong>), along with a title and short description (max 100 words).
                      </p>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="relative flex items-start justify-between group">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-teal text-white font-bold shrink-0 shadow-md relative z-10" style={{ backgroundColor: '#2A7D6F' }}>
                      3
                    </div>
                    <div className="w-[calc(100%-3.5rem)] p-4 rounded-2xl border border-canvas-border bg-white shadow-sm">
                      <h3 className="font-bold text-base sm:text-lg mb-1">Register via Google Form</h3>
                      <p className="text-sm text-canvas-muted">
                        Fill in all required fields, accept the declarations, and upload your artwork on our official Google Form before the deadline.
                      </p>
                    </div>
                  </div>
                </div>

                <a
                  href={GOOGLE_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 btn-teal w-full py-3.5 sm:py-4 flex items-center justify-center gap-2 text-base sm:text-lg font-bold"
                >
                  <ExternalLink className="w-5 h-5 shrink-0" /> Register via Google Form
                </a>
                <p className="text-xs text-canvas-muted text-center mt-2.5 break-all">
                  Official Form Link:{' '}
                  <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer" className="text-teal font-medium hover:underline">
                    {GOOGLE_FORM_URL}
                  </a>
                </p>
              </section>
            </div>

            {/* Right Column */}
            <div className="space-y-6 sm:space-y-10 min-w-0">
              {/* Fee Structure */}
              <section id="entry-fee" className="bg-white rounded-3xl p-5 sm:p-8 shadow-card border border-canvas-border relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-teal-pale rounded-bl-full -z-10"></div>
                <div className="mb-6">
                  <h2 className="font-display font-bold text-xl sm:text-2xl text-canvas-dark flex items-center gap-3">
                    <FileText className="w-6 h-6 text-teal shrink-0" /> Entry Fee Structure
                  </h2>
                  <p className="text-sm text-mustard font-semibold mt-1">✨ Limited Time Discount Applied!</p>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-canvas-border">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-canvas-bg text-canvas-dark">
                      <tr>
                        <th className="px-4 sm:px-6 py-3.5 sm:py-4 font-bold border-b border-canvas-border">Number of Artworks</th>
                        <th className="px-4 sm:px-6 py-3.5 sm:py-4 font-bold border-b border-canvas-border">Standard Fee</th>
                        <th className="px-4 sm:px-6 py-3.5 sm:py-4 font-bold border-b border-canvas-border text-teal">Discounted Fee</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-canvas-border">
                      {[
                        { num: '1 Artwork', old: '₹300', new: '₹150' },
                        { num: '2 Artworks', old: '₹600', new: '₹270' },
                        { num: '3 Artworks', old: '₹900', new: '₹390' },
                        { num: '4 Artworks', old: '₹1200', new: '₹500' },
                        { num: '5 Artworks', old: '₹1600', new: '₹600' },
                        { num: '10 Artworks', old: '₹3000', new: '₹1000' },
                      ].map((row, i) => (
                        <tr key={i} className="hover:bg-canvas-bg transition-colors">
                          <td className="px-4 sm:px-6 py-3.5 sm:py-4 font-medium text-canvas-dark">{row.num}</td>
                          <td className="px-4 sm:px-6 py-3.5 sm:py-4 text-canvas-muted line-through">{row.old}</td>
                          <td className="px-4 sm:px-6 py-3.5 sm:py-4 font-bold text-teal text-base">{row.new}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* T&C */}
              <section className="bg-white rounded-3xl p-5 sm:p-8 shadow-card border border-canvas-border">
                <h2 className="font-display font-bold text-xl text-canvas-dark mb-6 flex items-center gap-3">
                  <Info className="w-5 h-5 text-canvas-muted shrink-0" /> Terms & Conditions
                </h2>

                <div className="space-y-4 text-sm text-canvas-muted">
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-teal mt-2 shrink-0"></div>
                    <div><strong className="text-canvas-dark">Eligibility:</strong> Open across four age groups: Junior (up to 10 years), Sub-Junior (11–14 years), Senior (15–18 years), and Open (19 years and above). Guardian details and consent are applicable for participants under 18.</div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-teal mt-2 shrink-0"></div>
                    <div><strong className="text-canvas-dark">Deadline:</strong> Entries received after the deadline will not be accepted.</div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-teal mt-2 shrink-0"></div>
                    <div><strong className="text-canvas-dark">Originality:</strong> All entries must be original creations. Copied, traced, or AI-generated work will lead to immediate disqualification.</div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-teal mt-2 shrink-0"></div>
                    <div><strong className="text-canvas-dark">Prize Disbursement:</strong> Cash prizes and E-Certificates will be distributed to winners via email/digital transfer after final judging results are declared. Account details of the winner/guardian will be asked later.</div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-teal mt-2 shrink-0"></div>
                    <div><strong className="text-canvas-dark">Submission Format:</strong> Registrations are accepted via the official Google Form. Files must be uploaded in JPG, PNG, or PDF format (max 10 MB).</div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-teal mt-2 shrink-0"></div>
                    <div><strong className="text-canvas-dark">Fee Policy:</strong> Entry fees are strictly non-refundable and non-transferable under any circumstances once registered.</div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-teal mt-2 shrink-0"></div>
                    <div><strong className="text-canvas-dark">Copyright & Usage:</strong> Participants retain ownership of their artwork, but Swasti Canvas reserves the right to display submissions on social media channels, promotional posters, and the official website.</div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-teal mt-2 shrink-0"></div>
                    <div><strong className="text-canvas-dark">Judging Criteria:</strong> Evaluation will be based on creativity, original interpretation of theme, technique, and overall artistic impact. The decision of the Swasti Canvas judging panel is final and binding.</div>
                  </div>
                </div>
              </section>
            </div>
          </div>

          {/* Registration Form Details (All 5 Sections) */}
          <section id="registration-details" className="bg-white rounded-3xl p-5 sm:p-8 shadow-card border border-canvas-border mb-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-canvas-border">
              <div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-canvas-dark">
                  Registration Form Details
                </h2>
                <p className="text-canvas-muted text-sm sm:text-base mt-1">
                  Thank you for your interest! Please fill in all required fields. Entries received after the deadline will not be accepted.
                </p>
              </div>
              <a
                href={GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-teal shrink-0 w-full md:w-auto px-6 py-3 flex items-center justify-center gap-2 font-bold whitespace-nowrap"
              >
                Open Google Form <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {/* Section 1: Participant Details */}
              <div className="bg-canvas-bg/70 rounded-2xl p-4 sm:p-6 border border-canvas-border">
                <h3 className="font-display font-bold text-lg text-canvas-dark mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-teal shrink-0" />
                  Section 1: Participant Details
                </h3>
                <ul className="space-y-2.5 text-sm">
                  {[
                    { field: 'Full Name', meta: 'Short answer', required: true },
                    { field: 'Date of Birth', meta: 'Date', required: true },
                    { field: 'Gender', meta: 'Multiple choice: Female / Male / Other / Prefer not to say', required: false },
                    { field: 'Email Address', meta: 'Short answer, with email validation', required: true },
                    { field: 'Mobile / WhatsApp Number', meta: 'Short answer, with number validation (10 digits)', required: true },
                    { field: 'City and State', meta: 'Short answer', required: true },
                    { field: 'School / College / Organization Name', meta: 'Short answer', required: true },
                  ].map((item) => (
                    <li key={item.field} className="bg-white rounded-xl p-3 border border-canvas-border/70">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-canvas-dark">{item.field}</span>
                        {item.required && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-50 text-red-600 border border-red-100">
                            Required
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-canvas-muted mt-0.5">{item.meta}</p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Section 2: Category and Participation */}
              <div className="bg-canvas-bg/70 rounded-2xl p-4 sm:p-6 border border-canvas-border">
                <h3 className="font-display font-bold text-lg text-canvas-dark mb-4 flex items-center gap-2">
                  <Palette className="w-5 h-5 text-mustard shrink-0" />
                  Section 2: Category and Participation
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="bg-white rounded-xl p-3 border border-canvas-border/70">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="font-semibold text-canvas-dark">Age Group (Multiple choice)</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-50 text-red-600 border border-red-100">
                        Required
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {AGE_GROUPS.map((g) => (
                        <span key={g} className="text-xs bg-teal-pale text-teal font-medium px-2.5 py-1 rounded-full">
                          {g}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-3 border border-canvas-border/70">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="font-semibold text-canvas-dark">Art Category (Multiple choice)</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-50 text-red-600 border border-red-100">
                        Required
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {ART_CATEGORIES.map((c) => (
                        <span key={c} className="text-xs bg-peach-pale text-orange-800 font-medium px-2.5 py-1 rounded-full">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-3 border border-canvas-border/70">
                    <div className="font-semibold text-canvas-dark mb-2">Medium Used (Checkboxes)</div>
                    <div className="flex flex-wrap gap-1.5">
                      {MEDIUMS.map((m) => (
                        <span key={m} className="text-xs bg-canvas-bg text-canvas-dark border border-canvas-border px-2.5 py-1 rounded-full">
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-3 border border-canvas-border/70">
                    <div className="font-semibold text-canvas-dark mb-1">Mode of Participation (Multiple choice)</div>
                    <p className="text-xs text-canvas-muted">Online (upload artwork) / Offline (on-the-spot)</p>
                  </div>
                </div>
              </div>

              {/* Section 3: Artwork Submission */}
              <div className="bg-canvas-bg/70 rounded-2xl p-4 sm:p-6 border border-canvas-border">
                <h3 className="font-display font-bold text-lg text-canvas-dark mb-4 flex items-center gap-2">
                  <Upload className="w-5 h-5 text-teal shrink-0" />
                  Section 3: Artwork Submission
                </h3>
                <ul className="space-y-2.5 text-sm">
                  {[
                    { field: 'Title of Your Artwork', meta: 'Short answer', required: true },
                    { field: 'Short Description or Concept (max 100 words)', meta: 'Paragraph', required: true },
                    { field: 'Upload Your Artwork', meta: 'File upload (JPG/PNG/PDF, max 10 MB)', required: true },
                    { field: 'Size of Artwork', meta: 'Short answer (e.g., A3, 12×16 inches)', required: false },
                    { field: 'Is this artwork your original creation?', meta: 'Multiple choice: Yes / No', required: true },
                  ].map((item) => (
                    <li key={item.field} className="bg-white rounded-xl p-3 border border-canvas-border/70">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-canvas-dark">{item.field}</span>
                        {item.required && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-50 text-red-600 border border-red-100">
                            Required
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-canvas-muted mt-0.5">{item.meta}</p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Section 4: Guardian Details */}
              <div className="bg-canvas-bg/70 rounded-2xl p-4 sm:p-6 border border-canvas-border">
                <h3 className="font-display font-bold text-lg text-canvas-dark mb-1 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-blue-accent shrink-0" />
                  Section 4: Guardian Details
                </h3>
                <p className="text-xs text-canvas-muted mb-4">For participants under 18 years of age</p>
                <ul className="space-y-2.5 text-sm">
                  <li className="bg-white rounded-xl p-3 border border-canvas-border/70">
                    <span className="font-semibold text-canvas-dark">Parent/Guardian Name</span>
                    <p className="text-xs text-canvas-muted mt-0.5">Short answer</p>
                  </li>
                  <li className="bg-white rounded-xl p-3 border border-canvas-border/70">
                    <span className="font-semibold text-canvas-dark">Parent/Guardian Contact Number</span>
                    <p className="text-xs text-canvas-muted mt-0.5">Short answer</p>
                  </li>
                  <li className="bg-white rounded-xl p-3 border border-canvas-border/70">
                    <span className="font-semibold text-canvas-dark">Parent/Guardian Consent</span>
                    <p className="text-xs text-canvas-muted mt-1 italic">
                      Checkbox: &ldquo;I give permission for my child to participate in this competition.&rdquo;
                    </p>
                  </li>
                </ul>
              </div>

              {/* Section 5: Declaration and Consent */}
              <div className="md:col-span-2 bg-canvas-bg/70 rounded-2xl p-4 sm:p-6 border border-canvas-border">
                <h3 className="font-display font-bold text-lg text-canvas-dark mb-4 flex items-center gap-2">
                  <ClipboardCheck className="w-5 h-5 text-teal shrink-0" />
                  Section 5: Declaration and Consent
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="bg-white rounded-xl p-4 border border-canvas-border/70">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="font-semibold text-canvas-dark">Declaration (Checkboxes, all)</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-50 text-red-600 border border-red-100">
                        Required
                      </span>
                    </div>
                    <ul className="space-y-2">
                      {DECLARATIONS.map((d) => (
                        <li key={d} className="flex items-start gap-2 text-xs sm:text-sm text-canvas-muted">
                          <CheckCircle2 className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-white rounded-xl p-4 border border-canvas-border/70">
                      <div className="font-semibold text-canvas-dark mb-2">
                        How did you hear about this competition? (Dropdown)
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {HEARD_ABOUT_OPTIONS.map((opt) => (
                          <span key={opt} className="text-xs bg-canvas-bg text-canvas-dark border border-canvas-border px-2.5 py-1 rounded-full">
                            {opt}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white rounded-xl p-4 border border-canvas-border/70">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <span className="font-semibold text-canvas-dark">Any questions or comments for the organizers?</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-100 text-canvas-muted">
                          Optional
                        </span>
                      </div>
                      <p className="text-xs text-canvas-muted">Paragraph</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Registration CTA */}
            <div className="mt-6 sm:mt-8 bg-teal-pale border border-teal/20 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <div>
                <div className="font-display font-bold text-lg text-canvas-dark">
                  Ready to Submit Your Entry?
                </div>
                <p className="text-sm text-canvas-muted mt-0.5">
                  All registrations are collected securely through our official Google Form.
                </p>
              </div>
              <a
                href={GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-teal w-full sm:w-auto px-7 py-3.5 text-base font-bold shrink-0 flex items-center justify-center gap-2 whitespace-nowrap"
              >
                Register on Google Form <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </section>
        </div>
      </main>

      <MobileBottomNav />
    </MainLayout>
  )
}
