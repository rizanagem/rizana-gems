export interface ProductSpecification {
  key: string;
  value: string;
}

export interface CatalogProduct {
  id: string;
  title: string;
  productCode: string;
  brand: string;
  price: number;
  category: string;
  mainCategory: string;
  tags: string[];
  description: string;
  specifications: ProductSpecification[];
  images: string[];
}

const makeDarkPlaceholder = (label: string) =>
  `https://placehold.co/800x800/111111/d4af37?text=${encodeURIComponent(label)}`;

export const CURATED_PRODUCTS: CatalogProduct[] = [
  // =========================================================================
  // 1. METALS (5 products)
  // =========================================================================
  {
    id: "argentium-935-sterling-silver-sheet-20ga",
    title: "Argentium® 935 Silver Sheet, 20-Gauge Dead-Soft",
    productCode: "RG-MT-101",
    brand: "Argentium Silver",
    price: 84.5,
    category: "sheet-strip-foil",
    mainCategory: "Metals",
    tags: ["metals", "sheet-strip-foil", "argentium-silver", "silver-metal"],
    description:
      "Premium germanium-enhanced 935 Argentium silver sheet offering superior tarnish resistance, firescale elimination, and bright white luster. Ideal for fabricating pendants, bezels, and hand-forged cuffs.",
    specifications: [
      { key: "Alloy", value: "Argentium® 935 Silver (93.5% Ag)" },
      { key: "Gauge / Thickness", value: "20 Ga. (0.81 mm)" },
      { key: "Temper", value: "Dead-Soft" },
      { key: "Dimensions", value: "6 in. × 3 in." },
      { key: "Finish", value: "Mill Finish" },
    ],
    images: [makeDarkPlaceholder("Argentium 935\nSilver Sheet")],
  },
  {
    id: "14k-yellow-gold-round-wire-18ga",
    title: "14K Yellow Gold Round Wire, 18-Gauge Half-Hard",
    productCode: "RG-MT-102",
    brand: "John C. Nordt",
    price: 165.0,
    category: "round-wire",
    mainCategory: "Metals",
    tags: ["metals", "round-wire", "gold-metal", "half-round-wire"],
    description:
      "Precision-drawn 14K yellow gold round wire with consistent diameter and rich classic gold tone. Half-hard temper holds crisp shapes for prongs, ear wires, jump rings, and structural gallery work.",
    specifications: [
      { key: "Alloy", value: "14K Yellow Gold (58.5% Au)" },
      { key: "Gauge / Diameter", value: "18 Ga. (1.02 mm)" },
      { key: "Temper", value: "Half-Hard" },
      { key: "Length", value: "1 Foot (30.5 cm)" },
      { key: "Origin", value: "USA" },
    ],
    images: [makeDarkPlaceholder("14K Yellow Gold\nRound Wire")],
  },
  {
    id: "18k-gold-casting-grain-refined",
    title: "18K Royal Yellow Gold Casting Grain (10g)",
    productCode: "RG-MT-103",
    brand: "Legor",
    price: 785.0,
    category: "casting-grain-master-alloy",
    mainCategory: "Metals",
    tags: ["metals", "casting-grain-master-alloy", "gold-metal"],
    description:
      "De-oxidized, ultra-clean 18K yellow gold casting grain formulated for smooth flow and porosity-free investment casting in vacuum and centrifugal casting machines.",
    specifications: [
      { key: "Purity", value: "18K Yellow Gold (750 Fine)" },
      { key: "Unit Weight", value: "10 Grams" },
      { key: "Melting Range", value: "905°C – 950°C" },
      { key: "Casting Type", value: "Vacuum & Centrifugal" },
      { key: "Form", value: "Refined Shot / Grain" },
    ],
    images: [makeDarkPlaceholder("18K Yellow Gold\nCasting Grain")],
  },
  {
    id: "silver-wire-solder-kit-easy-med-hard",
    title: "Cadmium-Free Silver Wire Solder Assortment (Easy, Medium, Hard)",
    productCode: "RG-MT-104",
    brand: "Clean Flow",
    price: 38.0,
    category: "wire-solder",
    mainCategory: "Metals",
    tags: ["metals", "wire-solder", "sheet-strip-solder", "paste-solder", "silver-metal"],
    description:
      "Complete three-temperature silver wire solder set engineered for multi-step fabrication. Flows smoothly with tight color match to sterling and fine silver.",
    specifications: [
      { key: "Grades Included", value: "Easy (65%), Medium (70%), Hard (75%)" },
      { key: "Wire Gauge", value: "20 Ga. (0.81 mm)" },
      { key: "Length per Grade", value: "5 Feet Each (15 ft Total)" },
      { key: "Formula", value: "100% Cadmium-Free" },
      { key: "Flow Temp Range", value: "718°C – 788°C" },
    ],
    images: [makeDarkPlaceholder("Silver Wire\nSolder Kit")],
  },
  {
    id: "platinum-950-ring-sizing-stock",
    title: "Platinum 950/Ru Half-Round Sizing Stock",
    productCode: "RG-MT-105",
    brand: "John C. Nordt",
    price: 295.0,
    category: "sizing-stock",
    mainCategory: "Metals",
    tags: ["metals", "sizing-stock", "platinum-metal", "rod"],
    description:
      "High-durability 95% platinum / 5% ruthenium half-round shank stock ideal for bridal ring sizing, band fabrication, and heirloom restoration.",
    specifications: [
      { key: "Alloy", value: "950 Platinum / 50 Ruthenium" },
      { key: "Profile", value: "Half-Round Comfort Fit" },
      { key: "Dimensions", value: "2.5 mm × 1.5 mm" },
      { key: "Length", value: "2 Inches" },
      { key: "Hardness", value: "HV 135 (Vickers)" },
    ],
    images: [makeDarkPlaceholder("Platinum 950\nSizing Stock")],
  },

  // =========================================================================
  // 2. CHAINS (4 products)
  // =========================================================================
  {
    id: "14k-gold-diamond-cut-cable-chain-18",
    title: "14K Yellow Gold Diamond-Cut Cable Chain, 18\"",
    productCode: "RG-CH-201",
    brand: "Rizana Gems",
    price: 265.0,
    category: "cable-chains",
    mainCategory: "Chains",
    tags: ["chains", "cable-chains", "gold-chains"],
    description:
      "Luminous 14K solid yellow gold cable chain with precision diamond-cut facets that catch light from every angle. Finished with a secure lobster claw clasp.",
    specifications: [
      { key: "Metal", value: "14K Solid Yellow Gold" },
      { key: "Link Style", value: "Diamond-Cut Oval Cable" },
      { key: "Width", value: "1.2 mm" },
      { key: "Length", value: "18 Inches (45.7 cm)" },
      { key: "Clasp", value: "14K Lobster Claw" },
    ],
    images: ["/Classic Elegance.webp"],
  },
  {
    id: "sterling-silver-italian-box-chain-20",
    title: "Italian Sterling Silver Rhodium-Plated Box Chain, 20\"",
    productCode: "RG-CH-202",
    brand: "Rizana Gems",
    price: 42.0,
    category: "box-chains",
    mainCategory: "Chains",
    tags: ["chains", "box-chains", "sterling-silver-chains"],
    description:
      "Fluid, kink-resistant Italian-made 925 sterling silver Venetian box chain plated in genuine rhodium for enduring brilliance and tarnish protection.",
    specifications: [
      { key: "Metal", value: "925 Sterling Silver (Rhodium Plated)" },
      { key: "Link Style", value: "Venetian Box" },
      { key: "Width", value: "1.0 mm" },
      { key: "Length", value: "20 Inches (50.8 cm)" },
      { key: "Origin", value: "Italy" },
    ],
    images: [makeDarkPlaceholder("Italian Silver\nBox Chain")],
  },
  {
    id: "14k-gold-filled-rope-chain-by-foot",
    title: "14/20 Yellow Gold-Filled Diamond-Cut Rope Chain (18\")",
    productCode: "RG-CH-203",
    brand: "Rizana Gems",
    price: 68.0,
    category: "rope-chains",
    mainCategory: "Chains",
    tags: ["chains", "rope-chains", "gold-filled-chains", "curb-chains"],
    description:
      "Classic woven rope chain in heavy 14/20 yellow gold-filled, offering the rich look and durability of solid gold for statement pendants or layered styling.",
    specifications: [
      { key: "Metal", value: "14/20 Yellow Gold-Filled" },
      { key: "Link Style", value: "Diamond-Cut Rope" },
      { key: "Width", value: "2.0 mm" },
      { key: "Length", value: "18 Inches" },
      { key: "Clasp", value: "Spring Ring" },
    ],
    images: [makeDarkPlaceholder("14/20 Gold-Filled\nRope Chain")],
  },
  {
    id: "18k-white-gold-wheat-chain-18",
    title: "18K White Gold Spiga Wheat Chain, 18\"",
    productCode: "RG-CH-204",
    brand: "Rizana Gems",
    price: 490.0,
    category: "wheat-chains",
    mainCategory: "Chains",
    tags: ["chains", "wheat-chains", "gold-chains", "made-to-order-chains"],
    description:
      "Intricately braided four-strand Spiga wheat chain crafted in 18K white gold. Exceptionally strong for supporting heavy gemstone pendants and heirloom medallions.",
    specifications: [
      { key: "Metal", value: "18K White Gold" },
      { key: "Link Style", value: "Spiga / Wheat" },
      { key: "Width", value: "1.4 mm" },
      { key: "Length", value: "18 Inches" },
      { key: "Clasp", value: "Heavy Lobster Clasp" },
    ],
    images: [makeDarkPlaceholder("18K White Gold\nWheat Chain")],
  },

  // =========================================================================
  // 3. FINDINGS (4 products)
  // =========================================================================
  {
    id: "14k-gold-lobster-claw-clasps-pack",
    title: "14K Yellow Gold Heavy Trigger Lobster Clasps (Pack of 5)",
    productCode: "RG-FN-301",
    brand: "Rizana Gems",
    price: 145.0,
    category: "clasps",
    mainCategory: "Findings",
    tags: ["findings", "clasps", "gold-findings"],
    description:
      "Precision-sprung 14K yellow gold Italian lobster clasps featuring smooth trigger action and integrated closed jump rings for reliable bracelet and necklace finishing.",
    specifications: [
      { key: "Metal", value: "14K Yellow Gold" },
      { key: "Dimensions", value: "10 mm × 4.5 mm" },
      { key: "Quantity", value: "5 Pieces" },
      { key: "Spring Mechanism", value: "Stainless Internal Spring" },
      { key: "Hallmark", value: "Stamped 14K" },
    ],
    images: [makeDarkPlaceholder("14K Gold\nLobster Clasps")],
  },
  {
    id: "sterling-silver-heavy-pendant-bails",
    title: "Sterling Silver Hinged Enhancer Bails (Pack of 6)",
    productCode: "RG-FN-302",
    brand: "Argentium Silver",
    price: 48.0,
    category: "bails-enhancers",
    mainCategory: "Findings",
    tags: ["findings", "bails-enhancers", "sterling-silver-findings", "argentium-findings"],
    description:
      "Secure snap-lock hinged enhancer bails allowing pendants to clip effortlessly onto pearl strands, omega collars, and heavy chains.",
    specifications: [
      { key: "Metal", value: "925 Sterling Silver" },
      { key: "Inside Clearance", value: "6.5 mm × 4.0 mm" },
      { key: "Closure", value: "Hinged Snap-Lock" },
      { key: "Quantity", value: "6 Pieces" },
      { key: "Finish", value: "High Polish" },
    ],
    images: [makeDarkPlaceholder("Sterling Silver\nEnhancer Bails")],
  },
  {
    id: "14k-white-gold-earring-posts-friction-backs",
    title: "14K White Gold 4-Prong Stud Earring Settings with Backs (Pair)",
    productCode: "RG-FN-303",
    brand: "Rizana Gems",
    price: 92.0,
    category: "earring-findings",
    mainCategory: "Findings",
    tags: ["findings", "earring-findings", "mountings-settings", "gold-findings"],
    description:
      "Pre-notched 4-prong basket stud earring findings in 14K white gold with heavy friction ear nuts, ready to set calibrated 5 mm round sapphires or diamonds.",
    specifications: [
      { key: "Metal", value: "14K White Gold" },
      { key: "Stone Size", value: "5.0 mm Round" },
      { key: "Post Gauge", value: "20 Ga. Notched Post" },
      { key: "Includes", value: "Heavy Friction Backs" },
      { key: "Unit", value: "1 Pair" },
    ],
    images: [makeDarkPlaceholder("14K White Gold\nStud Findings")],
  },
  {
    id: "sterling-silver-soldered-jump-rings-assortment",
    title: "Sterling Silver Precision Saw-Cut Jump Rings Assortment (200 pcs)",
    productCode: "RG-FN-304",
    brand: "Beadalon",
    price: 34.0,
    category: "jump-rings-split-rings",
    mainCategory: "Findings",
    tags: ["findings", "jump-rings-split-rings", "sterling-silver-findings", "stringing-components"],
    description:
      "Burr-free, flush-closing saw-cut 925 sterling silver jump rings organized across four essential bench diameters in a compartmentalized case.",
    specifications: [
      { key: "Metal", value: "925 Sterling Silver" },
      { key: "Diameters", value: "4 mm, 5 mm, 6 mm, 7 mm OD" },
      { key: "Wire Gauge", value: "18 Ga. & 20 Ga." },
      { key: "Cut Type", value: "Precision Saw-Cut" },
      { key: "Quantity", value: "200 Pieces" },
    ],
    images: [makeDarkPlaceholder("Sterling Silver\nJump Rings")],
  },

  // =========================================================================
  // 4. FINISHED JEWELRY (4 products)
  // =========================================================================
  {
    id: "ceylon-emerald-halo-pendant-necklace",
    title: "Classic Elegance Emerald & Diamond Halo Pendant Necklace",
    productCode: "RG-JW-401",
    brand: "Rizana Gems",
    price: 2950.0,
    category: "necklaces",
    mainCategory: "Finished Jewelry",
    tags: ["finished-jewelry", "jewelry", "necklaces", "pendants", "gold-jewelry"],
    description:
      "A vivid cushion-cut natural emerald framed by a luminous halo of round brilliant diamonds, suspended from a handcrafted 18K yellow gold chain.",
    specifications: [
      { key: "Metal", value: "18K Solid Yellow Gold" },
      { key: "Center Stone", value: "2.10 ct Natural Emerald" },
      { key: "Accent Stones", value: "0.45 ctw F-G/VS Diamonds" },
      { key: "Chain Length", value: "18 Inches" },
      { key: "Certification", value: "IGI Certified" },
    ],
    images: ["/Classic Elegance.webp"],
  },
  {
    id: "timeless-sunburst-diamond-engagement-ring",
    title: "Timeless Sunburst Diamond Halo Engagement Ring",
    productCode: "RG-JW-402",
    brand: "Rizana Gems",
    price: 4850.0,
    category: "rings",
    mainCategory: "Finished Jewelry",
    tags: ["finished-jewelry", "jewelry", "rings", "engagement-rings", "platinum-jewelry", "diamond-jewelry"],
    description:
      "An heirloom-inspired sunburst halo engagement ring showcasing a GIA-graded round brilliant solitaire encircled by tapered diamond rays in platinum.",
    specifications: [
      { key: "Metal", value: "950 Platinum" },
      { key: "Center Diamond", value: "1.25 ct Round Brilliant (F / VS1)" },
      { key: "Halo & Band", value: "0.65 ctw Natural Diamonds" },
      { key: "Ring Size", value: "Customizable (4 – 10)" },
      { key: "Certification", value: "GIA Certified" },
    ],
    images: ["/timeless-iamonds.webp"],
  },
  {
    id: "royal-ceylon-sapphire-drop-earrings",
    title: "Royal Ceylon Blue Sapphire & Diamond Drop Earrings",
    productCode: "RG-JW-403",
    brand: "Rizana Gems",
    price: 3650.0,
    category: "earrings",
    mainCategory: "Finished Jewelry",
    tags: ["finished-jewelry", "jewelry", "earrings", "gold-jewelry"],
    description:
      "Matched pair of velvety royal blue Ceylon sapphires surrounded by articulated diamond halos in 18K white gold lever-back drops.",
    specifications: [
      { key: "Metal", value: "18K White Gold" },
      { key: "Sapphires", value: "3.40 ctw Natural Ceylon Blue Sapphires" },
      { key: "Diamonds", value: "0.80 ctw G/VS Round Brilliants" },
      { key: "Backing", value: "Secure Lever-Back" },
      { key: "Origin", value: "Sri Lanka (Ceylon)" },
    ],
    images: ["/royal-sapphires.webp"],
  },
  {
    id: "everyday-luxury-pink-sapphire-tennis-bracelet",
    title: "Everyday Luxury Pink Sapphire Tennis Bracelet",
    productCode: "RG-JW-404",
    brand: "Rizana Gems",
    price: 2450.0,
    category: "bracelets",
    mainCategory: "Finished Jewelry",
    tags: ["finished-jewelry", "jewelry", "bracelets", "gold-jewelry"],
    description:
      "An effortlessly wearable line bracelet set with calibrated natural Ceylon pink sapphires in 18K rose gold with a double-safety box clasp.",
    specifications: [
      { key: "Metal", value: "18K Rose Gold" },
      { key: "Gemstones", value: "6.20 ctw Natural Pink Sapphires" },
      { key: "Length", value: "7.0 Inches" },
      { key: "Clasp", value: "Hidden Box Clasp with Safety Latch" },
      { key: "Certification", value: "Gemological Certificate Included" },
    ],
    images: ["/Everyday Luxury.webp"],
  },

  // =========================================================================
  // 5. MOUNTINGS (3 products)
  // =========================================================================
  {
    id: "14k-gold-cathedral-solitaire-ring-mounting",
    title: "14K Yellow Gold 6-Prong Cathedral Solitaire Ring Mounting",
    productCode: "RG-MN-501",
    brand: "Rizana Gems",
    price: 425.0,
    category: "ring-mountings",
    mainCategory: "Mountings",
    tags: ["mountings", "ring-mountings", "bridal-mountings", "gold-mountings"],
    description:
      "Semi-finished die-struck 14K yellow gold cathedral solitaire mounting engineered for effortless setting of 6.5 mm (1.0 ct) round diamonds or sapphires.",
    specifications: [
      { key: "Metal", value: "14K Solid Yellow Gold" },
      { key: "Center Stone Seat", value: "6.5 mm Round (Approx. 1.0 ct)" },
      { key: "Prong Style", value: "6-Prong Classic Crown" },
      { key: "Stock Finger Size", value: "Size 6.5 (Sizable)" },
      { key: "Shank Width", value: "2.2 mm" },
    ],
    images: [makeDarkPlaceholder("14K Cathedral\nRing Mounting")],
  },
  {
    id: "platinum-oval-halo-pendant-mounting",
    title: "Platinum Oval Gemstone Halo Pendant Mounting",
    productCode: "RG-MN-502",
    brand: "Rizana Gems",
    price: 690.0,
    category: "pendant-mountings",
    mainCategory: "Mountings",
    tags: ["mountings", "pendant-mountings", "bridal-mountings"],
    description:
      "Precision-cast 950 platinum oval pendant mounting pre-set with 0.28 ctw natural diamond melee, ready for an 8 × 6 mm oval sapphire, ruby, or emerald.",
    specifications: [
      { key: "Metal", value: "950 Platinum" },
      { key: "Center Seat", value: "8 × 6 mm Oval (4-Prong)" },
      { key: "Side Diamonds", value: "0.28 ctw G/VS Pre-Set Melee" },
      { key: "Bail Opening", value: "Fits Chains up to 2.5 mm" },
      { key: "Finish", value: "Rhodium Bright Polish" },
    ],
    images: [makeDarkPlaceholder("Platinum Halo\nPendant Mounting")],
  },
  {
    id: "sterling-silver-cushion-earring-mountings",
    title: "Sterling Silver Cushion Basket Earring Mountings (Pair)",
    productCode: "RG-MN-503",
    brand: "Argentium Silver",
    price: 54.0,
    category: "earring-mountings",
    mainCategory: "Mountings",
    tags: ["mountings", "earring-mountings", "silver-mountings", "argentium-mountings"],
    description:
      "Heavy-walled 935 Argentium silver cushion-cut 4-prong basket stud mountings designed for 6 mm calibrated faceted gemstones.",
    specifications: [
      { key: "Metal", value: "Argentium® 935 Silver" },
      { key: "Stone Seat", value: "6 × 6 mm Cushion" },
      { key: "Style", value: "Low-Profile Gallery Basket" },
      { key: "Posts", value: "Heavy Friction Posts & Nuts" },
      { key: "Unit", value: "1 Pair" },
    ],
    images: [makeDarkPlaceholder("Silver Cushion\nEarring Mountings")],
  },

  // =========================================================================
  // 6. DIAMONDS (3 products)
  // =========================================================================
  {
    id: "gia-natural-round-brilliant-diamond-1-02ct",
    title: "1.02 ct Natural Round Brilliant Loose Diamond (F / VS1 / EX)",
    productCode: "RG-DM-601",
    brand: "Rizana Gems",
    price: 6450.0,
    category: "large-natural-diamonds",
    mainCategory: "Diamonds",
    tags: ["diamonds", "large-natural-diamonds", "diamond-jewelry"],
    description:
      "Triple-Excellent natural loose diamond with laser-inscribed GIA report number. Ethically sourced and hand-selected for maximum fire and optical symmetry.",
    specifications: [
      { key: "Origin", value: "Natural Earth-Mined" },
      { key: "Carat Weight", value: "1.02 ct" },
      { key: "Color / Clarity", value: "F Color / VS1 Clarity" },
      { key: "Cut / Polish / Sym", value: "Excellent / Excellent / Excellent" },
      { key: "Certification", value: "GIA Report Included" },
    ],
    images: ["/timeless-iamonds.webp"],
  },
  {
    id: "calibrated-natural-diamond-melee-parcel",
    title: "Calibrated Natural Diamond Melee Parcel — 1.50 mm (0.25 ctw)",
    productCode: "RG-DM-602",
    brand: "Rizana Gems",
    price: 315.0,
    category: "calibrated-melee-natural",
    mainCategory: "Diamonds",
    tags: ["diamonds", "calibrated-melee-natural", "non-calibrated-melee-natural"],
    description:
      "Precision sieve-calibrated full-cut natural diamond melee matched for color and brilliance, ideal for micro-pavé halos, eternity bands, and bespoke commissions.",
    specifications: [
      { key: "Diameter", value: "1.50 mm (Sieve +4.5 to -5.0)" },
      { key: "Total Weight", value: "0.25 ctw (Approx. 17 Stones)" },
      { key: "Color / Clarity", value: "F-G / VS1-VS2" },
      { key: "Cut", value: "Full-Cut Round Brilliant" },
      { key: "Compliance", value: "Kimberley Process Certified" },
    ],
    images: [makeDarkPlaceholder("Calibrated Natural\nDiamond Melee")],
  },
  {
    id: "igi-lab-grown-oval-diamond-1-50ct",
    title: "1.50 ct Lab-Grown Oval Brilliant Loose Diamond (E / VVS2)",
    productCode: "RG-DM-603",
    brand: "Rizana Gems",
    price: 1490.0,
    category: "large-lab-grown-diamonds",
    mainCategory: "Diamonds",
    tags: ["diamonds", "large-lab-grown-diamonds", "calibrated-melee-lab-grown"],
    description:
      "CVD-grown Type IIa oval brilliant loose diamond exhibiting icy E color and VVS2 clarity with minimal bow-tie effect. Accompanied by an IGI dossier.",
    specifications: [
      { key: "Origin", value: "Lab-Grown (CVD Type IIa)" },
      { key: "Carat Weight", value: "1.50 ct" },
      { key: "Dimensions", value: "9.12 × 6.42 × 3.98 mm" },
      { key: "Color / Clarity", value: "E Color / VVS2 Clarity" },
      { key: "Certification", value: "IGI Certified" },
    ],
    images: [makeDarkPlaceholder("1.50 ct Lab-Grown\nOval Diamond")],
  },

  // =========================================================================
  // 7. GEMSTONES (6 products — using local cutout images!)
  // =========================================================================
  {
    id: "ceylon-royal-blue-sapphire-2-36ct",
    title: "2.36 ct Unheated Ceylon Royal Blue Sapphire (Oval)",
    productCode: "RG-GM-701",
    brand: "AGTA Gemstones",
    price: 3850.0,
    category: "blue-sapphire",
    mainCategory: "Gemstones",
    tags: ["gemstones", "blue-sapphire", "faceted-gemstones", "agta-gemstones", "birthstones"],
    description:
      "Rare, unheated natural Ceylon sapphire displaying saturated cornflower-to-royal blue hue and lively scintillation. Ethically mined in Ratnapura, Sri Lanka.",
    specifications: [
      { key: "Species / Variety", value: "Natural Corundum / Blue Sapphire" },
      { key: "Carat Weight", value: "2.36 ct" },
      { key: "Cut / Shape", value: "Oval Mixed Brilliant" },
      { key: "Treatment", value: "None (Unheated)" },
      { key: "Origin", value: "Sri Lanka (Ceylon)" },
    ],
    images: ["/blue_sapphire_cutout.png"],
  },
  {
    id: "ceylon-padparadscha-sapphire-1-85ct",
    title: "1.85 ct Natural Padparadscha Sapphire (Cushion)",
    productCode: "RG-GM-702",
    brand: "AGTA Gemstones",
    price: 4600.0,
    category: "padparadscha-sapphire",
    mainCategory: "Gemstones",
    tags: ["gemstones", "padparadscha-sapphire", "faceted-gemstones", "agta-gemstones"],
    description:
      "Collector-grade lotus-blossom Padparadscha sapphire exhibiting a delicate balance of pastel pink and sunset orange with eye-clean transparency.",
    specifications: [
      { key: "Variety", value: "Natural Padparadscha Sapphire" },
      { key: "Carat Weight", value: "1.85 ct" },
      { key: "Cut / Shape", value: "Antique Cushion" },
      { key: "Clarity", value: "Eye-Clean (VVS)" },
      { key: "Origin", value: "Sri Lanka (Ceylon)" },
    ],
    images: ["/padparadscha_cutout.png"],
  },
  {
    id: "natural-pigeon-blood-ruby-1-72ct",
    title: "1.72 ct Natural Vivid Red Ruby (Oval Faceted)",
    productCode: "RG-GM-703",
    brand: "AGTA Gemstones",
    price: 3250.0,
    category: "ruby",
    mainCategory: "Gemstones",
    tags: ["gemstones", "ruby", "faceted-gemstones", "birthstones"],
    description:
      "Rich crimson natural ruby with bright internal fluorescence and balanced oval proportions, suited for a bespoke solitaire ring or heirloom pendant.",
    specifications: [
      { key: "Variety", value: "Natural Ruby" },
      { key: "Carat Weight", value: "1.72 ct" },
      { key: "Dimensions", value: "7.8 × 6.1 × 4.0 mm" },
      { key: "Cut", value: "Oval Brilliant" },
      { key: "Certification", value: "GIA / IGI Verified" },
    ],
    images: ["/ruby_cutout.png"],
  },
  {
    id: "color-change-alexandrite-1-15ct",
    title: "1.15 ct Natural Color-Change Alexandrite (Oval)",
    productCode: "RG-GM-704",
    brand: "American Mined™",
    price: 5200.0,
    category: "alexandrite",
    mainCategory: "Gemstones",
    tags: ["gemstones", "alexandrite", "faceted-gemstones", "american-mined"],
    description:
      "Extraordinary natural chrysoberyl alexandrite shifting dramatically from forest teal-green in daylight to regal raspberry-violet under incandescent light.",
    specifications: [
      { key: "Variety", value: "Natural Alexandrite (Chrysoberyl)" },
      { key: "Carat Weight", value: "1.15 ct" },
      { key: "Color Change", value: "85% Strong Green to Purplish-Red" },
      { key: "Treatment", value: "None (100% Natural)" },
      { key: "Clarity", value: "Eye-Clean" },
    ],
    images: ["/alexandrite_cutout.png"],
  },
  {
    id: "ceylon-star-sapphire-cabochon-4-20ct",
    title: "4.20 ct Natural Ceylon Blue Star Sapphire Cabochon",
    productCode: "RG-GM-705",
    brand: "Rizana Gems",
    price: 1950.0,
    category: "star-sapphire",
    mainCategory: "Gemstones",
    tags: ["gemstones", "star-sapphire", "cabochons-inlays"],
    description:
      "High-dome translucent blue star sapphire displaying a sharp, centered six-ray asterism that glides smoothly across the surface under direct light.",
    specifications: [
      { key: "Variety", value: "Natural Star Sapphire" },
      { key: "Carat Weight", value: "4.20 ct" },
      { key: "Cut", value: "Oval High-Dome Cabochon" },
      { key: "Phenomenon", value: "Sharp 6-Ray Asterism" },
      { key: "Origin", value: "Sri Lanka (Ceylon)" },
    ],
    images: ["/star_sapphire_cutout.png"],
  },
  {
    id: "mahenge-hot-pink-spinel-2-05ct",
    title: "2.05 ct Natural Vivid Pink Spinel (Cushion)",
    productCode: "RG-GM-706",
    brand: "Charles & Colvard",
    price: 1680.0,
    category: "spinel",
    mainCategory: "Gemstones",
    tags: ["gemstones", "spinel", "faceted-gemstones", "garnet"],
    description:
      "Electric neon-pink natural spinel prized by collectors for its high refractive index, unheated purity, and dazzling single-refractive brilliance.",
    specifications: [
      { key: "Variety", value: "Natural Spinel" },
      { key: "Carat Weight", value: "2.05 ct" },
      { key: "Cut", value: "Cushion Mixed Cut" },
      { key: "Treatment", value: "Unheated / Untreated" },
      { key: "Hardness", value: "8.0 Mohs" },
    ],
    images: ["/spinel_cutout.png"],
  },

  // =========================================================================
  // 8. TOOLS & EQUIPMENT (14 products — covering top Rio Grande tool brands!)
  // =========================================================================
  {
    id: "grs-gravermach-at-engraving-system",
    title: "GRS GraverMach® AT Pneumatic Engraving & Stone Setting System",
    productCode: "RG-TL-801",
    brand: "GRS",
    price: 2395.0,
    category: "engraving-tools",
    mainCategory: "Tools & Equipment",
    tags: ["tools", "engraving-tools", "stone-setting-tools"],
    description:
      "Flagship pneumatic engraving and stone-setting console with Airtact® hand-control and foot-control modes. Delivers effortless power modulation for micro-pavé setting and fine hand engraving.",
    specifications: [
      { key: "Brand", value: "GRS Tools" },
      { key: "Speed Range", value: "400 – 8,000 Strokes / Min" },
      { key: "Handpiece Ports", value: "Dual Quick-Connect + Aux Air" },
      { key: "Control", value: "Airtact® Hand Control & Foot Pedal" },
      { key: "Origin", value: "USA" },
    ],
    images: [makeDarkPlaceholder("GRS GraverMach AT\nEngraving System")],
  },
  {
    id: "foredom-sr-series-flex-shaft-kit",
    title: "Foredom® SR Series 1/6 HP Reversible Flex Shaft Kit",
    productCode: "RG-TL-802",
    brand: "Foredom",
    price: 389.0,
    category: "flex-shafts",
    mainCategory: "Tools & Equipment",
    tags: ["tools", "flex-shafts", "polishing-finishing", "burs-drills"],
    description:
      "The gold-standard jeweler's bench rotary motor with forward/reverse rotation, 18,000 RPM top speed, FCT variable speed foot control, and H.30® Jacobs chuck handpiece.",
    specifications: [
      { key: "Brand", value: "Foredom" },
      { key: "Motor Power", value: "1/6 HP Ball-Bearing Motor" },
      { key: "Max Speed", value: "18,000 RPM (Reversible)" },
      { key: "Handpiece Included", value: "H.30® Keyed Chuck (0–4 mm)" },
      { key: "Warranty", value: "2-Year Limited Warranty" },
    ],
    images: [makeDarkPlaceholder("Foredom SR Series\nFlex Shaft Kit")],
  },
  {
    id: "durston-drm-c130-combination-rolling-mill",
    title: "Durston DRM C130 Combination Rolling Mill",
    productCode: "RG-TL-803",
    brand: "Durston",
    price: 1645.0,
    category: "metal-forming",
    mainCategory: "Tools & Equipment",
    tags: ["tools", "metal-forming", "production-equipment"],
    description:
      "Heavy-duty cast-iron combination rolling mill featuring induction-hardened 64 HRC steel rolls, 5:1 reduction gearbox, flat sheet section, 11 square wire grooves, and side half-round extensions.",
    specifications: [
      { key: "Brand", value: "Durston Rolling Mills" },
      { key: "Roller Width", value: "130 mm (Flat + Wire)" },
      { key: "Gear Ratio", value: "5:1 Self-Lubricating" },
      { key: "Max Sheet Thickness", value: "6.0 mm" },
      { key: "Origin", value: "United Kingdom" },
    ],
    images: [makeDarkPlaceholder("Durston DRM C130\nRolling Mill")],
  },
  {
    id: "glardon-vallorbe-swiss-needle-file-set",
    title: "Glardon Vallorbe® Swiss Cut #2 Needle File Set (12-Piece)",
    productCode: "RG-TL-804",
    brand: "Glardon Vallorbe",
    price: 158.0,
    category: "files",
    mainCategory: "Tools & Equipment",
    tags: ["tools", "files", "stone-setting-tools"],
    description:
      "Precision-cut Swiss chrome-alloy steel needle files offering razor-sharp teeth and exceptional longevity on platinum, gold, and silver.",
    specifications: [
      { key: "Brand", value: "Glardon Vallorbe (Swiss Made)" },
      { key: "Cut Grade", value: "Cut #2 (Medium)" },
      { key: "Length", value: "160 mm (6-1/4 in.)" },
      { key: "Profiles Included", value: "12 Essential Bench Shapes" },
      { key: "Hardness", value: "65 HRC Chrome Steel" },
    ],
    images: [makeDarkPlaceholder("Glardon Vallorbe\nSwiss File Set")],
  },
  {
    id: "bonny-doon-20-ton-hydraulic-press",
    title: "Bonny Doon® 20-Ton Classic Hydraulic Die-Forming Press",
    productCode: "RG-TL-805",
    brand: "Bonny Doon",
    price: 1495.0,
    category: "metal-forming",
    mainCategory: "Tools & Equipment",
    tags: ["tools", "metal-forming", "stamping-tools"],
    description:
      "Compact, benchtop 20-ton hydraulic press built for silhouette die forming, blanking, deep drawing, and embossing precious metal sheet with repeatable accuracy.",
    specifications: [
      { key: "Brand", value: "Bonny Doon Engineering" },
      { key: "Force Capacity", value: "20 Tons" },
      { key: "Platen Size", value: "6 in. × 6 in." },
      { key: "Frame", value: "Heavy-Duty Welded Steel" },
      { key: "Origin", value: "USA" },
    ],
    images: [makeDarkPlaceholder("Bonny Doon 20-Ton\nHydraulic Press")],
  },
  {
    id: "orion-150s-pulse-arc-micro-welder",
    title: "Orion® 150s Pulse-Arc Micro Welder with Microscope",
    productCode: "RG-TL-806",
    brand: "Orion",
    price: 4995.0,
    category: "welders",
    mainCategory: "Tools & Equipment",
    tags: ["tools", "welders", "soldering-supplies", "production-equipment"],
    description:
      "Precision pulse-arc micro welder with 150 Joule output, touch-screen waveform control, and 5x/10x stereo microscope for porosity repair, prong re-tipping, and permanent jewelry welding.",
    specifications: [
      { key: "Brand", value: "Orion (Sunstone)" },
      { key: "Energy Range", value: "1.0 – 150 Joules" },
      { key: "Spot Size", value: "0.2 mm – 3.5 mm" },
      { key: "Optics", value: "Auto-Darkening Stereo Microscope" },
      { key: "Shield Gas", value: "Argon Compatible" },
    ],
    images: [makeDarkPlaceholder("Orion 150s\nMicro Welder")],
  },
  {
    id: "busch-vanadium-steel-bur-set-24pc",
    title: "Busch® German Steel Setting & Round Bur Assortment (24-Piece)",
    productCode: "RG-TL-807",
    brand: "Busch",
    price: 112.0,
    category: "burs-drills",
    mainCategory: "Tools & Equipment",
    tags: ["tools", "burs-drills", "stone-setting-tools"],
    description:
      "Precision-fluted German tungsten-vanadium steel burs engineered for chatter-free seat cutting in gold, silver, and platinum. Fits standard 3/32\" (2.35 mm) rotary handpieces.",
    specifications: [
      { key: "Brand", value: "Busch (Germany)" },
      { key: "Shank Size", value: "3/32 in. (2.35 mm)" },
      { key: "Profiles", value: "Round, Setting, Hart & Bud Burs" },
      { key: "Quantity", value: "24 Burs in Beechwood Stand" },
      { key: "Material", value: "Tungsten-Vanadium Steel" },
    ],
    images: [makeDarkPlaceholder("Busch German\nBur Assortment")],
  },
  {
    id: "lindstrom-rx-ergonomic-pliers-cutter-set",
    title: "Lindstrom® RX Series Ergonomic Pliers & Flush Cutter Set (4-Piece)",
    productCode: "RG-TL-808",
    brand: "Lindstrom",
    price: 279.0,
    category: "pliers-cutters",
    mainCategory: "Tools & Equipment",
    tags: ["tools", "pliers-cutters", "wire-working", "bead-stringing"],
    description:
      "Swedish-crafted RX ergonomic bench pliers featuring BioSpring™ tension control and micro-flush cutting edges that minimize hand fatigue during long studio sessions.",
    specifications: [
      { key: "Brand", value: "Lindstrom Tools" },
      { key: "Includes", value: "Chain-Nose, Round-Nose, Flat-Nose, Micro-Flush Cutter" },
      { key: "Joint Type", value: "Precision Box Joint" },
      { key: "Handles", value: "ESD-Safe Rounded Ergonomic Grips" },
      { key: "Origin", value: "Spain / Sweden" },
    ],
    images: [makeDarkPlaceholder("Lindstrom RX\nPliers Set")],
  },
  {
    id: "swanstrom-super-flush-disc-cutter-kit",
    title: "Swanstrom® Precision Master Disc Cutter Set (10 Punches)",
    productCode: "RG-TL-809",
    brand: "Swanstrom",
    price: 545.0,
    category: "stamping-tools",
    mainCategory: "Tools & Equipment",
    tags: ["tools", "stamping-tools", "metal-forming", "pliers-cutters"],
    description:
      "Machined A2 tool-steel disc cutter with lever-assisted clamping, polyurethane leveling pads, and 10 precision-ground punches for clean, distortion-free blanks up to 16 gauge.",
    specifications: [
      { key: "Brand", value: "Swanstrom Tools USA" },
      { key: "Punch Sizes", value: "3 mm to 25 mm (10 Sizes)" },
      { key: "Max Sheet Capacity", value: "16 Gauge Non-Ferrous Metal" },
      { key: "Steel Grade", value: "Hardened A2 Tool Steel" },
      { key: "Origin", value: "USA" },
    ],
    images: [makeDarkPlaceholder("Swanstrom Master\nDisc Cutter")],
  },
  {
    id: "formlabs-form-4-jewelry-3d-printer-bundle",
    title: "Formlabs Form 4 Castable Wax 3D Printing Package",
    productCode: "RG-TL-810",
    brand: "Formlabs",
    price: 4499.0,
    category: "3d-manufacturing",
    mainCategory: "Tools & Equipment",
    tags: ["tools", "3d-manufacturing", "casting-supplies", "mold-model-making"],
    description:
      "High-speed masked SLA 3D printer tailored for fine jewelry studios, delivering ultra-sharp 50-micron prongs, filigree, and clean-burnout Castable Wax resin models.",
    specifications: [
      { key: "Brand", value: "Formlabs" },
      { key: "XY Resolution", value: "50 Microns" },
      { key: "Layer Thickness", value: "25 – 200 Microns" },
      { key: "Compatible Resins", value: "Castable Wax 40, High Temp, Model" },
      { key: "Build Volume", value: "200 × 125 × 210 mm" },
    ],
    images: [makeDarkPlaceholder("Formlabs Form 4\nJewelry 3D Printer")],
  },
  {
    id: "dedeco-sunburst-radial-polishing-kit",
    title: "Dedeco® Sunburst® Thermoplastic Radial Polishing Disc Kit (49-Piece)",
    productCode: "RG-TL-811",
    brand: "Dedeco",
    price: 89.0,
    category: "polishing-finishing",
    mainCategory: "Tools & Equipment",
    tags: ["tools", "polishing-finishing", "flex-shafts"],
    description:
      "Flexible abrasive-impregnated thermoplastic radial bristle discs that run cool, conform to intricate filigree, and polish gold, silver, and platinum without compound mess.",
    specifications: [
      { key: "Brand", value: "Dedeco" },
      { key: "Grits Included", value: "80 to 1-Micron High-Shine Assortment" },
      { key: "Disc Diameter", value: "7/8 in. (22 mm)" },
      { key: "Mandrels", value: "Includes 3/32 in. Screw Mandrels" },
      { key: "Pieces", value: "49-Piece Studio Kit" },
    ],
    images: [makeDarkPlaceholder("Dedeco Sunburst\nPolishing Kit")],
  },
  {
    id: "neutec-j2r-vacuum-casting-machine",
    title: "Neutec® J-2R Automatic Vacuum-Assist Casting Machine",
    productCode: "RG-TL-812",
    brand: "Neutec",
    price: 8950.0,
    category: "casting-supplies",
    mainCategory: "Tools & Equipment",
    tags: ["tools", "casting-supplies", "kilns-furnaces", "production-equipment"],
    description:
      "Precision inert-atmosphere casting system with digital thermocouple control and pulse-pressure metal injection for dense, mirror-smooth precious metal castings.",
    specifications: [
      { key: "Brand", value: "Neutec" },
      { key: "Crucible Capacity", value: "Up to 500g 18K Gold" },
      { key: "Max Temperature", value: "1,300°C" },
      { key: "Atmosphere", value: "Argon / Nitrogen Inert Gas" },
      { key: "Power", value: "220V Single Phase" },
    ],
    images: [makeDarkPlaceholder("Neutec J-2R\nCasting Machine")],
  },
  {
    id: "raytech-cmf-300-magnetic-finisher",
    title: "Raytech® CMF-300 Magnetic Tumbler & Pin Finisher",
    productCode: "RG-TL-813",
    brand: "Raytech",
    price: 525.0,
    category: "jewelry-cleaning",
    mainCategory: "Tools & Equipment",
    tags: ["tools", "jewelry-cleaning", "polishing-finishing", "casting-supplies"],
    description:
      "High-velocity magnetic pin burnisher that reaches inside undercuts, pavé galleries, and filigree to brighten cast rings and chains in under 30 minutes.",
    specifications: [
      { key: "Brand", value: "Raytech" },
      { key: "Bowl Diameter", value: "3 Inches (8–12 Rings Capacity)" },
      { key: "Speed", value: "2,000 RPM Fixed" },
      { key: "Timer", value: "0 – 60 Minute Auto Shutoff" },
      { key: "Media Included", value: "100g Stainless Steel Pins" },
    ],
    images: [makeDarkPlaceholder("Raytech CMF-300\nMagnetic Finisher")],
  },
  {
    id: "sunshine-polishing-cloth-10-pack",
    title: "Sunshine® Original Jewelry Polishing Cloths (Pack of 10)",
    productCode: "RG-TL-814",
    brand: "Sunshine Cloth",
    price: 49.0,
    category: "jewelry-cleaning",
    mainCategory: "Tools & Equipment",
    tags: ["tools", "jewelry-cleaning", "polishing-finishing", "anti-tarnish-supplies"],
    description:
      "World-famous micro-abrasive cotton polishing cloths that effortlessly lift tarnish and restore a deep mirror sheen to gold, silver, brass, and copper without scratching.",
    specifications: [
      { key: "Brand", value: "Sunshine Cloth" },
      { key: "Cloth Dimensions", value: "7-1/2 in. × 5 in." },
      { key: "Quantity", value: "10 Individually Packaged Cloths" },
      { key: "Safe For", value: "Gold, Silver, Platinum, Brass, Copper" },
      { key: "Origin", value: "Japan" },
    ],
    images: [makeDarkPlaceholder("Sunshine Polishing\nCloths (10-Pack)")],
  },
  {
    id: "thompson-lead-free-enamel-starter-kit",
    title: "Thompson Enamel® Lead-Free Transparent & Opaque 24-Color Kit",
    productCode: "RG-TL-815",
    brand: "Thompson Enamel",
    price: 135.0,
    category: "enameling-supplies",
    mainCategory: "Tools & Equipment",
    tags: ["tools", "enameling-supplies", "kilns-furnaces"],
    description:
      "Curated 80-mesh lead-free vitreous enamel assortment formulated for silver, gold, and copper cloisonné, champlevé, and torch-fired jewelry art.",
    specifications: [
      { key: "Brand", value: "Thompson Enamel" },
      { key: "Mesh Size", value: "80 Mesh (Medium)" },
      { key: "Colors", value: "24 Assorted Opaque & Transparent Shades" },
      { key: "Firing Temp", value: "760°C – 815°C (1400°F – 1500°F)" },
      { key: "Safety", value: "100% Lead-Free Formula" },
    ],
    images: [makeDarkPlaceholder("Thompson Enamel\n24-Color Kit")],
  },
  {
    id: "presidium-gem-tester-ii-diamond-simulant",
    title: "Presidium® Gem Tester II Thermal Conductivity Instrument",
    productCode: "RG-TL-816",
    brand: "Presidium",
    price: 365.0,
    category: "gemstone-testing",
    mainCategory: "Tools & Equipment",
    tags: ["tools", "gemstone-testing", "measuring-testing"],
    description:
      "Industry-trusted analog thermal conductivity tester featuring an ultra-thin retractable probe tip to separate diamonds from simulants and identify colored gemstones.",
    specifications: [
      { key: "Brand", value: "Presidium" },
      { key: "Probe Tip", value: "0.6 mm Retractable Thermoelectric Tip" },
      { key: "Detection", value: "Diamonds, Sapphires, Rubies, Emeralds & 16+ Gems" },
      { key: "Power", value: "AC Adapter or 2× AA Batteries" },
      { key: "Display", value: "Color-Coded Analog Meter" },
    ],
    images: [makeDarkPlaceholder("Presidium Gem\nTester II")],
  },

  // =========================================================================
  // 9. DISPLAY & PACKAGING (3 products)
  // =========================================================================
  {
    id: "velvet-luxury-ring-box-gold-trim-12pk",
    title: "Obsidian Velvet Ring & Earring Presentation Boxes (Pack of 12)",
    productCode: "RG-DP-901",
    brand: "Rizana Gems",
    price: 78.0,
    category: "jewelry-boxes",
    mainCategory: "Display & Packaging",
    tags: ["display-packaging", "jewelry-boxes", "pouches"],
    description:
      "Plush midnight-black velvet presentation boxes lined with satin interiors and gold-accented hinges, crafted for luxury bridal and fine gemstone handovers.",
    specifications: [
      { key: "Material", value: "Velvet Exterior / Satin Interior" },
      { key: "Dimensions", value: "58 × 58 × 46 mm" },
      { key: "Insert", value: "Universal Ring / Stud Slit" },
      { key: "Outer Sleeve", value: "Matte Black Two-Piece Packer Included" },
      { key: "Quantity", value: "12 Boxes" },
    ],
    images: [makeDarkPlaceholder("Obsidian Velvet\nRing Boxes")],
  },
  {
    id: "glass-top-gemstone-parcel-display-tray",
    title: "Leatherette 24-Jar Glass-Top Gemstone Display Case",
    productCode: "RG-DP-902",
    brand: "Rizana Gems",
    price: 64.0,
    category: "gemstone-displays",
    mainCategory: "Display & Packaging",
    tags: ["display-packaging", "gemstone-displays", "acrylic-cases", "portable-displays"],
    description:
      "Showcase loose Ceylon sapphires, diamonds, and cabochons in 24 individual foam-lined clear gemstone jars housed inside a black leatherette travel tray.",
    specifications: [
      { key: "Capacity", value: "24 Removable Clear Gem Jars" },
      { key: "Jar Diameter", value: "30 mm Each (Black Velvet Foam)" },
      { key: "Tray Size", value: "210 × 150 × 28 mm" },
      { key: "Lid", value: "Snap-Clasp Glass Viewing Lid" },
      { key: "Use", value: "Countertop & Trade Show Ready" },
    ],
    images: [makeDarkPlaceholder("24-Jar Gemstone\nDisplay Case")],
  },
  {
    id: "anti-tarnish-microfiber-jewelry-pouches-25pk",
    title: "Anti-Tarnish Drawstring Suede Jewelry Pouches (Pack of 25)",
    productCode: "RG-DP-903",
    brand: "Rizana Gems",
    price: 45.0,
    category: "pouches",
    mainCategory: "Display & Packaging",
    tags: ["display-packaging", "pouches", "anti-tarnish-supplies", "gift-bags"],
    description:
      "Soft brushed microfiber suede drawstring pouches treated to help protect sterling silver and gold-filled pieces from oxidation during storage and shipping.",
    specifications: [
      { key: "Material", value: "Anti-Tarnish Brushed Microfiber" },
      { key: "Dimensions", value: "3 in. × 4 in." },
      { key: "Color", value: "Charcoal Black with Gold Cord" },
      { key: "Quantity", value: "25 Pouches" },
      { key: "Ideal For", value: "Chains, Bracelets, Rings & Earrings" },
    ],
    images: [makeDarkPlaceholder("Anti-Tarnish\nJewelry Pouches")],
  },
];
