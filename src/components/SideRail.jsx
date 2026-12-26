import React from 'react';
import { Cpu, House, Mail, Route } from 'lucide-react';

// Mêmes projets et mêmes teintes que la section Projets, dans le même ordre
const PROJECTS = [
  { label: "Emplois du temps de l'IUT", tint: '168, 30, 36' },
  { label: 'Site du club de badminton', tint: '22, 163, 74' },
  { label: 'RGU Aberdeen', tint: '113, 33, 119' },
  { label: 'Questionary', tint: '168, 30, 36' },
];

const RailLink = ({ label, children, ...props }) => (
  <a className="rail-link" aria-label={label} {...props}>
    {children}
    <span className="rail-tip" aria-hidden="true">{label}</span>
  </a>
);

// Version verticale de la barre, dans la marge de gauche, pendant le défilement des projets
const SideRail = ({ open, active }) => (
  <div className={`rail ${open ? 'rail--open' : ''}`} inert={!open}>
    <div className="rail-panel" />
    <nav className="rail-items" aria-label="Navigation pendant les projets">
      <a href="#home" className="rail-logo" aria-label="Milan Loï, retour à l'accueil">
        M<span>L</span>
      </a>
      <RailLink href="#home" label="Accueil"><House size={18} /></RailLink>
      <span className="rail-sep" />
      {PROJECTS.map((project, i) => (
        <RailLink
          key={project.label}
          href={`#projet-${i + 1}`}
          label={project.label}
          aria-current={i === active ? 'true' : undefined}
          style={{ '--tint': project.tint }}
        >
          <span className="rail-number">{i + 1}</span>
        </RailLink>
      ))}
      <span className="rail-sep" />
      <RailLink href="#skills" label="Compétences"><Cpu size={18} /></RailLink>
      <RailLink href="#timeline" label="Parcours"><Route size={18} /></RailLink>
      <span className="rail-sep" />
      <RailLink href="mailto:milan.loi@outlook.com" label="Parlons-en"><Mail size={18} /></RailLink>
    </nav>

    <style dangerouslySetInnerHTML={{
      __html: `
      /* La barre du haut se replie sur son logo et glisse vers la marge ; le rail se déplie depuis ce même point.
         Au retour, le chemin est inversé. Des transitions, pas des keyframes : on peut changer de sens en route. */
      .topbar { clip-path: inset(-40px round 60px); }
      .topbar--away {
        transform: translateX(calc(474px - 50vw));
        clip-path: inset(0 calc(100% - 56px) 0 0 round 28px);
        opacity: 0;
        visibility: hidden;
      }
      .topbar > * { transition: opacity 160ms var(--ease-out) !important; }
      .topbar--away > * { opacity: 0 !important; }

      .rail {
        position: absolute;
        top: 0;
        left: 24px;
        width: 56px;
        visibility: hidden;
        transition: visibility 0s 260ms;
      }
      .rail--open { visibility: visible; pointer-events: auto; transition-delay: 0s; }
      .rail-panel {
        position: absolute;
        inset: 0;
        border-radius: 28px;
        border: 1px solid var(--border-color);
        background: var(--navbar-bg-scrolled);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.05);
        opacity: 0;
        clip-path: inset(0 0 calc(100% - 56px) 0 round 28px);
        transition: clip-path 260ms var(--ease-in-out), opacity 120ms var(--ease-out) 140ms;
      }
      .rail--open .rail-panel {
        opacity: 1;
        clip-path: inset(-40px round 60px);
        transition: clip-path 420ms var(--ease-out) 200ms, opacity 120ms var(--ease-out) 160ms;
      }
      .rail-items { position: relative; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 0 0 10px; }
      .rail-items > * { opacity: 0; transform: translateY(-8px); transition: opacity 120ms var(--ease-out), transform 160ms var(--ease-out); }
      .rail--open .rail-items > * { opacity: 1; transform: none; transition: opacity 220ms var(--ease-out), transform 260ms var(--ease-out); transition-delay: calc(200ms + var(--i, 0) * 30ms); }
      ${Array.from({ length: 11 }, (_, i) => `.rail-items > :nth-child(${i + 2}) { --i: ${i + 1}; }`).join('\n      ')}

      .rail-logo {
        display: grid;
        place-items: center;
        width: 56px;
        height: 56px;
        font-family: var(--font-title);
        font-size: 1.1rem;
        font-weight: 800;
        letter-spacing: -0.02em;
        color: var(--text-primary);
        text-decoration: none;
        grid-auto-flow: column;
        justify-content: center;
      }
      .rail-logo span { color: var(--accent); font-weight: 400; }
      .rail-sep { width: 20px; height: 1px; margin: 4px 0; background: var(--border-color); }
      .rail-link {
        position: relative;
        display: grid;
        place-items: center;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        color: var(--text-secondary);
        text-decoration: none;
      }
      .rail-number {
        display: grid;
        place-items: center;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        font-family: var(--font-subtitle);
        font-size: 0.9rem;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        transition: background-color var(--duration-normal) var(--ease-out), color var(--duration-normal) var(--ease-out);
      }
      .rail-link[aria-current] .rail-number { background: rgb(var(--tint)); color: #fff; }
      .rail-link:focus-visible, .rail-logo:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; border-radius: 50%; }
      .rail-link:active .rail-number, .rail-link:active svg { transform: scale(0.94); }

      .rail-tip {
        position: absolute;
        left: calc(100% + 14px);
        top: 50%;
        padding: 6px 12px;
        border-radius: 50px;
        background: var(--bg-inverse);
        color: var(--text-inverse);
        font-family: var(--font-subtitle);
        font-size: 0.82rem;
        font-weight: 600;
        white-space: nowrap;
        pointer-events: none;
        opacity: 0;
        transform: translate(-4px, -50%);
        transition: opacity var(--duration-fast) var(--ease-out), transform var(--duration-fast) var(--ease-out);
      }
      .rail-link:focus-visible .rail-tip { opacity: 1; transform: translate(0, -50%); }
      @media (hover: hover) and (pointer: fine) {
        .rail-link:hover { color: var(--text-primary); background-color: var(--accent-light); }
        .rail-link:hover .rail-tip { opacity: 1; transform: translate(0, -50%); }
      }

      /* Quand la marge naturelle est trop étroite, les projets laissent la place au rail */
      @media (min-width: 1024px) and (max-width: 1423px) and (min-height: 560px) {
        #projects .pj-sheet { padding-left: 104px; }
        #projects .pj-poster { padding-left: 80px; }
      }

      /* Mouvement réduit : simple fondu, rien ne se déplace */
      @media (prefers-reduced-motion: reduce) {
        .topbar--away { transform: none; clip-path: inset(-40px round 60px); }
        .rail-panel, .rail--open .rail-panel { clip-path: none; transition: opacity 200ms ease; }
        .rail-items > *, .rail--open .rail-items > * { transform: none; transition: opacity 200ms ease; }
      }
    ` }} />
  </div>
);

export default SideRail;
