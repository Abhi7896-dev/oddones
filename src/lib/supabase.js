import { createClient } from '@supabase/supabase-js';
import { PRODUCTS as FALLBACK_PRODUCTS, PATRON_TIERS as FALLBACK_TIERS } from '../data/garments';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || import.meta.env.SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || import.meta.env.SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
  supabaseAnonKey &&
  !supabaseUrl.includes('your-project-id') &&
  !supabaseAnonKey.includes('your-supabase')
);

const globalKey = '__oddoneSupabaseClient';
export const supabase = isSupabaseConfigured
  ? (globalThis[globalKey] ??= createClient(supabaseUrl, supabaseAnonKey))
  : null;

export const DEFAULT_UPCOMING_DROPS = [
  {
    id: 'cycle-v-01',
    code: 'CYCLE V · 01',
    line: 'Odd Ones Specials',
    title: 'The Monolith Overcoat',
    window: 'Autumn / Winter 2026',
    material: 'Heavyweight Double-Faced Wool Blend',
    allocation: '3 Pieces Worldwide',
    image:
      'https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1200&q=95',
    isActive: true,
  },
  {
    id: 'cycle-v-02',
    code: 'CYCLE V · 02',
    line: 'Odd Ones Originals',
    title: 'Textured Natural Overshirt',
    window: 'Autumn / Winter 2026',
    material: 'Structured Natural Weave Cotton-Silk',
    allocation: '8 Pieces Worldwide',
    image:
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=95',
    isActive: true,
  },
  {
    id: 'cycle-v-03',
    code: 'CYCLE V · 03',
    line: 'Odd Ones Specials',
    title: 'The Sculpted Heavy Hoodie',
    window: 'Winter 2026',
    material: 'Brushed Heavyweight Fleece · Matte Hardware',
    allocation: '5 Pieces Worldwide',
    image:
      'https://images.unsplash.com/photo-1570570134010-818fa41ebfeb?auto=format&fit=crop&w=1200&q=95',
    isActive: true,
  },
];

export const DEFAULT_SITE_SETTINGS = {
  topbarLeft: 'ODD ONE® / NOT MADE TO FIT IN',
  topbarRight: 'DROP 001 • INDIAl',
  heroKicker: 'Clothing\nfor the\nunconventional',
  heroImage: '/assets/hoodie-back-editorial.jpg',
  categoriesHeading: 'FIND YOUR\nODD SIDE.',
  categoriesSubcopy:
    'Two expressions of the ODD ONE identity. Acquire ready Originals directly, or register interest for singular Drop 001 Specials.',
  originalsTitle: 'ODD ONE\nORIGINALS.',
  originalsCopy: 'Core pieces. Distinctive details. Everyday essentials with their own identity.',
  originalsImage: '/assets/hoodie-back-editorial.jpg',
  specialsTitle: 'ODD ONE\nSPECIALS.',
  specialsCopy: 'Statement drops and limited concepts made to stand apart from the expected.',
  specialsImage: '/assets/vice-city-front.jpg',
  statementHeading: 'NOT MADE TO FIT IN.',
  statementPara1:
    "We don't believe in dressing like everybody else. ODD ONE is an independent clothing label for people who choose their own direction.",
  statementPara2:
    'From everyday essentials to limited statement pieces, every drop starts with one idea: individuality should never be an afterthought.',
  passTitle: 'THE ODD PASS.',
  passCopy:
    'Our metal member card for people who want first dibs. Get early access before drops open to everyone else, free sizing adjustments, and priority doorstep delivery.',
  footerTagline:
    'Designed in India for everyday weight, clean cuts, and lasting comfort. Heavyweight combed cotton, brushed fleece, and natural weaves.',
  footerRegions:
    'Our services across US, UK, India, Ireland, Sweden, Switzerland — and adding more',
  promoCodes: [
    { code: 'PRIVE10', discountPercent: 10, label: '10% Member Discount', isActive: true },
    { code: 'ODDONEVIP', discountPercent: 15, label: '15% VIP Discount', isActive: true },
  ],
  defaultSizes: [
    'Size I (Chest 40-42)',
    'Size II (Chest 44-46)',
    'Size III (Chest 48-50)',
  ],
  tiers: FALLBACK_TIERS,
};

