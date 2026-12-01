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
import ComingSoonView from './components/ComingSoonView';
import PrivacyPolicyView from './components/PrivacyPolicyView';
import PromoBurstIntro from './components/PromoBurstIntro';
import OrderTrackingView from './components/OrderTrackingView';
import PatronAccountView from './components/PatronAccountView';
import BlackCardModal from './components/BlackCardModal';
import PatronVault from './components/PatronVault';
import ConciergeModal from './components/ConciergeModal';
import BagConfirmationModal from './components/BagConfirmationModal';
import OddyAssistant from './components/OddyAssistant';
import DimensionalBackground from './components/DimensionalBackground';
import OddOneCursor from './components/OddOneCursor';
import HousePortals from './components/HousePortals';
import { PRODUCTS } from './data/garments';
import { tactileAudio } from './utils/audio';

export default function App() {
  // Navigation: 'home' | 'collection' | 'lookbook' | 'maison' | 'tracking' | 'account'
  const [activeView, setActiveView] = useState('home');
  const [activeCategory, setActiveCategory] = useState('all');
  const [currency, setCurrency] = useState('INR'); // 'INR' | 'USD' | 'EUR' | 'GBP'
  const [viewKey, setViewKey] = useState(0);
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return !sessionStorage.getItem('oddone_intro_seen');
    } catch (e) {
      return true;
    }
  });

  const handleCompleteIntro = () => {
    setShowIntro(false);
    try {
      sessionStorage.setItem('oddone_intro_seen', '1');
    } catch (e) {
      // ignore
    }
  };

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

  // Patron & Vault state
  const [isVaultUnlocked, setIsVaultUnlocked] = useState(false);
  const [patronName, setPatronName] = useState('Vikramaditya R. Rao');
  const [activeTier, setActiveTier] = useState('PRIVE');
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [isVaultModalOpen, setIsVaultModalOpen] = useState(false);
  const [isConciergeModalOpen, setIsConciergeModalOpen] = useState(false);
  const [bagAllocation, setBagAllocation] = useState(null);

  // Subtle mouse tracking for white-canvas kinetic background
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
    <div className="relative min-h-screen bg-white text-[#111111] overflow-x-hidden selection:bg-[#111111] selection:text-white">
      {/* First-Visit 3D Cloud Burst Promo Intro */}
      {showIntro && <PromoBurstIntro onComplete={handleCompleteIntro} />}

      {/* Custom ODD ON≡ Cursor & Scroll Progress Thread */}
      <OddOneCursor />

      {/* Subtle White-Canvas 3D Motion Graphics */}
      <DimensionalBackground
        activeView={activeView}
        activeCategory={activeCategory}
        mousePos={mousePos}
      />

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

        {/* VIEW 3: COMING SOON */}
        {activeView === 'coming-soon' && (
          <ComingSoonView onOpenConcierge={() => setIsConciergeModalOpen(true)} />
        )}

        {/* VIEW 4: CAMPAIGN LOOKBOOK */}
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
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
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
      </main>

      {/* Understated Monastic Footer */}
      <Footer
        onOpenCard={() => setIsCardModalOpen(true)}
        onOpenVault={() => setIsVaultModalOpen(true)}
        onOpenConcierge={() => setIsConciergeModalOpen(true)}
        onNavigateCategory={handleCategoryNav}
        onNavigateView={(viewId) => navigateTo(viewId)}
        onReplayIntro={() => setShowIntro(true)}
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
        onNavigate={navigateTo}
        onSelectProduct={handleSelectProduct}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenConcierge={() => setIsConciergeModalOpen(true)}
        currency={currency}
      />
    </div>
  );
}
