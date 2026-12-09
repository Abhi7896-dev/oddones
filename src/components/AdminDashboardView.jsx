import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  Database,
  Package,
  Users,
  ShoppingBag,
  MessageSquare,
  Check,
  X,
  ArrowLeft,
  BarChart3,
  Lock,
  Unlock,
  Tag,
  CalendarClock,
  Globe,
  Shield,
  MousePointerClick,
  Upload,
  Sparkles,
} from 'lucide-react';
import {
  isSupabaseConfigured,
  supabase,
  upsertProduct,
  deleteProduct,
  seedCatalogToSupabase,
  upsertUpcomingDrop,
  deleteUpcomingDrop,
  saveSiteSettings,
  fetchFullAdminData,
  DEFAULT_SITE_SETTINGS,
  uploadProductImage,
} from '../lib/supabase';
import { tactileAudio } from '../utils/audio';

const EMPTY_PRODUCT = {
  id: '',
  name: '',
  subtitle: '',
  category: 'originals',
  garmentType: 'hoodie',
  collection: 'cycle-iv',
  price: 150,
  priceInr: 12500,
  edition: 'DROP 001',
  badge: 'ACTIVE',
  showTag: true,
  showPrice: true,
  isLocked: false,
  clickCount: 0,
  mill: 'Mumbai, India',
  fabric: 'Heavyweight Combed Cotton Fleece',
  weight: 'Heavyweight Drape',
  cut: 'Boxy Drop-Shoulder',
  sartorialDetails: [],
  description: '',
  primaryImage: '/assets/hoodie-back-editorial.jpg',
  secondaryImage: '/assets/signature-hoodie.jpg',
  detailImage: '/assets/hoodie-back-editorial.jpg',
  extraImages: [],
  swatches: [{ name: 'Obsidian Black', hex: '#141316' }],
  sizes: [
    { size: 'Size I (Chest 40-42)', stock: 5 },
    { size: 'Size II (Chest 44-46)', stock: 5 },
    { size: 'Size III (Chest 48-50)', stock: 3 },
  ],
  allocationTotal: 10,
  allocationRemaining: 10,
  isActive: true,
};

const EMPTY_UPCOMING = {
  id: '',
  code: 'CYCLE V · 04',
  line: 'Odd Ones Specials',
  title: '',
  window: 'Winter 2026',
  material: 'Heavyweight Brushed Fleece',
  allocation: '10 Pieces Worldwide',
  image: '/assets/signature-hoodie.jpg',
  isActive: true,
};

