import { Clock } from 'lucide-react';

export default function Header({ restaurant }) {
  return (
    <header className="bg-[#121518] border-b border-white/10 pt-5 pb-4 px-4">
      <div className="max-w-6xl mx-auto flex items-center gap-4">
        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white flex items-center justify-center shadow-lg shrink-0 overflow-hidden border-2 border-[#A3562A]">
          <svg viewBox="0 0 100 100" className="w-10 h-10 sm:w-12 sm:h-12">
            <path d="M35 28 H58 L66 45 C68 65 62 82 55 85 H38 C31 82 25 65 27 45 Z" fill="#A3562A" />
            <circle cx="66" cy="28" r="11" fill="#A3562A" stroke="#FFFFFF" strokeWidth="4" />
          </svg>
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {restaurant.name}
          </h1>
          <p className="text-xs sm:text-sm text-gray-300">{restaurant.tagline}</p>
          <div className="flex items-center gap-1.5 text-xs text-[#D97736] mt-1 font-medium">
            <Clock className="w-3.5 h-3.5" />
            <span>{restaurant.hours}</span>
          </div>
        </div>
      </div>
    </header>
  );
}