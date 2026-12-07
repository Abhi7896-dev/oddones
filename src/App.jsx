import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import PreorderLanding from './components/PreorderLanding';
import ProductCatalog from './components/ProductCatalog';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import SearchModal from './components/SearchModal';
import Philosophy from './components/Philosophy';
import Footer from './components/Footer';
import MaisonView from './components/MaisonView';
import ComingSoonView from './components/ComingSoonView';
import PrivacyPolicyView from './components/PrivacyPolicyView';
import OrderTrackingView from './components/OrderTrackingView';
import PatronAccountView from './components/PatronAccountView';
import AdminDashboardView from './components/AdminDashboardView';
import BlackCardModal from './components/BlackCardModal';
import ConciergeModal from './components/ConciergeModal';
import BagConfirmationModal from './components/BagConfirmationModal';
import OddyAssistant from './components/OddyAssistant';
import OddOneCursor from './components/OddOneCursor';
import OddPageTransition from './components/OddPageTransition';
import ThemeSwitcher from './components/ThemeSwitcher';
import HousePortals from './components/HousePortals';
import { PRODUCTS as FALLBACK_PRODUCTS } from './data/garments';
import { tactileAudio } from './utils/audio';
import {
  isSupabaseConfigured,
  supabase,
  fetchCatalogProducts,
  fetchUpcomingDrops,
  fetchSiteSettings,
  trackEvent,
  touchUserProfile,
  DEFAULT_UPCOMING_DROPS,
  DEFAULT_SITE_SETTINGS,
} from './lib/supabase';

