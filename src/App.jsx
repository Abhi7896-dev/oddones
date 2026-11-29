import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductionLedger from './components/ProductionLedger';
import GarmentShowcase from './components/GarmentShowcase';
import TactileLab from './components/TactileLab';
import Philosophy from './components/Philosophy';
import Footer from './components/Footer';
import BlackCardModal from './components/BlackCardModal';
import PatronVault from './components/PatronVault';
import AllocationModal from './components/AllocationModal';
import WardrobeDrawer from './components/WardrobeDrawer';
import TouchSpecModal from './components/TouchSpecModal';
import SwatchOrderModal from './components/SwatchOrderModal';
import { GARMENTS } from './data/garments';

export default function App() {
  const [garments, setGarments] = useState(GARMENTS);
  const [isVaultUnlocked, setIsVaultUnlocked] = useState(false);
  const [patronName, setPatronName] = useState('Alexander V. Vane');
  const [activeTier, setActiveTier] = useState('PRIVE');
  const [wardrobeItems, setWardrobeItems] = useState([
    {
      ...GARMENTS[0],
      chosenSize: 'Taille II (Chest 44-46)',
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
  const [isTouchSpecModalOpen, setIsTouchSpecModalOpen] = useState(false);
  const [selectedGarmentForSpec, setSelectedGarmentForSpec] = useState(null);
  const [isSwatchModalOpen, setIsSwatchModalOpen] = useState(false);

  const handleSelectAllocation = (garment) => {
    setSelectedGarmentForAllocation(garment);
    setIsAllocationModalOpen(true);
  };

  const handleInspectTouch = (garment) => {
    setSelectedGarmentForSpec(garment);
    setIsTouchSpecModalOpen(true);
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
    <div className="relative min-h-screen bg-[#0b0a09] text-[#ede7dc] overflow-x-hidden selection:bg-[#c99a45] selection:text-black">
      {/* Architectural Multi-point Ambient Warm Light Halos */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[550px] bg-gradient-to-b from-[#c99a45]/[0.08] via-[#8c6729]/[0.02] to-transparent pointer-events-none blur-[140px] z-0"></div>
      <div className="fixed top-[40vh] -left-64 w-[700px] h-[700px] bg-gradient-to-tr from-[#382d20]/[0.2] to-transparent pointer-events-none blur-[160px] z-0"></div>
      <div className="fixed top-[70vh] -right-64 w-[800px] h-[800px] bg-gradient-to-tl from-[#2d2419]/[0.25] to-transparent pointer-events-none blur-[180px] z-0"></div>

      {/* Floating Header with Smoked Glass */}
      <Header
        isVaultUnlocked={isVaultUnlocked}
        setIsVaultModalOpen={setIsVaultModalOpen}
        setIsCardModalOpen={setIsCardModalOpen}
        setIsWardrobeOpen={setIsWardrobeOpen}
        wardrobeCount={wardrobeItems.length}
        activeTier={activeTier}
        patronName={patronName}
      />

      {/* Main Content */}
      <main className="relative z-10">
        <Hero
          onExploreClick={() => scrollToSection('garments-archive')}
          onLabClick={() => scrollToSection('tactile-lab')}
          isVaultUnlocked={isVaultUnlocked}
        />

        {/* Global Production & Yield Ledger (Audit & Limited Production Proof) */}
        <ProductionLedger onExploreArchetypes={() => scrollToSection('garments-archive')} />

        {/* The Cycle IV Masterworks (Single-digit Hooded Architectural Archetypes) */}
        <GarmentShowcase
          garments={garments}
          onSelectAllocation={handleSelectAllocation}
          onInspectTouch={handleInspectTouch}
          isVaultUnlocked={isVaultUnlocked}
          setIsVaultModalOpen={setIsVaultModalOpen}
        />

        {/* The Sensory & Tactile Laboratory (GSM, Weave, Micron, Acoustic Friction) */}
        <TactileLab onSwatchOrderClick={() => setIsSwatchModalOpen(true)} />

        {/* The Anti-Catalogue Manifesto & Scarcity Tenets */}
        <Philosophy />
      </main>

      {/* Monastic Footer */}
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

      <TouchSpecModal
        isOpen={isTouchSpecModalOpen}
        onClose={() => {
          setIsTouchSpecModalOpen(false);
          setSelectedGarmentForSpec(null);
        }}
        garment={selectedGarmentForSpec}
      />

      <SwatchOrderModal
        isOpen={isSwatchModalOpen}
        onClose={() => setIsSwatchModalOpen(false)}
        patronName={patronName}
      />
    </div>
  );
}
