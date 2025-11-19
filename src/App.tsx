import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import About from './components/About'
import Themes from './components/Themes'
import Keynote from './components/Keynote'
import CFP from './components/CFP'
import Schedule from './components/Schedule'
import Venue from './components/Venue'
import Sponsors from './components/Sponsors'
import Pricing from './components/Pricing'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div style={{ fontFamily: 'Inter, sans-serif' }}>
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Themes />
      <Keynote />
      <CFP />
      <Schedule />
      <Venue />
      <Sponsors />
      <Pricing />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
