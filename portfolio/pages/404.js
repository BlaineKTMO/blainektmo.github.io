import Link from 'next/link';
import SEO from '../lib/seo';
import Layout from '../components/Layout';

export default function NotFound() {
  return (
    <Layout>
      <SEO title="Not found" />
      <section className="hero g-light" style={{ minHeight: '70vh' }}>
        <div className="wrap">
          <p className="label">404</p>
          <h1 className="display">
            Wrong turn.
            <b>Recalculating.</b>
          </h1>
          <div className="actions">
            <Link href="/" className="btn">
              Back home
            </Link>
            <Link href="/projects" className="btn out">
              See the work
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
