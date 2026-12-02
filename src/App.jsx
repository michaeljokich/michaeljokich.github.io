import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Contact from './components/Contact'

function App() {
  return (
    <section id="center">
      <Navbar/>
      <Hero/>
      <About/>
      <Projects/>
      <Experience/>
      <Education/>
      <Contact/>
    </section>
  )
}

export default App
