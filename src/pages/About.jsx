import { useRef, useState } from 'react';
import SEO from '../components/SEO';
import aboutImage from '../assets/images/about.webp';
import { team } from '../content/development';

const values = [
  ['Honesty and transparency', 'We communicate openly about our work and the decisions behind it.'],
  ['Commitment to quality', 'We consider how each design choice will serve the people who live there.'],
  ['Dedicated partnership', 'We work closely with our partners throughout the development process.'],
];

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
      <img src={aboutImage} alt="Modern architecture" />
      <h1>Our Legacy</h1>
    </section>
    <section className="ct-about-story ct-section">
      <div><h2>Our mission</h2><p>We design residential spaces with respect for the landscape and the communities that will call them home.</p>
        <h3>Our beginnings</h3><p>Obsidian is our first project. Its block plan brings the Affordable, Midrange and Luxury home designs into one residential development.</p></div>
      <div><h2>Our values</h2><dl>{values.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl></div>
    </section>
    <section className="ct-directory ct-section" aria-labelledby="team-heading">
      <h2 id="team-heading">Meet the team</h2>
      {['Leadership', 'Project delivery', 'Marketing and administration'].map(group =>
        <section className="ct-team-group" key={group}>
          <h3>{group}</h3>
          <ul>{team.filter(member => member.group === group).map(({name, role, photo}) =>
            <li key={name}>
              {photo ? <button className="ct-portrait-button" type="button" aria-label={'View portrait of ' + name}
                onClick={() => openPortrait({name, role, photo})}><img className="ct-portrait" src={photo} alt="" loading="lazy" decoding="async" /></button> :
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
