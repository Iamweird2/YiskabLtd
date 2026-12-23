import { useMemo, useState } from 'react';
import { ArrowRight, Check, Plus } from 'lucide-react';
import { useEnquiryList } from '../context/EnquiryListContext';

type TankShape = 'cylindrical' | 'conical' | 'rectangular';
type LengthUnit = 'cm' | 'm' | 'in';

interface TankCalculatorProps {
  onGoToContact: () => void;
}

const TO_METERS: Record<LengthUnit, number> = {
  cm: 0.01,
  m: 1,
  in: 0.0254,
};

const UNIT_LABELS: Record<LengthUnit, string> = {
  cm: 'cm',
  m: 'm',
  in: 'in',
};

function formatNumber(val: number, maxDecimals = 1): string {
  if (!Number.isFinite(val) || val <= 0) return '0';
  return val.toLocaleString(undefined, {
    maximumFractionDigits: maxDecimals,
    minimumFractionDigits: maxDecimals === 0 ? 0 : val < 10 ? 2 : 0,
  });
}

function VesselDiagram({
  shape,
  diameterRatio,
  heightRatio,
  coneRatio,
}: {
  shape: TankShape;
  diameterRatio: number;
  heightRatio: number;
  coneRatio: number;
}) {
  const width = Math.max(46, Math.min(118, Math.round(78 * diameterRatio)));
  const x = (160 - width) / 2;
  const bodyHeight = Math.max(38, Math.min(82, Math.round(62 * heightRatio)));
  const coneHeight =
    shape === 'conical' ? Math.max(18, Math.min(44, Math.round(30 * coneRatio))) : 0;
  const totalHeight = bodyHeight + coneHeight;
  const topY = Math.max(18, Math.round((138 - totalHeight) / 2));
  const bottomY = topY + bodyHeight;

  return (
    <svg
      viewBox="0 0 160 156"
      className="w-full max-w-[210px] h-auto mx-auto"
      role="img"
      aria-label={`Proportional sketch of a ${shape} tank`}
    >
      {/* Subtle drafting floor line */}
      <line
        x1="18"
        y1="142"
        x2="142"
        y2="142"
        stroke="#B4C2D1"
        strokeWidth="1"
        strokeDasharray="3 3"
      />

      {shape === 'rectangular' ? (
        <>
          <rect
            x={x}
            y={topY}
            width={width}
            height={bodyHeight}
            fill="#E9EEF4"
            stroke="#0B1F3A"
            strokeWidth="1.75"
            rx="2"
          />
          <line
            x1={x}
            y1={topY + 8}
            x2={x + width}
            y2={topY + 8}
            stroke="#5A6B7F"
            strokeWidth="1"
            strokeDasharray="2 3"
          />
          {/* Support legs */}
          <line x1={x + 8} y1={bottomY} x2={x + 8} y2="142" stroke="#0B1F3A" strokeWidth="1.5" />
          <line
            x1={x + width - 8}
            y1={bottomY}
            x2={x + width - 8}
            y2="142"
            stroke="#0B1F3A"
            strokeWidth="1.5"
          />
        </>
      ) : (
        <>
          {/* Cylindrical fill */}
          <path
            d={
              shape === 'conical'
                ? `M ${x} ${topY} H ${x + width} V ${bottomY} L 80 ${bottomY + coneHeight} L ${x} ${bottomY} Z`
                : `M ${x} ${topY} H ${x + width} V ${bottomY} H ${x} Z`
            }
            fill="#E9EEF4"
            stroke="#0B1F3A"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          {/* Top ellipse */}
          <ellipse
            cx="80"
            cy={topY}
            rx={width / 2}
            ry="8"
            fill="#F4F6F9"
            stroke="#0B1F3A"
            strokeWidth="1.75"
          />
          {/* Shell-to-cone seam */}
          {shape === 'conical' && (
            <path
              d={`M ${x} ${bottomY} Q 80 ${bottomY + 8} ${x + width} ${bottomY}`}
              fill="none"
              stroke="#5A6B7F"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
          )}
          {/* Support legs */}
          <line x1={x + 6} y1={bottomY} x2={x + 6} y2="142" stroke="#0B1F3A" strokeWidth="1.5" />
          <line
            x1={x + width - 6}
            y1={bottomY}
            x2={x + width - 6}
            y2="142"
            stroke="#0B1F3A"
            strokeWidth="1.5"
          />
        </>
      )}

      {/* Dimension ticks */}
      <line x1={x} y1="10" x2={x + width} y2="10" stroke="#1B4379" strokeWidth="1" />
      <line x1={x} y1="6" x2={x} y2="14" stroke="#1B4379" strokeWidth="1" />
      <line x1={x + width} y1="6" x2={x + width} y2="14" stroke="#1B4379" strokeWidth="1" />
    </svg>
  );
}

