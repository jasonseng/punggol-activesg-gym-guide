import React, { useEffect, useRef } from 'react';
import type { EquipmentCategory } from '../types/gym';
import { CATEGORY_ORDER } from '../types/gym';

export type ActiveTab = 'All' | EquipmentCategory;

interface CategoryTabsProps {
  activeTab: ActiveTab;
  onSelect: (tab: ActiveTab) => void;
  counts: Record<ActiveTab, number>;
}

const ALL_TABS: ActiveTab[] = ['All', ...CATEGORY_ORDER];

export const CategoryTabs: React.FC<CategoryTabsProps> = ({
  activeTab,
  onSelect,
  counts,
}) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Scroll selected tab gently into view within the horizontal tablist only
  useEffect(() => {
    const el = tabRefs.current[activeTab];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
    }
  }, [activeTab]);

  // Modern Web Guidance IntersectionObserver fallback for scroll-edge fades
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    if (typeof CSS !== 'undefined' && CSS.supports?.('animation-timeline', 'scroll()')) {
      return;
    }
    const first = scroller.firstElementChild;
    const last = scroller.lastElementChild;
    if (!first || !last) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === first) {
            scroller.classList.toggle('more-start', entry.intersectionRatio < 1);
          } else if (entry.target === last) {
            scroller.classList.toggle('more-end', entry.intersectionRatio < 1);
          }
        }
      },
      { root: scroller, threshold: 1, rootMargin: '1px' },
    );
    observer.observe(first);
    observer.observe(last);
    return () => observer.disconnect();
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let nextIdx = -1;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % ALL_TABS.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + ALL_TABS.length) % ALL_TABS.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = ALL_TABS.length - 1;
    if (nextIdx !== -1) {
      e.preventDefault();
      const targetTab = ALL_TABS[nextIdx];
      onSelect(targetTab);
      tabRefs.current[targetTab]?.focus();
    }
  };

  return (
    <div className="border-b border-slate-800/90">
      <div
        ref={scrollerRef}
        role="tablist"
        aria-label="Equipment categories"
        className="tabs-scroller gap-1 px-1"
      >
        {ALL_TABS.map((tab, idx) => {
          const isSelected = activeTab === tab;
          return (
            <button
              key={tab}
              ref={(el) => {
                tabRefs.current[tab] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${tab.toLowerCase().replace(/\s+/g, '-')}`}
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => onSelect(tab)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap px-3.5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-emerald-400 ${
                isSelected ? 'text-emerald-300' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <span>{tab}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                  isSelected
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                {counts[tab]}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
