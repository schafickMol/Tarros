import { useState, useEffect } from 'react';
import { ChevronRight } from 'lucide-react';

export default function CategoryCard({ category, onSelect }) {
  const fallbackImage = category.items?.[0]?.image || '';
  const initialImage = category.image || category.coverImage || fallbackImage;

  const [imgSrc, setImgSrc] = useState(initialImage);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setImgSrc(category.image || category.coverImage || fallbackImage);
    setHasError(false);
  }, [category, fallbackImage]);

  const handleImageError = () => {
    if (fallbackImage && imgSrc !== fallbackImage) {
      setImgSrc(fallbackImage);
    } else {
      setHasError(true);
    }
  };

  return (
    <button
      type="button"
      onClick={() => onSelect(category.id)}
      className="group relative h-44 sm:h-52 rounded-2xl overflow-hidden bg-stone-800 border border-stone-200 dark:border-white/10 hover:border-[#A3562A] dark:hover:border-[#D97736] text-left transition-all duration-200 cursor-pointer w-full"
    >
      {!hasError && imgSrc ? (
        <img
          src={imgSrc}
          alt={category.name}
          loading="lazy"
          onError={handleImageError}
          style={{ objectPosition: category.imagePosition || 'center' }}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-stone-700 to-stone-900" />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-2">
        <div>
          <h3 className="text-lg sm:text-xl font-extrabold text-white leading-tight">
            {category.name}
          </h3>
          <p className="text-xs font-medium text-gray-300 mt-0.5">
            {category.items?.length || 0}{' '}
            {category.items?.length === 1 ? 'opción' : 'opciones'}
          </p>
        </div>

        <span className="w-8 h-8 rounded-full bg-white/15 group-hover:bg-[#A3562A] text-white flex items-center justify-center backdrop-blur-xs transition-colors shrink-0">
          <ChevronRight className="w-4 h-4" />
        </span>
      </div>
    </button>
  );
}