// Music state lives in App (useMusic) so the Intro and this button share it
export default function MusicButton({ playing, onToggle }) {
  return (
    <button id="mu" type="button" onClick={onToggle} aria-pressed={playing} aria-label={playing ? 'Turn music off' : 'Turn music on'}>
      <span className="eq"><i></i><i></i><i></i><i></i></span>
      <span className="t">{playing ? 'Music on' : 'Music off'}</span>
    </button>
  )
}
