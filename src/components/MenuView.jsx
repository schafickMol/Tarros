import { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import CategoryNav from './CategoryNav';
import CategoryCard from './CategoryCard';
import DishCard from './DishCard';

export default function MenuView({
  categories,
  initialCategoryId,
  onSelectDish,
  navVisible = true,
}) {
  const [viewMode, setViewMode] = useState(initialCategoryId ? 'category' : 'home');
  const [selectedCategoryId, setSelectedCategoryId] = useState(initialCategoryId || null);
  const [highlightedId, setHighlightedId] = useState(null);

  useEffect(() => {
    if (initialCategoryId) {
      setSelectedCategoryId(initialCategoryId);
      setViewMode('category');
    }
  }, [initialCategoryId]);

  const handleGoHome = () => {
    setViewMode('home');
    setSelectedCategoryId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectAll = () => {
    setViewMode('all');
    setSelectedCategoryId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (categoryId) => {
    if (viewMode === 'all') {
      const element = document.getElementById(categoryId);
      if (element) {
        const yOffset = -80;
        const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });

        setHighlightedId(null);
        setTimeout(() => setHighlightedId(categoryId), 50);
        setTimeout(() => setHighlightedId(null), 1300);
      }
    } else {
      setSelectedCategoryId(categoryId);
      setViewMode('category');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const currentCategory = categories.find((cat) => cat.id === selectedCategoryId);

  return (
    <div>
      <CategoryNav
        categories={categories}
        viewMode={viewMode}
        selectedCategoryId={selectedCategoryId}
        highlightedId={highlightedId}
        onGoHome={handleGoHome}
        onSelectAll={handleSelectAll}
        onSelectCategory={handleSelectCategory}
        navVisible={navVisible}
      />

      <div className="max-w-6xl mx-auto px-4 pt-6 pb-12">
        {viewMode === 'home' && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-6">
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                onSelect={handleSelectCategory}
              />
            ))}
          </div>
        )}

        {viewMode === 'category' && currentCategory && (
          <div>
            <div className="flex items-center justify-between mb-5">
              <button
                onClick={handleGoHome}
                className="flex items-center gap-2 text-sm font-semibold text-stone-700 dark:text-gray-300 hover:text-stone-950 dark:hover:text-white bg-white dark:bg-white/5 border border-stone-200 dark:border-white/10 px-3.5 py-2 rounded-xl transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#A3562A] dark:text-[#D97736]" />
                Volver a categorías
              </button>

              <span className="text-sm sm:text-base font-extrabold text-[#A3562A] dark:text-[#D97736]">
                {currentCategory.name}
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-6">
              {currentCategory.items.map((item) => (
                <DishCard key={item.id} item={item} onSelect={onSelectDish} />
              ))}
            </div>
          </div>
        )}

        {viewMode === 'all' && (
          <div className="space-y-8">
            {categories.map((category) => (
              <div
                key={category.id}
                id={category.id}
                className={`rounded-2xl p-2 -mx-2 border border-transparent transition-all ${
                  highlightedId === category.id ? 'section-highlight bg-[#A3562A]/10' : ''
                }`}
              >
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-6">
                  {category.items.map((item) => (
                    <DishCard key={item.id} item={item} onSelect={onSelectDish} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}