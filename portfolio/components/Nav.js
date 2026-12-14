// Floating pill nav, shared by every page.
// title/titleHref: the name on the left. menu: optional dropdown of in-page links.
// actions: pills on the right, [{ label, href, solid, hideSm, current }].
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Mark from './Mark';
import { Chevron } from './Icons';

function NavLink({ href, className, children, ...rest }) {
  if (href.startsWith('/') && !href.startsWith('//')) {
    return (
      <Link href={href} className={className} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className} {...rest}>
      {children}
    </a>
  );
}

export default function Nav({ title, titleHref = '/', back = false, menu, menuLabel = 'Explore', actions = [] }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <nav className="nav" aria-label="Main">
      <NavLink href={titleHref} className="nav-title">
        <Mark />
        {back ? <span className="back hide-sm">Work /</span> : null}
        <span>{title}</span>
      </NavLink>

      {menu && menu.length ? (
        <div className="menu-wrap" ref={wrapRef}>
          <button
            className="pill out"
            type="button"
            aria-expanded={open}
            aria-controls="nav-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {menuLabel} <Chevron />
          </button>
          <div className="menu" id="nav-menu" hidden={!open}>
            {menu.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ))}
          </div>
        </div>
      ) : null}

      {actions.map((a) => (
        <NavLink
          key={a.label}
          href={a.href}
          className={`pill${a.solid ? ' solid' : ''}${a.hideSm ? ' hide-sm' : ''}`}
          aria-current={a.current ? 'page' : undefined}
        >
          {a.label}
        </NavLink>
      ))}
    </nav>
  );
}
