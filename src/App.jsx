import { useState, useEffect } from 'react';
import menuData from './data/menu.json';
import Navbar from './components/Navbar';
import HomeView from './components/HomeView';
import MenuView from './components/MenuView';
import ContactView from './components/ContactView';
import DishModal from './components/DishModal';
import Footer from './components/Footer';

const getInitialPage = () => {
  const params = new URLSearchParams(window.location.search);
  const vista = params.get('vista');
  if (vista === 'menu' || vista === 'contacto' || vista === 'inicio') {
    return vista;
  }
  return 'inicio';
};

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activePage, setActivePage] = useState(getInitialPage);
  const [menuTargetCategory, setMenuTargetCategory] = useState(null);
  const [selectedDish, setSelectedDish] = useState(null);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const handleNavigate = (page, categoryId = null) => {
    setMenuTargetCategory(categoryId);
    setActivePage(page);

    const url = new URL(window.location);
    if (page === 'inicio') {
      url.searchParams.delete('vista');
    } else {
      url.searchParams.set('vista', page);
    }
    window.history.replaceState({}, '', url);

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#FAF7F2] dark:bg-[#121518] text-stone-900 dark:text-gray-100 transition-colors duration-200">
      <div>
        <Navbar
          restaurant={menuData.restaurant}
          activePage={activePage}
          onNavigate={handleNavigate}
          darkMode={darkMode}
          onToggleTheme={() => setDarkMode((prev) => !prev)}
        />

        <main>
          <div className={activePage === 'inicio' ? 'block' : 'hidden'}>
            <HomeView
              data={menuData}
              onNavigate={handleNavigate}
              onSelectDish={(dish) => setSelectedDish(dish)}
            />
          </div>

          <div className={activePage === 'menu' ? 'block' : 'hidden'}>
            <MenuView
              categories={menuData.categories}
              initialCategoryId={menuTargetCategory}
              onSelectDish={(dish) => setSelectedDish(dish)}
            />
          </div>

          <div className={activePage === 'contacto' ? 'block' : 'hidden'}>
            <ContactView contact={menuData.contact} />
          </div>
        </main>
      </div>

      <DishModal
        item={selectedDish}
        onClose={() => setSelectedDish(null)}
      />

      <Footer
        restaurant={menuData.restaurant}
        contact={menuData.contact}
        onNavigate={handleNavigate}
      />
    </div>
  );
}