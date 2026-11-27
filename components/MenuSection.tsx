import React from 'react';
import { MenuItem, MenuSectionData } from '../types';
import { MenuItemCard } from './MenuItemCard';

interface MenuSectionProps {
  section: MenuSectionData;
  index: number;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  section,
  index,
}) => {
  const isChineseTheme = section.id === 'kitay-chay';
  const isSpecialBar = section.id === 'special-cocktails';

  const hasGroups = section.items.some((item) => !!item.group);

  const groupedItems: { groupName: string | null; items: MenuItem[] }[] = [];
  if (hasGroups) {
    section.items.forEach((item) => {
      const groupName = item.group || null;
      const lastGroup = groupedItems[groupedItems.length - 1];
      if (lastGroup && lastGroup.groupName === groupName) {
        lastGroup.items.push(item);
      } else {
        groupedItems.push({ groupName, items: [item] });
      }
    });
  } else {
    groupedItems.push({ groupName: null, items: section.items });
  }

  const sectionNum = String(index + 1).padStart(2, '0');

  return (
    <section
      id={section.id}
      className={
        isChineseTheme
          ? 'py-5 sm:py-8 px-3.5 sm:px-6 rounded-2xl bg-[#110808]/80 border border-amber-500/15'
          : ''
      }
    >
      <div className="mb-4 sm:mb-6 flex items-baseline gap-3 sm:gap-4">
        {isChineseTheme ? (
          <>
            <div className="h-px flex-grow bg-amber-500/20" />
            <h2 className="text-lg sm:text-2xl font-serif font-medium text-amber-400 tracking-wide px-2 text-center">
              {section.title}
            </h2>
            <div className="h-px flex-grow bg-amber-500/20" />
          </>
        ) : (
          <>
            <div className="flex items-baseline gap-2.5 sm:gap-3">
              <span className="font-mono text-xs font-medium text-menu-highlight tabular-nums">
                {sectionNum}
              </span>
              <h2 className="font-display text-base sm:text-2xl font-semibold text-white tracking-tight">
                {section.title}
              </h2>
            </div>
            <div className="h-px flex-grow bg-white/[0.08]" />
            <span className="font-mono text-xs text-white/35 tabular-nums whitespace-nowrap shrink-0">
              {section.items.length}
            </span>
          </>
        )}
      </div>

      {section.note && (
        <div
          className={`mb-5 p-3.5 sm:p-4 rounded-xl text-xs sm:text-sm leading-relaxed border ${
            isChineseTheme
              ? 'bg-amber-950/20 border-amber-500/15 text-amber-100/75 font-serif'
              : 'bg-white/[0.03] border-white/[0.06] text-white/65'
          }`}
        >
          {section.note.split('\n').map((line, i) => (
            <p key={i} className={i > 0 ? 'mt-1' : ''}>
              {line}
            </p>
          ))}
        </div>
      )}

      {section.subHeader && (
        <p className="text-xs font-medium text-white/50 mb-3.5">
          {section.subHeader}
        </p>
      )}

      <div className="space-y-6 sm:space-y-8">
        {groupedItems.map((grp, gIdx) => (
          <div key={grp.groupName || `group-${gIdx}`}>
            {grp.groupName && (
              <div className="flex items-center gap-3 mb-3 sm:mb-4">
                <h3 className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-white/55">
                  {grp.groupName}
                </h3>
                <div className="h-px flex-grow bg-white/[0.05]" />
              </div>
            )}
            <div
              className={`grid gap-3 sm:gap-5 ${
                isSpecialBar
                  ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                  : 'grid-cols-1 md:grid-cols-2'
              }`}
            >
              {grp.items.map((item, idx) => (
                <MenuItemCard
                  key={`${section.id}-${grp.groupName || 'base'}-${item.title}-${idx}`}
                  item={item}
                  specialTheme={isChineseTheme ? 'chinese' : undefined}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
