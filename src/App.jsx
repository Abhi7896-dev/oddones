import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import SingularProductView from './components/SingularProductView';
import Philosophy from './components/Philosophy';
import Footer from './components/Footer';
import BlackCardModal from './components/BlackCardModal';
import PatronVault from './components/PatronVault';
import AllocationModal from './components/AllocationModal';
import ConciergeModal from './components/ConciergeModal';
import { SINGULAR_PIECE } from './data/garments';

export default function App() {
  const [product, setProduct] = useState(SINGULAR_PIECE);
  const [isVaultUnlocked, setIsVaultUnlocked] = useState(false);
  const [patronName, setPatronName] = useState('Alexander V. Vane');
  const [activeTier, setActiveTier] = useState('PRIVE');
  const [mousePos, setMousePos] = useState({ x: 600, y: 300 });

  // Holds / allocations
  const [allocationHold, setAllocationHold] = useState(null);

  // Modals
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [isVaultModalOpen, setIsVaultModalOpen] = useState(false);
  const [isAllocationModalOpen, setIsAllocationModalOpen] = useState(false);
  const [isConciergeModalOpen, setIsConciergeModalOpen] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleConfirmAllocation = (allocatedItem) => {
    setAllocationHold(allocatedItem);
    setProduct((prev) => ({
      ...prev,
      allocatedCount: prev.allocatedCount + 1,
      remainingCount: Math.max(0, prev.remainingCount - 1),
    }));
  };

  return (
    <div className="relative min-h-screen bg-[#070605] text-[#ede7dc] luxury-noise overflow-x-hidden selection:bg-[#c99a45] selection:text-black">
      {/* Interactive Museum Gallery Spotlight following the cursor */}
      <div
        className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-1000"
        style={{
          background: `radial-gradient(850px circle at ${mousePos.x}px ${mousePos.y}px, rgba(201, 154, 69, 0.055), transparent 75%)`,
        }}
      ></div>

      {/* Atmospheric ambient halos */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[550px] bg-gradient-to-b from-[#c99a45]/[0.045] via-[#8c6729]/[0.01] to-transparent pointer-events-none blur-[150px] z-0"></div>

      {/* Floating Quiet Luxury Header */}
      <Header
        isVaultUnlocked={isVaultUnlocked}
        setIsVaultModalOpen={setIsVaultModalOpen}
        setIsCardModalOpen={setIsCardModalOpen}
        onOpenConcierge={() => setIsConciergeModalOpen(true)}
        hasAllocationHold={!!allocationHold}
        onOpenHold={() => setIsAllocationModalOpen(true)}
      />

      {/* Main Content: THE SINGULAR MASTERWORK */}
      <main className="relative z-10">
        <SingularProductView
          product={product}
          onOpenAllocation={() => setIsAllocationModalOpen(true)}
          onOpenConcierge={() => setIsConciergeModalOpen(true)}
        />

        {/* The Anti-Catalogue Manifesto: Why Odd One Refuses the Hundred */}
        <Philosophy />
      </main>

      {/* Understated Monastic Footer */}
      <Footer
        onOpenCard={() => setIsCardModalOpen(true)}
        onOpenVault={() => setIsVaultModalOpen(true)}
      />

      {/* Modals */}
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

      <PatronVault
        isOpen={isVaultModalOpen}
        onClose={() => setIsVaultModalOpen(false)}
        isVaultUnlocked={isVaultUnlocked}
        setIsVaultUnlocked={setIsVaultUnlocked}
        patronName={patronName}
        setPatronName={setPatronName}
        onViewVaultPiece={() => {
          setIsVaultModalOpen(false);
          setIsAllocationModalOpen(true);
        }}
      />

      <AllocationModal
        isOpen={isAllocationModalOpen}
        onClose={() => setIsAllocationModalOpen(false)}
        product={product}
        patronName={patronName}
        onConfirmAllocation={handleConfirmAllocation}
      />

      <ConciergeModal
        isOpen={isConciergeModalOpen}
        onClose={() => setIsConciergeModalOpen(false)}
        patronName={patronName}
      />
    </div>
  );
}
