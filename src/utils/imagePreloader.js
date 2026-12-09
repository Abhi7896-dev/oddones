// Lightweight in-memory cache of preloaded image URLs so each URL is warmed once.
const preloadedUrls = new Set();

export function getOptimizedImageUrl(url, width = 900) {
  if (!url || typeof url !== 'string' || !url.startsWith('http')) return url;
  if (typeof window === 'undefined') return url;

  const host = window.location.hostname;
  const isLocal =
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host.startsWith('192.168.') ||
    host.startsWith('10.');
  if (isLocal) return url;

  if (
    url.includes('jkcomnxtybvowrhreysy.supabase.co/storage/') ||
    url.includes('images.unsplash.com/')
  ) {
    return `/.netlify/images?url=${encodeURIComponent(url)}&w=${width}&q=80&fm=webp`;
  }
  return url;
}

export function preloadImage(url, highPriority = false, width = 900) {
  if (!url || typeof url !== 'string') return;
  const targetUrl = getOptimizedImageUrl(url, width);
  if (preloadedUrls.has(targetUrl)) return;
  preloadedUrls.add(targetUrl);
  try {
    const img = new Image();
    img.decoding = 'async';
    if (highPriority) img.fetchPriority = 'high';
    img.src = targetUrl;
  } catch {
    // ignore
  }
}

export function collectProductImageUrls(product) {
  if (!product) return [];
  const urls = [
    product.primaryImage,
    product.image,
    product.secondaryImage,
    product.detailImage,
    ...(Array.isArray(product.extraImages) ? product.extraImages : []),
  ];
  if (Array.isArray(product.swatches)) {
    product.swatches.forEach((sw) => {
      if (sw?.primaryImage) urls.push(sw.primaryImage);
      if (sw?.secondaryImage) urls.push(sw.secondaryImage);
      if (sw?.detailImage) urls.push(sw.detailImage);
    });
  }
  return urls.filter(Boolean);
}

export function preloadProductImages(product) {
  collectProductImageUrls(product).forEach(preloadImage);
}

export function preloadCatalogImages(products = [], heroUrl = '') {
  if (heroUrl) preloadImage(heroUrl, true);
  if (!Array.isArray(products) || products.length === 0) return;

  // Only warm the first 6 visible primary images so we never saturate mobile bandwidth
  products.slice(0, 6).forEach((p, idx) => {
    preloadImage(p?.primaryImage || p?.image, idx < 2);
  });
}
