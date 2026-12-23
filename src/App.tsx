import { About, Industries, Process, Services, Why } from './components/Sections'
import { Contact, Quote } from './components/Forms'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Industries />
        <Why />
        <Process />
        <Quote />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
