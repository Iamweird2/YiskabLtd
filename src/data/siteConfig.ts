export type PageId = 'home' | 'about' | 'catalog' | 'contact';

/** Flip to true once product photos and final PDF catalogs are ready to publish. */
export const SHOW_CATALOG_PAGE = false;

export const SITE_CONFIG = {
  companyName: 'Yiskab Distinctive Nigeria Limited',
  shortName: 'Yiskab',
  tagline: 'Custom stainless steel fabrication for hygienic process industries.',
  email: 'yiskabltd@gmail.com',
  phoneDisplay: '09028279406',
  phoneHref: 'tel:+2349028279406',
  whatsappHref: 'https://wa.me/2349028279406',
  address: '190 Meiran Road, Ijaiye Ojokoro, Lagos',
  fullAddress: '190 Meiran Road, Ijaiye Ojokoro, Lagos, Nigeria',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=190+Meiran+Road,+Ijaiye+Ojokoro,+Lagos,+Nigeria',
  // Approximate bounding box for Meiran Road, Ijaiye Ojokoro, Lagos (OpenStreetMap keyless embed)
  osmEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=3.2600%2C6.6390%2C3.2820%2C6.6555&layer=mapnik&marker=6.6473%2C3.2710',
  pageMeta: {
    home: {
      title: 'Yiskab Distinctive Nigeria Limited – Stainless Steel Fabrication',
      description:
        'Custom stainless steel fabrication of hygienic storage and mixing tanks, homogenizers, pipelines, and furniture in Lagos, Nigeria. Send an enquiry or contact Yiskab.',
    },
    about: {
      title: 'About Yiskab Distinctive Nigeria Limited – Capabilities & Quality',
      description:
        'Learn about our custom stainless steel fabrication workshop in Ijaiye Ojokoro, Lagos, our hygienic equipment capabilities, and our workmanship standards.',
    },
    catalog: {
      title: 'Products & Catalogs – Yiskab Distinctive Nigeria Limited',
      description:
        'Browse stainless steel storage and mixing tanks, homogenizers, sanitary pipelines, and furniture. View or download PDF catalogs online.',
    },
    contact: {
      title: 'Contact Yiskab Distinctive Nigeria Limited – Lagos, Nigeria',
      description:
        'Visit us at 190 Meiran Road, Ijaiye Ojokoro, Lagos, call 09028279406, or send a project enquiry to yiskabltd@gmail.com.',
    },
  } as Record<PageId, { title: string; description: string }>,
} as const;

export const INDUSTRIES_SERVED = [
  {
    name: 'Pharmaceutical',
    summary:
      'Cleanable stainless steel tanks, transfer piping, and production room furniture built for sensitive manufacturing environments.',
  },
  {
    name: 'Cosmetics & Personal Care',
    summary:
      'Mixing vessels, conical hoppers, homogenizer assemblies, and process lines designed for creams, lotions, gels, and liquids.',
  },
  {
    name: 'Food & Beverage',
    summary:
      'Corrosion-resistant storage tanks, handling racks, and hygienic fabrication suited for routine wash-down procedures.',
  },
  {
    name: 'Related Process Industries',
    summary:
      'Custom stainless steel vessels, exhaust hoods, ducting, and structural frames engineered to match plant requirements.',
  },
] as const;

export const CAPABILITIES = [
  {
    index: '01',
    title: 'Custom Vessel & Tank Fabrication',
    description:
      'Vertical, horizontal, and conical-bottom storage and mixing tanks fabricated to your required capacity, orientation, and nozzle layout.',
  },
  {
    index: '02',
    title: 'Process Equipment & Homogenizers',
    description:
      'Fabrication and assembly support for mixing systems, hoppers, and homogenizer setups tailored to batch or continuous workflows.',
  },
  {
    index: '03',
    title: 'Sanitary Pipelines & Exhaust Hoods',
    description:
      'Stainless steel process piping, flanged connections, manifolds, custom exhaust hoods, and ventilation ducting for production floors.',
  },
  {
    index: '04',
    title: 'Stainless Steel Furniture & Frames',
    description:
      'Multi-tier equipment racks, work tables, support stands, and custom facility fixtures built for straightforward cleaning and durability.',
  },
  {
    index: '05',
    title: 'On-Site Welding & Modification',
    description:
      'Field welding, tank modification, vessel reinforcement, and maintenance work carried out at customer facilities when needed.',
  },
] as const;

export const QUALITY_PRACTICES = [
  {
    title: 'Hygienic Design Focus',
    description:
      'Equipment layouts prioritize accessible surfaces, practical drainage geometry, and smooth transitions that simplify cleaning.',
  },
  {
    title: 'Any Size & Material Grade Requested',
    description:
      'Every vessel, pipeline, homogenizer, and furniture item can be fabricated in any size, plate thickness, and material grade specified by the client.',
  },
  {
    title: 'Dimensional & Structural Care',
    description:
      'Every vessel, leg frame, flange, and rack is fitted and checked against agreed drawings or site measurements prior to handover.',
  },
  {
    title: 'Direct Engineering Communication',
    description:
      'Customers work directly with our Lagos workshop team from initial enquiry and sketch review through fabrication and delivery.',
  },
] as const;

export const PROCESS_STEPS = [
  {
    index: '01',
    title: 'Enquiry & Sketch',
    summary:
      'Share your equipment type, rough dimensions, capacity, or a reference drawing.',
    youProvide:
      'Required volume or footprint, product handled, preferred nozzle or rack layout, and installation space.',
    weDeliver:
      'Direct feedback from our workshop team confirming feasibility, clarifications, and a tailored quotation.',
  },
  {
    index: '02',
    title: 'Material & Design Review',
    summary:
      'Align on stainless steel grade, plate thickness, outlets, finishes, and support frames.',
    youProvide:
      'Sign-off on final dimensions, port positions, finish preferences, and any motor or valve specs.',
    weDeliver:
      'Agreed fabrication scope covering tank geometry, frame height, discharge clearances, and mounting points.',
  },
  {
    index: '03',
    title: 'Workshop Fabrication',
    summary:
      'Cutting, rolling, fit-up, and welding completed at our Ijaiye Ojokoro workshop or on site.',
    youProvide:
      'Site access if field welding, pipeline routing, or large vessel modification is part of the job.',
    weDeliver:
      'Custom stainless steel assembly built to the agreed layout with periodic progress updates on request.',
  },
  {
    index: '04',
    title: 'Check & Handover',
    summary:
      'Dimensional check, visual weld and surface review, and coordination for pickup or delivery.',
    youProvide:
      'Final inspection confirmation and transport or site placement readiness.',
    weDeliver:
      'Completed equipment ready for installation, plus ongoing support for modifications or maintenance.',
  },
] as const;
