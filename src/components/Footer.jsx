import { useState } from 'react';
import { MapPin, Phone, Smartphone } from 'lucide-react';

function PaymentBadge({ name, imgSrc, imgClass = 'h-6', children }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div title={name} className="flex items-center justify-center">
      {!imgError && imgSrc ? (
        <img
          src={imgSrc}
          alt={name}
          onError={() => setImgError(true)}
          className={`${imgClass} w-auto object-contain`}
        />
      ) : (
        children
      )}
    </div>
  );
}

export default function Footer({ restaurant, contact, onNavigate }) {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="bg-[#EBE6DF] dark:bg-[#0E1013] border-t border-stone-300 dark:border-white/10 text-stone-900 dark:text-gray-200 py-10 px-4 transition-colors">
      <div className="max-w-5xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8">
        {/* BLOQUE 1: LOGO + REDES SOCIALES CENTRADAS */}
        <div className="flex flex-col items-center gap-4 shrink-0">
          {!logoError && restaurant.logoWordmark ? (
            <img
              src={restaurant.logoWordmark}
              alt={restaurant.name}
              onError={() => setLogoError(true)}
              className="h-12 w-auto object-contain"
            />
          ) : (
            <span className="text-3xl font-black tracking-wider text-[#A3562A] uppercase">
              {restaurant.name}
            </span>
          )}

          <div className="flex items-center justify-center gap-4">
            <a
              href={contact.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-10 h-10 rounded-full bg-stone-800 dark:bg-white/10 hover:bg-[#A3562A] text-white flex items-center justify-center transition"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
            </a>

            <a
              href={contact.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 rounded-full bg-stone-800 dark:bg-white/10 hover:bg-[#A3562A] text-white flex items-center justify-center transition"
            >
              <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>

            <a
              href={contact.socials.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="w-10 h-10 rounded-full bg-stone-800 dark:bg-white/10 hover:bg-[#A3562A] text-white flex items-center justify-center transition"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
              </svg>
            </a>
          </div>
        </div>

        {/* BLOQUE 2: MÉTODOS DE PAGO */}
        <div className="flex flex-col items-center gap-3 shrink-0">
          <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-gray-400 text-center">
            Métodos de pago
          </span>
          <div className="grid grid-cols-2 gap-x-5 gap-y-2.5 items-center justify-items-center">
            <PaymentBadge name="Visa" imgSrc="/images/pagos/Visa.webp" imgClass="h-7 sm:h-8">
              <span className="text-base font-black tracking-wider text-[#1A1F71] dark:text-blue-300">
                VISA
              </span>
            </PaymentBadge>

            <PaymentBadge name="MasterCard" imgSrc="/images/pagos/MasterCard.webp" imgClass="h-8 sm:h-9">
              <div className="flex items-center gap-1 text-xs font-extrabold text-stone-800 dark:text-gray-200">
                <span className="w-4 h-4 rounded-full bg-[#EB001B] inline-block" />
                <span className="w-4 h-4 rounded-full bg-[#F79E1B] -ml-2 inline-block opacity-90" />
                <span>MC</span>
              </div>
            </PaymentBadge>

            <PaymentBadge name="Apple Pay" imgSrc="/images/pagos/Apple.webp" imgClass="h-5 sm:h-6">
              <span className="text-xs font-bold text-stone-800 dark:text-gray-200">
                Apple Pay
              </span>
            </PaymentBadge>

            <PaymentBadge name="Google Pay" imgSrc="/images/pagos/Google.webp" imgClass="h-5 sm:h-6">
              <span className="text-xs font-bold text-stone-800 dark:text-gray-200">
                G Pay
              </span>
            </PaymentBadge>
          </div>
        </div>

        {/* BLOQUE 3: NAVEGACIÓN */}
        <nav className="flex flex-col items-center lg:items-start gap-2.5 py-3 lg:py-0 border-y lg:border-y-0 border-stone-300/80 dark:border-white/10 w-full lg:w-auto shrink-0 text-sm sm:text-base font-semibold text-stone-700 dark:text-gray-300">
          <button
            onClick={() => onNavigate('inicio')}
            className="hover:text-stone-950 dark:hover:text-white transition cursor-pointer"
          >
            Inicio
          </button>
          <button
            onClick={() => onNavigate('menu')}
            className="hover:text-stone-950 dark:hover:text-white transition cursor-pointer"
          >
            Menú
          </button>
          <button
            onClick={() => onNavigate('contacto')}
            className="hover:text-stone-950 dark:hover:text-white transition cursor-pointer"
          >
            Contacto
          </button>
          <a
            href={contact.pedidosYaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-stone-950 dark:hover:text-white transition"
          >
            Ordenar
          </a>
        </nav>

        {/* BLOQUE 4: 4 CARDS (2 UBICACIONES + 2 TELÉFONOS) */}
        <div className="w-full max-w-sm lg:w-80 space-y-2.5 shrink-0">
          <div className="grid grid-cols-2 gap-2.5">
            {contact.locations.map((loc) => (
              <a
                key={loc.id}
                href={loc.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-3 rounded-xl bg-white dark:bg-[#1A1E24] border border-stone-300/80 dark:border-white/10 hover:border-[#A3562A] transition flex flex-col justify-between gap-1.5"
              >
                <div className="flex items-center gap-1.5 text-[#A3562A] font-extrabold text-xs">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">
                    {loc.id === 'principal' ? 'Garden Mall' : 'Tarros Express'}
                  </span>
                </div>
                <p className="text-[11px] text-stone-600 dark:text-gray-400 line-clamp-2 leading-snug">
                  {loc.address}
                </p>
              </a>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={`tel:+503${contact.cellDisplay.replace(/\D/g, '')}`}
              className="px-3 py-2.5 rounded-xl bg-white dark:bg-[#1A1E24] border border-stone-300/80 dark:border-white/10 hover:border-[#A3562A] transition flex items-center justify-center gap-2 text-xs font-extrabold text-stone-800 dark:text-gray-200"
            >
              <Smartphone className="w-3.5 h-3.5 text-[#A3562A] shrink-0" />
              <span>{contact.cellDisplay}</span>
            </a>

            <a
              href={`tel:+503${contact.landlineDisplay.replace(/\D/g, '')}`}
              className="px-3 py-2.5 rounded-xl bg-white dark:bg-[#1A1E24] border border-stone-300/80 dark:border-white/10 hover:border-[#A3562A] transition flex items-center justify-center gap-2 text-xs font-extrabold text-stone-800 dark:text-gray-200"
            >
              <Phone className="w-3.5 h-3.5 text-[#A3562A] shrink-0" />
              <span>{contact.landlineDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}