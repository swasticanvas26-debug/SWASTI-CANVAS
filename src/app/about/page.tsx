import type { Metadata } from 'next'
import MainLayout from '@/components/layout/MainLayout'
import Navbar from '@/components/layout/Navbar'
import MobileBottomNav from '@/components/layout/MobileBottomNav'
import { getAppUser } from '@/lib/auth'

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://swasticanvas.com'

export const metadata: Metadata = {
  title: 'About Us – Our Story & Mission | Swasti Canvas',
  description:
    'Learn about Swasti Canvas – India’s vibrant online art platform based in Haryana, India (MSME Reg. UDYAM-HR-16-0053232). We celebrate and promote Indian art, connecting emerging and established artists with art lovers and collectors across India and beyond.',
  keywords: [
    'about Swasti Canvas',
    'Indian art platform',
    'art marketplace India',
    'Haryana art gallery',
    'buy Indian art online',
    'Indian artists platform',
    'art work for everyone',
    'UDYAM-HR-16-0053232',
  ],
  alternates: { canonical: `${BASE_URL}/about` },
  openGraph: {
    title: 'About Swasti Canvas – Art Work for Everyone',
    description:
      'Swasti Canvas is a vibrant art platform based in Haryana, India (MSME UDYAM-HR-16-0053232), dedicated to celebrating, promoting, and making Indian art accessible to all.',
    url: `${BASE_URL}/about`,
    siteName: 'Swasti Canvas',
    type: 'website',
    locale: 'en_IN',
    images: [{ url: `${BASE_URL}/logo.jpg`, alt: 'Swasti Canvas – Indian Art Marketplace' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Swasti Canvas – Art Work for Everyone',
    description: 'India’s vibrant art platform connecting artists and art lovers.',
    images: [`${BASE_URL}/logo.jpg`],
  },
}

export const dynamic = 'force-dynamic'

export default async function AboutPage() {
  const user = await getAppUser()

  return (
    <MainLayout>
      <Navbar user={user} />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 md:pt-20 pb-24 md:pb-20 animate-fade-in">
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-canvas-dark mb-3 sm:mb-4">About Us</h1>
        <p className="text-canvas-muted mb-6 sm:mb-10 text-sm sm:text-base">Art Work for Everyone.</p>
        
        <div className="space-y-5 sm:space-y-6 bg-white/60 backdrop-blur-md rounded-2xl p-5 sm:p-6 md:p-10 shadow-card border border-canvas-border text-canvas-muted text-sm sm:text-base leading-relaxed">
          
          <p>
            <strong className="text-canvas-dark font-bold">Swasti Canvas</strong> is a vibrant art platform based in <strong className="text-canvas-dark font-bold">Haryana, India</strong> registered as MSME vide <strong className="text-canvas-dark font-bold break-all">UDYAM-HR-16-0053232</strong>, dedicated to celebrating, promoting, and making Indian art accessible to all. Guided by our belief that <strong className="text-canvas-dark font-bold">“Art Work for Everyone,”</strong> we aim to create meaningful connections between artists, art lovers, collectors, connoisseurs, and enthusiasts across India and beyond.
          </p>
          
          <p>
            We believe art is not just limited to galleries or collectors—it is an experience that can inspire, connect, and enrich everyone. Every artwork itself tells a unique story: a story of heritage, culture, imagination, innovation, emotion, and bold creativity. At Swasti Canvas, we strive to bring these stories closer to people and encourage a deeper appreciation of Indian art and its diverse rich artistic traditions and heritage.
          </p>
          
          <p>
            Swasti Canvas provides a platform for <strong className="text-canvas-dark font-bold">emerging, mid-career, and established artists</strong> to showcase their creativity and reach a wider audience and viewers. Our thoughtfully curated collection brings together diverse artistic expressions, allowing art enthusiasts and collectors to discover original and inspiring works by talented artists across spectrum.
          </p>
          
          <p>
            Born out of a deep love for Indian art and a vision to share its creative richness with the world, <strong className="text-canvas-dark font-bold">Swasti Canvas is more than an art platform—it is a space for artistic discovery, dialogue, and engagement.</strong> We are committed to nurturing meaningful relationships between artists and its lovers while supporting talented artists in their creative journeys.
          </p>
          
          <p>
            Imagine entering a space where every piece of art speaks to you—where tradition meets contemporary expression, heritage blends with innovation, and creativity knows no boundaries. That is the spirit of Swasti Canvas.
          </p>
          
          <p>
            Our mission is to make art more approachable, accessible, and engaging while promoting exceptional artistic talent. We endeavor to create a welcoming space where everyone—from a first-time art enthusiast to a seasoned collector—can discover, appreciate, and connect with art.
          </p>
          
          <p>
            At Swasti Canvas, we celebrate creativity in all its forms and believe that art has the power to inspire, connect, and transform any human and society.
          </p>

          <p className="text-lg sm:text-xl font-display font-bold text-teal mt-6 sm:mt-8 text-center">
            Swasti Canvas — Art Work for Everyone
          </p>

        </div>
      </div>
      <MobileBottomNav />
    </MainLayout>
  )
}
