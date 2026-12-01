export const AMAZON_AFFILIATE_TAG = 'bastelar-21';
export const AMAZON_ES_ORIGIN = 'https://www.amazon.es';

/**
 * Forces every Amazon product or search URL to point exclusively to
 * https://www.amazon.es and include the Amazon Spain affiliate tag=bastelar-21.
 */
export function buildAmazonEsAffiliateUrl(urlOrQuery: string): string {
  const trimmed = urlOrQuery.trim();
  try {
    const parsed = new URL(trimmed);
    parsed.protocol = 'https:';
    parsed.hostname = 'www.amazon.es';
    parsed.searchParams.set('tag', AMAZON_AFFILIATE_TAG);
    return parsed.toString();
  } catch {
    const searchUrl = new URL('/s', AMAZON_ES_ORIGIN);
    searchUrl.searchParams.set('k', trimmed);
    searchUrl.searchParams.set('tag', AMAZON_AFFILIATE_TAG);
    return searchUrl.toString();
  }
}
