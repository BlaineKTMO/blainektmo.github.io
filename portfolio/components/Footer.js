import Link from 'next/link';
import Mark from './Mark';
import { profile } from '../data/profile';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-name">
            <Mark light />
            {profile.name}
          </div>
          <nav className="foot-links" aria-label="Footer">
            <Link href="/projects">Work</Link>
            <Link href="/about">About</Link>
            <a href={`mailto:${profile.email}`}>Email</a>
            <a href={profile.github}>GitHub</a>
            <a href={profile.linkedin}>LinkedIn</a>
            <a href={profile.dexteris}>DexterisAI</a>
          </nav>
        </div>
        <div className="foot-bottom">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <p>{profile.location}</p>
        </div>
      </div>
    </footer>
  );
}