export default function App() {
  // Navigation: 'home' | 'collection' | 'coming-soon' | 'maison' | 'tracking' | 'account'
  const [activeView, setActiveView] = useState('home');
  const [activeCategory, setActiveCategory] = useState('all');
  const [currency, setCurrency] = useState('INR'); // 'INR' | 'USD' | 'EUR' | 'GBP'
  const [activeTheme, setActiveTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('oddone_theme');
      return ['paper', 'obsidian', 'gold'].includes(saved) ? saved : 'paper';
    } catch {
      return 'paper';
    }
  });
  const [viewKey, setViewKey] = useState(0);
  const [transitionState, setTransitionState] = useState({
    phase: 'idle',
    targetView: 'home',
    targetCategory: 'all',
  });
  const transitionTimersRef = useRef([]);

  // Product Detail Modal state
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);

  // Cart state
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('oddone_cart');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // ignore
    }
    return [
      {
        product: PRODUCTS[0], // The Monolith Cowl Hood
        size: 'Size II (Chest 44-46)',
        swatch: 'Smoked Basalt',
        quantity: 1,
        addedAt: Date.now(),
      },
    ];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Wishlist state (garment IDs)
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('oddone_wishlist');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // ignore
    }
    return ['oo-monolith', 'oo-raw-silk-cowl', 'oo-asym-parka'];
  });
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  // Search overlay state
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Patron state
  const [patronName, setPatronName] = useState('');
  const [authUser, setAuthUser] = useState(null);
  const [products, setProducts] = useState(() => (isSupabaseConfigured ? [] : FALLBACK_PRODUCTS));
  const [upcomingDrops, setUpcomingDrops] = useState(() =>
    isSupabaseConfigured ? [] : DEFAULT_UPCOMING_DROPS
  );
  const [siteSettings, setSiteSettings] = useState(DEFAULT_SITE_SETTINGS);
  const [activeTier, setActiveTier] = useState('PRIVE');
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [isConciergeModalOpen, setIsConciergeModalOpen] = useState(false);
  const [bagAllocation, setBagAllocation] = useState(null);

  // Mouse tracking is handled internally by DimensionalBackground & OddOneCursor to avoid re-renders

  // Sync live products, upcoming drops, site settings, and auth session from Supabase
  const refreshProducts = async () => {
    const { products: loaded } = await fetchCatalogProducts();
    setProducts(loaded);
  };

  const refreshUpcoming = async () => {
    const drops = await fetchUpcomingDrops();
    setUpcomingDrops(drops);
  };

  useEffect(() => {
    refreshProducts();
    refreshUpcoming();
    fetchSiteSettings().then(setSiteSettings);
    trackEvent('page_view', 'home', 'Landing');

    if (!isSupabaseConfigured || !supabase) return;
    supabase.auth.getUser().then(({ data }) => {
      if (data?.user) {
        setAuthUser(data.user);
        setPatronName(data.user.user_metadata?.full_name || data.user.email || 'Member');
        touchUserProfile(data.user);
      }
    });

    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      const user = session?.user || null;
      setAuthUser(user);
      if (user) {
        setPatronName(user.user_metadata?.full_name || user.email || 'Member');
        touchUserProfile(user);
        if (event === 'SIGNED_IN') {
          trackEvent('login', user.id, user.email);
        }
      }
    });

    return () => sub?.subscription?.unsubscribe();
  }, []);

  const isAdmin = Boolean(
    authUser?.app_metadata?.role === 'admin' ||
    (import.meta.env.VITE_ADMIN_EMAIL &&
      authUser?.email?.toLowerCase() === import.meta.env.VITE_ADMIN_EMAIL.toLowerCase())
  );

  // Sync active color theme to <html data-theme="...">
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', activeTheme);
    try {
      localStorage.setItem('oddone_theme', activeTheme);
    } catch {
      // Ignore storage errors
    }
  }, [activeTheme]);

  // Save Cart to local storage
  useEffect(() => {
    try {
      localStorage.setItem('oddone_cart', JSON.stringify(cart));
    } catch (e) {
      // ignore
    }
  }, [cart]);

  // Save Wishlist to local storage
  useEffect(() => {
    try {
      localStorage.setItem('oddone_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      // ignore
    }
  }, [wishlist]);

  // Keyboard shortcut listener (ESC closes modals, CMD/CTRL+K opens search)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
      if (e.key === 'Escape') {
        setIsProductModalOpen(false);
        setIsCartOpen(false);
        setIsWishlistOpen(false);
        setIsSearchOpen(false);
        setIsCardModalOpen(false);
        setIsConciergeModalOpen(false);
        setBagAllocation(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Cart operations
  const handleAddToCart = (product, size, swatch) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.size === size &&
          item.swatch === swatch
      );
      if (existingIdx > -1) {
        const copy = [...prev];
        copy[existingIdx].quantity += 1;
        return copy;
      }
      return [
        ...prev,
        {
          product,
          size,
          swatch,
          quantity: 1,
          addedAt: Date.now(),
        },
      ];
    });
    setBagAllocation({ product, size, swatch });
  };

  const handleUpdateQuantity = (index, newQty) => {
    if (newQty <= 0) {
      handleRemoveCartItem(index);
      return;
    }
    setCart((prev) => {
      const copy = [...prev];
      copy[index].quantity = newQty;
      return copy;
    });
  };

  const handleRemoveCartItem = (index) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Wishlist toggle
  const handleToggleWishlist = (productId) => {
    setWishlist((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      return [...prev, productId];
    });
  };

  // Product Selection
  const handleSelectProduct = (product) => {
    trackEvent('product_click', product.id, product.name, { category: product.category });
    setSelectedProduct(product);
    setIsProductModalOpen(true);
  };

  // ODD ON≡ Architectural Shear Page Transition
  const clearTransitionTimers = () => {
    transitionTimersRef.current.forEach((id) => clearTimeout(id));
    transitionTimersRef.current = [];
  };

  useEffect(() => {
    return () => clearTransitionTimers();
  }, []);

  const navigateTo = (nextView, categoryId) => {
    if (nextView === activeView && (!categoryId || categoryId === activeCategory)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    clearTransitionTimers();

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      if (categoryId) setActiveCategory(categoryId);
      setActiveView(nextView);
      setViewKey((k) => k + 1);
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    const nextCat = categoryId || activeCategory;
    trackEvent('page_view', nextView, `${nextView}${nextCat ? `:${nextCat}` : ''}`);
    setTransitionState({
      phase: 'prepare',
      targetView: nextView,
      targetCategory: nextCat,
    });

    const t1 = setTimeout(() => {
      setTransitionState((prev) => ({ ...prev, phase: 'in' }));
    }, 35);

    const t2 = setTimeout(() => {
      if (categoryId) setActiveCategory(categoryId);
      setActiveView(nextView);
      setViewKey((k) => k + 1);
      window.scrollTo({ top: 0, behavior: 'instant' });
      setTransitionState((prev) => ({ ...prev, phase: 'out' }));
    }, 920);

    const t3 = setTimeout(() => {
      setTransitionState((prev) => ({ ...prev, phase: 'idle' }));
    }, 1780);

    transitionTimersRef.current = [t1, t2, t3];
  };

  const handleCategoryNav = (categoryId) => {
    navigateTo('collection', categoryId);
  };

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="odd-app-shell relative min-h-screen bg-gradient-to-b from-[#F7F4EF] via-[#F4F1EC] to-[#EFECE7] text-[#111111] overflow-x-clip selection:bg-[#111111] selection:text-[#F6F3EE]">
      {/* Floating ODD ON≡ Multi-Theme Switcher */}
      <ThemeSwitcher activeTheme={activeTheme} onChangeTheme={setActiveTheme} />

      {/* Custom ODD ON≡ Cursor & Scroll Progress Thread */}
      <OddOneCursor />

      {/* ODD ON≡ Architectural Shear Page Transition */}
      <OddPageTransition
        phase={transitionState.phase}
        targetView={transitionState.targetView}
        targetCategory={transitionState.targetCategory}
      />

      {/* Minimal Couture Sticky Header */}
      <Header
        activeView={activeView}
        onNavigate={navigateTo}
        setIsCardModalOpen={setIsCardModalOpen}
        cartCount={totalCartCount}
        onOpenCart={() => {
          tactileAudio.playClick();
          setIsCartOpen(true);
        }}
        onOpenSearch={() => {
          tactileAudio.playClick();
          setIsSearchOpen(true);
        }}
        currency={currency}
        setCurrency={setCurrency}
        activeCategory={activeCategory}
      />

      {/* Main Experience Router with Odd Architectural Entrance */}
      <main key={viewKey} className="relative z-10 animate-odd-enter">
        {/* VIEW 1: HOME (Pre-order Editorial Landing Dashboard) */}
        {activeView === 'home' && (
          <PreorderLanding
            products={products}
            siteSettings={siteSettings}
            currency={currency}
            onSelectProduct={handleSelectProduct}
            onNavigateCollection={(catId) => navigateTo('collection', catId)}
            onNavigateView={(viewId) => navigateTo(viewId)}
            onOpenCard={() => setIsCardModalOpen(true)}
            onOpenOriginalsDossier={() => {
              const originalsPiece =
                products.find((p) => p.category === 'originals' && p.garmentType === 'hoodie') ||
                products.find((p) => p.category === 'originals');
              if (originalsPiece) handleSelectProduct(originalsPiece);
            }}
          />
        )}

        {/* VIEW 2: THE COLLECTION */}
        {activeView === 'collection' && (
          <div className="pt-20">
            <ProductCatalog
              products={products}
              activeCategory={activeCategory}
              setActiveCategory={setActiveCategory}
              onSelectProduct={handleSelectProduct}
              onAddToCart={handleAddToCart}
              wishlist={wishlist}
              onToggleWishlist={handleToggleWishlist}
              currency={currency}
            />
          </div>
        )}

        {/* VIEW 3: COMING SOON */}
        {activeView === 'coming-soon' && (
          <ComingSoonView
            upcomingDrops={upcomingDrops}
            products={products}
            onSelectProduct={handleSelectProduct}
            onOpenConcierge={() => setIsConciergeModalOpen(true)}
          />
        )}

        {/* VIEW 4: THE MAISON */}
        {activeView === 'maison' && (
          <MaisonView
            onExploreCollection={(catId) => navigateTo('collection', catId || 'all')}
            onOpenConcierge={() => setIsConciergeModalOpen(true)}
            onOpenCard={() => setIsCardModalOpen(true)}
          />
        )}

        {/* VIEW 5: COURIER FLIGHT ESCORT & ORDER LOOKUP */}
        {activeView === 'tracking' && (
          <OrderTrackingView
            authUser={authUser}
            onOpenLogin={() => navigateTo('account')}
            onOpenConcierge={() => setIsConciergeModalOpen(true)}
          />
        )}

        {/* VIEW 6: PATRON LOUNGE */}
        {activeView === 'account' && (
          <PatronAccountView
            patronName={patronName}
            setPatronName={setPatronName}
            authUser={authUser}
            onAuthSuccess={setAuthUser}
            isAdmin={isAdmin}
            activeTier={activeTier}
            setActiveTier={setActiveTier}
            onOpenCardModal={() => setIsCardModalOpen(true)}
            onTrackOrder={() => navigateTo('tracking')}
            onOpenAdmin={() => navigateTo('admin')}
            onLogout={() => navigateTo('home')}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
            products={products}
            currency={currency}
          />
        )}
        {/* VIEW 7: PRIVACY POLICY */}
        {activeView === 'privacy' && (
          <PrivacyPolicyView
            onBack={() => navigateTo('home')}
            onOpenConcierge={() => setIsConciergeModalOpen(true)}
          />
        )}

        {/* VIEW 8: STORE MANAGER (ADMIN) */}
        {activeView === 'admin' && isAdmin && (
          <AdminDashboardView
            products={products}
            upcomingDrops={upcomingDrops}
            siteSettings={siteSettings}
            onRefreshProducts={refreshProducts}
            onRefreshUpcoming={refreshUpcoming}
            onUpdateSiteSettings={setSiteSettings}
            onBack={() => navigateTo('account')}
          />
        )}
      </main>

      {/* Understated Monastic Footer */}
      <Footer
        siteSettings={siteSettings}
        onOpenCard={() => setIsCardModalOpen(true)}
        onOpenConcierge={() => setIsConciergeModalOpen(true)}
        onNavigateCategory={handleCategoryNav}
        onNavigateView={(viewId) => navigateTo(viewId)}
      />

      {/* ================= MODALS & SLIDE-OVERS ================= */}

      {/* Product Detail Modal */}
      <ProductDetailModal
        isOpen={isProductModalOpen}
        onClose={() => setIsProductModalOpen(false)}
        product={selectedProduct}
        products={products}
        onAddToCart={handleAddToCart}
        onOpenConcierge={() => {
          setIsProductModalOpen(false);
          setIsConciergeModalOpen(true);
        }}
        currency={currency}
        wishlist={wishlist}
        onToggleWishlist={handleToggleWishlist}
        onSelectProduct={handleSelectProduct}
        onNavigateCategory={(catId) => {
          setIsProductModalOpen(false);
          navigateTo('collection', catId);
        }}
      />

      {/* Shopping Bag Drawer & Checkout Flow */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onOpenTerms={() => {
          setIsCartOpen(false);
          navigateTo('privacy');
        }}
        promoCodes={siteSettings.promoCodes}
        currency={currency}
      />

      {/* Wishlist Slide-Over */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlist={wishlist}
        products={products}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        onSelectProduct={handleSelectProduct}
        currency={currency}
      />

      {/* Live Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={products}
        onSelectProduct={handleSelectProduct}
        currency={currency}
      />

      {/* VIP Titanium Black Card */}
      <BlackCardModal
        isOpen={isCardModalOpen}
        onClose={() => setIsCardModalOpen(false)}
        patronName={patronName}
        setPatronName={setPatronName}
        authUser={authUser}
        activeTier={activeTier}
        setActiveTier={setActiveTier}
      />

      {/* Private Concierge Appointment Liaison */}
      <ConciergeModal
        isOpen={isConciergeModalOpen}
        onClose={() => setIsConciergeModalOpen(false)}
        patronName={patronName}
      />

      {/* ODD ON≡ Allocation Slip Dialogue on Add to Bag */}
      <BagConfirmationModal
        allocation={bagAllocation}
        onClose={() => setBagAllocation(null)}
        onOpenLedger={() => {
          setIsProductModalOpen(false);
          setIsWishlistOpen(false);
          setIsCartOpen(true);
        }}
        currency={currency}
        cartCount={totalCartCount}
      />

      {/* The Oddy — Bottom-Right Platform AI Assistant */}
      <OddyAssistant
        products={products}
        onNavigate={navigateTo}
        onSelectProduct={handleSelectProduct}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenConcierge={() => setIsConciergeModalOpen(true)}
        currency={currency}
      />
    </div>
  );
}
