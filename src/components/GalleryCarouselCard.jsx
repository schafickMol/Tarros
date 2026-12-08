import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function GalleryCarouselCard({ branch }) {
  const images = branch.images || [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imgError, setImgError] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const prevSlide = (e) => {
    e.stopPropagation();
    setImgError(false);
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = (e) => {
    e.stopPropagation();
    setImgError(false);
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const currentImage = images[currentIndex];

  return (
    <div className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-stone-200 dark:bg-stone-800 border border-stone-200 dark:border-white/10">
      {!imgError && currentImage ? (
        <img
          src={currentImage}
          alt={`${branch.title} ${currentIndex + 1}`}
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-stone-400 dark:text-stone-600 text-xs font-bold uppercase tracking-wider p-4 text-center">
          {branch.title}
        </div>
      )}

      {/* Degradado oscuro inferior igual al de categorías */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none" />

      {/* Flechas de navegación */}
      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Foto anterior"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center backdrop-blur-xs transition cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Foto siguiente"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center backdrop-blur-xs transition cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </>
      )}

      {/* Logo (o nombre) a la izquierda + indicadores a la derecha */}
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-3">
        <div className="flex items-center">
          {branch.logo && !logoError ? (
            <img
              src={branch.logo}
              alt={branch.title}
              onError={() => setLogoError(true)}
              className="h-9 sm:h-11 max-w-[165px] w-auto object-contain object-left drop-shadow-md"
            />
          ) : (
            <h3 className="text-lg sm:text-xl font-extrabold text-white leading-tight">
              {branch.title}
            </h3>
          )}
        </div>

        {images.length > 1 && (
          <div className="flex items-center gap-1.5 pb-1 shrink-0">
            {images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setImgError(false);
                  setCurrentIndex(idx);
                }}
                aria-label={`Ir a foto ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === currentIndex ? 'w-4 bg-white' : 'w-1.5 bg-white/50'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}