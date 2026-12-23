import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, X } from 'lucide-react';
import { useEnquiryList } from '../context/EnquiryListContext';

interface SpecBuilderModalProps {
  open: boolean;
  onClose: () => void;
  onSubmitToContact: (categoryLabel: string) => void;
}

const EQUIPMENT_TYPES = [
  {
    id: 'storage-tank',
    label: 'Storage Tank',
    category: 'Storage & Mixing Tanks',
    configs: ['Vertical with legs', 'Horizontal with saddles', 'Conical-bottom'],
  },
  {
    id: 'mixing-tank',
    label: 'Mixing Tank',
    category: 'Storage & Mixing Tanks',
    configs: ['Open-top mixing vessel', 'Closed manway vessel', 'Conical-bottom hopper'],
  },
  {
    id: 'homogenizer',
    label: 'Homogenizer System',
    category: 'Homogenizers',
    configs: ['Batch vessel setup', 'Inline / skid frame', 'Custom assembly'],
  },
  {
    id: 'pipelines',
    label: 'Pipeline / Exhaust Hood',
    category: 'Pipelines & Hoods',
    configs: ['Transfer pipeline run', 'Manifold / header', 'Extraction hood / duct'],
  },
  {
    id: 'furniture',
    label: 'Stainless Furniture',
    category: 'Stainless Furniture',
    configs: ['Multi-tier rack / frame', 'Work / prep table', 'Bench / utility trolley'],
  },
] as const;

const CONNECTION_OPTIONS = [
  'Flanged outlets',
  'Clamped sanitary fittings',
  'Threaded valves / ports',
  'Not sure yet — advise me',
];

