import { useState } from 'react';
import { PROCESS_STEPS } from '../data/siteConfig';

export function ProcessTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PROCESS_STEPS[activeIndex] ?? PROCESS_STEPS[0];

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Custom fabrication process steps"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-steel-200 rounded-lg overflow-hidden bg-white"
      >
        {PROCESS_STEPS.map((step, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={step.index}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(idx)}
              className={`p-5 text-left transition-colors border-b sm:border-b-0 sm:border-r last:border-b-0 last:border-r-0 border-steel-200 ${
                isActive
                  ? 'bg-navy-900 text-white'
                  : 'bg-white text-navy-900 hover:bg-steel-50'
              }`}
            >
              <span
                className={`font-mono text-xs font-medium tabular-nums ${
                  isActive ? 'text-red-300' : 'text-brand-red'
                }`}
              >
                {step.index}.
              </span>
              <span className="mt-2 block text-base font-bold">
                {step.title}
              </span>
              <span
                className={`mt-1.5 block text-xs leading-relaxed ${
                  isActive ? 'text-slate-300' : 'text-steel-600'
                }`}
              >
                {step.summary}
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        className="rounded-lg border border-steel-200 bg-steel-50 p-6 sm:p-7 grid grid-cols-1 md:grid-cols-2 gap-6 animate-enter"
      >
        <div>
          <p className="text-xs font-medium text-steel-500">What you share</p>
          <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-navy-900">
            {current.youProvide}
          </p>
        </div>
        <div className="pt-4 md:pt-0 md:pl-6 border-t md:border-t-0 md:border-l border-steel-200">
          <p className="text-xs font-medium text-steel-500">What we deliver</p>
          <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-navy-900">
            {current.weDeliver}
          </p>
        </div>
      </div>
    </div>
  );
}
