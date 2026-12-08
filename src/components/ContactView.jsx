import { QRCodeSVG } from 'qrcode.react';
import {
  MessageCircle,
  MapPin,
  Clock,
  ExternalLink,
  Smartphone,
} from 'lucide-react';
import PedidosYaIcon from './PedidosYaIcon';

export default function ContactView({ contact }) {
  const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    contact.whatsappDefaultMessage
  )}`;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 sm:py-12 space-y-8">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <h1 className="text-2xl sm:text-4xl font-extrabold text-stone-900 dark:text-white">
          Pedidos, Contacto y Ubicaciones
        </h1>
        <p className="text-sm sm:text-base text-stone-600 dark:text-gray-300">
          Ordena a domicilio por PedidosYa, llámanos directo o visítanos en nuestras sucursales.
        </p>
      </div>

      {/* PEDIDOSYA */}
      <div className="bg-white dark:bg-[#1A1E24] border border-stone-200 dark:border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4 text-center sm:text-left flex-col sm:flex-row">
          <div className="w-12 h-12 rounded-xl bg-[#FA0050]/10 text-[#FA0050] flex items-center justify-center shrink-0">
            <PedidosYaIcon className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#FA0050]">
              Servicio a domicilio
            </span>
            <h2 className="text-xl font-extrabold text-stone-900 dark:text-white">
              Ordena en PedidosYa
            </h2>
            <p className="text-sm text-stone-600 dark:text-gray-300 mt-0.5">
              Recibe tus tacos, burritos y tarros directamente en tu ubicación.
            </p>
          </div>
        </div>

        <a
          href={contact.pedidosYaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2.5 bg-[#FA0050] hover:bg-[#D90046] text-white font-extrabold px-6 py-3.5 rounded-xl transition"
        >
          <PedidosYaIcon className="w-5 h-5 rounded-md border border-white/40" />
          <span>Ir a PedidosYa</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      {/* WHATSAPP + TELÉFONOS SIN ICONOS + QR */}
      <div className="bg-white dark:bg-[#1A1E24] border border-stone-200 dark:border-white/10 rounded-2xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-bold">
            <Smartphone className="w-4 h-4" />
            <span>Atención Directa</span>
          </div>

          <h2 className="text-2xl font-extrabold text-stone-900 dark:text-white">
            Escríbenos o llámanos
          </h2>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <a
              href={`tel:+503${contact.cellDisplay.replace(/\D/g, '')}`}
              className="flex items-center justify-center p-3 rounded-xl bg-[#FAF7F2] dark:bg-white/5 border border-stone-200 dark:border-white/10 text-xs sm:text-sm font-bold text-stone-900 dark:text-white hover:border-[#A3562A] transition"
            >
              <span>{contact.cellDisplay}</span>
            </a>

            <a
              href={`tel:+503${contact.landlineDisplay.replace(/\D/g, '')}`}
              className="flex items-center justify-center p-3 rounded-xl bg-[#FAF7F2] dark:bg-white/5 border border-stone-200 dark:border-white/10 text-xs sm:text-sm font-bold text-stone-900 dark:text-white hover:border-[#A3562A] transition"
            >
              <span>{contact.landlineDisplay}</span>
            </a>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-extrabold px-6 py-3.5 rounded-xl transition"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Abrir chat en WhatsApp</span>
          </a>
        </div>

        <div className="flex flex-col items-center justify-center p-6 rounded-xl bg-[#FAF7F2] dark:bg-[#121518] border border-stone-200 dark:border-white/10">
          <div className="bg-white p-3 rounded-xl border border-stone-200">
            <QRCodeSVG
              value={whatsappUrl}
              size={165}
              bgColor="#FFFFFF"
              fgColor="#121518"
              level="M"
            />
          </div>
          <span className="mt-3 text-sm font-bold text-stone-900 dark:text-white">
            Escanea el QR con tu cámara
          </span>
          <span className="text-xs text-stone-500 dark:text-gray-400 mt-0.5 text-center">
            Para abrir WhatsApp desde tu teléfono
          </span>
        </div>
      </div>

      {/* LAS 2 SUCURSALES */}
      <div className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 dark:text-white">
          Nuestras Sucursales
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {contact.locations.map((loc) => (
            <div
              key={loc.id}
              className="h-full bg-white dark:bg-[#1A1E24] border border-stone-200 dark:border-white/10 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-5 h-5 text-[#A3562A] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-base sm:text-lg font-extrabold text-stone-900 dark:text-white leading-snug">
                      {loc.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 dark:text-gray-300 mt-1">
                      {loc.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-stone-500 dark:text-gray-400 pl-7">
                  <Clock className="w-4 h-4 text-stone-400 shrink-0" />
                  <span>{loc.schedule}</span>
                </div>
              </div>

              <a
                href={loc.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#FAF7F2] dark:bg-white/5 hover:bg-stone-200/70 dark:hover:bg-white/10 border border-stone-200 dark:border-white/10 text-stone-900 dark:text-white font-bold text-xs sm:text-sm transition"
              >
                <span>Cómo llegar en Google Maps</span>
                <ExternalLink className="w-4 h-4 text-[#A3562A]" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}