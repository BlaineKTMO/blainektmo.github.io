import Head from 'next/head';
import { profile } from '../data/profile';

const SITE_NAME = 'Blaine Oania';

export default function SEO({
  title,
  description = 'Blaine Oania is a robotics engineer in Detroit working on perception, autonomy and teleoperation.',
  path = '/',
  image = '/og.png',
  type = 'website',
  jsonLd = null,
}) {
  const fullTitle = title ? `${title} · ${SITE_NAME}` : `${SITE_NAME} · Robotics engineer`;
  const url = `${profile.site}${path}`;
  const imageUrl = image.startsWith('http') ? image : `${profile.site}${image}`;
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.role,
    url: profile.site,
    sameAs: [profile.github, profile.linkedin],
  };

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      <meta name="theme-color" content="#F3F1EA" />
      <link rel="canonical" href={url} />
      <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imageUrl} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd || person) }}
      />
    </Head>
  );
}
