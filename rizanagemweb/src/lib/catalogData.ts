export interface MenuLink {
  name: string;
  href: string;
  slug: string;
}

export interface MenuSubGroup {
  title: string;
  items: MenuLink[];
}

export interface ProductCategoryMenu {
  id: string;
  name: string;
  href: string;
  tagline: string;
  groups: MenuSubGroup[];
}

export interface BrandItem {
  name: string;
  slug: string;
  category: "Popular" | "Metals" | "Gemstones" | "Tools & Equipment";
  featured?: boolean;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[®™]/g, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const PRODUCT_MENU_CATEGORIES: ProductCategoryMenu[] = [
  {
    id: "metals",
    name: "Metals",
    href: "/collections/metals",
    tagline: "Precious & base metals, wire, sheet, and solder",
    groups: [
      {
        title: "Metals by Form",
        items: [
          { name: "Sheet, Strip & Foil", slug: "sheet-strip-foil", href: "/collections/sheet-strip-foil" },
          { name: "Casting Grain & Master Alloy", slug: "casting-grain-master-alloy", href: "/collections/casting-grain-master-alloy" },
          { name: "Metal Clay", slug: "metal-clay", href: "/collections/metal-clay" },
          { name: "Sizing Stock", slug: "sizing-stock", href: "/collections/sizing-stock" },
          { name: "Tubing", slug: "tubing", href: "/collections/tubing" },
        ],
      },
      {
        title: "Wire & Rod",
        items: [
          { name: "Round Wire", slug: "round-wire", href: "/collections/round-wire" },
          { name: "Half-Round Wire", slug: "half-round-wire", href: "/collections/half-round-wire" },
          { name: "Square Wire", slug: "square-wire", href: "/collections/square-wire" },
          { name: "Gallery & Patterned Wire", slug: "gallery-patterned-wire", href: "/collections/gallery-patterned-wire" },
          { name: "Rod", slug: "rod", href: "/collections/rod" },
        ],
      },
      {
        title: "Solder",
        items: [
          { name: "Wire Solder", slug: "wire-solder", href: "/collections/wire-solder" },
          { name: "Sheet & Strip Solder", slug: "sheet-strip-solder", href: "/collections/sheet-strip-solder" },
          { name: "Paste Solder", slug: "paste-solder", href: "/collections/paste-solder" },
          { name: "Chip Solder", slug: "chip-solder", href: "/collections/chip-solder" },
        ],
      },
      {
        title: "By Metal Type",
        items: [
          { name: "Gold", slug: "gold-metal", href: "/collections/gold-metal" },
          { name: "Gold-Filled", slug: "gold-filled-metal", href: "/collections/gold-filled-metal" },
          { name: "Platinum", slug: "platinum-metal", href: "/collections/platinum-metal" },
          { name: "Sterling & Fine Silver", slug: "silver-metal", href: "/collections/silver-metal" },
          { name: "Argentium® Silver", slug: "argentium-silver", href: "/collections/argentium-silver" },
          { name: "Reactive & Base Metals", slug: "base-metals", href: "/collections/base-metals" },
        ],
      },
    ],
  },
  {
    id: "chains",
    name: "Chains",
    href: "/collections/chains",
    tagline: "Finished & by-the-foot chains in every link style",
    groups: [
      {
        title: "Popular Link Styles",
        items: [
          { name: "Cable Chains", slug: "cable-chains", href: "/collections/cable-chains" },
          { name: "Box Chains", slug: "box-chains", href: "/collections/box-chains" },
          { name: "Curb Chains", slug: "curb-chains", href: "/collections/curb-chains" },
          { name: "Figaro Chains", slug: "figaro-chains", href: "/collections/figaro-chains" },
          { name: "Rope Chains", slug: "rope-chains", href: "/collections/rope-chains" },
          { name: "Rolo Chains", slug: "rolo-chains", href: "/collections/rolo-chains" },
          { name: "Snake Chains", slug: "snake-chains", href: "/collections/snake-chains" },
          { name: "Wheat Chains", slug: "wheat-chains", href: "/collections/wheat-chains" },
        ],
      },
      {
        title: "Specialty Link Styles",
        items: [
          { name: "Anchor Chains", slug: "anchor-chains", href: "/collections/anchor-chains" },
          { name: "Bead & Satellite Chains", slug: "bead-satellite-chains", href: "/collections/bead-satellite-chains" },
          { name: "Foxtail & Herringbone", slug: "foxtail-herringbone-chains", href: "/collections/foxtail-herringbone-chains" },
          { name: "Omega & Neck Rings", slug: "omega-neck-rings", href: "/collections/omega-neck-rings" },
          { name: "Singapore Chains", slug: "singapore-chains", href: "/collections/singapore-chains" },
          { name: "Cord Chains", slug: "cord-chains", href: "/collections/cord-chains" },
        ],
      },
      {
        title: "Chains by Metal",
        items: [
          { name: "Gold Chains", slug: "gold-chains", href: "/collections/gold-chains" },
          { name: "Gold-Filled Chains", slug: "gold-filled-chains", href: "/collections/gold-filled-chains" },
          { name: "Platinum Chains", slug: "platinum-chains", href: "/collections/platinum-chains" },
          { name: "Sterling Silver Chains", slug: "sterling-silver-chains", href: "/collections/sterling-silver-chains" },
          { name: "Made-to-Order Chains", slug: "made-to-order-chains", href: "/collections/made-to-order-chains" },
        ],
      },
    ],
  },
  {
    id: "findings",
    name: "Findings",
    href: "/collections/findings",
    tagline: "Essential clasps, bails, settings, and jewelry components",
    groups: [
      {
        title: "Findings by Type",
        items: [
          { name: "Bails & Enhancers", slug: "bails-enhancers", href: "/collections/bails-enhancers" },
          { name: "Beads & Charms", slug: "beads-charms", href: "/collections/beads-charms" },
          { name: "Clasps", slug: "clasps", href: "/collections/clasps" },
          { name: "Discs, Tags & Stampings", slug: "discs-tags-stampings", href: "/collections/discs-tags-stampings" },
          { name: "Earring Findings", slug: "earring-findings", href: "/collections/earring-findings" },
          { name: "Jump Rings & Split Rings", slug: "jump-rings-split-rings", href: "/collections/jump-rings-split-rings" },
          { name: "Mountings & Settings", slug: "mountings-settings", href: "/collections/mountings-settings" },
          { name: "Pendant & Ring Findings", slug: "pendant-ring-findings", href: "/collections/pendant-ring-findings" },
          { name: "Stringing & Components", slug: "stringing-components", href: "/collections/stringing-components" },
        ],
      },
      {
        title: "Findings by Metal",
        items: [
          { name: "Gold Findings", slug: "gold-findings", href: "/collections/gold-findings" },
          { name: "Gold-Filled Findings", slug: "gold-filled-findings", href: "/collections/gold-filled-findings" },
          { name: "Platinum & Palladium", slug: "platinum-findings", href: "/collections/platinum-findings" },
          { name: "Vermeil & Gold-Plated", slug: "vermeil-findings", href: "/collections/vermeil-findings" },
          { name: "Sterling Silver Findings", slug: "sterling-silver-findings", href: "/collections/sterling-silver-findings" },
          { name: "Argentium® Silver", slug: "argentium-findings", href: "/collections/argentium-findings" },
        ],
      },
    ],
  },
  {
    id: "finished-jewelry",
    name: "Finished Jewelry",
    href: "/categories/jewelry",
    tagline: "Ready-to-wear fine jewelry & bridal creations",
    groups: [
      {
        title: "Jewelry by Type",
        items: [
          { name: "All Jewelry", slug: "jewelry", href: "/categories/jewelry" },
          { name: "Rings", slug: "rings", href: "/collections/rings" },
          { name: "Necklaces", slug: "necklaces", href: "/collections/necklaces" },
          { name: "Earrings", slug: "earrings", href: "/collections/earrings" },
          { name: "Bracelets", slug: "bracelets", href: "/collections/bracelets" },
          { name: "Pendants", slug: "pendants", href: "/collections/pendants" },
        ],
      },
      {
        title: "Bridal",
        items: [
          { name: "Engagement Rings", slug: "engagement-rings", href: "/collections/engagement-rings" },
          { name: "Women's Wedding Rings", slug: "womens-wedding-rings", href: "/collections/womens-wedding-rings" },
          { name: "Men's Wedding Bands", slug: "mens-wedding-bands", href: "/collections/mens-wedding-bands" },
          { name: "Bridesmaids Gifts", slug: "bridesmaids-gifts", href: "/collections/bridesmaids-gifts" },
        ],
      },
      {
        title: "By Metal Type",
        items: [
          { name: "Gold Jewelry", slug: "gold-jewelry", href: "/collections/gold-jewelry" },
          { name: "Platinum Jewelry", slug: "platinum-jewelry", href: "/collections/platinum-jewelry" },
          { name: "Sterling Silver Jewelry", slug: "sterling-silver-jewelry", href: "/collections/sterling-silver-jewelry" },
        ],
      },
    ],
  },
  {
    id: "mountings",
    name: "Mountings",
    href: "/collections/mountings",
    tagline: "Precision-crafted settings ready for your center stones",
    groups: [
      {
        title: "Mountings by Style",
        items: [
          { name: "Ring Mountings", slug: "ring-mountings", href: "/collections/ring-mountings" },
          { name: "Bridal Mountings", slug: "bridal-mountings", href: "/collections/bridal-mountings" },
          { name: "Earring Mountings", slug: "earring-mountings", href: "/collections/earring-mountings" },
          { name: "Pendant & Necklace Mountings", slug: "pendant-mountings", href: "/collections/pendant-mountings" },
          { name: "Bracelet Mountings", slug: "bracelet-mountings", href: "/collections/bracelet-mountings" },
        ],
      },
      {
        title: "Mountings by Metal",
        items: [
          { name: "Gold Mountings", slug: "gold-mountings", href: "/collections/gold-mountings" },
          { name: "Gold-Filled Mountings", slug: "gold-filled-mountings", href: "/collections/gold-filled-mountings" },
          { name: "Silver Mountings", slug: "silver-mountings", href: "/collections/silver-mountings" },
          { name: "Argentium® Silver Mountings", slug: "argentium-mountings", href: "/collections/argentium-mountings" },
        ],
      },
    ],
  },
  {
    id: "diamonds",
    name: "Diamonds",
    href: "/collections/diamonds",
    tagline: "Natural & lab-grown loose diamonds and melee",
    groups: [
      {
        title: "Natural Diamonds",
        items: [
          { name: "Large Natural Diamonds", slug: "large-natural-diamonds", href: "/collections/large-natural-diamonds" },
          { name: "Calibrated Melee Natural", slug: "calibrated-melee-natural", href: "/collections/calibrated-melee-natural" },
          { name: "Non-Calibrated Melee Natural", slug: "non-calibrated-melee-natural", href: "/collections/non-calibrated-melee-natural" },
        ],
      },
      {
        title: "Lab-Grown Diamonds",
        items: [
          { name: "Large Lab-Grown Diamonds", slug: "large-lab-grown-diamonds", href: "/collections/large-lab-grown-diamonds" },
          { name: "Calibrated Melee Lab-Grown", slug: "calibrated-melee-lab-grown", href: "/collections/calibrated-melee-lab-grown" },
          { name: "Non-Calibrated Melee Lab-Grown", slug: "non-calibrated-melee-lab-grown", href: "/collections/non-calibrated-melee-lab-grown" },
        ],
      },
      {
        title: "Related",
        items: [
          { name: "Diamond Jewelry", slug: "diamond-jewelry", href: "/collections/diamond-jewelry" },
          { name: "Special Order Diamonds", slug: "special-order-diamonds", href: "/collections/special-order-diamonds" },
        ],
      },
    ],
  },
  {
    id: "gemstones",
    name: "Gemstones",
    href: "/categories/gemstones",
    tagline: "Certified Ceylon sapphires, rubies, emeralds & rare stones",
    groups: [
      {
        title: "Signature & Rare Gemstones",
        items: [
          { name: "Blue Sapphire", slug: "blue-sapphire", href: "/collections/blue-sapphire" },
          { name: "Padparadscha Sapphire", slug: "padparadscha-sapphire", href: "/collections/padparadscha-sapphire" },
          { name: "Star Sapphire", slug: "star-sapphire", href: "/collections/star-sapphire" },
          { name: "Ruby", slug: "ruby", href: "/collections/ruby" },
          { name: "Emerald", slug: "emerald", href: "/collections/emerald" },
          { name: "Alexandrite", slug: "alexandrite", href: "/collections/alexandrite" },
          { name: "Cat's Eye", slug: "cats-eye", href: "/collections/cats-eye" },
          { name: "Spinel", slug: "spinel", href: "/collections/spinel" },
        ],
      },
      {
        title: "More Gemstones by Type",
        items: [
          { name: "Garnet", slug: "garnet", href: "/collections/garnet" },
          { name: "Amethyst & Citrine", slug: "amethyst-citrine", href: "/collections/amethyst-citrine" },
          { name: "Aquamarine", slug: "aquamarine", href: "/collections/aquamarine" },
          { name: "Opal & Fire Opal", slug: "opal", href: "/collections/opal" },
          { name: "Moissanite", slug: "moissanite", href: "/collections/moissanite" },
          { name: "Pearls", slug: "pearls", href: "/collections/pearls" },
          { name: "Tanzanite & Tourmaline", slug: "tanzanite-tourmaline", href: "/collections/tanzanite-tourmaline" },
          { name: "Topaz, Peridot & Zircon", slug: "topaz-peridot-zircon", href: "/collections/topaz-peridot-zircon" },
        ],
      },
      {
        title: "Gemstones by Form",
        items: [
          { name: "Faceted Gemstones", slug: "faceted-gemstones", href: "/collections/faceted-gemstones" },
          { name: "Cabochons & Inlays", slug: "cabochons-inlays", href: "/collections/cabochons-inlays" },
          { name: "Gemstone Beads", slug: "gemstone-beads", href: "/collections/gemstone-beads" },
          { name: "Birthstones", slug: "birthstones", href: "/collections/birthstones" },
          { name: "AGTA Gemstones", slug: "agta-gemstones", href: "/collections/agta-gemstones" },
          { name: "American Mined™ Collection", slug: "american-mined", href: "/collections/american-mined" },
        ],
      },
    ],
  },
  {
    id: "tools",
    name: "Tools & Equipment",
    href: "/categories/tools",
    tagline: "Master bench tools, casting, setting & workshop machinery",
    groups: [
      {
        title: "Hand Tools",
        items: [
          { name: "Burs & Drills", slug: "burs-drills", href: "/collections/burs-drills" },
          { name: "Files", slug: "files", href: "/collections/files" },
          { name: "Pliers & Cutters", slug: "pliers-cutters", href: "/collections/pliers-cutters" },
          { name: "Saw Blades & Saw Frames", slug: "saw-blades-frames", href: "/collections/saw-blades-frames" },
          { name: "Stone Setting Tools", slug: "stone-setting-tools", href: "/collections/stone-setting-tools" },
          { name: "Stamping & Marking Tools", slug: "stamping-tools", href: "/collections/stamping-tools" },
          { name: "Measuring & Testing", slug: "measuring-testing", href: "/collections/measuring-testing" },
          { name: "Tweezers", slug: "tweezers", href: "/collections/tweezers" },
          { name: "Wire Working & Wrapping", slug: "wire-working", href: "/collections/wire-working" },
          { name: "Bead Stringing", slug: "bead-stringing", href: "/collections/bead-stringing" },
          { name: "Adhesives & Resins", slug: "adhesives", href: "/collections/adhesives" },
          { name: "Watch Batteries & Tools", slug: "watch-batteries", href: "/collections/watch-batteries" },
        ],
      },
      {
        title: "Bench & Finishing",
        items: [
          { name: "Flex Shafts & Rotary Tools", slug: "flex-shafts", href: "/collections/flex-shafts" },
          { name: "Polishing & Finishing Tools", slug: "polishing-finishing", href: "/collections/polishing-finishing" },
          { name: "Engraving Tools & Equipment", slug: "engraving-tools", href: "/collections/engraving-tools" },
          { name: "Metal Forming & Rolling Mills", slug: "metal-forming", href: "/collections/metal-forming" },
          { name: "Soldering Supplies & Torches", slug: "soldering-supplies", href: "/collections/soldering-supplies" },
          { name: "Benches & Accessories", slug: "benches-accessories", href: "/collections/benches-accessories" },
          { name: "Storage & Organizers", slug: "storage-organizers", href: "/collections/storage-organizers" },
          { name: "Lighting & Photography", slug: "lighting-photography", href: "/collections/lighting-photography" },
          { name: "Magnifiers & Optical Gear", slug: "magnifiers-optical", href: "/collections/magnifiers-optical" },
          { name: "Safety & Fume Extraction", slug: "safety-equipment", href: "/collections/safety-equipment" },
        ],
      },
      {
        title: "Machinery & Production",
        items: [
          { name: "Welders", slug: "welders", href: "/collections/welders" },
          { name: "Casting Supplies & Equipment", slug: "casting-supplies", href: "/collections/casting-supplies" },
          { name: "3D Manufacturing", slug: "3d-manufacturing", href: "/collections/3d-manufacturing" },
          { name: "Kilns & Furnaces", slug: "kilns-furnaces", href: "/collections/kilns-furnaces" },
          { name: "Enameling Supplies", slug: "enameling-supplies", href: "/collections/enameling-supplies" },
          { name: "Plating Solutions & Equipment", slug: "plating-solutions", href: "/collections/plating-solutions" },
          { name: "Gemstone Testing", slug: "gemstone-testing", href: "/collections/gemstone-testing" },
          { name: "Jewelry Cleaning", slug: "jewelry-cleaning", href: "/collections/jewelry-cleaning" },
          { name: "Lapidary Supplies", slug: "lapidary-supplies", href: "/collections/lapidary-supplies" },
          { name: "Mold & Model Making", slug: "mold-model-making", href: "/collections/mold-model-making" },
          { name: "Jewelry Production Equipment", slug: "production-equipment", href: "/collections/production-equipment" },
        ],
      },
    ],
  },
  {
    id: "display-packaging",
    name: "Display & Packaging",
    href: "/collections/display-packaging",
    tagline: "Luxury presentation boxes, pouches, and showcase displays",
    groups: [
      {
        title: "Jewelry Packaging",
        items: [
          { name: "Jewelry Boxes", slug: "jewelry-boxes", href: "/collections/jewelry-boxes" },
          { name: "Pouches", slug: "pouches", href: "/collections/pouches" },
          { name: "Gift & Merchandise Bags", slug: "gift-bags", href: "/collections/gift-bags" },
          { name: "Jewelry Cards", slug: "jewelry-cards", href: "/collections/jewelry-cards" },
          { name: "Anti-Tarnish & Supplies", slug: "anti-tarnish-supplies", href: "/collections/anti-tarnish-supplies" },
          { name: "Ribbons, Bows & Wrapping", slug: "ribbons-wrapping", href: "/collections/ribbons-wrapping" },
        ],
      },
      {
        title: "Jewelry Display",
        items: [
          { name: "Display Sets", slug: "display-sets", href: "/collections/display-sets" },
          { name: "Gemstone Displays", slug: "gemstone-displays", href: "/collections/gemstone-displays" },
          { name: "Acrylic Cases", slug: "acrylic-cases", href: "/collections/acrylic-cases" },
          { name: "Display Components", slug: "display-components", href: "/collections/display-components" },
          { name: "Portable Jewelry Displays", slug: "portable-displays", href: "/collections/portable-displays" },
          { name: "Mirrors & Showcase Lighting", slug: "mirrors-lighting", href: "/collections/mirrors-lighting" },
        ],
      },
    ],
  },
];

export const FEATURED_BRANDS: BrandItem[] = [
  { name: "GRS", slug: "grs", category: "Popular", featured: true },
  { name: "Foredom", slug: "foredom", category: "Tools & Equipment", featured: true },
  { name: "Durston", slug: "durston", category: "Tools & Equipment", featured: true },
  { name: "Glardon Vallorbe", slug: "glardon-vallorbe", category: "Tools & Equipment", featured: true },
  { name: "Bonny Doon", slug: "bonny-doon", category: "Popular", featured: true },
  { name: "Busch", slug: "busch", category: "Tools & Equipment", featured: true },
  { name: "Dedeco", slug: "dedeco", category: "Tools & Equipment", featured: true },
  { name: "Formlabs", slug: "formlabs", category: "Popular", featured: true },
  { name: "Friedrich Dick", slug: "friedrich-dick", category: "Tools & Equipment", featured: true },
  { name: "Lindstrom", slug: "lindstrom", category: "Tools & Equipment", featured: true },
  { name: "Swanstrom", slug: "swanstrom", category: "Popular", featured: true },
  { name: "Neutec", slug: "neutec", category: "Tools & Equipment", featured: true },
  { name: "Orion", slug: "orion", category: "Tools & Equipment", featured: true },
  { name: "PUK", slug: "puk", category: "Tools & Equipment", featured: true },
  { name: "Avalon", slug: "avalon", category: "Popular", featured: true },
  { name: "Merard", slug: "merard", category: "Tools & Equipment", featured: true },
  { name: "Nicem", slug: "nicem", category: "Tools & Equipment", featured: true },
  { name: "Raytech", slug: "raytech", category: "Tools & Equipment", featured: true },
  { name: "Sunshine Cloth", slug: "sunshine-cloth", category: "Popular", featured: true },
  { name: "Thompson Enamel", slug: "thompson-enamel", category: "Tools & Equipment", featured: true },
  { name: "Technique", slug: "technique", category: "Tools & Equipment", featured: true },
  { name: "AGTA Gemstones", slug: "agta-gemstones", category: "Gemstones", featured: true },
  { name: "American Mined™", slug: "american-mined", category: "Gemstones", featured: true },
  { name: "John C. Nordt", slug: "john-c-nordt", category: "Popular", featured: true },
];

export const ALL_BRANDS: BrandItem[] = [
  ...FEATURED_BRANDS,
  // Metals
  { name: "Argentium Silver", slug: "argentium-silver", category: "Metals" },
  { name: "Beadalon", slug: "beadalon", category: "Metals" },
  { name: "Clean Flow", slug: "clean-flow", category: "Metals" },
  { name: "Legendary", slug: "legendary", category: "Metals" },
  { name: "Sterilite", slug: "sterilite", category: "Metals" },
  // Gemstones
  { name: "Charles & Colvard", slug: "charles-and-colvard", category: "Gemstones" },
  { name: "Kyocera", slug: "kyocera", category: "Gemstones" },
  { name: "Lehrer Quasar", slug: "lehrer-quasar", category: "Gemstones" },
  { name: "Lehrer TorusGem", slug: "lehrer-torusgem", category: "Gemstones" },
  // Tools & Equipment
  { name: "3Design", slug: "3design", category: "Tools & Equipment" },
  { name: "3M", slug: "3m", category: "Tools & Equipment" },
  { name: "Baldor", slug: "baldor", category: "Tools & Equipment" },
  { name: "Bausch & Lomb", slug: "bausch-and-lomb", category: "Tools & Equipment" },
  { name: "Beadsmith", slug: "beadsmith", category: "Tools & Equipment" },
  { name: "Bergeon", slug: "bergeon", category: "Tools & Equipment" },
  { name: "CabKing", slug: "cabking", category: "Tools & Equipment" },
  { name: "Castaldo", slug: "castaldo", category: "Tools & Equipment" },
  { name: "Cratex", slug: "cratex", category: "Tools & Equipment" },
  { name: "Daylight", slug: "daylight", category: "Tools & Equipment" },
  { name: "Dialux", slug: "dialux", category: "Tools & Equipment" },
  { name: "Donegan", slug: "donegan", category: "Tools & Equipment" },
  { name: "Elma", slug: "elma", category: "Tools & Equipment" },
  { name: "ET Hydrogen", slug: "et-hydrogen", category: "Tools & Equipment" },
  { name: "Eurotool", slug: "eurotool", category: "Tools & Equipment" },
  { name: "EVE", slug: "eve", category: "Tools & Equipment" },
  { name: "Ferris", slug: "ferris", category: "Tools & Equipment" },
  { name: "Fretz", slug: "fretz", category: "Tools & Equipment" },
  { name: "GemOro", slug: "gemoro", category: "Tools & Equipment" },
  { name: "Grobet", slug: "grobet", category: "Tools & Equipment" },
  { name: "HAKKO", slug: "hakko", category: "Tools & Equipment" },
  { name: "Herkules", slug: "herkules", category: "Tools & Equipment" },
  { name: "ImpressArt", slug: "impressart", category: "Tools & Equipment" },
  { name: "Inland", slug: "inland", category: "Tools & Equipment" },
  { name: "iSonic", slug: "isonic", category: "Tools & Equipment" },
  { name: "JAX", slug: "jax", category: "Tools & Equipment" },
  { name: "Jool Tool", slug: "jool-tool", category: "Tools & Equipment" },
  { name: "Kerr", slug: "kerr", category: "Tools & Equipment" },
  { name: "Knew Concepts", slug: "knew-concepts", category: "Tools & Equipment" },
  { name: "Lampert", slug: "lampert", category: "Tools & Equipment" },
  { name: "Legor", slug: "legor", category: "Tools & Equipment" },
  { name: "Leica", slug: "leica", category: "Tools & Equipment" },
  { name: "LUXI", slug: "luxi", category: "Tools & Equipment" },
  { name: "Marathon", slug: "marathon", category: "Tools & Equipment" },
  { name: "Meiji", slug: "meiji", category: "Tools & Equipment" },
  { name: "Mettler Toledo", slug: "mettler-toledo", category: "Tools & Equipment" },
  { name: "Midas", slug: "midas", category: "Tools & Equipment" },
  { name: "Mitutoyo", slug: "mitutoyo", category: "Tools & Equipment" },
  { name: "MyWeigh", slug: "myweigh", category: "Tools & Equipment" },
  { name: "NSK", slug: "nsk", category: "Tools & Equipment" },
  { name: "OHAUS", slug: "ohaus", category: "Tools & Equipment" },
  { name: "PanaVise", slug: "panavise", category: "Tools & Equipment" },
  { name: "Paragon", slug: "paragon", category: "Tools & Equipment" },
  { name: "Peddinghaus", slug: "peddinghaus", category: "Tools & Equipment" },
  { name: "Presidium", slug: "presidium", category: "Tools & Equipment" },
  { name: "Proxxon", slug: "proxxon", category: "Tools & Equipment" },
  { name: "Quatro Air Technologies", slug: "quatro-air-technologies", category: "Tools & Equipment" },
  { name: "Ransom & Randolph", slug: "ransom-and-randolph", category: "Tools & Equipment" },
  { name: "Reliable Corporation", slug: "reliable-corporation", category: "Tools & Equipment" },
  { name: "Renata", slug: "renata", category: "Tools & Equipment" },
  { name: "Rio Grande", slug: "rio-grande", category: "Tools & Equipment" },
  { name: "Schultheiss", slug: "schultheiss", category: "Tools & Equipment" },
  { name: "Selvyt", slug: "selvyt", category: "Tools & Equipment" },
  { name: "SharperTek", slug: "sharpertek", category: "Tools & Equipment" },
  { name: "Shofu", slug: "shofu", category: "Tools & Equipment" },
  { name: "Soft Flex", slug: "soft-flex", category: "Tools & Equipment" },
  { name: "Starrett", slug: "starrett", category: "Tools & Equipment" },
  { name: "U-MARQ", slug: "u-marq", category: "Tools & Equipment" },
  { name: "Wolf Tools", slug: "wolf-tools", category: "Tools & Equipment" },
  { name: "Wubbers", slug: "wubbers", category: "Tools & Equipment" },
  { name: "Xuron", slug: "xuron", category: "Tools & Equipment" },
  { name: "Yehuda", slug: "yehuda", category: "Tools & Equipment" },
  { name: "Zam", slug: "zam", category: "Tools & Equipment" },
];
