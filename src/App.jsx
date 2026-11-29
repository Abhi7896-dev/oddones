import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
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
    // Starter allocation to give the patron an immediate elite wardrobe experience
    {
      ...GARMENTS[0],
      chosenSize: 'Taille II (42-44)',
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
    // Add to wardrobe
    setWardrobeItems((prev) => [allocatedItem, ...prev]);

    // Update remaining count for that garment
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
    <div className="relative min-h-screen bg-[#070707] text-[#eae7e1] luxury-noise overflow-x-hidden selection:bg-[#d4af37] selection:text-black">
      {/* Discreet Atmospheric Glows */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[900px] h-[350px] bg-gradient-to-b from-[#d4af37]/[0.035] via-transparent to-transparent pointer-events-none blur-3xl z-0"></div>

      {/* Floating Header */}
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

        {/* The Cycle IV Masterworks (Single-digit Allocations) */}
        <GarmentShowcase
          garments={garments}
          onSelectAllocation={handleSelectAllocation}
          onInspectTouch={handleInspectTouch}
          isVaultUnlocked={isVaultUnlocked}
          setIsVaultModalOpen={setIsVaultModalOpen}
        />

        {/* The Sensory & Tactile Laboratory (GSM, Weave, Micron, Acoustic Friction) */}
        <TactileLab onSwatchOrderClick={() => setIsSwatchModalOpen(true)} />

        {/* The Anti-Catalogue Manifesto & Psychological Scarcity Tenets */}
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