export function TankCalculator({ onGoToContact }: TankCalculatorProps) {
  const { addItem } = useEnquiryList();
  const [shape, setShape] = useState<TankShape>('conical');
  const [unit, setUnit] = useState<LengthUnit>('cm');
  const [diameter, setDiameter] = useState('100');
  const [length, setLength] = useState('120');
  const [widthVal, setWidthVal] = useState('80');
  const [height, setHeight] = useState('140');
  const [coneDepth, setConeDepth] = useState('40');
  const [addedFeedback, setAddedFeedback] = useState(false);

  const handleUnitChange = (nextUnit: LengthUnit) => {
    if (nextUnit === unit) return;
    const factor = TO_METERS[unit] / TO_METERS[nextUnit];
    const convert = (raw: string) => {
      const n = Number(raw);
      if (!Number.isFinite(n) || n <= 0) return raw;
      const converted = n * factor;
      return nextUnit === 'm' ? converted.toFixed(2) : converted.toFixed(0);
    };
    setDiameter(convert);
    setLength(convert);
    setWidthVal(convert);
    setHeight(convert);
    setConeDepth(convert);
    setUnit(nextUnit);
  };

  const results = useMemo(() => {
    const scale = TO_METERS[unit];
    const dM = Math.max(0, (Number(diameter) || 0) * scale);
    const lM = Math.max(0, (Number(length) || 0) * scale);
    const wM = Math.max(0, (Number(widthVal) || 0) * scale);
    const hM = Math.max(0, (Number(height) || 0) * scale);
    const cM = Math.max(0, (Number(coneDepth) || 0) * scale);

    let cubicMeters = 0;
    if (shape === 'cylindrical') {
      const r = dM / 2;
      cubicMeters = Math.PI * r * r * hM;
    } else if (shape === 'conical') {
      const r = dM / 2;
      cubicMeters = Math.PI * r * r * hM + (Math.PI * r * r * cM) / 3;
    } else {
      cubicMeters = lM * wM * hM;
    }

    const litres = cubicMeters * 1000;
    const usGallons = litres * 0.264172;

    const baseWidthM = shape === 'rectangular' ? lM : dM;
    const maxDim = Math.max(baseWidthM, hM + (shape === 'conical' ? cM : 0), 0.1);
    return {
      cubicMeters,
      litres,
      usGallons,
      diameterRatio: Math.max(0.55, Math.min(1.5, baseWidthM / (maxDim * 0.72))),
      heightRatio: Math.max(0.55, Math.min(1.3, hM / (maxDim * 0.78))),
      coneRatio: Math.max(0.5, Math.min(1.4, cM / (maxDim * 0.35))),
    };
  }, [shape, unit, diameter, length, widthVal, height, coneDepth]);

  const handleAddCalculation = () => {
    if (results.litres <= 0) return;
    const u = UNIT_LABELS[unit];
    const dims =
      shape === 'rectangular'
        ? `${length}${u} L × ${widthVal}${u} W × ${height}${u} H`
        : shape === 'conical'
          ? `Ø ${diameter}${u} × ${height}${u} shell + ${coneDepth}${u} cone`
          : `Ø ${diameter}${u} × ${height}${u} height`;

    const shapeName =
      shape === 'conical'
        ? 'Conical-Bottom Tank'
        : shape === 'cylindrical'
          ? 'Cylindrical Tank'
          : 'Rectangular Tank';

    addItem({
      id: `calc-${shape}`,
      label: `Custom ${shapeName} (~${formatNumber(results.litres, 0)} L)`,
      category: 'Storage & Mixing Tanks',
      details: `${dims} (approx. ${formatNumber(results.litres, 0)} litres / ${formatNumber(
        results.usGallons,
        0
      )} US gal)`,
    });
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 2600);
  };

  return (
    <div className="bg-white rounded-lg border border-steel-200 overflow-hidden">
      <div className="px-6 py-5 border-b border-steel-200 bg-steel-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-navy-900">
            Tank capacity calculator
          </h3>
          <p className="mt-1 text-sm text-steel-600">
            Estimate approximate internal volume before sending your enquiry.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Tank shape"
            className="inline-flex items-center p-1 bg-white border border-steel-200 rounded-md"
          >
            {(
              [
                { id: 'conical', label: 'Conical' },
                { id: 'cylindrical', label: 'Cylindrical' },
                { id: 'rectangular', label: 'Rectangular' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setShape(opt.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                  shape === opt.id
                    ? 'bg-navy-900 text-white'
                    : 'text-steel-600 hover:text-navy-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div
            role="group"
            aria-label="Measurement unit"
            className="inline-flex items-center p-1 bg-white border border-steel-200 rounded-md"
          >
            {(['cm', 'm', 'in'] as const).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => handleUnitChange(u)}
                className={`px-2.5 py-1.5 text-xs font-mono font-medium rounded transition-colors ${
                  unit === u
                    ? 'bg-steel-100 text-navy-900'
                    : 'text-steel-500 hover:text-navy-900'
                }`}
              >
                {u}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          {shape === 'rectangular' ? (
            <>
              <div>
                <label
                  htmlFor="calc-length"
                  className="block text-xs font-medium text-navy-900 mb-1.5"
                >
                  Length ({unit})
                </label>
                <input
                  id="calc-length"
                  type="number"
                  min="0"
                  step="any"
                  value={length}
                  onChange={(e) => setLength(e.target.value)}
                  className="w-full px-3 py-2.5 min-h-[42px] text-sm text-navy-900 bg-white border border-steel-300 rounded-md tabular-nums focus:border-navy-800 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="calc-width"
                  className="block text-xs font-medium text-navy-900 mb-1.5"
                >
                  Width ({unit})
                </label>
                <input
                  id="calc-width"
                  type="number"
                  min="0"
                  step="any"
                  value={widthVal}
                  onChange={(e) => setWidthVal(e.target.value)}
                  className="w-full px-3 py-2.5 min-h-[42px] text-sm text-navy-900 bg-white border border-steel-300 rounded-md tabular-nums focus:border-navy-800 focus:outline-none"
                />
              </div>
            </>
          ) : (
            <div>
              <label
                htmlFor="calc-diameter"
                className="block text-xs font-medium text-navy-900 mb-1.5"
              >
                Diameter ({unit})
              </label>
              <input
                id="calc-diameter"
                type="number"
                min="0"
                step="any"
                value={diameter}
                onChange={(e) => setDiameter(e.target.value)}
                className="w-full px-3 py-2.5 min-h-[42px] text-sm text-navy-900 bg-white border border-steel-300 rounded-md tabular-nums focus:border-navy-800 focus:outline-none"
              />
            </div>
          )}

          <div>
            <label
              htmlFor="calc-height"
              className="block text-xs font-medium text-navy-900 mb-1.5"
            >
              {shape === 'conical' ? `Straight shell (${unit})` : `Height (${unit})`}
            </label>
            <input
              id="calc-height"
              type="number"
              min="0"
              step="any"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="w-full px-3 py-2.5 min-h-[42px] text-sm text-navy-900 bg-white border border-steel-300 rounded-md tabular-nums focus:border-navy-800 focus:outline-none"
            />
          </div>

          {shape === 'conical' && (
            <div className="col-span-2">
              <label
                htmlFor="calc-cone"
                className="block text-xs font-medium text-navy-900 mb-1.5"
              >
                Conical bottom depth ({unit})
              </label>
              <input
                id="calc-cone"
                type="number"
                min="0"
                step="any"
                value={coneDepth}
                onChange={(e) => setConeDepth(e.target.value)}
                className="w-full px-3 py-2.5 min-h-[42px] text-sm text-navy-900 bg-white border border-steel-300 rounded-md tabular-nums focus:border-navy-800 focus:outline-none"
              />
            </div>
          )}
        </div>

        <div className="lg:col-span-3 drafting-grid rounded-md border border-steel-200 p-4 flex items-center justify-center">
          <VesselDiagram
            shape={shape}
            diameterRatio={results.diameterRatio}
            heightRatio={results.heightRatio}
            coneRatio={results.coneRatio}
          />
        </div>

        <div className="lg:col-span-4 space-y-5">
          <div className="space-y-2.5">
            <p className="text-xs text-steel-500">Estimated gross volume</p>
            <p className="text-3xl font-extrabold tracking-tight text-navy-900 tabular-nums">
              {formatNumber(results.litres, 0)}{' '}
              <span className="text-base font-semibold text-steel-500">litres</span>
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-steel-600 tabular-nums">
              <span>{formatNumber(results.usGallons, 0)} US gal</span>
              <span aria-hidden="true">·</span>
              <span>{formatNumber(results.cubicMeters, 2)} m³</span>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-steel-500">
            Approximate geometric volume only — wall thickness, headspace, and
            fittings are confirmed during fabrication review.
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={results.litres <= 0}
              onClick={handleAddCalculation}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[42px] text-xs font-semibold text-white bg-navy-900 rounded-md hover:bg-navy-800 disabled:opacity-50 transition-colors whitespace-nowrap"
            >
              {addedFeedback ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Added to Enquiry</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" />
                  <span>Attach to Enquiry</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onGoToContact}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[42px] text-xs font-semibold text-navy-900 hover:text-navy-700 transition-colors whitespace-nowrap"
            >
              <span>Review list</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
