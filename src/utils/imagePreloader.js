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

  // Only warm the first 6 visible primary images so we never saturate mobile bandwidth
  products.slice(0, 6).forEach((p, idx) => {
    preloadImage(p?.primaryImage || p?.image, idx < 2);
  });
}