export default function AdminDashboardView({
  products = [],
  upcomingDrops = [],
  siteSettings = DEFAULT_SITE_SETTINGS,
  onRefreshProducts,
  onRefreshUpcoming,
  onUpdateSiteSettings,
  onBack,
}) {
  const [tab, setTab] = useState('overview');
  const [previewMode, setPreviewMode] = useState('card');
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState(EMPTY_PRODUCT);
  const [editingDrop, setEditingDrop] = useState(null);
  const [dropForm, setDropForm] = useState(EMPTY_UPCOMING);
  const [cmsForm, setCmsForm] = useState(siteSettings);
  const [newPromo, setNewPromo] = useState({ code: '', discountPercent: 10, label: '' });
  const [newFabricPoint, setNewFabricPoint] = useState('');
  const [newGlobalSize, setNewGlobalSize] = useState('');
  const productEditorRef = useRef(null);
  const [saving, setSaving] = useState(false);
  const [uploadingFields, setUploadingFields] = useState({});
  const [previewSwatchIdx, setPreviewSwatchIdx] = useState(null);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const [adminData, setAdminData] = useState({
    interests: [],
    orders: [],
    messages: [],
    profiles: [],
    events: [],
  });

  useEffect(() => {
    setCmsForm(siteSettings);
  }, [siteSettings]);

  const loadAll = async () => {
    const data = await fetchFullAdminData();
    setAdminData(data);
  };

  useEffect(() => {
    loadAll();
  }, [tab]);

  const metrics = useMemo(() => {
    const productClicksFromEvents = adminData.events.filter(
      (e) => e.event_type === 'product_click'
    ).length;
    const totalProductClicks =
      products.reduce((acc, p) => acc + (p.clickCount || 0), 0) || productClicksFromEvents;
    const pageViews = adminData.events.filter((e) => e.event_type === 'page_view').length;
    const totalRevenueInr = adminData.orders.reduce(
      (acc, o) => acc + Number(o.total_amount || 0),
      0
    );

    // Compute per-product click ranking combining DB count + local events
    const clickMap = {};
    adminData.events
      .filter((e) => e.event_type === 'product_click' && e.target_id)
      .forEach((e) => {
        clickMap[e.target_id] = (clickMap[e.target_id] || 0) + 1;
      });
    const topProducts = [...products]
      .map((p) => ({
        ...p,
        clicks: p.clickCount || clickMap[p.id] || 0,
      }))
      .sort((a, b) => b.clicks - a.clicks)
      .slice(0, 5);

    return {
      totalProductClicks,
      pageViews,
      totalRevenueInr,
      topProducts,
    };
  }, [adminData, products]);

  // PRODUCT HANDLERS
  const scrollToProductEditor = () => {
    requestAnimationFrame(() => {
      productEditorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const openNewProduct = () => {
    tactileAudio.playClick();
    const globalSizes = (siteSettings.defaultSizes || DEFAULT_SITE_SETTINGS.defaultSizes || []).map(
      (size) => ({ size, stock: 5 })
    );
    setEditingProduct('new');
    setProductForm({
      ...EMPTY_PRODUCT,
      id: `oo-${Date.now().toString(36)}`,
      sizes: globalSizes.length > 0 ? globalSizes : EMPTY_PRODUCT.sizes,
      allocationRemaining: globalSizes.reduce((acc, s) => acc + s.stock, 0),
      listInUpcoming: false,
      upcomingWindow: 'Upcoming Drop',
    });
    setErrorMsg('');
    setStatusMsg('');
    scrollToProductEditor();
  };

  const openEditProduct = (p) => {
    tactileAudio.playClick();
    const existingDrop = upcomingDrops.find((d) => d.id === p.id);
    setEditingProduct(p.id);
    setProductForm({
      ...EMPTY_PRODUCT,
      ...p,
      listInUpcoming: Boolean(existingDrop),
      upcomingWindow: existingDrop?.window || 'Upcoming Drop',
    });
    setErrorMsg('');
    setStatusMsg('');
    scrollToProductEditor();
  };

  const handleImageUpload = async (e, field, target = 'product') => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploadingFields((prev) => ({ ...prev, [field]: true }));
    setErrorMsg('');
    setStatusMsg('');
    try {
      const publicUrl = await uploadProductImage(file, target === 'drop' ? 'drops' : 'products');
      if (target === 'drop') {
        setDropForm((prev) => ({ ...prev, [field]: publicUrl }));
      } else {
        setProductForm((prev) => ({ ...prev, [field]: publicUrl }));
      }
      setStatusMsg('Image uploaded to Supabase Storage.');
    } catch (err) {
      setErrorMsg(err?.message || 'Image upload failed.');
    } finally {
      setUploadingFields((prev) => ({ ...prev, [field]: false }));
    }
  };

  const handleExtraImageUpload = async (e, extraIdx) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const key = `extra-${extraIdx}`;
    setUploadingFields((prev) => ({ ...prev, [key]: true }));
    setErrorMsg('');
    setStatusMsg('');
    try {
      const publicUrl = await uploadProductImage(file, 'products');
      setProductForm((prev) => {
        const next = [...(prev.extraImages || [])];
        next[extraIdx] = publicUrl;
        return { ...prev, extraImages: next };
      });
      setStatusMsg('Extra image uploaded to Supabase Storage.');
    } catch (err) {
      setErrorMsg(err?.message || 'Extra image upload failed.');
    } finally {
      setUploadingFields((prev) => ({ ...prev, [key]: false }));
    }
  };

  const handleSwatchImageUpload = async (e, swatchIdx, field) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const key = `swatch-${swatchIdx}-${field}`;
    setUploadingFields((prev) => ({ ...prev, [key]: true }));
    setErrorMsg('');
    setStatusMsg('');
    try {
      const publicUrl = await uploadProductImage(file, 'swatches');
      setProductForm((prev) => {
        const next = [...(prev.swatches || [])];
        next[swatchIdx] = { ...next[swatchIdx], [field]: publicUrl };
        return { ...prev, swatches: next };
      });
      setPreviewSwatchIdx(swatchIdx);
      setStatusMsg(`Colour "${productForm.swatches?.[swatchIdx]?.name || swatchIdx + 1}" image uploaded. Click Save Product to publish.`);
    } catch (err) {
      setErrorMsg(err?.message || 'Colour image upload failed.');
    } finally {
      setUploadingFields((prev) => ({ ...prev, [key]: false }));
    }
  };

  const handleOptimizeAllImages = async () => {
    if (!isSupabaseConfigured) return;
    tactileAudio.playClick();
    setSaving(true);
    setErrorMsg('');
    setStatusMsg('Scanning product images for optimization...');
    const urlCache = new Map();
    let convertedCount = 0;

    const optimizeUrl = async (url) => {
      if (!url || typeof url !== 'string' || !url.startsWith('http')) return url;
      if (url.toLowerCase().includes('.webp')) return url;
      if (urlCache.has(url)) return urlCache.get(url);
      try {
        const res = await fetch(url);
        if (!res.ok) return url;
        const blob = await res.blob();
        if (blob.size < 350 * 1024) {
          urlCache.set(url, url);
          return url;
        }
        const fileName = url.split('/').pop()?.split('?')[0] || 'image.jpg';
        const file = new File([blob], fileName, { type: blob.type || 'image/jpeg' });
        const nextUrl = await uploadProductImage(file, 'optimized');
        urlCache.set(url, nextUrl);
        convertedCount += 1;
        return nextUrl;
      } catch {
        return url;
      }
    };

    try {
      for (let i = 0; i < products.length; i += 1) {
        const p = products[i];
        setStatusMsg(`Optimizing ${i + 1}/${products.length}: ${p.name}...`);
        const nextPrimary = await optimizeUrl(p.primaryImage);
        const nextSecondary = await optimizeUrl(p.secondaryImage);
        const nextDetail = await optimizeUrl(p.detailImage);
        const nextExtra = await Promise.all((p.extraImages || []).map(optimizeUrl));
        const nextSwatches = await Promise.all(
          (p.swatches || []).map(async (sw) => ({
            ...sw,
            primaryImage: await optimizeUrl(sw.primaryImage),
            secondaryImage: await optimizeUrl(sw.secondaryImage),
            detailImage: await optimizeUrl(sw.detailImage),
          }))
        );

        const changed =
          nextPrimary !== p.primaryImage ||
          nextSecondary !== p.secondaryImage ||
          nextDetail !== p.detailImage ||
          JSON.stringify(nextExtra) !== JSON.stringify(p.extraImages || []) ||
          JSON.stringify(nextSwatches) !== JSON.stringify(p.swatches || []);

        if (changed) {
          await upsertProduct({
            ...p,
            primaryImage: nextPrimary,
            secondaryImage: nextSecondary,
            detailImage: nextDetail,
            extraImages: nextExtra,
            swatches: nextSwatches,
          });
        }
      }
      await onRefreshProducts?.();
      setStatusMsg(
        convertedCount > 0
          ? `Optimized ${convertedCount} heavy images to fast WebP!`
          : 'All product images are already fast & optimized.'
      );
    } catch (err) {
      setErrorMsg(err?.message || 'Image optimization failed.');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg('');
    setStatusMsg('');
    try {
      await upsertProduct(productForm);
      const shouldBeUpcoming = productForm.category === 'upcoming' || productForm.listInUpcoming;
      if (shouldBeUpcoming) {
        await upsertUpcomingDrop({
          id: productForm.id,
          code: productForm.edition || 'DROP 001',
          line:
            productForm.category === 'upcoming'
              ? 'Upcoming Release'
              : productForm.category === 'specials'
              ? 'Odd Ones Specials'
              : 'Odd Ones Originals',
          title: productForm.name,
          window: productForm.upcomingWindow || productForm.badge || 'Upcoming Drop',
          material: productForm.fabric || '',
          allocation: `${productForm.allocationTotal || 10} Pieces Worldwide`,
          image: productForm.primaryImage,
          isActive: true,
        });
        await onRefreshUpcoming?.();
      } else if (upcomingDrops.some((d) => d.id === productForm.id)) {
        await deleteUpcomingDrop(productForm.id);
        await onRefreshUpcoming?.();
      }
      tactileAudio.playVaultUnlock();
      setStatusMsg(`Saved product "${productForm.name}".`);
      setEditingProduct(null);
      await onRefreshProducts?.();
    } catch (err) {
      setErrorMsg(err?.message || 'Failed to save product. Ensure Supabase admin role is active.');
    } finally {
      setSaving(false);
    }
  };

  const handleQuickToggleProduct = async (p, field) => {
    try {
      const updated = { ...p, [field]: !p[field] };
      await upsertProduct(updated);
      tactileAudio.playClick();
      await onRefreshProducts?.();
    } catch (err) {
      setErrorMsg(err?.message || `Could not toggle ${field}.`);
    }
  };

  const handleDeleteProduct = async (id, name) => {
    if (!window.confirm(`Delete "${name}"?`)) return;
    try {
      await deleteProduct(id);
      tactileAudio.playClick();
      setStatusMsg(`Deleted "${name}".`);
      await onRefreshProducts?.();
    } catch (err) {
      setErrorMsg(err?.message || 'Failed to delete product.');
    }
  };

  const handleSeedProducts = async () => {
    setSaving(true);
    setErrorMsg('');
    try {
      const seeded = await seedCatalogToSupabase();
      tactileAudio.playVaultUnlock();
      setStatusMsg(`Synced ${seeded.length} catalog products to Supabase.`);
      await onRefreshProducts?.();
    } catch (err) {
      setErrorMsg(err?.message || 'Sync failed.');
    } finally {
      setSaving(false);
    }
  };

  // UPCOMING HANDLERS
  const handleSaveDrop = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg('');
    try {
      await upsertUpcomingDrop(dropForm);
      tactileAudio.playVaultUnlock();
      setStatusMsg(`Saved upcoming drop "${dropForm.title}".`);
      setEditingDrop(null);
      await onRefreshUpcoming?.();
    } catch (err) {
      setErrorMsg(err?.message || 'Failed to save upcoming drop.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteDrop = async (id, title) => {
    if (!window.confirm(`Delete "${title}"?`)) return;
    try {
      await deleteUpcomingDrop(id);
      setStatusMsg(`Deleted "${title}".`);
      await onRefreshUpcoming?.();
    } catch (err) {
      setErrorMsg(err?.message || 'Failed to delete drop.');
    }
  };

  // ORDER TRACKING UPDATE
  const handleUpdateOrder = async (orderId, patch) => {
    if (!supabase) return;
    try {
      const { error } = await supabase.from('orders').update(patch).eq('id', orderId);
      if (error) throw error;
      tactileAudio.playClick();
      setStatusMsg('Order tracking updated.');
      loadAll();
    } catch (err) {
      setErrorMsg(err?.message || 'Failed to update order.');
    }
  };

  // INTEREST STATUS UPDATE
  const handleUpdateInterestStatus = async (id, status) => {
    if (!supabase) return;
    await supabase.from('interest_submissions').update({ status }).eq('id', id);
    loadAll();
  };

  // USER TIER UPDATE
  const handleUpdateUserTier = async (profileId, tier_code) => {
    if (!supabase) return;
    await supabase.from('profiles').update({ tier_code }).eq('id', profileId);
    tactileAudio.playClick();
    setStatusMsg(`Updated member tier to ${tier_code}.`);
    loadAll();
  };

  // CMS & PROMO SAVE
  const handleAddPromoCode = () => {
    const cleanCode = newPromo.code.trim().toUpperCase();
    if (!cleanCode) return;
    const pct = Math.max(1, Math.min(90, Number(newPromo.discountPercent || 10)));
    const nextList = [
      ...(cmsForm.promoCodes || []),
      {
        code: cleanCode,
        discountPercent: pct,
        label: newPromo.label.trim() || `${pct}% Off`,
        isActive: true,
      },
    ];
    setCmsForm({ ...cmsForm, promoCodes: nextList });
    setNewPromo({ code: '', discountPercent: 10, label: '' });
  };

  const rewriteAllProductsWithSizes = async (sizeLabels) => {
    await Promise.all(
      products.map((p) => {
        const nextSizes = sizeLabels.map((label, idx) => ({
          size: label,
          stock: p.sizes?.[idx]?.stock ?? 5,
        }));
        const sum = nextSizes.reduce((acc, s) => acc + Number(s.stock || 0), 0);
        return upsertProduct({
          ...p,
          sizes: nextSizes,
          allocationRemaining: sum,
        });
      })
    );
    await onRefreshProducts?.();
  };

  const handleApplyGlobalSizesToAllProducts = async () => {
    const baseLabels = [...(cmsForm.defaultSizes || DEFAULT_SITE_SETTINGS.defaultSizes || [])];
    if (newGlobalSize.trim()) {
      baseLabels.push(newGlobalSize.trim());
      setNewGlobalSize('');
    }
    const sizeLabels = baseLabels.map((s) => s.trim()).filter(Boolean);
    if (sizeLabels.length === 0) {
      setErrorMsg('Add at least one size before applying to all products.');
      return;
    }
    setSaving(true);
    setErrorMsg('');
    setStatusMsg('');
    try {
      const nextCms = { ...cmsForm, defaultSizes: sizeLabels };
      setCmsForm(nextCms);
      const saved = await saveSiteSettings(nextCms);
      onUpdateSiteSettings?.(saved);
      await rewriteAllProductsWithSizes(sizeLabels);
      tactileAudio.playVaultUnlock();
      setStatusMsg(`Universal sizes (${sizeLabels.join(', ')}) applied across all ${products.length} products.`);
    } catch (err) {
      setErrorMsg(err?.message || 'Failed to apply global sizes.');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveCms = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg('');
    setStatusMsg('');
    try {
      const baseLabels = [...(cmsForm.defaultSizes || DEFAULT_SITE_SETTINGS.defaultSizes || [])];
      if (newGlobalSize.trim()) {
        baseLabels.push(newGlobalSize.trim());
        setNewGlobalSize('');
      }
      const sizeLabels = baseLabels.map((s) => s.trim()).filter(Boolean);
      const nextCms = { ...cmsForm, defaultSizes: sizeLabels };
      setCmsForm(nextCms);

      const prevSizes = JSON.stringify(siteSettings.defaultSizes || []);
      const nextSizes = JSON.stringify(sizeLabels);

      const saved = await saveSiteSettings(nextCms);
      onUpdateSiteSettings?.(saved);

      if (sizeLabels.length > 0 && prevSizes !== nextSizes) {
        await rewriteAllProductsWithSizes(sizeLabels);
        setStatusMsg(`Saved settings & rewrote universal sizes across all ${products.length} products.`);
      } else {
        setStatusMsg('Website content & copy updated.');
      }
      tactileAudio.playVaultUnlock();
    } catch (err) {
      setErrorMsg(err?.message || 'Failed to save site settings.');
    } finally {
      setSaving(false);
    }
  };

  const tabs = [
    { id: 'overview', label: 'Metrics & Overview', icon: BarChart3 },
    { id: 'products', label: `Products (${products.length})`, icon: Package },
    { id: 'upcoming', label: `Upcoming (${upcomingDrops.length})`, icon: CalendarClock },
    { id: 'orders', label: `Orders & Tracking (${adminData.orders.length})`, icon: ShoppingBag },
    { id: 'interests', label: `Interest Leads (${adminData.interests.length})`, icon: Users },
    { id: 'users', label: `Users & Access (${adminData.profiles.length})`, icon: Shield },
    { id: 'site', label: 'Site Content & CMS', icon: Globe },
    { id: 'messages', label: `Messages (${adminData.messages.length})`, icon: MessageSquare },
  ];

  return (
    <div className="pt-32 pb-24 px-5 sm:px-10 max-w-7xl mx-auto space-y-8 animate-fadeIn">
      {/* Top Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E6E5E2] pb-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                tactileAudio.playClick();
                onBack?.();
              }}
              className="px-3 py-1.5 border border-[#D4D3CE] hover:border-[#111111] font-mono-luxury text-[10px] uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft size={12} />
              <span>Back</span>
            </button>
            <span className="font-mono-luxury text-[10px] tracking-[0.22em] uppercase text-[#787873]">
              ODD ON≡ // END-TO-END ADMIN
            </span>
          </div>
          <h1 className="font-display-luxury text-3xl sm:text-4xl font-bold tracking-tight text-[#111111]">
            Store Control Center
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {!isSupabaseConfigured && (
            <span className="px-3 py-1.5 border border-amber-500/40 bg-amber-500/10 text-amber-700 font-mono-luxury text-[10px] uppercase tracking-wider">
              Local Mode (Add .env for Live Supabase)
            </span>
          )}
          {isSupabaseConfigured && (
            <button
              type="button"
              disabled={saving}
              onClick={handleOptimizeAllImages}
              className="px-4 py-2.5 border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white font-mono-luxury text-[10px] uppercase tracking-[0.18em] flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
              title="Convert heavy 10MB+ product images in storage to fast ~120KB WebP"
            >
              <Sparkles size={13} />
              <span>Optimize Images</span>
            </button>
          )}
          {isSupabaseConfigured && (
            <button
              type="button"
              disabled={saving}
              onClick={handleSeedProducts}
              className="px-4 py-2.5 border border-[#D4D3CE] hover:border-[#111111] font-mono-luxury text-[10px] uppercase tracking-[0.18em] flex items-center gap-2 cursor-pointer"
            >
              <Database size={13} />
              <span>Sync Default Catalog</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setTab('products');
              openNewProduct();
            }}
            className="px-5 py-2.5 bg-[#111111] text-white font-mono-luxury text-[10px] uppercase tracking-[0.2em] flex items-center gap-2 cursor-pointer"
          >
            <Plus size={14} />
            <span>Add Product</span>
          </button>
        </div>
      </div>

      {statusMsg && (
        <div className="p-3.5 border border-emerald-700/40 bg-emerald-700/10 text-emerald-700 font-mono-luxury text-xs flex items-center justify-between gap-2">
          <span className="flex items-center gap-2">
            <Check size={14} />
            <span>{statusMsg}</span>
          </span>
          <button type="button" onClick={() => setStatusMsg('')} className="cursor-pointer">
            <X size={13} />
          </button>
        </div>
      )}
      {errorMsg && (
        <div className="p-3.5 border border-red-600/40 bg-red-600/10 text-red-600 font-mono-luxury text-xs flex items-center justify-between gap-2">
          <span>{errorMsg}</span>
          <button type="button" onClick={() => setErrorMsg('')} className="cursor-pointer">
            <X size={13} />
          </button>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                tactileAudio.playClick();
                setTab(t.id);
              }}
              className={`px-3.5 py-2.5 border font-mono-luxury text-[10px] uppercase tracking-[0.16em] flex items-center gap-2 cursor-pointer transition-colors ${
                active
                  ? 'bg-[#111111] text-white border-[#111111]'
                  : 'bg-white text-[#4A4A48] border-[#D4D3CE] hover:border-[#111111]'
              }`}
            >
              <Icon size={13} />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* ═══════════════════════════════════════════════════════
          TAB 1: OVERVIEW & LIVE METRICS
      ═══════════════════════════════════════════════════════ */}
      {tab === 'overview' && (
        <div className="space-y-8 animate-fadeIn">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { label: 'Page Views', val: metrics.pageViews },
              { label: 'Product Clicks', val: metrics.totalProductClicks },
              { label: 'Interest Leads', val: adminData.interests.length },
              { label: 'COD Orders', val: adminData.orders.length },
              { label: 'Logged-In Users', val: adminData.profiles.length },
            ].map((kpi) => (
              <div key={kpi.label} className="p-5 bg-white border border-[#E6E5E2] space-y-1">
                <span className="font-mono-luxury text-[9.5px] uppercase tracking-wider text-[#787873] block">
                  {kpi.label}
                </span>
                <span className="font-display-luxury text-3xl font-bold text-[#111111]">
                  {kpi.val}
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Top Clicked Products */}
            <div className="p-6 bg-white border border-[#E6E5E2] space-y-4">
              <div className="flex items-center justify-between border-b border-[#E6E5E2] pb-3">
                <h3 className="font-display-luxury text-lg font-bold">Top Clicked Products</h3>
                <MousePointerClick size={15} className="text-[#787873]" />
              </div>
              <div className="divide-y divide-[#E6E5E2]">
                {metrics.topProducts.map((p, idx) => (
                  <div key={p.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-mono-luxury text-[10px] text-[#787873]">0{idx + 1}</span>
                      <img
                        src={p.primaryImage}
                        alt={p.name}
                        className="w-10 h-12 object-cover bg-[#F7F7F5] shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="font-display-luxury text-sm font-bold truncate">{p.name}</div>
                        <div className="font-mono-luxury text-[9.5px] uppercase text-[#787873]">
                          {p.category} · {p.isLocked ? 'Locked' : 'Unlocked'}
                        </div>
                      </div>
                    </div>
                    <span className="font-mono-luxury text-xs font-semibold shrink-0">
                      {p.clicks} clicks
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Events Feed */}
            <div className="p-6 bg-white border border-[#E6E5E2] space-y-4">
              <div className="flex items-center justify-between border-b border-[#E6E5E2] pb-3">
                <h3 className="font-display-luxury text-lg font-bold">Recent Activity</h3>
                <span className="font-mono-luxury text-[9.5px] uppercase text-[#787873]">Live Log</span>
              </div>
              {adminData.events.length === 0 ? (
                <p className="text-xs text-[#787873] py-6">
                  Events (product clicks, page views, logins) appear here as visitors browse.
                </p>
              ) : (
                <div className="divide-y divide-[#E6E5E2] max-h-72 overflow-y-auto">
                  {adminData.events.slice(0, 12).map((ev, i) => (
                    <div key={ev.id || i} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                      <div className="min-w-0">
                        <span className="font-mono-luxury text-[9.5px] uppercase px-2 py-0.5 border border-[#D4D3CE] mr-2">
                          {ev.event_type}
                        </span>
                        <span className="truncate">{ev.target_label || ev.target_id || 'Site'}</span>
                      </div>
                      <span className="font-mono-luxury text-[9.5px] text-[#787873] shrink-0">
                        {new Date(ev.created_at).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════
          TAB 2: PRODUCTS (CRUD + LOCK + TAG + PRICING + IMAGES)
      ═══════════════════════════════════════════════════════ */}
      {tab === 'products' && (
        <div className="space-y-6 animate-fadeIn">
          {editingProduct && (
            <form
              ref={productEditorRef}
              onSubmit={handleSaveProduct}
              className="scroll-mt-24 p-6 sm:p-8 bg-white border border-[#111111] space-y-5 animate-fadeIn"
            >
              <div className="flex items-center justify-between border-b border-[#E6E5E2] pb-3">
                <h2 className="font-display-luxury text-xl font-bold">
                  {editingProduct === 'new' ? 'Add New Product' : `Edit: ${productForm.name}`}
                </h2>
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="p-1.5 border border-[#D4D3CE] cursor-pointer"
                >
                  <X size={14} />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                <div>
                  <label className="block font-mono-luxury text-[9.5px] uppercase mb-1">Name *</label>
                  <input
                    required
                    value={productForm.name}
                    onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                    className="w-full p-2.5 border border-[#D4D3CE] bg-transparent"
                  />
                </div>
                <div>
                  <label className="block font-mono-luxury text-[9.5px] uppercase mb-1">Line *</label>
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                    className="w-full p-2.5 border border-[#D4D3CE] bg-transparent"
                  >
                    <option value="originals">Originals</option>
                    <option value="specials">Specials</option>
                    <option value="upcoming">Upcoming</option>
                  </select>
                </div>
                <div>
                  <label className="block font-mono-luxury text-[9.5px] uppercase mb-1">Type</label>
                  <select
                    value={productForm.garmentType}
                    onChange={(e) =>
                      setProductForm({ ...productForm, garmentType: e.target.value })
                    }
                    className="w-full p-2.5 border border-[#D4D3CE] bg-transparent"
                  >
                    <option value="hoodie">Hoodie</option>
                    <option value="tshirt">T-Shirt</option>
                    <option value="shirt">Shirt</option>
                  </select>
                </div>
                <div>
                  <label className="block font-mono-luxury text-[9.5px] uppercase mb-1">
                    Price (INR) *
                  </label>
                  <input
                    type="number"
                    min={0}
                    required
                    value={productForm.priceInr}
                    onChange={(e) => {
                      const raw = e.target.value;
                      if (raw === '') {
                        setProductForm({
                          ...productForm,
                          priceInr: '',
                          price: 0,
                          priceEur: 0,
                          priceGbp: 0,
                        });
                        return;
                      }
                      const inr = Math.max(0, Number(raw));
                      const usd = Math.round(inr / 83);
                      setProductForm({
                        ...productForm,
                        priceInr: inr,
                        price: usd,
                        priceEur: Math.round(usd * 0.92),
                        priceGbp: Math.round(usd * 0.79),
                      });
                    }}
                    className="w-full p-2.5 border border-[#D4D3CE] bg-transparent font-mono-luxury"
                  />
                  <div className="mt-1 font-mono-luxury text-[9px] text-[#787873]">
                    ₹{Number(productForm.priceInr || 0).toLocaleString('en-IN')} · $
                    {Number(productForm.price || 0).toLocaleString('en-IN')} · €
                    {Number(productForm.priceEur || 0).toLocaleString('en-IN')} · £
                    {Number(productForm.priceGbp || 0).toLocaleString('en-IN')}
                  </div>
                </div>
                <div>
                  <label className="block font-mono-luxury text-[9.5px] uppercase mb-1">
                    Tag / Badge Label
                  </label>
                  <input
                    value={productForm.badge}
                    onChange={(e) => setProductForm({ ...productForm, badge: e.target.value })}
                    className="w-full p-2.5 border border-[#D4D3CE] bg-transparent"
                  />
                </div>
                <div>
                  <label className="block font-mono-luxury text-[9.5px] uppercase mb-1">
                    Edition Label
                  </label>
                  <input
                    value={productForm.edition}
                    onChange={(e) => setProductForm({ ...productForm, edition: e.target.value })}
                    className="w-full p-2.5 border border-[#D4D3CE] bg-transparent"
                  />
                </div>
                <div>
                  <label className="block font-mono-luxury text-[9.5px] uppercase mb-1">
                    Primary Image URL *
                  </label>
                  <div className="flex gap-1.5">
                    <input
                      required
                      value={productForm.primaryImage}
                      onChange={(e) =>
                        setProductForm({ ...productForm, primaryImage: e.target.value })
                      }
                      className="flex-1 min-w-0 p-2.5 border border-[#D4D3CE] bg-transparent"
                    />
                    <label className="px-2.5 py-2 border border-[#111111] bg-[#111111] text-white font-mono-luxury text-[9px] uppercase tracking-wider flex items-center gap-1 cursor-pointer shrink-0">
                      <Upload size={11} />
                      <span>{uploadingFields['primaryImage'] ? '...' : 'Upload'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        disabled={Boolean(uploadingFields['primaryImage'])}
                        onChange={(e) => handleImageUpload(e, 'primaryImage', 'product')}
                      />
                    </label>
                  </div>
                  {productForm.primaryImage && (
                    <div className="mt-1.5 flex items-center gap-2">
                      <img
                        src={productForm.primaryImage}
                        alt="Primary preview"
                        className="w-10 h-12 object-cover border border-[#D4D3CE] bg-[#F7F7F5]"
                      />
                      <span className="font-mono-luxury text-[9px] text-[#787873] truncate">
                        Primary thumbnail
                      </span>
                    </div>
                  )}
                </div>
                <div>
                  <label className="block font-mono-luxury text-[9.5px] uppercase mb-1">
                    Secondary Image URL
                  </label>
                  <div className="flex gap-1.5">
                    <input
                      value={productForm.secondaryImage}
                      onChange={(e) =>
                        setProductForm({ ...productForm, secondaryImage: e.target.value })
                      }
                      className="flex-1 min-w-0 p-2.5 border border-[#D4D3CE] bg-transparent"
                    />
                    <label className="px-2.5 py-2 border border-[#D4D3CE] bg-[#F7F7F5] text-[#111111] font-mono-luxury text-[9px] uppercase tracking-wider flex items-center gap-1 cursor-pointer shrink-0 hover:border-[#111111]">
                      <Upload size={11} />
                      <span>{uploadingFields['secondaryImage'] ? '...' : 'Upload'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        disabled={Boolean(uploadingFields['secondaryImage'])}
                        onChange={(e) => handleImageUpload(e, 'secondaryImage', 'product')}
                      />
                    </label>
                  </div>
                  {productForm.secondaryImage && (
                    <div className="mt-1.5 flex items-center gap-2">
                      <img
                        src={productForm.secondaryImage}
                        alt="Secondary preview"
                        className="w-10 h-12 object-cover border border-[#D4D3CE] bg-[#F7F7F5]"
                      />
                      <span className="font-mono-luxury text-[9px] text-[#787873] truncate">
                        Hover / Back thumbnail
                      </span>
                    </div>
                  )}
                </div>
                <div>
                  <label className="block font-mono-luxury text-[9.5px] uppercase mb-1">
                    Detail Image URL
                  </label>
                  <div className="flex gap-1.5">
                    <input
                      value={productForm.detailImage || ''}
                      onChange={(e) =>
                        setProductForm({ ...productForm, detailImage: e.target.value })
                      }
                      className="flex-1 min-w-0 p-2.5 border border-[#D4D3CE] bg-transparent"
                    />
                    <label className="px-2.5 py-2 border border-[#D4D3CE] bg-[#F7F7F5] text-[#111111] font-mono-luxury text-[9px] uppercase tracking-wider flex items-center gap-1 cursor-pointer shrink-0 hover:border-[#111111]">
                      <Upload size={11} />
                      <span>{uploadingFields['detailImage'] ? '...' : 'Upload'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        disabled={Boolean(uploadingFields['detailImage'])}
                        onChange={(e) => handleImageUpload(e, 'detailImage', 'product')}
                      />
                    </label>
                  </div>
                  {productForm.detailImage && (
                    <div className="mt-1.5 flex items-center gap-2">
                      <img
                        src={productForm.detailImage}
                        alt="Detail preview"
                        className="w-10 h-12 object-cover border border-[#D4D3CE] bg-[#F7F7F5]"
                      />
                      <span className="font-mono-luxury text-[9px] text-[#787873] truncate">
                        Detail thumbnail
                      </span>
                    </div>
                  )}
                </div>

                {/* Image View Order Arranger (1, 2, 3) */}
                <div className="sm:col-span-2 lg:col-span-3 p-3 border border-[#E6E5E2] bg-[#F7F7F5]/70 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-luxury text-[9.5px] uppercase tracking-[0.18em] text-[#4A4A48]">
                      Arrange Image View Order (1 · 2 · 3)
                    </span>
                    <span className="font-mono-luxury text-[9px] text-[#787873]">
                      1 = Main Poster · 2 = Hover / Back · 3 = Detail
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { key: 'primaryImage', label: '1 · Poster' },
                      { key: 'secondaryImage', label: '2 · Hover' },
                      { key: 'detailImage', label: '3 · Detail' },
                    ].map((slot, idx, allSlots) => {
                      const imgVal = productForm[slot.key] || '';
                      const swapWith = (targetIdx) => {
                        const targetKey = allSlots[targetIdx].key;
                        setProductForm((prev) => ({
                          ...prev,
                          [slot.key]: prev[targetKey] || '',
                          [targetKey]: prev[slot.key] || '',
                        }));
                      };
                      return (
                        <div
                          key={slot.key}
                          className="p-2 bg-white border border-[#D4D3CE] flex flex-col gap-2"
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="font-mono-luxury text-[9px] uppercase font-semibold text-[#111111]">
                              {slot.label}
                            </span>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                disabled={idx === 0}
                                onClick={() => swapWith(idx - 1)}
                                className="px-1.5 py-0.5 border border-[#D4D3CE] text-[9px] font-mono-luxury disabled:opacity-30 hover:border-[#111111] cursor-pointer"
                                title="Move left"
                              >
                                ←
                              </button>
                              <button
                                type="button"
                                disabled={idx === allSlots.length - 1}
                                onClick={() => swapWith(idx + 1)}
                                className="px-1.5 py-0.5 border border-[#D4D3CE] text-[9px] font-mono-luxury disabled:opacity-30 hover:border-[#111111] cursor-pointer"
                                title="Move right"
                              >
                                →
                              </button>
                            </div>
                          </div>
                          <div className="aspect-[3/4] w-full bg-[#F7F7F5] border border-[#E6E5E2] overflow-hidden flex items-center justify-center">
                            {imgVal ? (
                              <img
                                src={imgVal}
                                alt={slot.label}
                                className="w-full h-full object-contain"
                              />
                            ) : (
                              <span className="font-mono-luxury text-[8.5px] uppercase text-[#8A8A85]">
                                Empty
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Additional Gallery Images (4, 5, 6+) */}
                <div className="sm:col-span-2 lg:col-span-3 p-3 border border-[#E6E5E2] bg-[#F7F7F5]/60 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-luxury text-[9.5px] uppercase tracking-[0.16em] text-[#4A4A48]">
                      Additional Gallery Images (4, 5, 6+)
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setProductForm((prev) => ({
                          ...prev,
                          extraImages: [...(prev.extraImages || []), ''],
                        }))
                      }
                      className="font-mono-luxury text-[9.5px] uppercase underline underline-offset-4 cursor-pointer"
                    >
                      + Add Image
                    </button>
                  </div>

                  {(productForm.extraImages || []).length === 0 ? (
                    <p className="font-mono-luxury text-[9.5px] text-[#787873]">
                      No extra images yet. Click &quot;+ Add Image&quot; to add more gallery views.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {(productForm.extraImages || []).map((url, idx) => {
                        const busyKey = `extra-${idx}`;
                        return (
                          <div key={idx} className="flex items-center gap-2 bg-white p-2 border border-[#D4D3CE]">
                            <span className="font-mono-luxury text-[9.5px] text-[#787873] w-6 text-center shrink-0">
                              #{idx + 4}
                            </span>
                            {url && (
                              <img
                                src={url}
                                alt={`View ${idx + 4}`}
                                className="w-9 h-11 object-cover border border-[#D4D3CE] bg-[#F7F7F5] shrink-0"
                              />
                            )}
                            <input
                              type="text"
                              value={url}
                              onChange={(e) => {
                                const next = [...(productForm.extraImages || [])];
                                next[idx] = e.target.value;
                                setProductForm({ ...productForm, extraImages: next });
                              }}
                              placeholder="Paste image URL or click Upload"
                              className="flex-1 min-w-0 p-2 border border-[#D4D3CE] bg-transparent text-xs"
                            />
                            <label className="px-2.5 py-2 border border-[#111111] bg-[#111111] text-white font-mono-luxury text-[9px] uppercase flex items-center gap-1 cursor-pointer shrink-0">
                              <Upload size={10} />
                              <span>{uploadingFields[busyKey] ? '...' : 'Upload'}</span>
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                disabled={Boolean(uploadingFields[busyKey])}
                                onChange={(e) => handleExtraImageUpload(e, idx)}
                              />
                            </label>
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => {
                                const next = [...(productForm.extraImages || [])];
                                [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
                                setProductForm({ ...productForm, extraImages: next });
                              }}
                              className="px-2 py-1.5 border border-[#D4D3CE] text-[10px] font-mono-luxury disabled:opacity-30 cursor-pointer shrink-0"
                              title="Move up"
                            >
                              ↑
                            </button>
                            <button
                              type="button"
                              disabled={idx === (productForm.extraImages || []).length - 1}
                              onClick={() => {
                                const next = [...(productForm.extraImages || [])];
                                [next[idx + 1], next[idx]] = [next[idx], next[idx + 1]];
                                setProductForm({ ...productForm, extraImages: next });
                              }}
                              className="px-2 py-1.5 border border-[#D4D3CE] text-[10px] font-mono-luxury disabled:opacity-30 cursor-pointer shrink-0"
                              title="Move down"
                            >
                              ↓
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                const next = (productForm.extraImages || []).filter(
                                  (_, i) => i !== idx
                                );
                                setProductForm({ ...productForm, extraImages: next });
                              }}
                              className="p-2 border border-red-600/30 text-red-600 hover:bg-red-600 hover:text-white transition-colors cursor-pointer shrink-0"
                              title="Remove image"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
                <div>
                  <label className="block font-mono-luxury text-[9.5px] uppercase mb-1">
                    Fabric / Material
                  </label>
                  <input
                    value={productForm.fabric}
                    onChange={(e) => setProductForm({ ...productForm, fabric: e.target.value })}
                    className="w-full p-2.5 border border-[#D4D3CE] bg-transparent"
                  />
                </div>
                <div>
                  <label className="block font-mono-luxury text-[9.5px] uppercase mb-1">
                    Weight / Drape
                  </label>
                  <input
                    value={productForm.weight || ''}
                    onChange={(e) => setProductForm({ ...productForm, weight: e.target.value })}
                    className="w-full p-2.5 border border-[#D4D3CE] bg-transparent"
                  />
                </div>
                <div className="sm:col-span-2 lg:col-span-3">
                  <label className="block font-mono-luxury text-[9.5px] uppercase mb-1">
                    Fit / Cut
                  </label>
                  <input
                    value={productForm.cut || ''}
                    onChange={(e) => setProductForm({ ...productForm, cut: e.target.value })}
                    className="w-full p-2.5 border border-[#D4D3CE] bg-transparent"
                  />
                </div>
                <div className="sm:col-span-2 lg:col-span-3">
                  <label className="block font-mono-luxury text-[9.5px] uppercase mb-1">
                    Subtitle
                  </label>
                  <input
                    value={productForm.subtitle}
                    onChange={(e) => setProductForm({ ...productForm, subtitle: e.target.value })}
                    className="w-full p-2.5 border border-[#D4D3CE] bg-transparent"
                  />
                </div>
                <div className="sm:col-span-2 lg:col-span-3">
                  <label className="block font-mono-luxury text-[9.5px] uppercase mb-1">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    value={productForm.description}
                    onChange={(e) =>
                      setProductForm({ ...productForm, description: e.target.value })
                    }
                    className="w-full p-2.5 border border-[#D4D3CE] bg-transparent"
                  />
                </div>

                {/* Fabric & Usage Details (Multi-point Editor) */}
                <div className="sm:col-span-2 lg:col-span-3 p-3 border border-[#E6E5E2] bg-[#F7F7F5]/60 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="block font-mono-luxury text-[9.5px] uppercase tracking-[0.16em] text-[#4A4A48]">
                      Fabric &amp; Usage Details (Points)
                    </label>
                    <span className="font-mono-luxury text-[9px] text-[#787873]">
                      {(productForm.sartorialDetails || []).length} points
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newFabricPoint}
                      onChange={(e) => setNewFabricPoint(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          const trimmed = newFabricPoint.trim();
                          if (!trimmed) return;
                          setProductForm((prev) => ({
                            ...prev,
                            sartorialDetails: [...(prev.sartorialDetails || []), trimmed],
                          }));
                          setNewFabricPoint('');
                        }
                      }}
                      placeholder="e.g. Dry clean or cold hand wash inside out · Do not tumble dry"
                      className="flex-1 min-w-0 p-2 border border-[#D4D3CE] bg-white text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const trimmed = newFabricPoint.trim();
                        if (!trimmed) return;
                        setProductForm((prev) => ({
                          ...prev,
                          sartorialDetails: [...(prev.sartorialDetails || []), trimmed],
                        }));
                        setNewFabricPoint('');
                      }}
                      className="px-3.5 py-2 bg-[#111111] text-white font-mono-luxury text-[9.5px] uppercase tracking-wider shrink-0 cursor-pointer"
                    >
                      + Add Point
                    </button>
                  </div>

                  {(productForm.sartorialDetails || []).length > 0 && (
                    <div className="space-y-1.5">
                      {(productForm.sartorialDetails || []).map((pt, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <span className="font-mono-luxury text-[9.5px] text-[#787873] w-5 text-center shrink-0">
                            {idx + 1}.
                          </span>
                          <input
                            type="text"
                            value={pt}
                            onChange={(e) => {
                              const next = [...(productForm.sartorialDetails || [])];
                              next[idx] = e.target.value;
                              setProductForm({ ...productForm, sartorialDetails: next });
                            }}
                            className="flex-1 min-w-0 p-2 border border-[#D4D3CE] bg-white text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const next = (productForm.sartorialDetails || []).filter(
                                (_, i) => i !== idx
                              );
                              setProductForm({ ...productForm, sartorialDetails: next });
                            }}
                            className="p-2 border border-red-600/30 text-red-600 hover:bg-red-600 hover:text-white transition-colors cursor-pointer shrink-0"
                            title="Delete point"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Stock / Pieces Left Controls */}
                <div>
                  <label className="block font-mono-luxury text-[9.5px] uppercase mb-1">
                    Pieces Left (Total)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={productForm.allocationRemaining ?? 0}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        allocationRemaining: Math.max(0, Number(e.target.value || 0)),
                      })
                    }
                    className="w-full p-2.5 border border-[#D4D3CE] bg-transparent font-mono-luxury"
                  />
                </div>
                <div>
                  <label className="block font-mono-luxury text-[9.5px] uppercase mb-1">
                    Total Edition Size
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={productForm.allocationTotal ?? 10}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        allocationTotal: Math.max(0, Number(e.target.value || 0)),
                      })
                    }
                    className="w-full p-2.5 border border-[#D4D3CE] bg-transparent font-mono-luxury"
                  />
                </div>

                <div className="sm:col-span-2 lg:col-span-3 pt-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <label className="block font-mono-luxury text-[9.5px] uppercase">
                      Pieces Left Per Size (Product Specific)
                    </label>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          const globalSizes = (
                            siteSettings.defaultSizes ||
                            DEFAULT_SITE_SETTINGS.defaultSizes ||
                            []
                          ).map((size, idx) => ({
                            size,
                            stock: productForm.sizes?.[idx]?.stock ?? 5,
                          }));
                          const sum = globalSizes.reduce((acc, s) => acc + Number(s.stock || 0), 0);
                          setProductForm({
                            ...productForm,
                            sizes: globalSizes,
                            allocationRemaining: sum,
                          });
                        }}
                        className="font-mono-luxury text-[9.5px] uppercase text-[#666662] hover:text-[#111111] underline underline-offset-4 cursor-pointer"
                      >
                        Reset to Platform Defaults
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setProductForm({
                            ...productForm,
                            sizes: [
                              ...(productForm.sizes || []),
                              { size: `Size ${(productForm.sizes?.length || 0) + 1}`, stock: 1 },
                            ],
                          })
                        }
                        className="font-mono-luxury text-[9.5px] uppercase underline underline-offset-4 cursor-pointer"
                      >
                        + Add Size
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {(productForm.sizes || []).map((sz, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 p-2 border border-[#D4D3CE] bg-[#F7F7F5]/60"
                      >
                        <input
                          type="text"
                          value={sz.size}
                          onChange={(e) => {
                            const nextSizes = [...(productForm.sizes || [])];
                            nextSizes[idx] = { ...nextSizes[idx], size: e.target.value };
                            setProductForm({ ...productForm, sizes: nextSizes });
                          }}
                          className="flex-1 min-w-0 bg-transparent font-mono-luxury text-[10px] uppercase focus:outline-none"
                        />
                        <input
                          type="number"
                          min={0}
                          value={sz.stock ?? 0}
                          onChange={(e) => {
                            const val = Math.max(0, Number(e.target.value || 0));
                            const nextSizes = [...(productForm.sizes || [])];
                            nextSizes[idx] = { ...nextSizes[idx], stock: val };
                            const sum = nextSizes.reduce((acc, s) => acc + Number(s.stock || 0), 0);
                            setProductForm({
                              ...productForm,
                              sizes: nextSizes,
                              allocationRemaining: sum,
                            });
                          }}
                          className="w-16 p-1.5 border border-[#D4D3CE] bg-white text-center font-mono-luxury text-xs"
                          title="Pieces left for this size"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const nextSizes = (productForm.sizes || []).filter((_, i) => i !== idx);
                            const sum = nextSizes.reduce((acc, s) => acc + Number(s.stock || 0), 0);
                            setProductForm({
                              ...productForm,
                              sizes: nextSizes,
                              allocationRemaining: sum,
                            });
                          }}
                          className="p-1.5 border border-red-600/30 text-red-600 hover:bg-red-600 hover:text-white transition-colors cursor-pointer shrink-0"
                          title="Delete size"
                        >
                          <Trash2 size={11} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Colours & Colour-Based Images */}
                <div className="sm:col-span-2 lg:col-span-3 p-3 border border-[#E6E5E2] bg-[#F7F7F5]/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="block font-mono-luxury text-[9.5px] uppercase tracking-[0.16em] text-[#4A4A48]">
                      Colours &amp; Colour-Based Images
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        setProductForm((prev) => ({
                          ...prev,
                          swatches: [
                            ...(prev.swatches || []),
                            {
                              name: `Colour ${(prev.swatches?.length || 0) + 1}`,
                              hex: '#111111',
                              primaryImage: '',
                              secondaryImage: '',
                              detailImage: '',
                            },
                          ],
                        }))
                      }
                      className="font-mono-luxury text-[9.5px] uppercase underline underline-offset-4 cursor-pointer"
                    >
                      + Add Colour
                    </button>
                  </div>

                  <div className="space-y-3">
                    {(productForm.swatches || []).map((sw, idx) => {
                      const totalSwatches = (productForm.swatches || []).length;
                      const isPreviewing = previewSwatchIdx === idx;
                      const moveSwatch = (dir) => {
                        const target = idx + dir;
                        if (target < 0 || target >= totalSwatches) return;
                        setProductForm((prev) => {
                          const next = [...(prev.swatches || [])];
                          const [item] = next.splice(idx, 1);
                          next.splice(target, 0, item);
                          return { ...prev, swatches: next };
                        });
                        if (previewSwatchIdx === idx) setPreviewSwatchIdx(target);
                        else if (previewSwatchIdx === target) setPreviewSwatchIdx(idx);
                      };

                      const swatchSlots = [
                        { field: 'primaryImage', label: '1 · Poster Image', short: '1 · Poster', mainField: 'image' },
                        { field: 'secondaryImage', label: '2 · Hover Image', short: '2 · Hover', mainField: 'secondaryImage' },
                        { field: 'detailImage', label: '3 · Detail Image', short: '3 · Detail', mainField: 'detailImage' },
                      ];

                      return (
                        <div
                          key={idx}
                          className={`p-3 bg-white border space-y-2.5 transition-colors ${
                            isPreviewing ? 'border-[#111111] ring-1 ring-[#111111]/15' : 'border-[#D4D3CE]'
                          }`}
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            <div className="flex items-center gap-0.5 shrink-0">
                              <button
                                type="button"
                                disabled={idx === 0}
                                onClick={() => moveSwatch(-1)}
                                className="px-1.5 py-1 border border-[#D4D3CE] text-[10px] font-mono-luxury disabled:opacity-30 hover:border-[#111111] cursor-pointer"
                                title="Move colour up"
                              >
                                ↑
                              </button>
                              <button
                                type="button"
                                disabled={idx === totalSwatches - 1}
                                onClick={() => moveSwatch(1)}
                                className="px-1.5 py-1 border border-[#D4D3CE] text-[10px] font-mono-luxury disabled:opacity-30 hover:border-[#111111] cursor-pointer"
                                title="Move colour down"
                              >
                                ↓
                              </button>
                            </div>
                            <input
                              type="color"
                              value={sw.hex || '#111111'}
                              onChange={(e) => {
                                const next = [...(productForm.swatches || [])];
                                next[idx] = { ...next[idx], hex: e.target.value };
                                setProductForm({ ...productForm, swatches: next });
                              }}
                              className="w-8 h-8 p-0 border border-[#D4D3CE] cursor-pointer shrink-0"
                              title="Pick colour"
                            />
                            <input
                              type="text"
                              value={sw.name || ''}
                              onChange={(e) => {
                                const next = [...(productForm.swatches || [])];
                                next[idx] = { ...next[idx], name: e.target.value };
                                setProductForm({ ...productForm, swatches: next });
                              }}
                              placeholder="Colour name (e.g. Obsidian Black)"
                              className="flex-1 min-w-[140px] p-2 border border-[#D4D3CE] bg-transparent text-xs"
                            />
                            <input
                              type="text"
                              value={sw.hex || ''}
                              onChange={(e) => {
                                const next = [...(productForm.swatches || [])];
                                next[idx] = { ...next[idx], hex: e.target.value };
                                setProductForm({ ...productForm, swatches: next });
                              }}
                              placeholder="#111111"
                              className="w-24 p-2 border border-[#D4D3CE] bg-transparent font-mono-luxury text-xs"
                            />
                            <button
                              type="button"
                              onClick={() => setPreviewSwatchIdx(isPreviewing ? null : idx)}
                              className={`px-2.5 py-1.5 border font-mono-luxury text-[9px] uppercase tracking-[0.14em] transition-colors cursor-pointer shrink-0 ${
                                isPreviewing
                                  ? 'border-[#111111] bg-[#111111] text-white'
                                  : 'border-[#D4D3CE] text-[#111111] hover:border-[#111111]'
                              }`}
                              title="Preview this colour in Live Preview"
                            >
                              {isPreviewing ? 'Previewing' : 'Preview'}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                const next = (productForm.swatches || []).filter((_, i) => i !== idx);
                                setProductForm({ ...productForm, swatches: next });
                                if (previewSwatchIdx === idx) setPreviewSwatchIdx(null);
                                else if (previewSwatchIdx !== null && previewSwatchIdx > idx) {
                                  setPreviewSwatchIdx(previewSwatchIdx - 1);
                                }
                              }}
                              className="p-2 border border-red-600/30 text-red-600 hover:bg-red-600 hover:text-white transition-colors cursor-pointer shrink-0"
                              title="Delete colour"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            {swatchSlots.map((imgSlot, sIdx) => {
                              const val = sw[imgSlot.field] || '';
                              const busyKey = `swatch-${idx}-${imgSlot.field}`;
                              const swapSlot = (dir) => {
                                const targetSlot = swatchSlots[sIdx + dir];
                                if (!targetSlot) return;
                                setProductForm((prev) => {
                                  const next = [...(prev.swatches || [])];
                                  const cur = next[idx];
                                  next[idx] = {
                                    ...cur,
                                    [imgSlot.field]: cur[targetSlot.field] || '',
                                    [targetSlot.field]: cur[imgSlot.field] || '',
                                  };
                                  return { ...prev, swatches: next };
                                });
                              };

                              const handleRetag = (actionValue) => {
                                if (!actionValue || !val) return;
                                const [kind, targetIdxStr, targetField] = actionValue.split(':');
                                if (kind === 'main') {
                                  setProductForm((prev) => ({
                                    ...prev,
                                    [targetIdxStr]: val,
                                  }));
                                  return;
                                }
                                const targetIdx = Number(targetIdxStr);
                                if (Number.isNaN(targetIdx)) return;
                                setProductForm((prev) => {
                                  const next = [...(prev.swatches || [])];
                                  if (!next[targetIdx]) return prev;
                                  next[targetIdx] = {
                                    ...next[targetIdx],
                                    [targetField]: val,
                                  };
                                  if (kind === 'move') {
                                    next[idx] = {
                                      ...next[idx],
                                      [imgSlot.field]: '',
                                    };
                                  }
                                  return { ...prev, swatches: next };
                                });
                              };

                              return (
                                <div key={imgSlot.field} className="space-y-1.5 p-2 border border-[#EAE9E4] bg-[#FAFAF8]">
                                  <div className="flex items-center justify-between gap-1">
                                    <span className="font-mono-luxury text-[8.5px] uppercase text-[#787873]">
                                      {imgSlot.label}
                                    </span>
                                    <div className="flex items-center gap-0.5">
                                      <button
                                        type="button"
                                        disabled={sIdx === 0}
                                        onClick={() => swapSlot(-1)}
                                        className="px-1 py-0.5 border border-[#D4D3CE] bg-white text-[9px] font-mono-luxury disabled:opacity-30 hover:border-[#111111] cursor-pointer"
                                        title="Move image earlier in order"
                                      >
                                        ←
                                      </button>
                                      <button
                                        type="button"
                                        disabled={sIdx === swatchSlots.length - 1}
                                        onClick={() => swapSlot(1)}
                                        className="px-1 py-0.5 border border-[#D4D3CE] bg-white text-[9px] font-mono-luxury disabled:opacity-30 hover:border-[#111111] cursor-pointer"
                                        title="Move image later in order"
                                      >
                                        →
                                      </button>
                                    </div>
                                  </div>
                                  <div className="flex gap-1">
                                    <input
                                      type="text"
                                      value={val}
                                      onChange={(e) => {
                                        const next = [...(productForm.swatches || [])];
                                        next[idx] = { ...next[idx], [imgSlot.field]: e.target.value };
                                        setProductForm({ ...productForm, swatches: next });
                                      }}
                                      placeholder="URL or upload"
                                      className="flex-1 min-w-0 p-1.5 border border-[#D4D3CE] bg-white text-[11px]"
                                    />
                                    <label className="px-2 py-1.5 border border-[#111111] bg-[#111111] text-white font-mono-luxury text-[8.5px] uppercase flex items-center gap-1 cursor-pointer shrink-0">
                                      <Upload size={10} />
                                      <span>{uploadingFields[busyKey] ? '...' : val ? 'Re-up' : 'Up'}</span>
                                      <input
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        disabled={Boolean(uploadingFields[busyKey])}
                                        onChange={(e) =>
                                          handleSwatchImageUpload(e, idx, imgSlot.field)
                                        }
                                      />
                                    </label>
                                    {val && (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          const next = [...(productForm.swatches || [])];
                                          next[idx] = { ...next[idx], [imgSlot.field]: '' };
                                          setProductForm({ ...productForm, swatches: next });
                                        }}
                                        className="px-1.5 py-1.5 border border-[#D4D3CE] bg-white text-[#787873] hover:text-red-600 hover:border-red-600/40 cursor-pointer shrink-0"
                                        title="Clear image"
                                      >
                                        <X size={10} />
                                      </button>
                                    )}
                                  </div>
                                  {val && (
                                    <div className="flex items-center gap-2 pt-0.5">
                                      <img
                                        src={val}
                                        alt={`${sw.name} ${imgSlot.label}`}
                                        className="w-10 h-12 object-cover border border-[#D4D3CE] bg-[#F7F7F5] shrink-0"
                                      />
                                      <select
                                        value=""
                                        onChange={(e) => {
                                          handleRetag(e.target.value);
                                          e.target.value = '';
                                        }}
                                        className="flex-1 min-w-0 p-1 border border-[#D4D3CE] bg-white font-mono-luxury text-[9px] text-[#4A4A48] cursor-pointer"
                                        title="Move or retag this image to another colour or main slot"
                                      >
                                        <option value="">Move / Retag to...</option>
                                        {(productForm.swatches || []).map((otherSw, otherIdx) =>
                                          otherIdx === idx ? null : (
                                            <optgroup
                                              key={`mv-${otherIdx}`}
                                              label={`Move → ${otherSw.name || `Colour ${otherIdx + 1}`}`}
                                            >
                                              {swatchSlots.map((ts) => (
                                                <option
                                                  key={`move:${otherIdx}:${ts.field}`}
                                                  value={`move:${otherIdx}:${ts.field}`}
                                                >
                                                  Move to {otherSw.name || `Colour ${otherIdx + 1}`} · {ts.short}
                                                </option>
                                              ))}
                                            </optgroup>
                                          )
                                        )}
                                        {(productForm.swatches || []).map((otherSw, otherIdx) =>
                                          otherIdx === idx ? null : (
                                            <optgroup
                                              key={`cp-${otherIdx}`}
                                              label={`Copy → ${otherSw.name || `Colour ${otherIdx + 1}`}`}
                                            >
                                              {swatchSlots.map((ts) => (
                                                <option
                                                  key={`copy:${otherIdx}:${ts.field}`}
                                                  value={`copy:${otherIdx}:${ts.field}`}
                                                >
                                                  Copy to {otherSw.name || `Colour ${otherIdx + 1}`} · {ts.short}
                                                </option>
                                              ))}
                                            </optgroup>
                                          )
                                        )}
                                        <optgroup label="Set as Main Product Image">
                                          {swatchSlots.map((ts) => (
                                            <option
                                              key={`main:${ts.mainField}`}
                                              value={`main:${ts.mainField}`}
                                            >
                                              Main · {ts.short}
                                            </option>
                                          ))}
                                        </optgroup>
                                      </select>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <label className="flex items-center gap-2 text-xs font-mono-luxury uppercase cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(productForm.showTag)}
                    onChange={(e) => setProductForm({ ...productForm, showTag: e.target.checked })}
                  />
                  <span>Show Tag on Product</span>
                </label>
                <label className="flex items-center gap-2 text-xs font-mono-luxury uppercase cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(productForm.isLocked)}
                    onChange={(e) =>
                      setProductForm({ ...productForm, isLocked: e.target.checked })
                    }
                  />
                  <span>Lock Product (Members Only)</span>
                </label>
                <label className="flex items-center gap-2 text-xs font-mono-luxury uppercase cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.isActive !== false}
                    onChange={(e) =>
                      setProductForm({ ...productForm, isActive: e.target.checked })
                    }
                  />
                  <span>Visible in Store</span>
                </label>
                <label className="flex items-center gap-2 text-xs font-mono-luxury uppercase cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(productForm.listInUpcoming)}
                    onChange={(e) =>
                      setProductForm({ ...productForm, listInUpcoming: e.target.checked })
                    }
                  />
                  <span>List in Upcoming (Coming Soon)</span>
                </label>
                <label className="flex items-center gap-2 text-xs font-mono-luxury uppercase cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.showPrice === false}
                    onChange={(e) =>
                      setProductForm({ ...productForm, showPrice: !e.target.checked })
                    }
                  />
                  <span>Hide Price Tag</span>
                </label>
              </div>

              {productForm.listInUpcoming && (
                <div className="max-w-xs">
                  <label className="block font-mono-luxury text-[9.5px] uppercase mb-1">
                    Upcoming Release Window
                  </label>
                  <input
                    value={productForm.upcomingWindow || ''}
                    onChange={(e) =>
                      setProductForm({ ...productForm, upcomingWindow: e.target.value })
                    }
                    placeholder="e.g. Winter 2026"
                    className="w-full p-2 border border-[#D4D3CE] bg-transparent text-xs"
                  />
                </div>
              )}

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="px-5 py-2.5 border border-[#D4D3CE] font-mono-luxury text-[10px] uppercase cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 bg-[#111111] text-white font-mono-luxury text-[10px] uppercase tracking-[0.2em] cursor-pointer"
                >
                  {saving ? 'Saving...' : 'Save Product'}
                </button>
              </div>
              </div>

              {/* Live Product Storefront Preview */}
              <aside className="lg:col-span-4 lg:sticky lg:top-24 border border-[#E6E5E2] bg-[#F7F7F5] p-4 sm:p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-[#E6E5E2] pb-2.5">
                  <span className="font-mono-luxury text-[9.5px] uppercase tracking-[0.2em] text-[#787873]">
                    Live Preview
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setPreviewMode('card')}
                      className={`px-2 py-1 font-mono-luxury text-[9px] uppercase border cursor-pointer ${
                        previewMode === 'card'
                          ? 'bg-[#111111] text-white border-[#111111]'
                          : 'bg-white text-[#4A4A48] border-[#D4D3CE]'
                      }`}
                    >
                      Poster
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewMode('detail')}
                      className={`px-2 py-1 font-mono-luxury text-[9px] uppercase border cursor-pointer ${
                        previewMode === 'detail'
                          ? 'bg-[#111111] text-white border-[#111111]'
                          : 'bg-white text-[#4A4A48] border-[#D4D3CE]'
                      }`}
                    >
                      Details
                    </button>
                  </div>
                </div>

                {previewMode === 'card' ? (() => {
                  const previewSw =
                    previewSwatchIdx !== null ? productForm.swatches?.[previewSwatchIdx] : null;
                  const pvPrimary = previewSw?.primaryImage || productForm.primaryImage;
                  const pvSecondary = previewSw?.secondaryImage || productForm.secondaryImage;
                  return (
                  <div className="space-y-3">
                    <div className="group relative aspect-[3/4] w-full overflow-hidden bg-white border border-[#E6E5E2]">
                      {pvPrimary ? (
                        <img
                          src={pvPrimary}
                          alt={productForm.name || 'Preview'}
                          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center font-mono-luxury text-[10px] uppercase text-[#8A8A85]">
                          No Primary Image
                        </div>
                      )}
                      {pvSecondary && pvSecondary !== pvPrimary && (
                        <img
                          src={pvSecondary}
                          alt=""
                          className="absolute inset-0 w-full h-full object-contain opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        />
                      )}
                      {(productForm.isLocked ||
                        (productForm.showTag !== false && productForm.badge)) && (
                        <div className="absolute top-2.5 left-2.5 z-10 flex items-center gap-1">
                          {productForm.isLocked && (
                            <span className="px-2 py-0.5 bg-[#111111]/85 backdrop-blur-md text-[#F4F3EE] border border-white/15 font-mono-luxury text-[8px] uppercase">
                              Locked
                            </span>
                          )}
                          {productForm.showTag !== false && productForm.badge && (
                            <span className="px-2 py-0.5 bg-[#111111]/75 backdrop-blur-md text-[#F4F3EE] border border-white/15 font-mono-luxury text-[8px] uppercase">
                              {productForm.badge}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <h4 className="font-display-luxury text-sm text-[#111111] truncate">
                          {productForm.name || 'Untitled Piece'}
                        </h4>
                        {productForm.showPrice !== false && (
                          <span className="font-mono-luxury text-xs text-[#111111] shrink-0">
                            ₹{Number(productForm.priceInr || 0).toLocaleString('en-IN')}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[#555552] truncate">
                        {productForm.subtitle || 'Product subtitle'}
                      </p>
                      <div className="flex items-center justify-between pt-1">
                        <span className="font-mono-luxury text-[9px] uppercase text-[#787873]">
                          {productForm.category} · {productForm.garmentType}
                        </span>
                        <span className="font-mono-luxury text-[9px] uppercase text-[#4A4A48]">
                          {(() => {
                            const sum = (productForm.sizes || []).reduce(
                              (a, s) => a + Number(s.stock || 0),
                              0
                            );
                            const left =
                              (productForm.sizes || []).length > 0
                                ? sum
                                : Number(productForm.allocationRemaining ?? 0);
                            return left > 0 ? `${left} pieces left` : 'Sold out';
                          })()}
                        </span>
                      </div>
                      {(productForm.swatches || []).length > 0 && (
                        <div className="flex items-center gap-1.5 pt-1">
                          {(productForm.swatches || []).map((sw, sIdx) => (
                            <button
                              key={sIdx}
                              type="button"
                              onClick={() =>
                                setPreviewSwatchIdx(previewSwatchIdx === sIdx ? null : sIdx)
                              }
                              title={sw.name}
                              className={`w-3.5 h-3.5 rounded-full border cursor-pointer ${
                                previewSwatchIdx === sIdx
                                  ? 'border-[#111111] ring-1 ring-[#111111] ring-offset-1'
                                  : 'border-black/20'
                              }`}
                              style={{ backgroundColor: sw.hex || '#111111' }}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  );
                })() : (
                  <div className="space-y-3 text-xs bg-white border border-[#E6E5E2] p-4">
                    <div className="font-mono-luxury text-[9px] uppercase tracking-[0.18em] text-[#787873]">
                      {productForm.edition || 'DROP 001'}
                    </div>
                    <h4 className="font-display-luxury text-base font-bold text-[#111111]">
                      {productForm.name || 'Untitled Piece'}
                    </h4>
                    <p className="text-[11px] text-[#555552]">
                      {productForm.subtitle || 'No subtitle'}
                    </p>
                    <div className="flex items-center justify-between pt-1 border-t border-[#E6E5E2]">
                      {productForm.showPrice !== false ? (
                        <span className="font-mono-luxury text-sm font-medium text-[#111111]">
                          ₹{Number(productForm.priceInr || 0).toLocaleString('en-IN')}
                        </span>
                      ) : (
                        <span className="font-mono-luxury text-[10px] uppercase text-[#787873]">
                          Price Hidden
                        </span>
                      )}
                      <span className="font-mono-luxury text-[9px] uppercase px-2 py-0.5 border border-[#D4D3CE]">
                        {Number(productForm.allocationRemaining ?? 0)} /{' '}
                        {Number(productForm.allocationTotal ?? 10)} Left
                      </span>
                    </div>
                    {productForm.fabric && (
                      <div>
                        <span className="font-mono-luxury text-[9px] uppercase text-[#787873] block">
                          Fabric
                        </span>
                        <span className="text-[11px] text-[#111111]">{productForm.fabric}</span>
                      </div>
                    )}
                    <div>
                      <span className="font-mono-luxury text-[9px] uppercase text-[#787873] block mb-1">
                        Sizes & Stock
                      </span>
                      <div className="grid grid-cols-2 gap-1.5">
                        {(productForm.sizes || []).map((sz, i) => (
                          <div
                            key={i}
                            className="p-1.5 border border-[#D4D3CE] text-[9.5px] font-mono-luxury"
                          >
                            <div className="truncate text-[#111111]">{sz.size}</div>
                            <div className="text-[#787873]">
                              {Number(sz.stock || 0) > 0 ? `${sz.stock} left` : 'Sold out'}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    {productForm.description && (
                      <p className="text-[11px] text-[#4A4A48] leading-relaxed border-t border-[#E6E5E2] pt-2">
                        {productForm.description}
                      </p>
                    )}
                    {(productForm.sartorialDetails || []).length > 0 && (
                      <div className="border-t border-[#E6E5E2] pt-2 space-y-1">
                        <span className="font-mono-luxury text-[9px] uppercase text-[#787873] block">
                          Fabric &amp; Usage Details
                        </span>
                        <ul className="space-y-1 text-[11px] text-[#4A4A48]">
                          {(productForm.sartorialDetails || []).map((pt, i) => (
                            <li key={i} className="flex items-start gap-1.5">
                              <span className="text-[#111111]">·</span>
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </aside>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map((p) => (
              <div
                key={p.id}
                className="p-4 bg-white border border-[#E6E5E2] flex gap-4 justify-between items-start"
              >
                <img
                  src={p.primaryImage}
                  alt={p.name}
                  className="w-20 h-24 object-cover bg-[#F7F7F5] shrink-0"
                />
                <div className="flex-1 min-w-0 space-y-1.5">
                  <span className="font-mono-luxury text-[9px] uppercase tracking-wider text-[#787873] block">
                    {p.category} · {p.garmentType} · {p.clickCount || 0} clicks
                  </span>
                  <h3 className="font-display-luxury text-sm font-bold truncate">{p.name}</h3>
                  <p className="font-mono-luxury text-xs">
                    ₹{Number(p.priceInr || 0).toLocaleString('en-IN')}
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <button
                      type="button"
                      onClick={() => openEditProduct(p)}
                      className="px-2 py-1 border border-[#D4D3CE] hover:border-[#111111] font-mono-luxury text-[9px] uppercase inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Pencil size={10} /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickToggleProduct(p, 'isLocked')}
                      className={`px-2 py-1 border font-mono-luxury text-[9px] uppercase inline-flex items-center gap-1 cursor-pointer ${
                        p.isLocked ? 'bg-[#111111] text-white border-[#111111]' : 'border-[#D4D3CE]'
                      }`}
                    >
                      {p.isLocked ? <Lock size={10} /> : <Unlock size={10} />}
                      {p.isLocked ? 'Locked' : 'Lock'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickToggleProduct(p, 'showTag')}
                      className={`px-2 py-1 border font-mono-luxury text-[9px] uppercase inline-flex items-center gap-1 cursor-pointer ${
                        p.showTag !== false
                          ? 'border-[#111111] text-[#111111]'
                          : 'border-[#D4D3CE] opacity-60'
                      }`}
                    >
                      <Tag size={10} />
                      {p.showTag !== false ? 'Tag On' : 'Tag Off'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProduct(p.id, p.name)}
                      className="px-2 py-1 border border-[#D4D3CE] hover:border-red-600 hover:text-red-600 font-mono-luxury text-[9px] uppercase inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 size={10} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════
          TAB 3: UPCOMING / COMING SOON DROPS
      ═══════════════════════════════════════════════════════ */}
      {tab === 'upcoming' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                setEditingDrop('new');
                setDropForm({ ...EMPTY_UPCOMING, id: `up-${Date.now().toString(36)}` });
              }}
              className="px-4 py-2.5 bg-[#111111] text-white font-mono-luxury text-[10px] uppercase tracking-[0.18em] flex items-center gap-2 cursor-pointer"
            >
              <Plus size={13} />
              <span>Add Upcoming Drop</span>
            </button>
          </div>

          {editingDrop && (
            <form onSubmit={handleSaveDrop} className="p-6 bg-white border border-[#111111] space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                <input
                  required
                  placeholder="Title *"
                  value={dropForm.title}
                  onChange={(e) => setDropForm({ ...dropForm, title: e.target.value })}
                  className="p-2.5 border border-[#D4D3CE] bg-transparent"
                />
                <input
                  placeholder="Code (e.g. CYCLE V · 04)"
                  value={dropForm.code}
                  onChange={(e) => setDropForm({ ...dropForm, code: e.target.value })}
                  className="p-2.5 border border-[#D4D3CE] bg-transparent"
                />
                <input
                  placeholder="Line (e.g. Odd Ones Specials)"
                  value={dropForm.line}
                  onChange={(e) => setDropForm({ ...dropForm, line: e.target.value })}
                  className="p-2.5 border border-[#D4D3CE] bg-transparent"
                />
                <input
                  placeholder="Window (e.g. Winter 2026)"
                  value={dropForm.window}
                  onChange={(e) => setDropForm({ ...dropForm, window: e.target.value })}
                  className="p-2.5 border border-[#D4D3CE] bg-transparent"
                />
                <input
                  placeholder="Material"
                  value={dropForm.material}
                  onChange={(e) => setDropForm({ ...dropForm, material: e.target.value })}
                  className="p-2.5 border border-[#D4D3CE] bg-transparent"
                />
                <div className="flex gap-1.5">
                  <input
                    required
                    placeholder="Image URL *"
                    value={dropForm.image}
                    onChange={(e) => setDropForm({ ...dropForm, image: e.target.value })}
                    className="flex-1 min-w-0 p-2.5 border border-[#D4D3CE] bg-transparent"
                  />
                  <label className="px-2.5 py-2 border border-[#111111] bg-[#111111] text-white font-mono-luxury text-[9px] uppercase tracking-wider flex items-center gap-1 cursor-pointer shrink-0">
                    <Upload size={11} />
                    <span>{uploadingFields['image'] ? '...' : 'Upload'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      disabled={Boolean(uploadingFields['image'])}
                      onChange={(e) => handleImageUpload(e, 'image', 'drop')}
                    />
                  </label>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingDrop(null)}
                  className="px-4 py-2 border border-[#D4D3CE] font-mono-luxury text-[10px] uppercase cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#111111] text-white font-mono-luxury text-[10px] uppercase cursor-pointer"
                >
                  Save Drop
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {upcomingDrops.map((d) => (
              <div key={d.id} className="p-4 bg-white border border-[#E6E5E2] space-y-3">
                <img src={d.image} alt={d.title} className="w-full aspect-[4/3] object-cover" />
                <div>
                  <span className="font-mono-luxury text-[9px] uppercase text-[#787873]">
                    {d.code} · {d.window}
                  </span>
                  <h4 className="font-display-luxury text-base font-bold">{d.title}</h4>
                  <p className="text-xs text-[#666662]">{d.material}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      tactileAudio.playClick();
                      const matched = products.find((p) => p.id === d.id);
                      setTab('products');
                      if (matched) {
                        openEditProduct(matched);
                      } else {
                        setEditingProduct(d.id);
                        setProductForm({
                          ...EMPTY_PRODUCT,
                          id: d.id,
                          name: d.title || '',
                          subtitle: d.material || '',
                          category: (d.line || '').toLowerCase().includes('special')
                            ? 'specials'
                            : 'originals',
                          edition: d.code || 'UPCOMING',
                          badge: d.window || 'COMING SOON',
                          fabric: d.material || '',
                          primaryImage: d.image || '',
                          secondaryImage: d.image || '',
                          detailImage: d.image || '',
                          listInUpcoming: true,
                          upcomingWindow: d.window || 'Upcoming Drop',
                        });
                        setErrorMsg('');
                        setStatusMsg('');
                        scrollToProductEditor();
                      }
                    }}
                    className="px-3 py-1 bg-[#111111] text-white font-mono-luxury text-[9.5px] uppercase cursor-pointer"
                  >
                    Edit Full Details
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingDrop(d.id);
                      setDropForm(d);
                    }}
                    className="px-3 py-1 border border-[#D4D3CE] font-mono-luxury text-[9.5px] uppercase cursor-pointer"
                  >
                    Quick Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteDrop(d.id, d.title)}
                    className="px-3 py-1 border border-[#D4D3CE] hover:text-red-600 font-mono-luxury text-[9.5px] uppercase cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════
          TAB 4: ORDERS & LIVE TRACKING
      ═══════════════════════════════════════════════════════ */}
      {tab === 'orders' && (
        <div className="space-y-4 animate-fadeIn">
          {adminData.orders.length === 0 ? (
            <p className="text-sm text-[#787873] py-8">No COD orders yet.</p>
          ) : (
            adminData.orders.map((ord) => (
              <div key={ord.id} className="p-6 bg-white border border-[#E6E5E2] space-y-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E6E5E2] pb-4">
                  <div className="space-y-1">
                    <div className="font-mono-luxury text-[10px] uppercase tracking-wider text-[#787873]">
                      {ord.order_ref} · {ord.payment_method} · {ord.currency} {ord.total_amount}
                    </div>
                    <div className="font-display-luxury text-lg font-bold">{ord.customer_name}</div>
                    <div className="font-mono-luxury text-xs text-[#4A4A48]">
                      {ord.phone} · {ord.email}
                    </div>
                    <p className="text-xs text-[#666662]">
                      {ord.address}
                      {ord.landmark ? `, ${ord.landmark}` : ''}, {ord.city}, {ord.state}{' '}
                      {ord.postal_code}, {ord.country}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs shrink-0">
                    <select
                      value={ord.status}
                      onChange={(e) => handleUpdateOrder(ord.id, { status: e.target.value })}
                      className="px-3 py-2 border border-[#D4D3CE] bg-transparent font-mono-luxury text-[10px] uppercase"
                    >
                      <option value="Confirmed (COD)">Confirmed (COD)</option>
                      <option value="Packed">Packed</option>
                      <option value="In Transit">In Transit</option>
                      <option value="Out for Delivery">Out for Delivery</option>
                      <option value="Delivered">Delivered</option>
                    </select>
                    <input
                      defaultValue={ord.tracking_number || ''}
                      onBlur={(e) =>
                        handleUpdateOrder(ord.id, { tracking_number: e.target.value })
                      }
                      placeholder="Tracking #"
                      className="px-3 py-2 border border-[#D4D3CE] bg-transparent font-mono-luxury text-[10px]"
                    />
                    <input
                      defaultValue={ord.current_location || ''}
                      onBlur={(e) =>
                        handleUpdateOrder(ord.id, { current_location: e.target.value })
                      }
                      placeholder="Current Location"
                      className="px-3 py-2 border border-[#D4D3CE] bg-transparent font-mono-luxury text-[10px]"
                    />
                    <input
                      defaultValue={ord.eta || ''}
                      onBlur={(e) => handleUpdateOrder(ord.id, { eta: e.target.value })}
                      placeholder="ETA"
                      className="px-3 py-2 border border-[#D4D3CE] bg-transparent font-mono-luxury text-[10px]"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {(ord.items || []).map((it, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 border border-[#E6E5E2] font-mono-luxury text-[10px]"
                    >
                      {it.name} ({it.size}) × {it.quantity}
                    </span>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════
          TAB 5: INTEREST LEADS
      ═══════════════════════════════════════════════════════ */}
      {tab === 'interests' && (
        <div className="space-y-3 animate-fadeIn">
          {adminData.interests.length === 0 ? (
            <p className="text-sm text-[#787873] py-8">No interest submissions yet.</p>
          ) : (
            adminData.interests.map((item, idx) => (
              <div
                key={item.id || idx}
                className="p-5 bg-white border border-[#E6E5E2] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="font-mono-luxury text-[10px] uppercase tracking-wider text-[#787873]">
                    {item.category}{' '}
                    {item.product_name || item.product ? `· ${item.product_name || item.product}` : ''}
                  </div>
                  <div className="font-display-luxury text-base font-bold">{item.name}</div>
                  <div className="font-mono-luxury text-xs text-[#4A4A48]">
                    {item.phone} {item.email ? `· ${item.email}` : ''}
                  </div>
                  {(item.message || item.note) && (
                    <p className="text-xs text-[#666662] pt-1">{item.message || item.note}</p>
                  )}
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono-luxury text-[10px] uppercase text-[#787873]">
                    Size: {item.size || 'Any'}
                  </span>
                  {item.id && supabase && (
                    <select
                      value={item.status || 'new'}
                      onChange={(e) => handleUpdateInterestStatus(item.id, e.target.value)}
                      className="px-2.5 py-1.5 border border-[#D4D3CE] bg-transparent font-mono-luxury text-[9.5px] uppercase"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="converted">Converted</option>
                    </select>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════
          TAB 6: ACTIVE USERS & MEMBERSHIP ACCESS
      ═══════════════════════════════════════════════════════ */}
      {tab === 'users' && (
        <div className="space-y-4 animate-fadeIn">
          {adminData.profiles.length === 0 ? (
            <p className="text-sm text-[#787873] py-8">
              No logged-in member profiles recorded yet. Users appear here automatically when they sign in.
            </p>
          ) : (
            adminData.profiles.map((prof) => (
              <div
                key={prof.id}
                className="p-5 bg-white border border-[#E6E5E2] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="font-display-luxury text-base font-bold">
                    {prof.full_name || 'Member'}
                  </div>
                  <div className="font-mono-luxury text-xs text-[#4A4A48]">{prof.email}</div>
                  <div className="font-mono-luxury text-[10px] text-[#787873]">
                    Last active:{' '}
                    {prof.last_seen_at ? new Date(prof.last_seen_at).toLocaleString() : '—'}
                  </div>
                </div>
                <select
                  value={prof.tier_code || 'PRIVE'}
                  onChange={(e) => handleUpdateUserTier(prof.id, e.target.value)}
                  className="px-3 py-2 border border-[#D4D3CE] bg-transparent font-mono-luxury text-[10px] uppercase"
                >
                  <option value="PRIVE">The Odd Pass (Active)</option>
                  <option value="STANDARD">Standard Member</option>
                </select>
              </div>
            ))
          )}
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════
          TAB 7: WHOLE WEBSITE CMS (COPY, TITLES, IMAGES, FOOTER)
      ═══════════════════════════════════════════════════════ */}
      {tab === 'site' && (
        <form onSubmit={handleSaveCms} className="space-y-6 animate-fadeIn">
          {/* Promo Code Discounts Manager */}
          <div className="p-6 sm:p-8 bg-white border border-[#E6E5E2] space-y-5">
            <div className="flex items-center justify-between border-b border-[#E6E5E2] pb-3">
              <div>
                <h3 className="font-display-luxury text-xl font-bold">
                  Promo Code Discounts
                </h3>
                <p className="text-xs text-[#666662]">
                  Add, edit discount percentages, or toggle promo codes used at checkout.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
              <input
                type="text"
                placeholder="Code (e.g. ODD20)"
                value={newPromo.code}
                onChange={(e) => setNewPromo({ ...newPromo, code: e.target.value.toUpperCase() })}
                className="p-2.5 border border-[#D4D3CE] bg-transparent uppercase font-mono-luxury"
              />
              <input
                type="number"
                min={1}
                max={90}
                placeholder="Discount %"
                value={newPromo.discountPercent}
                onChange={(e) =>
                  setNewPromo({ ...newPromo, discountPercent: Number(e.target.value) })
                }
                className="p-2.5 border border-[#D4D3CE] bg-transparent font-mono-luxury"
              />
              <input
                type="text"
                placeholder="Label (e.g. 20% Launch Offer)"
                value={newPromo.label}
                onChange={(e) => setNewPromo({ ...newPromo, label: e.target.value })}
                className="p-2.5 border border-[#D4D3CE] bg-transparent"
              />
              <button
                type="button"
                onClick={handleAddPromoCode}
                className="px-4 py-2.5 bg-[#111111] text-white font-mono-luxury text-[10px] uppercase tracking-wider cursor-pointer"
              >
                + Add Promo Code
              </button>
            </div>

            <div className="divide-y divide-[#E6E5E2] border border-[#E6E5E2]">
              {(cmsForm.promoCodes || []).map((promo, idx) => (
                <div
                  key={`${promo.code}-${idx}`}
                  className="p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono-luxury font-bold px-2.5 py-1 border border-[#111111]">
                      {promo.code}
                    </span>
                    <input
                      type="number"
                      min={1}
                      max={90}
                      value={promo.discountPercent}
                      onChange={(e) => {
                        const updated = [...(cmsForm.promoCodes || [])];
                        updated[idx] = {
                          ...updated[idx],
                          discountPercent: Number(e.target.value),
                          label: `${Number(e.target.value)}% Off`,
                        };
                        setCmsForm({ ...cmsForm, promoCodes: updated });
                      }}
                      className="w-20 p-1.5 border border-[#D4D3CE] bg-transparent font-mono-luxury text-center"
                    />
                    <span className="text-[#666662]">% discount · {promo.label}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const updated = [...(cmsForm.promoCodes || [])];
                        updated[idx] = { ...updated[idx], isActive: promo.isActive === false };
                        setCmsForm({ ...cmsForm, promoCodes: updated });
                      }}
                      className={`px-3 py-1 border font-mono-luxury text-[9.5px] uppercase cursor-pointer ${
                        promo.isActive !== false
                          ? 'bg-[#111111] text-white border-[#111111]'
                          : 'border-[#D4D3CE] text-[#787873]'
                      }`}
                    >
                      {promo.isActive !== false ? 'Active' : 'Disabled'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const updated = (cmsForm.promoCodes || []).filter((_, i) => i !== idx);
                        setCmsForm({ ...cmsForm, promoCodes: updated });
                      }}
                      className="px-2.5 py-1 border border-[#D4D3CE] hover:text-red-600 font-mono-luxury text-[9.5px] uppercase cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 sm:p-8 bg-white border border-[#E6E5E2] space-y-5">
            <h3 className="font-display-luxury text-xl font-bold border-b border-[#E6E5E2] pb-3">
              Website Copy, Posters &amp; Membership Text
            </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {[
              { key: 'topbarLeft', label: 'Topbar Left Text' },
              { key: 'topbarRight', label: 'Topbar Right Text' },
              { key: 'heroImage', label: 'Hero Model Image URL' },
              { key: 'originalsImage', label: 'Originals Poster Image URL' },
              { key: 'specialsImage', label: 'Specials Poster Image URL' },
              { key: 'statementHeading', label: 'Dark Statement Headline' },
              { key: 'passTitle', label: 'Member Card Title' },
              { key: 'footerRegions', label: 'Footer Service Regions' },
            ].map((f) => (
              <div key={f.key}>
                <label className="block font-mono-luxury text-[9.5px] uppercase mb-1">
                  {f.label}
                </label>
                <input
                  value={cmsForm[f.key] || ''}
                  onChange={(e) => setCmsForm({ ...cmsForm, [f.key]: e.target.value })}
                  className="w-full p-2.5 border border-[#D4D3CE] bg-transparent"
                />
              </div>
            ))}

            {[
              { key: 'originalsCopy', label: 'Originals Poster Description' },
              { key: 'specialsCopy', label: 'Specials Poster Description' },
              { key: 'statementPara1', label: 'Statement Paragraph 1' },
              { key: 'statementPara2', label: 'Statement Paragraph 2' },
              { key: 'passCopy', label: 'Member Card Description' },
              { key: 'footerTagline', label: 'Footer Brand Description' },
            ].map((f) => (
              <div key={f.key}>
                <label className="block font-mono-luxury text-[9.5px] uppercase mb-1">
                  {f.label}
                </label>
                <textarea
                  rows={2}
                  value={cmsForm[f.key] || ''}
                  onChange={(e) => setCmsForm({ ...cmsForm, [f.key]: e.target.value })}
                  className="w-full p-2.5 border border-[#D4D3CE] bg-transparent"
                />
              </div>
            ))}
          </div>

          {/* Global Platform Sizes */}
          <div className="p-6 bg-white border border-[#E6E5E2] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6E5E2] pb-3">
              <div>
                <h3 className="font-display-luxury text-lg font-bold">
                  Platform Default Sizes
                </h3>
                <p className="text-xs text-[#787873]">
                  Applies to new products &amp; landing form. Click &quot;Apply to All Products&quot; to push across existing products (you can still override sizes per product).
                </p>
              </div>
              <button
                type="button"
                disabled={saving}
                onClick={handleApplyGlobalSizesToAllProducts}
                className="px-4 py-2 bg-[#111111] text-white font-mono-luxury text-[9.5px] uppercase tracking-wider cursor-pointer disabled:opacity-50"
              >
                Apply to All Products
              </button>
            </div>

            <div className="space-y-2">
              {(cmsForm.defaultSizes || DEFAULT_SITE_SETTINGS.defaultSizes).map((sz, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={sz}
                    onChange={(e) => {
                      const next = [
                        ...(cmsForm.defaultSizes || DEFAULT_SITE_SETTINGS.defaultSizes),
                      ];
                      next[idx] = e.target.value;
                      setCmsForm({ ...cmsForm, defaultSizes: next });
                    }}
                    className="flex-1 p-2.5 border border-[#D4D3CE] bg-transparent font-mono-luxury text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const next = (
                        cmsForm.defaultSizes || DEFAULT_SITE_SETTINGS.defaultSizes
                      ).filter((_, i) => i !== idx);
                      setCmsForm({ ...cmsForm, defaultSizes: next });
                    }}
                    className="p-2.5 border border-red-600/30 text-red-600 hover:bg-red-600 hover:text-white transition-colors cursor-pointer"
                    title="Delete size"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <input
                type="text"
                value={newGlobalSize}
                onChange={(e) => setNewGlobalSize(e.target.value)}
                placeholder="Add new global size (e.g. Size IV or XL)"
                className="flex-1 min-w-[200px] p-2.5 border border-[#D4D3CE] bg-transparent text-xs"
              />
              <button
                type="button"
                onClick={() => {
                  const trimmed = newGlobalSize.trim();
                  if (!trimmed) return;
                  setCmsForm((prev) => ({
                    ...prev,
                    defaultSizes: [
                      ...(prev.defaultSizes || DEFAULT_SITE_SETTINGS.defaultSizes),
                      trimmed,
                    ],
                  }));
                  setNewGlobalSize('');
                }}
                className="px-4 py-2.5 border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white font-mono-luxury text-[10px] uppercase cursor-pointer"
              >
                + Add Size
              </button>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 bg-[#111111] text-white font-mono-luxury text-[10px] uppercase tracking-[0.2em] cursor-pointer"
            >
              {saving ? 'Saving...' : 'Save Website Content & Promos'}
            </button>
          </div>
          </div>
        </form>
      )}

      {/* ═══════════════════════════════════════════════════════
          TAB 8: SUPPORT MESSAGES
      ═══════════════════════════════════════════════════════ */}
      {tab === 'messages' && (
        <div className="space-y-3 animate-fadeIn">
          {adminData.messages.length === 0 ? (
            <p className="text-sm text-[#787873] py-8">No support messages yet.</p>
          ) : (
            adminData.messages.map((m) => (
              <div key={m.id} className="p-5 bg-white border border-[#E6E5E2] space-y-1.5">
                <div className="font-mono-luxury text-[10px] uppercase tracking-wider text-[#787873]">
                  {m.topic}
                </div>
                <div className="font-display-luxury text-base font-bold">{m.name}</div>
                <div className="font-mono-luxury text-xs text-[#4A4A48]">
                  {m.email} {m.phone ? `· ${m.phone}` : ''}
                </div>
                <p className="text-sm text-[#3D3D3A] pt-1">{m.message}</p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
