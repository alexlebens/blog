import type { GlobalConfig, WeatherConfig, NavigationLink } from '@/types/config';

const getSiteURL = () => {
  return 'https://www.alexlebens.dev';
};

const Global: GlobalConfig = {
  name: 'Alex Lebens',
  initials: 'AL',
  email: 'alexander.lebens@gmail.com',
  siteUrl: getSiteURL(),
  rybbitSiteID: '232866b11a77',
};

const Weather: WeatherConfig = {
  location: 'St. Paul, Minnesota',
  timezone: 'America/Chicago',
  latitude: 44.9537,
  longitude: -93.09,
};

const getSEO = (title: string, description: string, url: string | URL) => {
  return {
    title: title,
    description: description,
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      inLanguage: 'en-US',
      '@id': url.toString(),
      url: url.toString(),
      name: `${title} | ${Global.name}`,
      description: description,
      isPartOf: {
        '@type': 'WebSite',
        url: Global.siteUrl,
        name: Global.name,
        description: description,
      },
    },
  };
};

const getPostSlug = (id: string) => {
  return (
    id
      .split('/')
      .pop()
      ?.replace(/\.[^/.]+$/, '') || ''
  );
};

const NavigationLinks: NavigationLink[] = [
  { name: 'Home', url: '/' },
  { name: 'Blog', url: '/blog/' },
  { name: 'Categories', url: '/categories/' },
  { name: 'About Me', url: '/about/' },
];

const FooterLinks: NavigationLink[] = [
  { name: 'RSS', url: '/rss.xml' },
  { name: 'Gitea', url: 'https://gitea.alexlebens.dev' },
  { name: 'Docs', url: 'https://docs.alexlebens.dev' },
];

export { getSiteURL, Global, Weather, getSEO, NavigationLinks, FooterLinks, getPostSlug };
