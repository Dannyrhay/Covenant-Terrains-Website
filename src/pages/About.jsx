import { useRef, useState } from 'react';
import SEO from '../components/SEO';
import aboutImage from '../assets/images/about.webp';
import aboutImageSmall from '../assets/images/about-800.webp';
import { FiChevronDown } from 'react-icons/fi';
import { team } from '../content/development';
import { MISSION, BEGINNINGS, VALUES } from '../content/about';

export default function About() {
  const portraitDialog = useRef(null);
  const [selected, setSelected] = useState(null);
  function openPortrait(member) {
    setSelected(member);
    portraitDialog.current.showModal();
  }
  return <div className="ct-about">
    <SEO title="About" description="Meet the Covenant Terrains team behind Obsidian, our first residential project." path="/about" />
    <section className="ct-photo-hero">
      <img src={aboutImage} srcSet={`${aboutImageSmall} 800w, ${aboutImage} 1600w`} sizes="100vw" alt="Modern architecture" fetchPriority="high" />
      <h1>Our Legacy</h1>
    </section>
    <section className="ct-about-story ct-section">
      <div><h2>Our mission</h2><p>{MISSION}</p>
        <h3>Our beginnings</h3><p>{BEGINNINGS}</p></div>
      <div><h2>Our values</h2>
        {/* Native details/summary: keyboard and screen-reader support built in; name= keeps one card open at a time */}
        <div className="ct-values">{VALUES.map(([title, text], i) =>
          <details key={title} name="values" open={i === 0}>
            <summary><span>{String(i + 1).padStart(2, '0')}</span>{title}<FiChevronDown aria-hidden="true" /></summary>
            <p>{text}</p>
          </details>)}
        </div></div>
    </section>
    <section className="ct-directory ct-section" aria-labelledby="team-heading">
      <h2 id="team-heading">Meet the team</h2>
      {['Leadership', 'Project delivery', 'Marketing and administration'].map(group =>
        <section className="ct-team-group" key={group}>
          <h3>{group}</h3>
          <ul>{team.filter(member => member.group === group).map(({name, role, photo, thumb}) =>
            <li key={name}>
              {photo ? <button className="ct-portrait-button" type="button" aria-label={'View portrait of ' + name}
                onClick={() => openPortrait({name, role, photo})}><img className="ct-portrait" src={thumb} alt="" loading="lazy" decoding="async" /></button> :
                <span className="ct-monogram" aria-hidden="true">{name.split(' ').filter((_, i, parts) => !i || i === parts.length - 1).map(word => word[0]).join('')}</span>}
              <div><h4>{name}</h4><p>{role}</p></div>
            </li>)}</ul>
        </section>)}
    </section>
    <dialog ref={portraitDialog} aria-labelledby="portrait-name" className="ct-portrait-dialog">
      {selected && <><img src={selected.photo} alt={selected.name} />
        <div><h2 id="portrait-name">{selected.name}</h2><p>{selected.role}</p>
          <form method="dialog"><button autoFocus type="submit">Close portrait</button></form></div></>}
    </dialog>
  </div>;
}
