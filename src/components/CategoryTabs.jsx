import { Brain, Shield, Heart, Users, Compass } from 'lucide-react';

const iconMap = {
  Brain,
  Shield,
  Heart,
  Users,
  Compass
};

export default function CategoryTabs({ categories, activeCategory, onCategoryChange }) {
  const getIcon = (iconName) => {
    const IconComponent = iconMap[iconName];
    return IconComponent ? <IconComponent size={18} aria-hidden="true" /> : null;
  };

  return (
    <div className="bg-card border-b border-border sticky top-[73px] md:top-[81px] z-30">
      <div className="max-w-7xl mx-auto px-4">
        <div
          className="flex gap-2 overflow-x-auto hide-scrollbar py-3 -mx-4 px-4"
          style={{ WebkitOverflowScrolling: 'touch', scrollSnapType: 'x mandatory' }}
        >
          {/* All Skills Tab */}
          <button
            onClick={() => onCategoryChange('all')}
            className={`flex-shrink-0 px-4 py-2 rounded-lg font-medium transition-all focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 ${
              activeCategory === 'all'
                ? 'bg-primary text-text-ondark shadow-card'
                : 'bg-primary-light text-text-primary hover:bg-border'
            }`}
            aria-pressed={activeCategory === 'all'}
            aria-label="Show all skills"
          >
            All Skills
          </button>

          {/* Category Tabs */}
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 ${
                activeCategory === category.id
                  ? 'text-text-ondark shadow-card'
                  : 'bg-primary-light text-text-primary hover:bg-border'
              }`}
              style={{
                backgroundColor: activeCategory === category.id ? category.color : undefined
              }}
              aria-pressed={activeCategory === category.id}
              aria-label={`Filter by ${category.name}`}
            >
              {getIcon(category.icon)}
              <span className="whitespace-nowrap">{category.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
