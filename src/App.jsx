import { useEffect, useState } from 'react'
import useTheme from './hooks/useTheme'
import useMusic from './hooks/useMusic'
import SkyCanvas from './components/SkyCanvas'
import Intro from './components/Intro'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import MusicButton from './components/MusicButton'

export default function App() {
  const [dark, toggleTheme] = useTheme()
  const { playing, toggle: toggleMusic, start: startMusic } = useMusic()
  // 'show' -> intro covers the page, 'open' -> intro is fading out, 'gone' -> intro removed
  const [intro, setIntro] = useState('show')

  // Clicking the intro is the user gesture that lets the music start
  const handleEnter = () => {
    setIntro('open')
    startMusic()
  }

  useEffect(() => {
    if (intro !== 'open') return
    const id = setTimeout(() => setIntro('gone'), 1300)
    return () => clearTimeout(id)
  }, [intro])

  return (
    <>
      <SkyCanvas dark={dark} />
      {intro !== 'gone' && <Intro open={intro === 'open'} onEnter={handleEnter} />}
      <Navbar dark={dark} onToggleTheme={toggleTheme} />
      <main>
        <Hero entered={intro !== 'show'} />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <MusicButton playing={playing} onToggle={toggleMusic} />
    </>
  )
}
