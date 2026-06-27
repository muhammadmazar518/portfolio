import { Helmet } from 'react-helmet-async';
import { personalInfo } from '../data/portfolioData';

export default function SEO({ title, description }) {
  const fullTitle = title ? `${title} | ${personalInfo.name}` : `${personalInfo.name} | Full Stack Developer`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description || personalInfo.tagline} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description || personalInfo.tagline} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description || personalInfo.tagline} />
    </Helmet>
  );
}
