// Animated "movie poster" art. The CSS in styles/posters.css draws and animates each film by class name.
const rep = (count, cls) => Array.from({ length: count }, (_, i) => <i key={i} className={cls} />)

const ART = {
  userdes: <><i className="g" /><b className="rg"><u /><u /><u /></b><i className="nu" /></>,
  expense: <>{rep(6, 'cn')}</>,
  profile: <><i className="bm" /><i className="bm b2" />{rep(6, 'dt')}</>,
  golden: <><i className="ry" /><i className="sn" /><i className="cl" /><i className="cl c2" /><i className="hl" /></>,
  azure: <><i className="cl" /><i className="cl c2" /><i className="cl c3" />{rep(4, 'pk')}</>,
  rpa: <><i className="sc" /><i className="ey" /><i className="ey e2" /><i className="fk" /></>,
  hospital: <><i className="hz" /><i className="cr" /><i className="cr c2" /><i className="rg" /><i className="rg r2" /><b className="tkw"><u /></b><i className="fl" />{rep(7, 'pq')}</>,
}

export default function PosterArt({ film, tag, card = false }) {
  if (!ART[film]) return null
  return (
    <div className={`pz${card ? ' cardz' : ''}`} data-f={film} data-tag={tag} aria-hidden="true">
      {ART[film]}
      <i className="gl" />
    </div>
  )
}
