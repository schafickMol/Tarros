import { Grid2x2, List } from 'lucide-react';

export default function CategoryNav({
  categories,
  viewMode,
  selectedCategoryId,
  highlightedId,
  onGoHome,
  onSelectAll,
  onSelectCategory,
}) {
  return (
    <nav className="sticky top-16 sm:top-20 z-30 bg-[#FAF7F2]/95 dark:bg-[#121518]/95 backdrop-blur-md border-b border-stone-200 dark:border-white/10 py-3 px-4 transition-colors">
      <div className="max-w-6xl mx-auto flex items-center gap-2 overflow-x-auto md:overflow-visible md:flex-wrap no-scrollbar">
        <button
          onClick={onGoHome}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer border ${
            viewMode === 'home'
              ? 'bg-stone-900 text-white border-stone-900 dark:bg-white dark:text-[#121518] dark:border-white'
              : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-100 dark:bg-white/5 dark:text-gray-200 dark:border-white/15 dark:hover:bg-white/10'
          }`}
        >
          <Grid2x2 className="w-3.5 h-3.5" />
          Categorías
        </button>

        <button
          onClick={onSelectAll}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer border ${
            viewMode === 'all'
              ? 'bg-stone-900 text-white border-stone-900 dark:bg-white dark:text-[#121518] dark:border-white'
              : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-100 dark:bg-white/5 dark:text-gray-200 dark:border-white/15 dark:hover:bg-white/10'
          }`}
        >
          <List className="w-3.5 h-3.5" />
          Ver todo
        </button>

        <div className="h-5 w-[1px] bg-stone-300 dark:bg-white/15 shrink-0 mx-0.5" />

        {categories.map((cat) => {
          const isActive =
            (viewMode === 'category' && selectedCategoryId === cat.id) ||
            (viewMode === 'all' && highlightedId === cat.id);

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`px-3.5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#A3562A] text-white'
                  : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-100 dark:bg-white/5 dark:border-transparent dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-white'
              }`}
            >
              {cat.name}
            </button>
          );
        })}
      </div>
    </nav>
  );
}