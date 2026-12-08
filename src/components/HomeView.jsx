import { useState, useEffect, useMemo, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  UtensilsCrossed,
  Flame,
  ArrowRight,
  Clock,
  Star,
} from 'lucide-react';
import DishCard from './DishCard';
import PedidosYaIcon from './PedidosYaIcon';
import GalleryCarouselCard from './GalleryCarouselCard';
import GoogleIcon from './GoogleIcon';

export default function HomeView({ data, onNavigate, onSelectDish, onGoToPromos }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const pauseTimeoutRef = useRef(null);

  const [currentEventSlide, setCurrentEventSlide] = useState(0);
  const eventPhotos = data.eventPhotos || [];

  const activeSlides = useMemo(() => {
    const today = new Date().getDay();
    const allSlides = data.heroSlides || [];

    const todayPromo = allSlides.filter((s) => s.dayOfWeek === today);
    const generalSlides = allSlides.filter((s) => s.dayOfWeek === undefined);

    return [...todayPromo, ...generalSlides];
  }, [data.heroSlides]);

  useEffect(() => {
    if (activeSlides.length <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % activeSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [activeSlides.length, isPaused]);

  useEffect(() => {
    if (eventPhotos.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentEventSlide((prev) => (prev + 1) % eventPhotos.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [eventPhotos.length]);

  const handleManualInteraction = (newIndex) => {
    setCurrentSlide(newIndex);
    setIsPaused(true);

    if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current);
    pauseTimeoutRef.current = setTimeout(() => {
      setIsPaused(false);
    }, 15000);
  };

  const prevSlide = () => {
    const nextIdx = (currentSlide - 1 + activeSlides.length) % activeSlides.length;
    handleManualInteraction(nextIdx);
  };

  const nextSlide = () => {
    const nextIdx = (currentSlide + 1) % activeSlides.length;
    handleManualInteraction(nextIdx);
  };

  const prevEventSlide = () => {
    setCurrentEventSlide((prev) => (prev - 1 + eventPhotos.length) % eventPhotos.length);
  };

  const nextEventSlide = () => {
    setCurrentEventSlide((prev) => (prev + 1) % eventPhotos.length);
  };

  const featuredDishes = [
    data.categories.find((c) => c.id === 'tacos')?.items[0],
    data.categories.find((c) => c.id === 'burritos')?.items[0],
    data.categories.find((c) => c.id === 'bebidas')?.items[1],
  ].filter(Boolean);

  const validBranches = (data.gallery || []).filter(
    (b) => Array.isArray(b.images) && b.images.length > 0
  );

  return (
    <div className="space-y-12 sm:space-y-16 pb-14">
      {/* 1. BARRA DIVIDIDA */}
      <div className="border-b border-stone-200 dark:border-white/10 bg-white dark:bg-[#16191D]">
        <div className="max-w-6xl mx-auto grid grid-cols-2">
          <button
            onClick={() => onNavigate('menu')}
            className="flex items-center justify-center gap-2 py-3.5 px-4 bg-[#A3562A] hover:bg-[#8C461F] text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider transition cursor-pointer"
          >
            <UtensilsCrossed className="w-4 h-4 shrink-0" />
            <span>Ver Menú en Local</span>
          </button>

          <a
            href={data.contact.pedidosYaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-3.5 px-4 bg-stone-900 dark:bg-[#1F2329] hover:bg-stone-800 text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider transition"
          >
            <PedidosYaIcon className="w-4 h-4 text-[#FA0050] shrink-0" />
            <span>Pedir en PedidosYa</span>
          </a>
        </div>
      </div>

      {/* 2. LO MÁS DESTACADO */}
      {activeSlides.length > 0 && (
        <section className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 dark:text-white tracking-tight">
              Lo Más Destacado
            </h2>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 dark:text-gray-400">
              <Clock className="w-3.5 h-3.5 text-[#A3562A]" />
              {data.restaurant.hours}
            </span>
          </div>

          <div className="relative rounded-2xl overflow-hidden border border-stone-200 dark:border-white/10 bg-stone-900 h-72 sm:h-[400px]">
            {activeSlides.map((slide, idx) => {
              const isCurrent = idx === currentSlide;
              return (
                <div
                  key={slide.id}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${isCurrent ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                    }`}
                >
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent" />

                  <div className="absolute inset-0 p-6 sm:p-12 flex flex-col justify-center max-w-xl">
                    <span className="inline-block w-fit bg-[#A3562A] text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-md mb-3">
                      {slide.tag}
                    </span>
                    <h1 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                      {slide.title}
                    </h1>
                    <p className="text-xs sm:text-base text-gray-200 mt-2.5 leading-relaxed">
                      {slide.subtitle}
                    </p>

                    <div className="mt-5">
                      <button
                        onClick={() => {
                          const target =
                            slide.targetCategory ||
                            (slide.action === 'promociones' ? 'burritos' : null);
                          onNavigate('menu', target);
                        }}
                        className="inline-flex items-center gap-2 bg-white hover:bg-stone-100 text-stone-900 font-extrabold text-xs sm:text-sm px-5 py-3 rounded-xl transition cursor-pointer"
                      >
                        <span>Explorar ahora</span>
                        <ArrowRight className="w-4 h-4 text-[#A3562A]" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}

            {activeSlides.length > 1 && (
              <>
                <button
                  onClick={prevSlide}
                  aria-label="Anterior"
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center transition cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextSlide}
                  aria-label="Siguiente"
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center transition cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
                  {activeSlides.map((s, idx) => (
                    <button
                      key={s.id}
                      onClick={() => handleManualInteraction(idx)}
                      aria-label={`Ir a diapositiva ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${idx === currentSlide ? 'w-7 bg-[#D97736]' : 'w-2 bg-white/50'
                        }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      )}

      {/* 3. RESEÑAS DE GOOGLE */}
      {data.reviews && data.reviews.length > 0 && (
        <section className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#A3562A] dark:text-[#D97736]">
                Opiniones verificadas
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 dark:text-white mt-0.5">
                Lo que dicen nuestros clientes
              </h2>
            </div>

            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-stone-700 dark:text-gray-300">
              <GoogleIcon className="w-4 h-4" />
              <div className="flex items-center text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span>5.0 en Google</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {data.reviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-white dark:bg-[#1A1E24] border border-stone-200 dark:border-white/10 rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>

                    <GoogleIcon className="w-4 h-4" />

                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#FAF7F2] dark:bg-white/5 border border-stone-200 dark:border-white/10 text-stone-600 dark:text-gray-300">
                      {rev.branch}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-stone-600 dark:text-gray-300 leading-relaxed">
                    "{rev.comment}"
                  </p>
                </div>

                <div className="pt-2 border-t border-stone-100 dark:border-white/5 flex items-center justify-between">
                  <span className="text-xs font-extrabold text-stone-900 dark:text-white">
                    {rev.author}
                  </span>
                  <span className="text-[11px] font-semibold text-stone-400">
                    Reseña de Google
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4. LOS MÁS PEDIDOS */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="flex items-end justify-between mb-5">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#A3562A] dark:text-[#D97736]">
              <Flame className="w-4 h-4" />
              Favoritos de la casa
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 dark:text-white mt-0.5">
              Los Más Pedidos
            </h2>
          </div>

          <button
            onClick={() => onNavigate('menu')}
            className="text-xs sm:text-sm font-bold text-[#A3562A] dark:text-[#D97736] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>Ver menú completo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-6">
          {featuredDishes.map((dish) => (
            <DishCard key={dish.id} item={dish} onSelect={onSelectDish} />
          ))}
        </div>
      </section>

      {/* 5. NUESTRAS SUCURSALES */}
      {validBranches.length > 0 && (
        <section className="max-w-6xl mx-auto px-4">
          <div className="mb-5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 dark:text-white">
              Nuestras Sucursales
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {validBranches.map((branch) => (
              <GalleryCarouselCard key={branch.id} branch={branch} />
            ))}
          </div>
        </section>
      )}

      {/* 6. EVENTOS (TAMAÑO COMPACTO SIN RECORTAR FLYER) */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="rounded-2xl overflow-hidden bg-white dark:bg-[#1A1E24] border border-stone-200 dark:border-white/10 grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-4 relative h-64 sm:h-72 md:h-auto md:min-h-[270px] bg-stone-900 overflow-hidden">
            {eventPhotos.map((photo, idx) => {
              const isCurrent = idx === currentEventSlide;
              return (
                <div
                  key={photo.id}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${isCurrent ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                    }`}
                >
                  {/* Fondo difuminado para rellenar laterales sin bandas vacías */}
                  <img
                    src={photo.image}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover scale-110 blur-md opacity-55"
                  />
                  {/* Arte completo sin recortar */}
                  <img
                    src={photo.image}
                    alt="Eventos Tarros"
                    className="relative w-full h-full object-contain"
                  />
                </div>
              );
            })}

            {eventPhotos.length > 1 && (
              <>
                <button
                  onClick={prevEventSlide}
                  aria-label="Foto anterior"
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center transition cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={nextEventSlide}
                  aria-label="Foto siguiente"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center transition cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>

                <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5">
                  {eventPhotos.map((p, idx) => (
                    <button
                      key={p.id}
                      onClick={() => setCurrentEventSlide(idx)}
                      aria-label={`Ver foto ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${idx === currentEventSlide ? 'w-5 bg-white' : 'w-1.5 bg-white/55'
                        }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="md:col-span-8 p-5 sm:p-7 flex flex-col justify-center space-y-3">
            <span className="inline-block w-fit px-2.5 py-0.5 rounded-md bg-[#A3562A]/10 text-[#A3562A] dark:text-[#D97736] text-[11px] font-bold uppercase tracking-wider">
              Eventos
            </span>

            <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 dark:text-white leading-tight">
              Lleva el sabor de Tarros a tu próximo evento
            </h2>

            <p className="text-xs sm:text-sm text-stone-600 dark:text-gray-300 leading-relaxed">
              Preparamos taquizas al momento, antojitos y nuestros tarros escarchados para cumpleaños, reuniones familiares y eventos corporativos en San Miguel.
            </p>

            <div className="flex flex-wrap gap-1.5 text-[11px] font-semibold text-stone-700 dark:text-gray-300">
              <span className="px-2.5 py-1 rounded-lg bg-[#FAF7F2] dark:bg-white/5 border border-stone-200 dark:border-white/10">
                ✓ Cumpleaños y fiestas
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-[#FAF7F2] dark:bg-white/5 border border-stone-200 dark:border-white/10">
                ✓ Eventos corporativos
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-[#FAF7F2] dark:bg-white/5 border border-stone-200 dark:border-white/10">
                ✓ Preparación en vivo
              </span>
            </div>

            <div className="pt-1 flex flex-col sm:flex-row gap-2.5">
              <a
                href={`https://wa.me/${data.contact.whatsappNumber}?text=${encodeURIComponent(
                  'Hola Tarros, me gustaría cotizar sus servicios de comida para un evento.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#A3562A] hover:bg-[#8C461F] text-white font-extrabold text-xs px-5 py-2.5 rounded-xl transition"
              >
                <span>Cotizar por WhatsApp</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <a
                href={`tel:+503${data.contact.cellDisplay.replace(/\D/g, '')}`}
                className="inline-flex items-center justify-center bg-[#FAF7F2] dark:bg-white/5 hover:bg-stone-200/70 dark:hover:bg-white/10 border border-stone-200 dark:border-white/10 text-stone-900 dark:text-white font-bold text-xs px-4 py-2.5 rounded-xl transition"
              >
                <span>Llamar al {data.contact.cellDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}