export function mapDbProductToUi(row) {
  return {
    id: row.id,
    name: row.name,
    subtitle: row.subtitle || '',
    category: row.category || 'originals',
    garmentType: row.garment_type || 'hoodie',
    collection: row.collection || 'cycle-iv',
    price: Number(row.price || 0),
    priceInr: Number(row.price_inr || 0),
    priceEur: Number(row.price_eur || 0),
    priceGbp: Number(row.price_gbp || 0),
    edition: row.edition || 'DROP 001',
    badge: row.badge || 'ACTIVE',
    showTag: row.show_tag !== false,
    showPrice: row.show_price !== false,
    isLocked: Boolean(row.is_locked),
    clickCount: Number(row.click_count || 0),
    mill: row.mill || 'Mumbai, India',
    fabric: row.fabric || '',
    weight: row.weight || '',
    cut: row.cut || '',
    description: row.description || '',
    primaryImage: row.primary_image,
    secondaryImage: row.secondary_image || row.primary_image,
    detailImage: row.detail_image || row.primary_image,
    extraImages: Array.isArray(row.extra_images) ? row.extra_images : [],
    swatches: Array.isArray(row.swatches) ? row.swatches : [],
    sizes: Array.isArray(row.sizes) ? row.sizes : [],
    sartorialDetails: Array.isArray(row.sartorial_details) ? row.sartorial_details : [],
    allocationTotal: row.allocation_total ?? 10,
    allocationRemaining: row.allocation_remaining ?? 10,
    isActive: row.is_active !== false,
  };
}

export function mapUiProductToDb(p) {
  return {
    id: p.id,
    name: p.name,
    subtitle: p.subtitle || '',
    category: p.category || 'originals',
    garment_type: p.garmentType || 'hoodie',
    collection: p.collection || 'cycle-iv',
    price: Number(p.price || 0),
    price_inr: Number(p.priceInr || 0),
    price_eur: Number(p.priceEur || Math.round((p.price || 0) * 0.92)),
    price_gbp: Number(p.priceGbp || Math.round((p.price || 0) * 0.79)),
    edition: p.edition || 'DROP 001',
    badge: p.badge || 'ACTIVE',
    show_tag: p.showTag !== false,
    show_price: p.showPrice !== false,
    is_locked: Boolean(p.isLocked),
    click_count: Number(p.clickCount || 0),
    mill: p.mill || 'Mumbai, India',
    fabric: p.fabric || '',
    weight: p.weight || '',
    cut: p.cut || '',
    description: p.description || '',
    primary_image: p.primaryImage,
    secondary_image: p.secondaryImage || p.primaryImage,
    detail_image: p.detailImage || p.primaryImage,
    extra_images: Array.isArray(p.extraImages) ? p.extraImages : [],
    swatches: p.swatches || [],
    sizes: p.sizes || [],
    sartorial_details: p.sartorialDetails || [],
    allocation_total: Number(p.allocationTotal ?? 10),
    allocation_remaining: Number(p.allocationRemaining ?? 10),
    is_active: p.isActive !== false,
    updated_at: new Date().toISOString(),
  };
}

async function triggerNotification(type, payload) {
  if (!supabase) return;
  try {
    await supabase.functions.invoke('notify-interest', {
      body: { type, payload },
    });
  } catch {
    // Optional notification function
  }
}

export async function fetchCatalogProducts(includeInactive = false) {
  if (!supabase) return { products: FALLBACK_PRODUCTS, fromDb: false };

  let query = supabase.from('products').select('*').order('created_at', { ascending: false });
  if (!includeInactive) query = query.eq('is_active', true);

  const { data, error } = await query;
  if (error) {
    return { products: [], fromDb: true, error };
  }

  return { products: (data || []).map(mapDbProductToUi), fromDb: true };
}

