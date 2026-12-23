/**
 * Easy-to-edit PDF Catalog Data
 * -----------------------------
 * To replace any placeholder catalog with your finished PDF:
 *   1. Save your PDF file inside /public/catalogs/
 *   2. Replace the matching filename (or update `fileUrl` below).
 *   3. Update `isPlaceholder` to `false`, and optionally fill in `updatedLabel`.
 */

export interface CatalogDocument {
  id: string;
  code: string;
  title: string;
  category: string;
  description: string;
  fileUrl: string;
  filename: string;
  isPlaceholder: boolean;
  updatedLabel: string;
  highlights: string[];
}

export const CATALOG_DOCUMENTS: CatalogDocument[] = [
  {
    id: 'general-overview',
    code: 'CAT-GEN',
    title: 'General Equipment Overview',
    category: 'Full Range',
    description:
      'Summary catalog covering our custom stainless steel tanks, homogenizers, pipelines, exhaust hoods, and facility furniture.',
    fileUrl: '/catalogs/yiskab-general-equipment-catalog-placeholder.pdf',
    filename: 'yiskab-general-equipment-catalog-placeholder.pdf',
    isPlaceholder: true,
    updatedLabel: 'Placeholder PDF ready to replace',
    highlights: [
      'Fabrication overview',
      'Core equipment lines',
      'Enquiry process',
    ],
  },
  {
    id: 'tanks-and-vessels',
    code: 'CAT-TNK',
    title: 'Storage & Mixing Tanks',
    category: 'Tanks & Vessels',
    description:
      'Reference sheet for vertical, horizontal, and conical-bottom stainless steel storage and mixing tanks built to specification.',
    fileUrl: '/catalogs/yiskab-tanks-and-vessels-placeholder.pdf',
    filename: 'yiskab-tanks-and-vessels-placeholder.pdf',
    isPlaceholder: true,
    updatedLabel: 'Placeholder PDF ready to replace',
    highlights: [
      'Vertical & horizontal tanks',
      'Conical-bottom hoppers',
      'Custom nozzles & ports',
    ],
  },
  {
    id: 'homogenizers-and-pipelines',
    code: 'CAT-PRO',
    title: 'Homogenizers & Pipelines',
    category: 'Process Systems',
    description:
      'Placeholder brochure for homogenizer assemblies, sanitary process piping, manifolds, exhaust hoods, and field welding services.',
    fileUrl: '/catalogs/yiskab-homogenizers-and-pipelines-placeholder.pdf',
    filename: 'yiskab-homogenizers-and-pipelines-placeholder.pdf',
    isPlaceholder: true,
    updatedLabel: 'Placeholder PDF ready to replace',
    highlights: [
      'Homogenizer assemblies',
      'Sanitary transfer lines',
      'Exhaust hoods & site work',
    ],
  },
  {
    id: 'stainless-furniture',
    code: 'CAT-FRN',
    title: 'Stainless Steel Furniture',
    category: 'Cleanroom Furniture',
    description:
      'Overview sheet for multi-tier stainless steel equipment racks, work tables, benches, and custom facility fixtures.',
    fileUrl: '/catalogs/yiskab-stainless-furniture-placeholder.pdf',
    filename: 'yiskab-stainless-furniture-placeholder.pdf',
    isPlaceholder: true,
    updatedLabel: 'Placeholder PDF ready to replace',
    highlights: [
      'Multi-tier racks & frames',
      'Work & preparation tables',
      'Custom dimensions',
    ],
  },
];
