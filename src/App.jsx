import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import ProductCatalog from './components/ProductCatalog';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import SearchModal from './components/SearchModal';
import LookbookSection from './components/LookbookSection';
import Philosophy from './components/Philosophy';
import Footer from './components/Footer';
import MaisonView from './components/MaisonView';
import OrderTrackingView from './components/OrderTrackingView';
import PatronAccountView from './components/PatronAccountView';
import BlackCardModal from './components/BlackCardModal';
import PatronVault from './components/PatronVault';
import ConciergeModal from './components/ConciergeModal';
import DimensionalBackground from './components/DimensionalBackground';
import HousePortals from './components/HousePortals';
import { PRODUCTS } from './data/garments';
import { tactileAudio } from './utils/audio';

export default function App() {
  // Navigation: 'home' | 'collection' | 'lookbook' | 'maison' | 'tracking' | 'account'
  const [activeView, setActiveView] = useState('home');
  const [activeCategory, setActiveCategory] = useState('all');
  const [currency, setCurrency] = useState('INR'); // 'INR' | 'USD' | 'EUR' | 'GBP'
  const [viewKey, setViewKey] = useState(0);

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
        size: 'Taille II (Chest 44-46)',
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

  // Patron & Vault state
  const [isVaultUnlocked, setIsVaultUnlocked] = useState(false);
  const [patronName, setPatronName] = useState('Alexander V. Vane');
  const [activeTier, setActiveTier] = useState('PRIVE');
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [isVaultModalOpen, setIsVaultModalOpen] = useState(false);
  const [isConciergeModalOpen, setIsConciergeModalOpen] = useState(false);

  // Mouse tracking for ambient museum spotlight
  const [mousePos, setMousePos] = useState({ x: 600, y: 300 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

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
        setIsVaultModalOpen(false);
        setIsConciergeModalOpen(false);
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
    setSelectedProduct(product);
    setIsProductModalOpen(true);
  };

  // Silky view transition — no veil, pure CSS
  const navigateTo = (nextView, categoryId) => {
    if (nextView === activeView && (!categoryId || categoryId === activeCategory)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (categoryId) setActiveCategory(categoryId);
    setActiveView(nextView);
    setViewKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleCategoryNav = (categoryId) => {
    navigateTo('collection', categoryId);
  };

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-[#060607] via-[#0a0a0c] to-[#050506] text-[#f2ede4] luxury-noise overflow-x-hidden selection:bg-[#ddd6cb] selection:text-[#060607]">
      {/* Multi-layered Atmospheric Obsidian & Brushed Platinum Aurora Background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Drifting Brushed Platinum Silk Orb */}
        <div
          className="absolute -top-[15%] -left-[10%] w-[75vw] h-[75vw] max-w-[950px] max-h-[950px] rounded-full blur-[160px] animate-aurora-1"
          style={{
            background: 'radial-gradient(circle, rgba(221,214,203,0.065) 0%, rgba(140,134,125,0.025) 45%, transparent 70%)',
          }}
        />
        {/* Drifting Deep Graphite / Champagne-Silver Mist Orb */}
        <div
          className="absolute -bottom-[20%] -right-[10%] w-[70vw] h-[70vw] max-w-[900px] max-h-[900px] rounded-full blur-[180px] animate-aurora-2"
          style={{
            background: 'radial-gradient(circle, rgba(232,225,213,0.05) 0%, rgba(80,78,74,0.03) 50%, transparent 75%)',
          }}
        />
        {/* Architectural Hairline Vertical Grid */}
        <div className="max-w-7xl mx-auto h-full px-6 sm:px-12 grid grid-cols-4 opacity-[0.03]">
          <div className="border-l border-[#ddd6cb] h-full" />
          <div className="border-l border-[#ddd6cb] h-full" />
          <div className="border-l border-[#ddd6cb] h-full" />
          <div className="border-l border-r border-[#ddd6cb] h-full" />
        </div>
      </div>

      {/* Dynamic 3D Dimensional Architectural Background (Morphs on Navbar / Category Switch) */}
      <DimensionalBackground
        activeView={activeView}
        activeCategory={activeCategory}
        mousePos={mousePos}
      />

      {/* Interactive Museum Gallery Spotlight following the cursor */}
      <div
        className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-1000"
        style={{
          background: `radial-gradient(900px circle at ${mousePos.x}px ${mousePos.y}px, rgba(221, 214, 203, 0.055), transparent 70%)`,
        }}
      />

      {/* no transition veil — pure CSS page enter */}

      {/* Minimal Couture Sticky Header */}
      <Header
        activeView={activeView}
        onNavigate={navigateTo}
        isVaultUnlocked={isVaultUnlocked}
        setIsVaultModalOpen={setIsVaultModalOpen}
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

      {/* Main Experience Router with Fluid Entrance */}
      <main key={viewKey} className="relative z-10 animate-luxury-enter">
        {/* VIEW 1: HOME (Pure Luxury Brand Showcase — No Store Listing Clutter) */}
        {activeView === 'home' && (
          <>
            <HeroBanner
              onExploreClick={() => navigateTo('collection', 'specials')}
              onLookbookClick={() => navigateTo('lookbook')}
              onVaultClick={() => setIsVaultModalOpen(true)}
            />

            <HousePortals onEnterLine={(catId) => navigateTo('collection', catId)} />

            <LookbookSection
              onSelectProduct={handleSelectProduct}
              currency={currency}
            />

            <Philosophy />
          </>
        )}

        {/* VIEW 2: THE COLLECTION */}
        {activeView === 'collection' && (
          <div className="pt-20">
            <ProductCatalog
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

        {/* VIEW 3: CAMPAIGN LOOKBOOK */}
        {activeView === 'lookbook' && (
          <div className="pt-16">
            <LookbookSection
              onSelectProduct={handleSelectProduct}
              onAddToCart={handleAddToCart}
              currency={currency}
            />
          </div>
        )}

        {/* VIEW 4: THE MAISON */}
        {activeView === 'maison' && (
          <MaisonView
            onExploreCollection={(catId) => navigateTo('collection', catId || 'all')}
            onOpenConcierge={() => setIsConciergeModalOpen(true)}
          />
        )}

        {/* VIEW 5: COURIER FLIGHT ESCORT & ORDER LOOKUP */}
        {activeView === 'tracking' && (
          <OrderTrackingView onOpenConcierge={() => setIsConciergeModalOpen(true)} />
        )}

        {/* VIEW 6: PATRON LOUNGE */}
        {activeView === 'account' && (
          <PatronAccountView
            patronName={patronName}
            setPatronName={setPatronName}
            activeTier={activeTier}
            setActiveTier={setActiveTier}
            isVaultUnlocked={isVaultUnlocked}
            onOpenCardModal={() => setIsCardModalOpen(true)}
            onOpenVault={() => setIsVaultModalOpen(true)}
            onTrackOrder={() => navigateTo('tracking')}
          />
        )}
      </main>

      {/* Understated Monastic Footer */}
      <Footer
        onOpenCard={() => setIsCardModalOpen(true)}
        onOpenVault={() => setIsVaultModalOpen(true)}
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
        onAddToCart={handleAddToCart}
        onOpenConcierge={() => {
          setIsProductModalOpen(false);
          setIsConciergeModalOpen(true);
        }}
        currency={currency}
        wishlist={wishlist}
        onToggleWishlist={handleToggleWishlist}
        onSelectProduct={handleSelectProduct}
      />

      {/* Shopping Bag Drawer & Checkout Flow */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        currency={currency}
      />

      {/* Wishlist Slide-Over */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlist={wishlist}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        onSelectProduct={handleSelectProduct}
        currency={currency}
      />

      {/* Live Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={handleSelectProduct}
        currency={currency}
      />

      {/* VIP Titanium Black Card */}
      <BlackCardModal
        isOpen={isCardModalOpen}
        onClose={() => setIsCardModalOpen(false)}
        patronName={patronName}
        setPatronName={setPatronName}
        activeTier={activeTier}
        setActiveTier={setActiveTier}
        isVaultUnlocked={isVaultUnlocked}
        setIsVaultUnlocked={setIsVaultUnlocked}
      />

      {/* Patron Private Vault */}
      <PatronVault
        isOpen={isVaultModalOpen}
        onClose={() => setIsVaultModalOpen(false)}
        isVaultUnlocked={isVaultUnlocked}
        setIsVaultUnlocked={setIsVaultUnlocked}
        patronName={patronName}
        setPatronName={setPatronName}
        onViewVaultPiece={() => {
          setIsVaultModalOpen(false);
          const vaultProduct = PRODUCTS.find((p) => p.isVaultOnly) || PRODUCTS[0];
          handleSelectProduct(vaultProduct);
        }}
      />

      {/* Private Concierge Appointment Liaison */}
      <ConciergeModal
        isOpen={isConciergeModalOpen}
        onClose={() => setIsConciergeModalOpen(false)}
        patronName={patronName}
      />
    </div>
  );
}
