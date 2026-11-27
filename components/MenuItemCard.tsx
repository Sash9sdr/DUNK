import React, { useState } from 'react';
import { MenuItem } from '../types';
import { Flame, GlassWater } from 'lucide-react';

interface MenuItemCardProps {
  item: MenuItem;
  specialTheme?: 'chinese';
}

export const MenuItemCard: React.FC<MenuItemCardProps> = ({
  item,
  specialTheme,
}) => {
  const [selectedVarIndex, setSelectedVarIndex] = useState(0);
  const [selectedNoodle, setSelectedNoodle] = useState<'удон' | 'гречневая'>('удон');
  const [imageError, setImageError] = useState(false);

  const isChinese = specialTheme === 'chinese';
  const hasImage = !!item.image;

  const currentVariation = item.variations ? item.variations[selectedVarIndex] : null;
  const price = currentVariation ? currentVariation.price : item.price;
  const weight = currentVariation ? currentVariation.weight : item.weight;
  const description =
    currentVariation && currentVariation.description
      ? currentVariation.description
      : item.description;

  const getStrengthLabel = (strength?: string) => {
    switch (strength) {
      case 'light':
        return 'Лёгкий';
      case 'medium':
        return 'Средней крепости';
      case 'strong':
        return 'Крепкий';
      default:
        return null;
    }
  };

  const strengthLabel = getStrengthLabel(item.alcoholStrength);

  const metaParts: { label: string; tone?: 'accent' | 'spicy' | 'muted' }[] = [];
  if (item.isHighlighted && !isChinese) {
    metaParts.push({ label: 'Хит DUNK', tone: 'accent' });
  }
  if (item.isSpicy) {
    metaParts.push({ label: 'Острое', tone: 'spicy' });
  }
  if (strengthLabel) {
    metaParts.push({ label: strengthLabel, tone: 'muted' });
  }
  if (weight) {
    metaParts.push({ label: weight, tone: 'muted' });
  }

  if (hasImage) {
    return (
      <article className="group flex flex-col overflow-hidden rounded-2xl bg-[#101014]/90 border border-white/[0.08] hover:border-white/[0.18] transition-colors duration-200 md:hover:-translate-y-0.5">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#15151C]">
          {!imageError ? (
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#1A1A24] to-[#0E0E14] text-white/30 px-4 text-center">
              <GlassWater className="w-7 h-7 stroke-[1.5]" />
              <span className="text-xs font-medium text-white/50">{item.title}</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#101014] via-black/25 to-transparent pointer-events-none" />
        </div>

        <div className="flex flex-col flex-1 p-4 sm:p-6 gap-2">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display text-base sm:text-xl font-semibold text-white tracking-tight leading-snug">
              {item.title}
            </h3>
            <span className="font-display text-base sm:text-xl font-semibold text-menu-highlight tabular-nums whitespace-nowrap shrink-0">
              {price} ₽
            </span>
          </div>

          {metaParts.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-white/45">
              {metaParts.map((m, idx) => (
                <React.Fragment key={m.label}>
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-white/25">
                      ·
                    </span>
                  )}
                  <span
                    className={
                      m.tone === 'accent'
                        ? 'text-menu-highlight'
                        : m.tone === 'spicy'
                        ? 'inline-flex items-center gap-1 text-orange-400'
                        : ''
                    }
                  >
                    {m.tone === 'spicy' && <Flame className="w-3 h-3" aria-hidden="true" />}
                    {m.label}
                  </span>
                </React.Fragment>
              ))}
            </div>
          )}

          {description && (
            <p className="text-sm text-white/65 leading-relaxed mt-0.5">
              {description}
            </p>
          )}
        </div>
      </article>
    );
  }

  return (
    <article
      className={`flex flex-col h-full rounded-2xl p-4 sm:p-6 transition-colors duration-200 md:hover:-translate-y-0.5 ${
        isChinese
          ? 'bg-[#140B0A]/90 border border-amber-500/20 hover:border-amber-400/35'
          : item.isHighlighted
          ? 'bg-gradient-to-b from-menu-highlight/[0.06] to-[#101014]/95 border border-menu-highlight/30 hover:border-menu-highlight/50'
          : 'bg-[#101014]/85 border border-white/[0.07] hover:border-white/[0.15] hover:bg-[#14141A]/95'
      }`}
    >
      <div className="flex items-baseline justify-between gap-3">
        <h3
          className={`text-[15px] sm:text-[17px] leading-snug tracking-tight ${
            isChinese
              ? 'font-serif font-medium text-amber-300'
              : 'font-semibold text-white'
          }`}
        >
          {item.title}
        </h3>
        <span
          className={`text-[15px] sm:text-[17px] font-semibold tabular-nums whitespace-nowrap shrink-0 ${
            isChinese ? 'font-serif text-amber-400' : 'text-menu-highlight'
          }`}
        >
          {price} ₽
        </span>
      </div>

      {metaParts.length > 0 && (
        <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-white/45">
          {metaParts.map((m, idx) => (
            <React.Fragment key={m.label}>
              {idx > 0 && (
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
              )}
              <span
                className={
                  m.tone === 'accent'
                    ? 'text-menu-highlight'
                    : m.tone === 'spicy'
                    ? 'inline-flex items-center gap-1 text-orange-400'
                    : ''
                }
              >
                {m.tone === 'spicy' && <Flame className="w-3 h-3" aria-hidden="true" />}
                {m.label}
              </span>
            </React.Fragment>
          ))}
        </div>
      )}

      {description && (
        <p
          className={`mt-2 text-[13px] sm:text-sm leading-relaxed flex-grow ${
            isChinese ? 'font-serif text-amber-100/65' : 'text-white/60'
          }`}
        >
          {description}
        </p>
      )}

      {item.variations && item.variations.length > 1 && (
        <div className="mt-3.5 pt-3 border-t border-white/[0.06] flex flex-wrap gap-1.5">
          {item.variations.map((v, idx) => {
            const isSelected = selectedVarIndex === idx;
            return (
              <button
                key={`${v.name || idx}`}
                type="button"
                onClick={() => setSelectedVarIndex(idx)}
                className={`px-3 py-1.5 min-h-[38px] rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-menu-highlight ${
                  isSelected
                    ? 'bg-menu-highlight text-white border-menu-highlight shadow-[0_2px_10px_rgba(var(--highlight-rgb),0.28)]'
                    : 'bg-white/[0.03] text-white/60 border-white/[0.07] hover:bg-white/[0.07] hover:text-white'
                }`}
              >
                {v.name || 'Вариант'}
              </button>
            );
          })}
        </div>
      )}

      {item.title === 'Пад тай' && (
        <div className="mt-3 pt-3 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-white/45 font-medium">Лапша:</span>
          <div className="flex gap-1.5">
            {(['удон', 'гречневая'] as const).map((n) => {
              const isSelected = selectedNoodle === n;
              return (
                <button
                  key={n}
                  type="button"
                  onClick={() => setSelectedNoodle(n)}
                  className={`px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-menu-highlight ${
                    isSelected
                      ? 'bg-white/15 text-white border-white/25'
                      : 'bg-white/[0.02] text-white/50 border-white/[0.06] hover:bg-white/[0.06] hover:text-white/80'
                  }`}
                >
                  {n === 'удон' ? 'Удон' : 'Гречневая соба'}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </article>
  );
};
