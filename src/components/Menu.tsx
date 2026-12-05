import { useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { MENU_CATEGORIES, MENU_ITEMS, type MenuCategoryId, type MenuItem } from '../data/menuData';
import { DishIllustration } from './DishIllustration';

/**
 * Indian FSSAI standard Veg / Non-Veg square-dot mark.
 * Uses Neem Green for vegetarian and Kokum Pink for non-vegetarian dishes.
 */
function DietaryMark({ isVeg, className = '' }: { isVeg: boolean; className?: string }) {
  return (
    <span
      role="img"
      aria-label={isVeg ? 'Vegetarian' : 'Non-vegetarian'}
      title={isVeg ? 'Vegetarian' : 'Non-vegetarian'}
      className={`inline-flex h-[15px] w-[15px] shrink-0 items-center justify-center rounded-[2px] border ${
        isVeg ? 'border-[#1D382C]' : 'border-[#C4405A]'
      } ${className}`}
    >
      <span
        className={`h-[7px] w-[7px] rounded-full ${
          isVeg ? 'bg-[#1D382C]' : 'bg-[#C4405A]'
        }`}
      />
    </span>
  );
}

function DishCard({ dish }: { dish: MenuItem }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] bg-[#1C1416]/[0.05]">
        {dish.image && !imgFailed ? (
          <img
            src={dish.image}
            alt={dish.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out will-change-transform group-hover:scale-[1.04]"
          />
        ) : (
          <DishIllustration kind={dish.illustration} title={dish.imageAlt} />
        )}
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <h3 className="type-h3 text-[#1C1416]">{dish.name}</h3>
          <DietaryMark isVeg={dish.isVeg} className="mt-1.5" />
        </div>

        <p className="mt-2 flex-1 text-[0.9375rem] leading-[1.6] text-[#1C1416]/74">
          {dish.description}
        </p>

        <div className="mt-4 flex items-baseline justify-between border-t border-[#1C1416]/12 pt-3">
          <span className="text-[0.8125rem] text-[#1C1416]/60">
            {dish.isVeg ? 'Vegetarian' : 'Non-vegetarian'}
          </span>
          <span className="text-[1.0625rem] font-semibold tabular-nums text-[#C4405A]">
            ₹{dish.price}
          </span>
        </div>
      </div>
    </article>
  );
}

export function Menu() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('starters');
  const prefersReduced = useReducedMotion();

  const currentCategoryMeta = MENU_CATEGORIES.find((cat) => cat.id === activeCategory)!;
  const visibleDishes = MENU_ITEMS.filter((item) => item.category === activeCategory);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % MENU_CATEGORIES.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + MENU_CATEGORIES.length) % MENU_CATEGORIES.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = MENU_CATEGORIES.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const target = MENU_CATEGORIES[nextIndex];
      setActiveCategory(target.id);
      const nextBtn = document.getElementById(`menu-tab-${target.id}`);
      nextBtn?.focus();
    }
  };

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="section-pad bg-[#EFEAE0] text-[#1C1416]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        {/* Heading and category note */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="menu-heading" className="type-h2 text-[#1C1416]">
              What we cook
            </h2>
            <p className="type-body mt-3 max-w-[54ch] text-[#1C1416]/75">
              {currentCategoryMeta.note}
            </p>
          </div>
        </div>

        {/* Category tabs with sliding underline */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2 border-b border-[#1C1416]/14"
        >
          {MENU_CATEGORIES.map((category, index) => {
            const isActive = category.id === activeCategory;
            return (
              <button
                key={category.id}
                id={`menu-tab-${category.id}`}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={`menu-panel-${category.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveCategory(category.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`relative min-h-[48px] shrink-0 cursor-pointer whitespace-nowrap pb-3.5 pt-2 text-[1rem] font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-[#C4405A]'
                    : 'text-[#1C1416]/68 hover:text-[#1C1416]'
                }`}
              >
                {category.label}
                {isActive && (
                  <motion.span
                    layoutId="menu-tab-underline"
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-[#C4405A]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Animated responsive dish grid: 1 / 2 / 4 columns */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            id={`menu-panel-${activeCategory}`}
            role="tabpanel"
            aria-labelledby={`menu-tab-${activeCategory}`}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-7"
          >
            {visibleDishes.map((dish) => (
              <DishCard key={dish.id} dish={dish} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Quiet legend & allergy disclosure */}
        <div className="mt-14 flex flex-col gap-4 border-t border-[#1C1416]/14 pt-6 text-[0.875rem] text-[#1C1416]/72 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-6">
            <span className="inline-flex items-center gap-2">
              <DietaryMark isVeg />
              <span>Vegetarian</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <DietaryMark isVeg={false} />
              <span>Non-vegetarian</span>
            </span>
          </div>
          <p className="max-w-[64ch]">
            Allergens: Our masalas and breads use roasted peanuts, sesame, mustard seeds, and
            cultured dairy. Vegetarian and non-vegetarian kitchens are kept strictly separate.
            Prices exclude applicable GST.
          </p>
        </div>
      </div>
    </section>
  );
}
