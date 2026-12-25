import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Tools from './components/Tools.jsx'
import Projects from './components/Projects.jsx'
import Experience from './components/Experience.jsx'
import Skills from './components/Skills.jsx'
import Education from './components/Education.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  return (
    <div className="w">
      <Nav />
      <Hero />
      <Tools />
      <main>
        <Projects />
        <Experience />
        <section id="skills" className="two">
          <Skills />
          <Education />
        </section>
        <Contact />
      </main>
      <footer>Asna Farooqui</footer>
    </div>
  )
}
