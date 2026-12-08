import { useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export default function Navbar({
  restaurant,
  activePage,
  onNavigate,
  darkMode,
  onToggleTheme,
}) {
  const [logoError, setLogoError] = useState(false);

  const navItems = [
    { id: 'inicio', label: 'Inicio', mobileLabel: 'Inicio' },
    { id: 'menu', label: 'Menú', mobileLabel: 'Menú' },
    { id: 'contacto', label: 'Contacto y Pedidos', mobileLabel: 'Contacto' },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#FAF7F2]/95 dark:bg-[#121518]/95 backdrop-blur-md border-b border-stone-200 dark:border-white/10 transition-colors">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
          <button
            onClick={() => onNavigate('inicio')}
            className="flex items-center cursor-pointer shrink-0 focus:outline-none"
          >
            {!logoError && restaurant.logoWordmark ? (
              <img
                src={restaurant.logoWordmark}
                alt={restaurant.name}
                onError={() => setLogoError(true)}
                className="h-7 sm:h-11 w-auto object-contain"
              />
            ) : (
              <span className="text-xl sm:text-3xl font-black tracking-wider text-[#A3562A] uppercase">
                {restaurant.name}
              </span>
            )}
          </button>

          <div className="flex items-center gap-1.5 sm:gap-6">
            <nav className="flex items-center gap-1 sm:gap-4">
              {navItems.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className={`px-2.5 sm:px-5 py-1.5 sm:py-2.5 rounded-xl text-xs sm:text-base font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-[#A3562A] text-white'
                        : 'text-stone-700 dark:text-gray-300 hover:bg-stone-200/70 dark:hover:bg-white/10 hover:text-stone-950 dark:hover:text-white'
                    }`}
                  >
                    <span className="sm:hidden">{item.mobileLabel}</span>
                    <span className="hidden sm:inline">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="h-5 sm:h-6 w-[1px] bg-stone-300 dark:bg-white/15 shrink-0" />

            <button
              onClick={onToggleTheme}
              aria-label={darkMode ? 'Cambiar a modo claro' : 'Cambiar a modo nocturno'}
              className="p-2 sm:p-2.5 rounded-xl border border-stone-200 dark:border-white/15 bg-white dark:bg-white/5 text-stone-700 dark:text-amber-400 hover:bg-stone-100 dark:hover:bg-white/10 transition cursor-pointer shrink-0"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      <div className="h-16 sm:h-20" />
    </>
  );
}