import { useEffect, useRef } from 'react'

// Full-screen movie-title intro. The click that closes it also starts the music,
// because browsers only allow audio after a user gesture.
export default function Intro({ open, onEnter }) {
  const buttonRef = useRef(null)

  useEffect(() => {
    document.documentElement.style.overflow = 'hidden' // no scrolling behind the intro
    buttonRef.current?.focus()
    return () => { document.documentElement.style.overflow = '' }
  }, [])

  const handleClick = () => {
    document.documentElement.style.overflow = ''
    onEnter()
  }

  return (
    <button id="intro" ref={buttonRef} className={open ? 'open' : ''} onClick={handleClick}>
      <span>
        <em>The portfolio of</em>
        <b>FAIZAL SAHA</b>
        <u></u>
        <em>Web Developer &amp; UI/UX Student</em>
        <br />
        <small>Click to view</small>
      </span>
    </button>
  )
}
