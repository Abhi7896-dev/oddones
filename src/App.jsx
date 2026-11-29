import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import GarmentShowcase from './components/GarmentShowcase';
import Philosophy from './components/Philosophy';
import Footer from './components/Footer';
import BlackCardModal from './components/BlackCardModal';
import PatronVault from './components/PatronVault';
import AllocationModal from './components/AllocationModal';
import WardrobeDrawer from './components/WardrobeDrawer';
import { GARMENTS } from './data/garments';

export default function App() {
  const [garments, setGarments] = useState(GARMENTS);
  const [isVaultUnlocked, setIsVaultUnlocked] = useState(false);
  const [patronName, setPatronName] = useState('Alexander V. Vane');
  const [activeTier, setActiveTier] = useState('PRIVE');
  const [mousePos, setMousePos] = useState({ x: 600, y: 300 });

  const [wardrobeItems, setWardrobeItems] = useState([
    {
      ...GARMENTS[0],
      chosenSize: 'Taille II (44-46)',
      packaging: 'cedar',
      serial: 'ODD-IV/01-8842',
    },
  ]);

  // Modals state
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [isVaultModalOpen, setIsVaultModalOpen] = useState(false);
  const [isWardrobeOpen, setIsWardrobeOpen] = useState(false);
  const [isAllocationModalOpen, setIsAllocationModalOpen] = useState(false);
  const [selectedGarmentForAllocation, setSelectedGarmentForAllocation] = useState(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleSelectAllocation = (garment) => {
    setSelectedGarmentForAllocation(garment);
    setIsAllocationModalOpen(true);
  };

  const handleConfirmAllocation = (allocatedItem) => {
    setWardrobeItems((prev) => [allocatedItem, ...prev]);

    setGarments((prev) =>
      prev.map((g) => {
        if (g.id === allocatedItem.id) {
          const newClaimed = g.allocationClaimed + 1;
          const newRemaining = Math.max(0, g.allocationRemaining - 1);
          return {
            ...g,
            allocationClaimed: newClaimed,
            allocationRemaining: newRemaining,
          };
        }
        return g;
      })
    );
  };

  const handleRemoveWardrobeItem = (index) => {
    setWardrobeItems((prev) => prev.filter((_, i) => i !== index));
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#080706] text-[#ede7dc] luxury-noise overflow-x-hidden selection:bg-[#c99a45] selection:text-black">
      {/* Interactive Museum Gallery Spotlight following the cursor */}
      <div
        className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-1000"
        style={{
          background: `radial-gradient(750px circle at ${mousePos.x}px ${mousePos.y}px, rgba(201, 154, 69, 0.065), transparent 70%)`,
        }}
      ></div>

      {/* Atmospheric ambient glows */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-[#c99a45]/[0.05] via-[#8c6729]/[0.015] to-transparent pointer-events-none blur-[140px] z-0"></div>

      {/* Floating Header */}
      <Header
        isVaultUnlocked={isVaultUnlocked}
        setIsVaultModalOpen={setIsVaultModalOpen}
        setIsCardModalOpen={setIsCardModalOpen}
        setIsWardrobeOpen={setIsWardrobeOpen}
        wardrobeCount={wardrobeItems.length}
        patronName={patronName}
      />

      {/* Main Content */}
      <main className="relative z-10">
        <Hero onExploreClick={() => scrollToSection('garments-archive')} />

        {/* The 3 Hooded Masterworks */}
        <GarmentShowcase
          garments={garments}
          onSelectAllocation={handleSelectAllocation}
          isVaultUnlocked={isVaultUnlocked}
          setIsVaultModalOpen={setIsVaultModalOpen}
        />

        {/* The Anti-Catalogue Manifesto */}
        <Philosophy />
      </main>

      {/* Minimal Monastic Footer */}
      <Footer
        onOpenCard={() => setIsCardModalOpen(true)}
        onOpenVault={() => setIsVaultModalOpen(true)}
      />

      {/* Interactive Modals */}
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
        onViewVaultPiece={() => scrollToSection('garments-archive')}
      />

      <AllocationModal
        isOpen={isAllocationModalOpen}
        onClose={() => {
          setIsAllocationModalOpen(false);
          setSelectedGarmentForAllocation(null);
        }}
        garment={selectedGarmentForAllocation}
        patronName={patronName}
        onConfirmAllocation={handleConfirmAllocation}
      />

      <WardrobeDrawer
        isOpen={isWardrobeOpen}
        onClose={() => setIsWardrobeOpen(false)}
        wardrobeItems={wardrobeItems}
        onRemoveItem={handleRemoveWardrobeItem}
        patronName={patronName}
        activeTier={activeTier}
      />
    </div>
  );
}