async function optimizeImageForUpload(file, maxDim = 1600, quality = 0.86) {
  if (typeof document === 'undefined' || !file || !file.type?.startsWith('image/')) {
    return { blob: file, ext: (file?.name?.split('.').pop() || 'jpg').toLowerCase(), contentType: file?.type || 'image/jpeg' };
  }
  if (file.type === 'image/svg+xml' || file.type === 'image/gif') {
    return { blob: file, ext: file.type.includes('svg') ? 'svg' : 'gif', contentType: file.type };
  }
  try {
    const dataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
    const img = await new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = dataUrl;
    });
    const scale = Math.min(1, maxDim / Math.max(img.width || maxDim, img.height || maxDim));
    const width = Math.max(1, Math.round((img.width || maxDim) * scale));
    const height = Math.max(1, Math.round((img.height || maxDim) * scale));
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('No 2d context');
    ctx.drawImage(img, 0, 0, width, height);
    const webpBlob = await new Promise((resolve) =>
      canvas.toBlob((b) => resolve(b), 'image/webp', quality)
    );
    if (webpBlob && webpBlob.size < file.size) {
      return { blob: webpBlob, ext: 'webp', contentType: 'image/webp' };
    }
  } catch {
    // Fall back to original file if canvas conversion fails
  }
  return {
    blob: file,
    ext: (file.name?.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg',
    contentType: file.type || 'image/jpeg',
  };
}

