/**
 * Easy-to-edit Product Data
 * -------------------------
 * To add a new product:
 *   1. Place its photo or SolidWorks CAD image inside /public/assets/products/ (or /public/assets/aistudio/).
 *   2. Add a new object to the PRODUCTS array below.
 *   3. Set `imageFit: 'contain'` for white-background SolidWorks CAD drawings so nothing gets cropped.
 *   4. Set `image: null` to display a clean labeled photo placeholder until your photo is ready.
 */

export type ProductCategoryId =
  | 'all'
  | 'tanks'
  | 'homogenizers'
  | 'pipelines'
  | 'furniture';

export interface ProductCategory {
  id: ProductCategoryId;
  label: string;
  description: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<ProductCategoryId, 'all'>;
  image: string | null;
  imageAlt: string;
  /** Use 'contain' for white-background SolidWorks CAD renders, 'cover' for workshop photos */
  imageFit?: 'cover' | 'contain';
  /** Optional crop focus to keep the fabrication subject centered cleanly */
  imagePosition?: string;
  /** When true, zooms slightly from top so phone camera watermarks at the bottom corner are cropped cleanly */
  cropBottomWatermark?: boolean;
  /** Label shown when image is null (placeholder) */
  placeholderSlot?: string;
  /** Quiet source label shown beside the category name (e.g. SolidWorks CAD, Workshop photo) */
  photoNote?: string;
  shortDescription: string;
  applications: string;
  customOptions: string[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'all',
    label: 'All Equipment',
    description: 'Any size and any material grade fabricated to client specification.',
  },
  {
    id: 'tanks',
    label: 'Storage & Mixing Tanks',
    description:
      'Vertical, horizontal, mobile, jacketed, and conical-bottom vessels built in any size and material grade.',
  },
  {
    id: 'homogenizers',
    label: 'Homogenizers',
    description:
      'Batch high-shear homogenizer assemblies designed to your vessel depth and material requirements.',
  },
  {
    id: 'pipelines',
    label: 'Pipelines & Hoods',
    description:
      'Sanitary transfer piping, manifolds, flanges, and custom exhaust hoods built to site layout.',
  },
  {
    id: 'furniture',
    label: 'Stainless Furniture',
    description:
      'Multi-tier racks, work tables, and support frames fabricated to any required dimension.',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'polished-vertical-storage-tank',
    name: 'Finished Vertical Storage Tank',
    category: 'tanks',
    image: '/assets/aistudio/Stainless_Steel_Storage_Tank_Showcase_f3317964.png',
    imageAlt:
      'Finished brushed stainless steel vertical storage tank on four tubular legs with top hinged manway',
    imageFit: 'cover',
    imagePosition: 'object-center',
    photoNote: 'Finished showcase',
    shortDescription:
      'Cylindrical vertical storage tank with clean brushed exterior finish, four welded tubular support legs, top vent stub, and raised top manway cover. Built in any size and material grade requested.',
    applications: 'Pharmaceutical · Cosmetics · Water & liquid storage',
    customOptions: [
      'Any diameter, height, or working capacity built to order',
      'Any material grade and surface finish requested by the client',
      'Custom manway size, drain outlets, and leg clearance height',
    ],
  },
  {
    id: 'agitated-mixing-tank-cad',
    name: 'Vertical Agitated Mixing Tank (with Baffle)',
    category: 'tanks',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_10.01.11_AM_d80ac5ce.jpeg',
    imageAlt:
      'SolidWorks cutaway CAD drawing of a vertical stainless steel mixing tank with hinged split cover, top motor, multi-stage paddle agitator, and internal perforated baffle',
    imageFit: 'contain',
    photoNote: 'SolidWorks CAD',
    shortDescription:
      'Vertical stainless steel mixing vessel featuring a top-mounted drive motor, hinged split top cover, multi-level paddle agitator shaft, and internal perforated baffle plate for consistent blending.',
    applications: 'Cosmetics · Pharmaceutical · Liquid & cream mixing',
    customOptions: [
      'Custom tank diameter, shell height, and working capacity',
      'Choice of paddle, anchor, or scraper agitator blades',
      'Internal baffles, bottom outlet port, and leg height tailored to your room',
    ],
  },
  {
    id: 'batch-homogenizer-unit',
    name: 'Batch High-Shear Homogenizer',
    category: 'homogenizers',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_10.42.33_AM_d1b5fb36.jpeg',
    imageAlt:
      'SolidWorks CAD drawing of a batch high-shear homogenizer with top motor housing, bolted flange, central drive shaft, tie rods, and slotted rotor-stator workhead',
    imageFit: 'contain',
    photoNote: 'SolidWorks CAD',
    shortDescription:
      'Vertical batch high-shear homogenizer assembly with top motor housing, bolted mounting flange, guided drive shaft supported by rigid tie rods, and a slotted rotor-stator dispersing head.',
    applications: 'Creams & lotions · Emulsions · Suspensions',
    customOptions: [
      'Shaft immersion length matched to your mixing vessel depth',
      'Mounting flange configured for vessel lid, bridge, or lifting stand',
      'Built around customer-required motor power and rotor-stator layout',
    ],
  },
  {
    id: 'vertical-storage-tank-cad',
    name: 'Vertical Storage Tank with Bolted Manway',
    category: 'tanks',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_10.09.16_AM_15177302.jpeg',
    imageAlt:
      'SolidWorks CAD drawing of a vertical cylindrical storage tank on four flanged support legs with bolted top manway cover',
    imageFit: 'contain',
    photoNote: 'SolidWorks CAD',
    shortDescription:
      'Clean cylindrical vertical storage vessel supported on four tubular legs with bolted base footplates and a raised bolted top manway for convenient inspection and cleaning access.',
    applications: 'Purified water · Bulk holding · Raw material storage',
    customOptions: [
      'Custom capacity, shell dimensions, and leg clearance height',
      'Top, side, or bottom flanged nozzles and vent ports',
      'Base plate anchoring and level-indicator port options',
    ],
  },
  {
    id: 'mobile-mixing-tank-ports-cad',
    name: 'Mobile Jacketed Mixing Tank (Side Ports)',
    category: 'tanks',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_10.40.31_AM_717d4781.jpeg',
    imageAlt:
      'SolidWorks CAD drawing of a mobile jacketed mixing tank on castor wheels with dual side flanged ports, top motor, and multi-blade agitator',
    imageFit: 'contain',
    photoNote: 'SolidWorks CAD',
    shortDescription:
      'Castor-mounted jacketed mixing vessel engineered for easy movement between batching and filling areas, equipped with dual side ports, bottom outlet, top motor bridge, and anchor-paddle agitator.',
    applications: 'Heated or cooled batches · Cosmetics · Pharmaceutical prep',
    customOptions: [
      'Outer jacket inlet/outlet port layout for heating or cooling media',
      'Heavy-duty locking swivel castors with braced tubular frame',
      'Agitator blade geometry matched to product viscosity',
    ],
  },
  {
    id: 'mobile-mixing-tank-drain-cad',
    name: 'Mobile Mixing Tank (Inlet & Bottom Drain)',
    category: 'tanks',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_10.40.31_AM__1__379ebff0.jpeg',
    imageAlt:
      'SolidWorks CAD drawing of a mobile mixing tank on locking castor wheels featuring hinged split lid, top elbow inlet, bottom elbow discharge pipe, and paddle-anchor agitator',
    imageFit: 'contain',
    photoNote: 'SolidWorks CAD',
    shortDescription:
      'Wheeled mixing vessel featuring a hinged half-lid for ingredient charging, curved upper inlet pipe, dedicated bottom elbow discharge piping, and full-depth paddle-anchor agitation.',
    applications: 'Batch transfer · Filling line staging · Personal care',
    customOptions: [
      'Custom discharge elbow height and valve connection style',
      'Hinged top cover cut-outs for sensors or dosing funnels',
      'Optional bottom drain clearance for transfer pumps',
    ],
  },
  {
    id: 'jacketed-process-vessel-cad',
    name: 'Compact Process Vessel with Side Nozzles',
    category: 'tanks',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_10.33.35_AM_620912ca.jpeg',
    imageAlt:
      'SolidWorks CAD drawing of a compact cylindrical stainless steel vessel on four square legs with chamfered top shoulder, top neck collar, and upper and lower side pipe nozzles',
    imageFit: 'contain',
    photoNote: 'SolidWorks CAD',
    shortDescription:
      'Compact cylindrical process vessel built on sturdy square legs with a chamfered top shoulder, wide top collar neck, and upper/lower side inlet and outlet connections.',
    applications: 'Holding vessels · Heating/cooling buffers · Process skids',
    customOptions: [
      'Custom side nozzle positions, diameters, and pipe thread or flange ends',
      'Square-section or tubular support legs matched to floor loading',
      'Top neck collar sized for manway cover or mixer mounting',
    ],
  },
  {
    id: 'conical-mixing-hopper-tank',
    name: 'Conical-Bottom Mixing & Hopper Tank',
    category: 'tanks',
    image: '/assets/aistudio/7fab55e6-f9ff-4fd7-9d08-1ead2b48d8b7_9fb2d7ee.jpeg',
    imageAlt:
      'Stainless steel conical-bottom hopper and mixing tank mounted on a four-leg tubular frame fabricated by Yiskab',
    imageFit: 'cover',
    imagePosition: 'object-center',
    cropBottomWatermark: true,
    photoNote: 'Workshop photo',
    shortDescription:
      'Vertical stainless steel vessel with a sloped conical bottom and tubular support frame, built for clean bottom discharge of liquids, creams, or suspensions.',
    applications: 'Pharmaceutical · Cosmetics · Batch processing',
    customOptions: [
      'Custom vessel diameter, shell height, and working capacity',
      'Choice of bottom outlet flange or valve connection',
      'Removable or hinged top cover and agitator mounting options',
    ],
  },
  {
    id: 'horizontal-storage-tank',
    name: 'Horizontal Cylindrical Storage Tank',
    category: 'tanks',
    image: '/assets/aistudio/98d32900-0a10-4b2d-9d42-2e7558de1ec1_970002ce.jpeg',
    imageAlt:
      'Large horizontal cylindrical stainless steel storage tank with flanged top nozzle and circular end plate during fabrication',
    imageFit: 'cover',
    imagePosition: 'object-center',
    cropBottomWatermark: true,
    photoNote: 'Fabrication in progress',
    shortDescription:
      'Horizontal stainless steel storage vessel fitted with top flanged inlet/manway neck and custom-cut circular end plates for bulk holding and transfer.',
    applications: 'Bulk storage · Water holding · Raw material transfer',
    customOptions: [
      'Fabricated to floorplan length and clearance constraints',
      'Custom saddle supports, manways, and nozzle orientation',
      'Internal finishing options specified during project scoping',
    ],
  },
  {
    id: 'custom-exhaust-hood',
    name: 'Fabricated Exhaust & Extraction Hood',
    category: 'pipelines',
    image: '/assets/aistudio/8a44ca16-49da-4952-b43c-2c076388ca7d_e3e90788.jpeg',
    imageAlt:
      'Custom fabricated pyramidal exhaust hood with louvered vent and four support columns',
    imageFit: 'cover',
    imagePosition: 'object-center',
    cropBottomWatermark: true,
    photoNote: 'Completed structure',
    shortDescription:
      'Custom-built pyramidal exhaust hood with integrated louvered grille and vertical support columns for fume, heat, or vapor extraction over processing areas.',
    applications: 'Production halls · Utility rooms · Extraction ducting',
    customOptions: [
      'Custom canopy footprint and column heights',
      'Duct collar sized to match extraction blower line',
      'Available in stainless steel or coated mild steel as required',
    ],
  },
  {
    id: 'sanitary-process-pipelines',
    name: 'Sanitary Pipelines & Process Manifolds',
    category: 'pipelines',
    image: '/assets/aistudio/image_dfdfb7e2.png',
    imageAlt:
      'Stainless steel sanitary process pipeline skid with horizontal manifold tubes, vertical flow sight glasses, and welded tubular support frame',
    imageFit: 'cover',
    imagePosition: 'object-center',
    photoNote: 'Reference photo',
    shortDescription:
      'Hygienic stainless steel piping runs, multi-tube manifolds, inline sight-glass assemblies, and welded support skids fabricated in any diameter, routing layout, and material grade requested.',
    applications: 'Product transfer lines · Filtration skids · CIP & utility runs',
    customOptions: [
      'Any pipe size, manifold configuration, and material grade requested',
      'Flanged, clamped, or welded joint preferences matched to your plant',
      'Custom tubular support frames and site routing installation',
    ],
  },
  {
    id: 'multi-tier-equipment-rack',
    name: 'Multi-Tier Stainless Steel Rack & Frame',
    category: 'furniture',
    image: '/assets/aistudio/e4bb3cc9-a43c-473c-98c0-672bbc06c220_c3bf20c5.jpeg',
    imageAlt:
      'Three-tier stainless steel equipment rack and workstation frame fabricated in Yiskab workshop',
    imageFit: 'cover',
    imagePosition: 'object-center',
    cropBottomWatermark: true,
    photoNote: 'Workshop photo',
    shortDescription:
      'Rigid welded stainless steel multi-level shelving frame and equipment stand featuring flat, easy-to-wipe decks and square tubular uprights.',
    applications: 'Cleanrooms · Packaging areas · Equipment staging',
    customOptions: [
      'Custom width, depth, shelf count, and clearance heights',
      'Optional leveling feet, castor wheels, or raised edge lips',
      'Integrated brackets for mounting instruments or controls',
    ],
  },
  {
    id: 'hygienic-work-tables',
    name: 'Stainless Steel Work Tables & Benches',
    category: 'furniture',
    image: null,
    imageAlt: 'Placeholder for stainless steel work table photo or SolidWorks drawing',
    placeholderSlot: 'public/assets/products/work-table.jpg',
    shortDescription:
      'Custom preparation benches, inspection tables, gowning benches, and utility trolleys fabricated for routine wash-down in pharmaceutical and cosmetic rooms.',
    applications: 'Dispensing rooms · Quality labs · Changing rooms',
    customOptions: [
      'Flat top, backsplash, or integrated sink basin designs',
      'Lower undershelves or open-frame leg configurations',
      'Sizes matched directly to room dimensions',
    ],
  },
];

export const WORKSHOP_PHOTOS = [
  {
    id: 'welding-on-site',
    src: '/assets/aistudio/5d2c6a6f-a34e-4449-8f11-f3a67d58b071_e9748608.jpeg',
    alt: 'Fabricator performing on-site welding on a large vertical tank wall',
    caption: 'On-site welding and vessel modification',
  },
  {
    id: 'large-vessel-handling',
    src: '/assets/aistudio/cd4efb40-b1f4-4283-936b-334b2b70c454_4f26a5e8.jpeg',
    alt: 'Large vertical and horizontal industrial vessels inside the workshop bay during rigging and fabrication',
    caption: 'Large-format vessel fabrication and handling',
  },
  {
    id: 'yard-vessels',
    src: '/assets/aistudio/def3d7e6-04ce-4331-a78d-7a7f3d0446f4_d2d678ae.jpeg',
    alt: 'Cylindrical storage tanks positioned in the fabrication yard with welding equipment',
    caption: 'Multi-vessel fabrication yard',
  },
] as const;
