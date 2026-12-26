import { useEffect, useState } from 'react';

// Le rail latéral demande une marge à gauche des projets et assez de hauteur pour se déplier
const RAIL_QUERY = '(min-width: 1024px) and (min-height: 560px)';
const OUTSIDE = { inside: false, active: -1 };

// Indique si l'on défile dans les projets, et lequel est à l'écran (-1 pendant l'introduction)
const useProjectScroll = () => {
  const [state, setState] = useState(OUTSIDE);

  useEffect(() => {
    const section = document.getElementById('projects');
    if (!section) return;
    const chapters = [...section.querySelectorAll('.pj-chapter')];
    const media = window.matchMedia(RAIL_QUERY);

    const update = () => {
      const { top, bottom } = section.getBoundingClientRect();
      const half = window.innerHeight / 2;
      const inside = media.matches && top <= 80 && bottom >= half;
      const active = inside ? chapters.findLastIndex((el) => el.getBoundingClientRect().top <= half) : -1;
      setState((prev) => (prev.inside === inside && prev.active === active ? prev : { inside, active }));
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return state;
};

export default useProjectScroll;
