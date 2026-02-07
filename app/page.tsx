import Hero from '../components/Hero'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Services from '../components/Services'
import Team from '../components/Team'
import Promotions from '../components/Promotions'
import WhyChooseUs from '../components/WhyChooseUs'
import Testimonials from '../components/Testimonials'
import CTABanner from '../components/CTABanner'
import Chatbot from '../components/Chatbot'

export default function Page() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <Promotions />
      <WhyChooseUs />
      <Team />
      <Testimonials />
      <CTABanner />
      <Footer />
      <Chatbot />
    </main>
  )
}
