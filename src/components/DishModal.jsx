import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

export default function DishModal({ item, onClose }) {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [selectedGroupIdx, setSelectedGroupIdx] = useState(0);
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setSelectedVariantIdx(0);
    setSelectedGroupIdx(0);
    setSelectedSizeIdx(0);
    setImgError(false);
  }, [item]);

  if (!item) return null;

  const hasGroups = Array.isArray(item.variantGroups) && item.variantGroups.length > 0;
  const hasVariants = !hasGroups && Array.isArray(item.variants) && item.variants.length > 0;

  let activeImage = item.image;
  let activePrice = item.price;
  let activeDescription = item.description;

  if (hasGroups) {
    const currentGroup = item.variantGroups[selectedGroupIdx] || item.variantGroups[0];
    const currentSize =
      currentGroup.sizes?.[selectedSizeIdx] || currentGroup.sizes?.[0];

    activeImage = currentGroup.image || item.image;
    activeDescription = currentGroup.description || item.description;
    activePrice = currentSize ? currentSize.price : item.price;
  } else if (hasVariants) {
    const currentVariant = item.variants[selectedVariantIdx] || item.variants[0];
    activeImage = currentVariant.image || item.image;
    activeDescription = currentVariant.description || item.description;
    activePrice = currentVariant.price ?? item.price;
  }

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-[#1A1E24] border border-stone-200 dark:border-white/10 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
      >
        {/* Imagen superior dinámica (solo se muestra si el platillo tiene foto) */}
        {!imgError && activeImage ? (
          <div className="relative h-64 sm:h-72 bg-stone-200 dark:bg-stone-800 shrink-0">
            <img
              key={activeImage}
              src={activeImage}
              alt={item.name}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-opacity duration-300"
            />

            <button
              onClick={onClose}
              aria-label="Cerrar"
              className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        ) : (
          <div className="flex justify-end px-5 pt-4 shrink-0">
            <button
              onClick={onClose}
              aria-label="Cerrar"
              className="w-8 h-8 rounded-full bg-stone-100 dark:bg-white/10 hover:bg-stone-200 dark:hover:bg-white/20 text-stone-700 dark:text-white flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Contenido y selectores */}
        <div className="p-5 sm:p-6 space-y-4 overflow-y-auto">
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 dark:text-white leading-tight">
              {item.name}
            </h2>
            <span className="text-xl sm:text-2xl font-extrabold text-[#A3562A] dark:text-[#D97736] shrink-0">
              ${activePrice.toFixed(2)}
            </span>
          </div>

          {/* SELECTOR DOBLE (Ej. Taquiza: Clásica/Completa + 15/20/30 tacos) */}
          {hasGroups && (
            <div className="space-y-3 pt-1">
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-gray-400 mb-1.5">
                  Elige el tipo:
                </span>
                <div className="flex flex-wrap gap-2">
                  {item.variantGroups.map((group, idx) => {
                    const isSelected = idx === selectedGroupIdx;
                    return (
                      <button
                        key={group.name}
                        type="button"
                        onClick={() => {
                          setSelectedGroupIdx(idx);
                          setImgError(false);
                        }}
                        className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer border ${
                          isSelected
                            ? 'bg-[#A3562A] text-white border-[#A3562A]'
                            : 'bg-[#FAF7F2] dark:bg-white/5 text-stone-700 dark:text-gray-200 border-stone-200 dark:border-white/10 hover:border-[#A3562A]'
                        }`}
                      >
                        {group.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-gray-400 mb-1.5">
                  Cantidad:
                </span>
                <div className="flex flex-wrap gap-2">
                  {(item.variantGroups[selectedGroupIdx]?.sizes || []).map((size, idx) => {
                    const isSelected = idx === selectedSizeIdx;
                    return (
                      <button
                        key={size.label}
                        type="button"
                        onClick={() => setSelectedSizeIdx(idx)}
                        className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer border ${
                          isSelected
                            ? 'bg-stone-900 dark:bg-white text-white dark:text-stone-900 border-stone-900 dark:border-white'
                            : 'bg-[#FAF7F2] dark:bg-white/5 text-stone-700 dark:text-gray-200 border-stone-200 dark:border-white/10 hover:border-stone-400'
                        }`}
                      >
                        {size.label} · ${size.price.toFixed(2)}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* SELECTOR SIMPLE DE VARIANTES (Ej. Tacos por carne, Burrito Tradicional/Grande, Tamaños) */}
          {hasVariants && (
            <div className="pt-1">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-gray-400 mb-1.5">
                Selecciona una opción:
              </span>
              <div className="flex flex-wrap gap-2">
                {item.variants.map((variant, idx) => {
                  const isSelected = idx === selectedVariantIdx;
                  return (
                    <button
                      key={variant.name}
                      type="button"
                      onClick={() => {
                        setSelectedVariantIdx(idx);
                        setImgError(false);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer border ${
                        isSelected
                          ? 'bg-[#A3562A] text-white border-[#A3562A]'
                          : 'bg-[#FAF7F2] dark:bg-white/5 text-stone-700 dark:text-gray-200 border-stone-200 dark:border-white/10 hover:border-[#A3562A]'
                      }`}
                    >
                      {variant.name}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="pt-3 border-t border-stone-200 dark:border-white/10">
            <p className="text-xs sm:text-sm text-stone-600 dark:text-gray-300 leading-relaxed">
              {activeDescription}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}