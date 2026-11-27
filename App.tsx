import { useState, useEffect, useMemo } from 'react';
import { KITCHEN_MENU, BAR_MENU, SPECIAL_BAR_MENU } from './constants';
import { MenuType } from './types';
import { Logo } from './components/Logo';
import { MenuToggle } from './components/MenuToggle';
import { CategoryNav } from './components/CategoryNav';
import { MenuSection } from './components/MenuSection';
import { BeerGame } from './components/BeerGame';
import { FluidBackground } from './components/FluidBackground';
import { motion, AnimatePresence, useMotionValue, animate } from 'framer-motion';
import { ArrowUp, Gamepad2 } from 'lucide-react';

const MENU_META: Record<MenuType, { title: string; subtitle: string }> = {
  kitchen: {
    title: 'Кухня',
    subtitle: 'Роллы, вок, стритфуд, салаты и горячие блюда',
  },
  bar: {
    title: 'Бар',
    subtitle: 'Авторские коктейли, чайная церемония, кофе и лимонады',
  },
  'special-bar': {
    title: 'Special Bar',
    subtitle: 'Сезонные авторские коктейли от бар-команды DUNK',
  },
};

function App() {
  const [activeMenu, setActiveMenu] = useState<MenuType>('kitchen');
  const [isGameOpen, setIsGameOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.matchMedia('(max-width: 768px)').matches);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentMenu = useMemo(() => {
    switch (activeMenu) {
      case 'kitchen':
        return KITCHEN_MENU;
      case 'bar':
        return BAR_MENU;
      case 'special-bar':
        return SPECIAL_BAR_MENU;
      default:
        return KITCHEN_MENU;
    }
  }, [activeMenu]);

  const themeProgress = useMotionValue(0);

  useEffect(() => {
    let target = 0;
    if (activeMenu === 'kitchen') target = 0;
    else if (activeMenu === 'bar') target = 1;
    else if (activeMenu === 'special-bar') target = 2;

    const controls = animate(themeProgress, target, {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        let r, g, b;
        if (latest <= 1) {
          r = Math.round(255 + (51 - 255) * latest);
          g = Math.round(0 + (102 - 0) * latest);
          b = Math.round(51 + (255 - 51) * latest);
        } else {
          const p = latest - 1;
          r = Math.round(51 + (147 - 51) * p);
          g = Math.round(102 + (51 - 102) * p);
          b = Math.round(255 + (234 - 255) * p);
        }
        document.documentElement.style.setProperty('--highlight-rgb', `${r} ${g} ${b}`);
      },
    });

    return () => controls.stop();
  }, [activeMenu, themeProgress]);

  const handleToggle = (type: MenuType) => {
    if (type === activeMenu) return;
    setActiveMenu(type);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const menuInfo = MENU_META[activeMenu];
  const hasCategoryNav = currentMenu.length > 1;

  return (
    <>
      <AnimatePresence>
        {!isMobile && isGameOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200]"
          >
            <BeerGame isOpen={isGameOpen} onClose={() => setIsGameOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="min-h-[100dvh] relative flex flex-col bg-[#070709] text-[#F4F4F6] overflow-x-clip">
        <FluidBackground activeMenu={activeMenu} isMobile={isMobile} />

        {/* Fixed Compact Top Navigation (always visible on scroll on mobile and desktop) */}
        <header className="fixed top-0 left-0 right-0 z-50 bg-[#070709]/88 backdrop-blur-xl border-b border-white/[0.07]">
          <div className="max-w-6xl mx-auto px-3 sm:px-6">
            <div className="flex items-center justify-between gap-2 sm:gap-6 h-12 sm:h-14">
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex items-center shrink-0 focus-visible:outline-none"
                aria-label="DUNK наверх"
              >
                <Logo compact={scrolled || isMobile} />
              </a>

              <div className="flex items-center justify-center overflow-x-auto no-scrollbar">
                <MenuToggle activeMenu={activeMenu} onToggle={handleToggle} />
              </div>

              {!isMobile && (
                <div className="flex items-center shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsGameOpen(true)}
                    aria-label="Открыть мини-игру"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white/70 hover:text-white bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-menu-highlight"
                  >
                    <Gamepad2 className="w-3.5 h-3.5 text-menu-highlight" aria-hidden="true" />
                    <span>Игра</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          <CategoryNav sections={currentMenu} />
        </header>

        <main
          id="top"
          className={`flex-grow relative z-10 max-w-6xl mx-auto w-full px-3.5 sm:px-6 pb-20 ${
            hasCategoryNav ? 'pt-[104px] sm:pt-[118px]' : 'pt-[68px] sm:pt-[78px]'
          }`}
        >
          <div className="mb-7 sm:mb-10 pb-5 sm:pb-6 border-b border-white/[0.07]">
            <h1 className="font-display text-2xl sm:text-4xl font-semibold text-white tracking-tight">
              {menuInfo.title}
            </h1>
            <p className="mt-1.5 text-xs sm:text-base text-white/55 leading-relaxed">
              {menuInfo.subtitle}
            </p>
          </div>

          <div className="space-y-10 sm:space-y-14">
            {currentMenu.map((section, index) => (
              <MenuSection
                key={`${activeMenu}-${section.id}`}
                section={section}
                index={index}
              />
            ))}
          </div>
        </main>

        <footer className="relative z-10 py-8 border-t border-white/[0.06] bg-[#070709]/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between text-xs text-white/40">
            <span>© 2026 DUNK</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="hover:text-white transition-colors"
            >
              Наверх
            </button>
          </div>
        </footer>
      </div>

      <AnimatePresence>
        {scrolled && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-4 right-4 z-50 p-3 rounded-full bg-[#14141A]/90 backdrop-blur-lg border border-white/[0.12] text-white/85 hover:text-white hover:border-menu-highlight/50 shadow-lg transition-colors cursor-pointer"
            aria-label="Наверх"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
