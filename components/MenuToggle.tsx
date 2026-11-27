import React from 'react';
import { MenuType } from '../types';
import { motion } from 'framer-motion';

interface MenuToggleProps {
  activeMenu: MenuType;
  onToggle: (type: MenuType) => void;
}

const MENU_TABS: { id: MenuType; label: string; shortLabel: string }[] = [
  { id: 'kitchen', label: 'Кухня', shortLabel: 'Кухня' },
  { id: 'bar', label: 'Бар', shortLabel: 'Бар' },
  { id: 'special-bar', label: 'Special Bar', shortLabel: 'Special Bar' },
];

export const MenuToggle: React.FC<MenuToggleProps> = ({ activeMenu, onToggle }) => {
  return (
    <div
      role="tablist"
      aria-label="Разделы меню"
      className="relative flex items-center bg-white/[0.04] border border-white/[0.08] rounded-xl p-0.5 sm:p-1"
    >
      {MENU_TABS.map((tab) => {
        const isActive = activeMenu === tab.id;
        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => onToggle(tab.id)}
            className={`relative z-10 px-2 sm:px-3.5 py-1.5 rounded-lg text-[11px] sm:text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-menu-highlight ${
              isActive ? 'text-white' : 'text-white/55 hover:text-white/90'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="menuToggleActive"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                className="absolute inset-0 rounded-lg bg-menu-highlight shadow-[0_2px_10px_rgba(var(--highlight-rgb),0.3)] -z-10"
              />
            )}
            <span className="sm:hidden">{tab.shortLabel}</span>
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
};
