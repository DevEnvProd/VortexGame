import { Article } from '../types';
import { LIFESTYLE_ARTICLES, CATEGORY_ARTICLES } from '../data';
import { CASINO_ARTICLES } from '../casinoArticles';

// Slugifier function to convert text to clean SEO-friendly path slugs
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')     // Remove non-word characters (except spaces and dashes)
    .replace(/[\s_]+/g, '-')       // Replace spaces and underscores with dashes
    .replace(/^-+|-+$/g, '');      // Trim leading/trailing dashes
}

// Master compilation of all articles across the Vortex platform
export const ALL_ARTICLES: Article[] = [
  ...LIFESTYLE_ARTICLES,
  ...CATEGORY_ARTICLES.rpg,
  ...CATEGORY_ARTICLES.esports,
  ...CATEGORY_ARTICLES.indie,
  ...CASINO_ARTICLES,
];

// Look up article by its slugified path
export function getArticleBySlug(slug: string): Article | undefined {
  const cleanSlug = slug.toLowerCase().trim();
  return ALL_ARTICLES.find(article => slugify(article.title) === cleanSlug);
}

// Map slug to category if the slug matches a category name
export const CATEGORY_SLUGS: Record<string, string> = {
  'lifestyle': 'lifestyle',
  'rpg': 'rpg',
  'esports': 'esports',
  'indie': 'indie',
  'casino': 'casino',
};

// Update page SEO metadata dynamically in real-time
export function updateMetaTags(title: string, description: string, path: string) {
  // 1. Update Title
  document.title = `${title} | Vortex Game`;

  // Helper to get or create element
  const getOrCreateMeta = (attributeName: string, attributeValue: string, contentAttr: string = 'content') => {
    let el = document.querySelector(`meta[${attributeName}="${attributeValue}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attributeName, attributeValue);
      document.head.appendChild(el);
    }
    return el;
  };

  // 2. Standard Meta Description
  const metaDesc = getOrCreateMeta('name', 'description');
  metaDesc.setAttribute('content', description);

  // 3. OpenGraph tags
  const ogTitle = getOrCreateMeta('property', 'og:title');
  ogTitle.setAttribute('content', `${title} | Vortex Game`);

  const ogDesc = getOrCreateMeta('property', 'og:description');
  ogDesc.setAttribute('content', description);

  const absoluteUrl = `https://vortexgame.sbs${path}`;
  const ogUrl = getOrCreateMeta('property', 'og:url');
  ogUrl.setAttribute('content', absoluteUrl);

  const ogType = getOrCreateMeta('property', 'og:type');
  ogType.setAttribute('content', path === '/' || CATEGORY_SLUGS[path.substring(1)] ? 'website' : 'article');

  // 4. Canonical Link Tag
  let canonicalLink = document.querySelector('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', absoluteUrl);
}