export function SpecBuilderModal({
  open,
  onClose,
  onSubmitToContact,
}: SpecBuilderModalProps) {
  const { addItem } = useEnquiryList();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedTypeId, setSelectedTypeId] = useState<string>('storage-tank');
  const [selectedConfig, setSelectedConfig] = useState<string>('Vertical with legs');
  const [targetSize, setTargetSize] = useState('');
  const [materialGrade, setMaterialGrade] = useState('');
  const [connectionPref, setConnectionPref] = useState(CONNECTION_OPTIONS[0]);
  const [productHandled, setProductHandled] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const activeType =
    EQUIPMENT_TYPES.find((t) => t.id === selectedTypeId) ?? EQUIPMENT_TYPES[0];

  const handleSelectType = (typeId: string) => {
    const found = EQUIPMENT_TYPES.find((t) => t.id === typeId);
    setSelectedTypeId(typeId);
    if (found) {
      setSelectedConfig(found.configs[0]);
    }
  };

  const handleFinish = () => {
    const detailParts = [
      `Configuration: ${selectedConfig}`,
      targetSize.trim() ? `Target size/capacity: ${targetSize.trim()}` : 'Size/capacity: Custom (to be specified)',
      materialGrade.trim() ? `Material grade: ${materialGrade.trim()}` : 'Material grade: As requested',
      activeType.id !== 'furniture' ? `Connections: ${connectionPref}` : null,
      productHandled.trim() ? `Application/product: ${productHandled.trim()}` : null,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
    ].filter((part): part is string => part !== null);

    addItem({
      id: `spec-${selectedTypeId}-${Date.now()}`,
      label: `Custom Spec: ${activeType.label} (${selectedConfig})`,
      category: activeType.category,
      details: detailParts.join(' | '),
    });

    setStep(1);
    setTargetSize('');
    setMaterialGrade('');
    setProductHandled('');
    setNotes('');
    onClose();
    onSubmitToContact(activeType.category);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="spec-builder-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-navy-950/70 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-lg border border-steel-200 overflow-hidden shadow-2xl animate-enter flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal header */}
        <div className="px-6 py-4 border-b border-steel-200 bg-steel-50 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-steel-500 tabular-nums">
              Step {step} of 3 · Custom Equipment Spec Builder
            </p>
            <h2
              id="spec-builder-title"
              className="mt-0.5 text-lg font-bold text-navy-900"
            >
              Build your equipment request
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close spec builder"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md text-steel-600 hover:bg-steel-200/70 hover:text-navy-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step progress line */}
        <div className="h-1 w-full bg-steel-100">
          <div
            className="h-full bg-brand-red transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {step === 1 && (
            <div className="space-y-4">
              <p className="text-sm text-steel-600">
                Choose the equipment category you need fabricated:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {EQUIPMENT_TYPES.map((type) => {
                  const selected = selectedTypeId === type.id;
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => handleSelectType(type.id)}
                      className={`p-4 rounded-md border text-left transition-colors ${
                        selected
                          ? 'border-navy-900 bg-steel-50'
                          : 'border-steel-200 hover:border-steel-400 bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-navy-900">
                          {type.label}
                        </span>
                        {selected && (
                          <Check className="w-4 h-4 text-navy-900 shrink-0" />
                        )}
                      </div>
                      <p className="mt-1 text-xs text-steel-500">
                        {type.configs.join(' · ')}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div>
                <p className="text-sm font-medium text-navy-900 mb-2">
                  Preferred configuration
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {activeType.configs.map((cfg) => (
                    <button
                      key={cfg}
                      type="button"
                      onClick={() => setSelectedConfig(cfg)}
                      className={`px-3.5 py-3 text-xs font-medium rounded-md border text-left transition-colors ${
                        selectedConfig === cfg
                          ? 'border-navy-900 bg-navy-900 text-white'
                          : 'border-steel-200 text-steel-700 hover:border-steel-400 bg-white'
                      }`}
                    >
                      {cfg}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="spec-size"
                    className="block text-sm font-medium text-navy-900 mb-1.5"
                  >
                    Target capacity or dimensions
                  </label>
                  <input
                    id="spec-size"
                    type="text"
                    value={targetSize}
                    onChange={(e) => setTargetSize(e.target.value)}
                    placeholder={
                      activeType.id === 'furniture'
                        ? 'e.g. 150 × 60 × 180 cm'
                        : 'e.g. 500 L or Ø 100 × 140 cm'
                    }
                    className="w-full px-3.5 py-2.5 min-h-[42px] text-sm text-navy-900 bg-white border border-steel-300 rounded-md focus:border-navy-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="spec-material"
                    className="block text-sm font-medium text-navy-900 mb-1.5"
                  >
                    Material grade (any grade available)
                  </label>
                  <input
                    id="spec-material"
                    type="text"
                    value={materialGrade}
                    onChange={(e) => setMaterialGrade(e.target.value)}
                    placeholder="Specify your preferred grade or leave blank"
                    className="w-full px-3.5 py-2.5 min-h-[42px] text-sm text-navy-900 bg-white border border-steel-300 rounded-md focus:border-navy-800 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="spec-product"
                    className="block text-sm font-medium text-navy-900 mb-1.5"
                  >
                    Product or room use
                  </label>
                  <input
                    id="spec-product"
                    type="text"
                    value={productHandled}
                    onChange={(e) => setProductHandled(e.target.value)}
                    placeholder="e.g. cream, syrup, cleanroom"
                    className="w-full px-3.5 py-2.5 min-h-[42px] text-sm text-navy-900 bg-white border border-steel-300 rounded-md focus:border-navy-800 focus:outline-none"
                  />
                </div>
              </div>

              {activeType.id !== 'furniture' && (
                <div>
                  <label
                    htmlFor="spec-connection"
                    className="block text-sm font-medium text-navy-900 mb-1.5"
                  >
                    Connection preference
                  </label>
                  <select
                    id="spec-connection"
                    value={connectionPref}
                    onChange={(e) => setConnectionPref(e.target.value)}
                    className="w-full px-3.5 py-2.5 min-h-[42px] text-sm text-navy-900 bg-white border border-steel-300 rounded-md focus:border-navy-800 focus:outline-none"
                  >
                    {CONNECTION_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <div className="p-4 rounded-md border border-steel-200 bg-steel-50 space-y-2 text-sm">
                <p className="font-bold text-navy-900">
                  {activeType.label} · {selectedConfig}
                </p>
                <p className="text-steel-600">
                  Size / capacity:{' '}
                  <span className="text-navy-900">
                    {targetSize.trim() || 'Any size — to be discussed'}
                  </span>
                </p>
                <p className="text-steel-600">
                  Material grade:{' '}
                  <span className="text-navy-900">
                    {materialGrade.trim() || 'Any grade — as requested'}
                  </span>
                </p>
                {activeType.id !== 'furniture' && (
                  <p className="text-steel-600">
                    Connections:{' '}
                    <span className="text-navy-900">{connectionPref}</span>
                  </p>
                )}
                {productHandled.trim() && (
                  <p className="text-steel-600">
                    Application:{' '}
                    <span className="text-navy-900">{productHandled.trim()}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="spec-notes"
                  className="block text-sm font-medium text-navy-900 mb-1.5"
                >
                  Additional notes (optional)
                </label>
                <textarea
                  id="spec-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any access limits, delivery location, or drawing notes."
                  className="w-full px-3.5 py-2.5 text-sm text-navy-900 bg-white border border-steel-300 rounded-md focus:border-navy-800 focus:outline-none resize-y"
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="px-6 py-4 border-t border-steel-200 bg-white flex items-center justify-between gap-3">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((prev) => (prev === 3 ? 2 : 1))}
              className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] text-sm font-medium text-steel-700 hover:text-navy-900 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 min-h-[40px] text-sm font-medium text-steel-600 hover:text-navy-900 transition-colors"
            >
              Cancel
            </button>
          )}

          {step < 3 ? (
            <button
              type="button"
              onClick={() => setStep((prev) => (prev === 1 ? 2 : 3))}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 min-h-[42px] text-sm font-semibold text-white bg-navy-900 rounded-md hover:bg-navy-800 transition-colors"
            >
              <span>Next step</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 min-h-[42px] text-sm font-semibold text-white bg-navy-900 rounded-md hover:bg-navy-800 transition-colors"
            >
              <Check className="w-4 h-4" />
              <span>Add to Enquiry &amp; Continue</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
