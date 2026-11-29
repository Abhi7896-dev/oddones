// ODD ON≡ — THE SINGULAR COMMISSION
// The brand lists only one single elite piece at a time. Never multiple items.

export const SINGULAR_PIECE = {
  id: "oo-monolith",
  edition: "EDITION 01",
  cycle: "CYCLE IV",
  name: "The Monolith",
  descriptor: "Architectural Heavyweight Hooded Structure",
  valuation: "$4,200",
  totalAllocation: 11,
  allocatedCount: 9,
  remainingCount: 2,
  narrative: "Cut from a single continuous bolt of double-faced Biella cashmere and raw unwashed silk fleece. Engineered with an upright, self-supporting cowl hood and a concealed weighted hem that guarantees a strictly perpendicular gravitational descent.",
  touchPhilosophy: "Priced not for the silhouette, but for the profound sensory weight against the collarbones and the dead acoustic stillness of the fleece.",
  provenance: "Woven in Biella, Italy. 54 hours of single-artisan hand construction. When the 11th piece is assigned, the loom pattern is destroyed.",
  views: [
    {
      id: "silhouette",
      label: "Full Silhouette",
      image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1600&q=95",
      caption: "Gravitational descent • Zero waist pooling",
    },
    {
      id: "cowl",
      label: "The Cowl Hood",
      image: "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=1600&q=95",
      caption: "Self-supporting cowl hood • Double-walled architecture",
    },
    {
      id: "texture",
      label: "Archival Texture",
      image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1600&q=95",
      caption: "Teasel-brushed cashmere nap • Micro-touch detail",
    },
    {
      id: "detail",
      label: "Concealed Seam",
      image: "https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1600&q=95",
      caption: "Zero exterior hardware • Hand-split split-faced hems",
    },
  ],
  sizes: ["Taille I (Chest 40-42)", "Taille II (Chest 44-46)", "Taille III (Chest 48-50)", "Bespoke Concierge Calibration"],
  presentationBox: "Spanish Cedar Keepsake Chest with serialized sterling silver plaque",
};

export const PATRON_TIERS = {
  PRIVE: {
    name: "Odd One Privé",
    code: "TIER-I",
    cardMaterial: "Brushed Obsidian Titanium",
    access: "Private Vault Unlocked & Allocation Priority",
    privileges: [
      "Advance Allocation Window for Singular Drops",
      "Private Concierge Escort & White Glove Fitting",
      "Handcrafted Spanish Cedar Keepsake Chest",
      "Guaranteed 1-of-1 Fit Calibration",
    ],
  },
  SOVEREIGN: {
    name: "Sovereign Circle",
    code: "TIER-II",
    cardMaterial: "Forged Carbon & 24K Gold Foil",
    access: "Permanent 1-of-1 Commission Rights",
    privileges: [
      "Immediate Guaranteed Allocation Hold",
      "Direct Atelier Master Access",
      "Personal Loom Formulation Rights",
      "Private Courier Flight Escort",
    ],
  },
};