export async function uploadProductImage(file, folder = 'products') {
  if (!supabase) throw new Error('Supabase is not configured');
  const { blob, ext, contentType } = await optimizeImageForUpload(file);
  const cleanBase = (file.name || 'image')
    .replace(/\.[^/.]+$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, '-')
    .slice(0, 40);
  const path = `${folder}/${Date.now()}-${cleanBase}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from('product-images')
    .upload(path, blob, {
      cacheControl: '31536000',
      upsert: true,
      contentType,
    });
  if (uploadError) throw uploadError;

  const { data } = supabase.storage.from('product-images').getPublicUrl(path);
  return data.publicUrl;
}

export async function upsertProduct(product) {
  if (!supabase) throw new Error('Supabase is not configured');
  const row = mapUiProductToDb(product);
  const { data, error } = await supabase
    .from('products')
    .upsert(row, { onConflict: 'id' })
    .select()
    .single();
  if (error) throw error;
  return mapDbProductToUi(data);
}

export async function deleteProduct(productId) {
  if (!supabase) throw new Error('Supabase is not configured');
  const { error } = await supabase.from('products').delete().eq('id', productId);
  if (error) throw error;
}

export async function seedCatalogToSupabase() {
  if (!supabase) throw new Error('Supabase is not configured');
  const rows = FALLBACK_PRODUCTS.map(mapUiProductToDb);
  const { data, error } = await supabase
    .from('products')
    .upsert(rows, { onConflict: 'id' })
    .select();
  if (error) throw error;
  return data.map(mapDbProductToUi);
}

export async function fetchUpcomingDrops() {
  if (!supabase) return DEFAULT_UPCOMING_DROPS;
  const { data, error } = await supabase
    .from('upcoming_drops')
    .select('*')
    .order('created_at', { ascending: true });
  if (error) return [];
  return (data || []).map((d) => ({
    id: d.id,
    code: d.code,
    line: d.line,
    title: d.title,
    window: d.window_label,
    material: d.material,
    allocation: d.allocation,
    image: d.image,
    isActive: d.is_active !== false,
  }));
}

export async function upsertUpcomingDrop(drop) {
  if (!supabase) throw new Error('Supabase is not configured');
  const row = {
    id: drop.id,
    code: drop.code,
    line: drop.line,
    title: drop.title,
    window_label: drop.window,
    material: drop.material,
    allocation: drop.allocation,
    image: drop.image,
    is_active: drop.isActive !== false,
  };
  const { error } = await supabase.from('upcoming_drops').upsert(row, { onConflict: 'id' });
  if (error) throw error;
}

export async function deleteUpcomingDrop(id) {
  if (!supabase) throw new Error('Supabase is not configured');
  const { error } = await supabase.from('upcoming_drops').delete().eq('id', id);
  if (error) throw error;
}

export async function fetchSiteSettings() {
  if (!supabase) {
    try {
      const local = JSON.parse(localStorage.getItem('oddone_site_settings') || 'null');
      return local ? { ...DEFAULT_SITE_SETTINGS, ...local } : DEFAULT_SITE_SETTINGS;
    } catch {
      return DEFAULT_SITE_SETTINGS;
    }
  }
  const { data, error } = await supabase
    .from('site_settings')
    .select('value')
    .eq('key', 'main')
    .maybeSingle();
  if (error || !data?.value) return DEFAULT_SITE_SETTINGS;
  return { ...DEFAULT_SITE_SETTINGS, ...data.value };
}

export async function saveSiteSettings(settings) {
  try {
    localStorage.setItem('oddone_site_settings', JSON.stringify(settings));
  } catch {
    // ignore
  }
  if (!supabase) return settings;
  const { error } = await supabase
    .from('site_settings')
    .upsert({ key: 'main', value: settings, updated_at: new Date().toISOString() }, { onConflict: 'key' });
  if (error) throw error;
  return settings;
}

export async function trackEvent(eventType, targetId = null, targetLabel = null, meta = {}) {
  setTimeout(async () => {
    try {
      const localKey = 'oddone_local_analytics';
      const existing = JSON.parse(localStorage.getItem(localKey) || '[]');
      existing.unshift({
        event_type: eventType,
        target_id: targetId,
        target_label: targetLabel,
        meta,
        created_at: new Date().toISOString(),
      });
      localStorage.setItem(localKey, JSON.stringify(existing.slice(0, 120)));
    } catch {
      // ignore
    }

    if (!supabase) return;
    try {
      const { data: sessionData } = await supabase.auth.getSession();
      await supabase.from('analytics_events').insert({
        event_type: eventType,
        target_id: targetId,
        target_label: targetLabel,
        user_id: sessionData?.session?.user?.id || null,
        meta,
      });
      if (eventType === 'product_click' && targetId) {
        await supabase.rpc('increment_product_click', { p_id: targetId });
      }
    } catch {
      // non-blocking
    }
  }, 0);
}

export async function touchUserProfile(user, extra = {}) {
  if (!supabase || !user) return;
  try {
    await supabase.from('profiles').upsert(
      {
        id: user.id,
        email: user.email,
        full_name: extra.full_name || user.user_metadata?.full_name || user.email?.split('@')[0],
        last_seen_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' }
    );
  } catch {
    // ignore
  }
}

export async function submitInterestSubmission(payload) {
  if (!supabase) return { savedToDb: false };
  const row = {
    name: payload.name,
    phone: payload.phone,
    email: payload.email || null,
    category: payload.category,
    product_name: payload.product || null,
    size: payload.size || null,
    swatch: payload.swatch || null,
    message: payload.message || payload.note || null,
    source: payload.source || 'landing',
  };
  const { data, error } = await supabase
    .from('interest_submissions')
    .insert(row)
    .select()
    .single();
  if (error) throw error;
  await triggerNotification('interest', row);
  return { savedToDb: true, data };
}

export async function createCodOrder(orderPayload) {
  const row = {
    order_ref: orderPayload.orderRef,
    user_id: null,
    customer_name: orderPayload.name,
    email: orderPayload.email,
    phone: orderPayload.phone,
    address: orderPayload.address,
    landmark: orderPayload.landmark || null,
    city: orderPayload.city,
    state: orderPayload.state,
    postal_code: orderPayload.postalCode,
    country: orderPayload.country || 'India',
    instructions: orderPayload.instructions || null,
    items: orderPayload.items || [],
    total_amount: Number(orderPayload.totalAmount || 0),
    currency: orderPayload.currency || 'INR',
    payment_method: 'COD',
    status: 'Confirmed (COD)',
    tracking_number: `BD-${Math.floor(10000000 + Math.random() * 89999999)}`,
    carrier: 'Blue Dart Express',
    current_location: 'Mumbai Dispatch Hub',
    eta: '2–4 Business Days',
    created_at: new Date().toISOString(),
  };

  try {
    const localOrders = JSON.parse(localStorage.getItem('oddone_local_orders') || '[]');
    localStorage.setItem('oddone_local_orders', JSON.stringify([row, ...localOrders]));
  } catch {
    // ignore
  }

  if (!supabase) return { savedToDb: false, data: row };
  const {
    data: { user },
  } = await supabase.auth.getUser();
  row.user_id = user?.id || null;

  const { data, error } = await supabase.from('orders').insert(row).select().single();
  if (error) throw error;
  await triggerNotification('order', row);
  return { savedToDb: true, data };
}

export async function fetchOrderByRef(orderRef) {
  const clean = orderRef.trim().toUpperCase();
  if (!supabase) {
    try {
      const localOrders = JSON.parse(localStorage.getItem('oddone_local_orders') || '[]');
      return localOrders.find((o) => o.order_ref?.toUpperCase() === clean) || null;
    } catch {
      return null;
    }
  }
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .ilike('order_ref', orderRef.trim())
    .maybeSingle();
  if (error) return null;
  return data;
}

export async function fetchUserOrders(userId, email) {
  if (!supabase) {
    try {
      return JSON.parse(localStorage.getItem('oddone_local_orders') || '[]');
    } catch {
      return [];
    }
  }
  let query = supabase.from('orders').select('*').order('created_at', { ascending: false });
  if (userId) {
    query = query.eq('user_id', userId);
  } else if (email) {
    query = query.eq('email', email);
  }
  const { data } = await query;
  return data || [];
}

export async function saveUserMeasurements(userId, measurements) {
  try {
    localStorage.setItem('oddone_measurements', JSON.stringify(measurements));
  } catch {
    // ignore
  }
  if (!supabase || !userId) return;
  await supabase
    .from('profiles')
    .update({ measurements, updated_at: new Date().toISOString() })
    .eq('id', userId);
}

export async function submitSupportMessage(msgPayload) {
  if (!supabase) return { savedToDb: false };
  const row = {
    topic: msgPayload.topic,
    name: msgPayload.name,
    email: msgPayload.email || null,
    phone: msgPayload.phone || null,
    message: msgPayload.message,
  };
  const { data, error } = await supabase
    .from('support_messages')
    .insert(row)
    .select()
    .single();
  if (error) throw error;
  await triggerNotification('support', row);
  return { savedToDb: true, data };
}

export async function fetchFullAdminData() {
  if (!supabase) {
    let interests = [];
    let events = [];
    let orders = [];
    try {
      interests = JSON.parse(localStorage.getItem('oddone_preorder_list') || '[]');
      events = JSON.parse(localStorage.getItem('oddone_local_analytics') || '[]');
      orders = JSON.parse(localStorage.getItem('oddone_local_orders') || '[]');
    } catch {
      // ignore
    }
    return {
      interests,
      orders,
      messages: [],
      profiles: [],
      events,
    };
  }

  const [interestsRes, ordersRes, messagesRes, profilesRes, eventsRes] = await Promise.all([
    supabase.from('interest_submissions').select('*').order('created_at', { ascending: false }),
    supabase.from('orders').select('*').order('created_at', { ascending: false }),
    supabase.from('support_messages').select('*').order('created_at', { ascending: false }),
    supabase.from('profiles').select('*').order('last_seen_at', { ascending: false }),
    supabase.from('analytics_events').select('*').order('created_at', { ascending: false }).limit(200),
  ]);

  return {
    interests: interestsRes.data || [],
    orders: ordersRes.data || [],
    messages: messagesRes.data || [],
    profiles: profilesRes.data || [],
    events: eventsRes.data || [],
  };
}
