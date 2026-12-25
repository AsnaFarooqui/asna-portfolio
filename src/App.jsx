import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Strengths from './components/Strengths.jsx'
import Projects from './components/Projects.jsx'
import Experience from './components/Experience.jsx'
import Skills from './components/Skills.jsx'
import Education from './components/Education.jsx'
import Interests from './components/Interests.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  return (
    <div className="page">
      <Nav />
      <main>
        <Hero />
        <Strengths />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Interests />
        <Contact />
      </main>
      <footer className="footer">Asna Farooqui</footer>
    </div>
  )
}
