import { useState } from 'react';
import { Info } from 'lucide-react';

export default function DishCard({ item, onSelect }) {
  const [imgError, setImgError] = useState(false);

  let displayPrice = item.price;
  let hasMultiple = false;
  let badgeText = null;

  if (Array.isArray(item.variantGroups) && item.variantGroups.length > 0) {
    const allPrices = item.variantGroups.flatMap((g) =>
      (g.sizes || []).map((s) => s.price)
    );
    if (allPrices.length > 0) {
      displayPrice = Math.min(...allPrices);
      hasMultiple = true;
      badgeText = `${item.variantGroups.length} tipos`;
    }
  } else if (Array.isArray(item.variants) && item.variants.length > 0) {
    const prices = item.variants.map((v) => v.price);
    displayPrice = Math.min(...prices);
    hasMultiple = item.variants.length > 1;
    badgeText = `${item.variants.length} opciones`;
  }

  const hasImage = Boolean(item.image) && !imgError;

  return (
    <div
      onClick={() => onSelect(item)}
      className={`group bg-white dark:bg-[#1A1E24] rounded-2xl overflow-hidden border border-stone-200 dark:border-white/10 hover:border-[#A3562A] dark:hover:border-[#D97736] transition-all duration-200 flex flex-col justify-between cursor-pointer ${
        !hasImage ? 'self-start' : ''
      }`}
    >
      <div>
        {hasImage && (
          <div className="relative h-40 sm:h-48 bg-stone-200 dark:bg-stone-800 overflow-hidden">
            <img
              src={item.image}
              alt={item.name}
              loading="lazy"
              onError={() => setImgError(true)}
              style={{ objectPosition: item.imagePosition || 'center' }}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />

            <button
              type="button"
              aria-label={`Ver detalles de ${item.name}`}
              className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/55 text-white flex items-center justify-center backdrop-blur-sm"
            >
              <Info className="w-3.5 h-3.5" />
            </button>

            {item.badge && (
              <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-[#A3562A] text-white text-[10px] font-bold shadow-sm">
                {item.badge}
              </span>
            )}
          </div>
        )}

        <div className="p-3.5 sm:p-4 space-y-1.5">
          {!hasImage && item.badge && (
            <span className="inline-block px-2 py-0.5 rounded-md bg-[#A3562A]/10 text-[#A3562A] dark:text-[#D97736] text-[10px] font-bold">
              {item.badge}
            </span>
          )}

          <h3 className="text-sm sm:text-base font-extrabold text-stone-900 dark:text-white leading-snug line-clamp-2">
            {item.name}
          </h3>

          {!hasImage && item.description && (
            <p className="text-xs text-stone-500 dark:text-gray-400 line-clamp-4 leading-relaxed">
              {item.description}
            </p>
          )}
        </div>
      </div>

      <div className="px-3.5 sm:px-4 pb-3 sm:pb-3.5 pt-2 border-t border-stone-100 dark:border-white/5 flex items-center justify-between gap-2">
        <span className="text-xs sm:text-sm font-extrabold text-[#A3562A] dark:text-[#D97736]">
          {hasMultiple ? `Desde $${displayPrice.toFixed(2)}` : `$${displayPrice.toFixed(2)}`}
        </span>

        {badgeText && (
          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-stone-100 dark:bg-white/5 text-stone-600 dark:text-gray-400">
            {badgeText}
          </span>
        )}
      </div>
    </div>
  );
}