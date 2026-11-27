import React, { useEffect, useState, useRef } from 'react';
import { MenuSectionData } from '../types';

interface CategoryNavProps {
  sections: MenuSectionData[];
}

export const CategoryNav: React.FC<CategoryNavProps> = ({ sections }) => {
  const [activeSection, setActiveSection] = useState<string>(sections[0]?.id || '');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActiveSection(sections[0]?.id || '');
  }, [sections]);

  useEffect(() => {
    if (activeSection && containerRef.current) {
      const container = containerRef.current;
      const activeButton = container.querySelector(
        `[data-section-id="${activeSection}"]`
      ) as HTMLElement | null;
      if (activeButton) {
        const containerWidth = container.offsetWidth;
        const buttonWidth = activeButton.offsetWidth;
        const buttonLeft = activeButton.offsetLeft;
        const targetScrollLeft = buttonLeft - containerWidth / 2 + buttonWidth / 2;

        container.scrollTo({
          left: Math.max(0, targetScrollLeft),
          behavior: 'smooth',
        });
      }
    }
  }, [activeSection]);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          let current = sections[0]?.id || '';
          const header = document.querySelector('header');
          const headerOffset = header ? header.offsetHeight : 96;

          for (const section of sections) {
            const element = document.getElementById(section.id);
            if (element) {
              const rect = element.getBoundingClientRect();
              if (rect.top <= headerOffset + 48) {
                current = section.id;
              }
            }
          }

          if (
            sections.length > 0 &&
            window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24
          ) {
            current = sections[sections.length - 1].id;
          }

          setActiveSection(current);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  const scrollToSection = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const header = document.querySelector('header');
      const headerHeight = header ? header.offsetHeight : 96;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerHeight - 14;

      window.scrollTo({
        top: Math.max(0, offsetPosition),
        behavior: 'smooth',
      });
      setActiveSection(id);
    }
  };

  if (sections.length <= 1) return null;

  return (
    <nav
      aria-label="Категории меню"
      className="w-full border-t border-white/[0.06]"
    >
      <div
        ref={containerRef}
        className="max-w-6xl mx-auto px-3 sm:px-6 overflow-x-auto no-scrollbar mask-gradient-right touch-pan-x"
      >
        <div className="flex items-center gap-4 sm:gap-7 h-9 sm:h-10 pr-10">
          {sections.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                type="button"
                data-section-id={section.id}
                onClick={(e) => scrollToSection(e, section.id)}
                className={`relative h-full flex items-center text-xs sm:text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:text-white ${
                  isActive
                    ? 'text-white'
                    : 'text-white/50 hover:text-white/85'
                }`}
              >
                <span>{section.title}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-menu-highlight rounded-full" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
