// Lightweight in-memory cache of preloaded image URLs so each URL is warmed once.
const preloadedUrls = new Set();

export function preloadImage(url, highPriority = false) {
  if (!url || typeof url !== 'string' || preloadedUrls.has(url)) return;
  preloadedUrls.add(url);
  try {
    const img = new Image();
    img.decoding = 'async';
    if (highPriority) img.fetchPriority = 'high';
    img.src = url;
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

  // Priority 1: primary images immediately
  products.forEach((p, idx) => {
    preloadImage(p?.primaryImage || p?.image, idx < 6);
  });

  // Priority 2: secondary, detail, extra & swatch images in idle time
  const schedule =
    typeof window !== 'undefined' && typeof window.requestIdleCallback === 'function'
      ? (fn) => window.requestIdleCallback(fn, { timeout: 1200 })
      : (fn) => setTimeout(fn, 180);

  schedule(() => {
    products.forEach((p) => preloadProductImages(p));
  });
}
