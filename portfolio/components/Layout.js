// Shell for the home, about and work pages: nav, main, footer.
import Nav from './Nav';
import Footer from './Footer';
import { profile } from '../data/profile';

export default function Layout({ current, children }) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav
        title={profile.name}
        actions={[
          { label: 'Work', href: '/projects', current: current === 'work' },
          { label: 'About', href: '/about', current: current === 'about' },
          { label: 'GitHub', href: profile.github, hideSm: true },
          { label: 'Contact', href: '/#contact', solid: true },
        ]}
      />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
