import { Helmet } from 'react-helmet-async';
import { useContent } from '@/content/ContentContext';

interface Props {
  title?: string;
  description?: string;
  image?: string;
  type?: string;
  jsonLd?: object;
}

/** Per-page meta tags, Open Graph and optional schema.org JSON-LD. */
export default function Seo({
  title,
  description = 'Made-to-order luxury sofas, handcrafted in India. Your design, our craftsmanship.',
  image,
  type = 'website',
  jsonLd,
}: Props) {
  const { settings } = useContent();
  const full = title ? `${title} — ${settings.brandName}` : `${settings.brandName} — ${settings.tagline}`;

  const localBusiness = {
    '@context': 'https://schema.org',
    '@type': 'FurnitureStore',
    name: settings.brandName,
    description,
    telephone: settings.phone,
    email: settings.email,
    address: settings.address,
    openingHours: settings.workingHours,
  };

  return (
    <Helmet>
      <title>{full}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={full} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      {image && <meta property="og:image" content={image} />}
      <meta name="twitter:card" content="summary_large_image" />
      <script type="application/ld+json">{JSON.stringify(jsonLd ?? localBusiness)}</script>
    </Helmet>
  );
}
