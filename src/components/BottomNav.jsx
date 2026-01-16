import { Home, BookOpen, Star } from 'lucide-react';

export default function BottomNav({ activeView, onViewChange }) {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'log', label: 'Log', icon: BookOpen },
    { id: 'favorites', label: 'Favorites', icon: Star }
  ];

  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border shadow-card z-30"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`flex-1 flex flex-col items-center gap-1 py-3 min-h-[56px] transition-colors active:scale-95 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-inset ${
                isActive
                  ? 'text-accent'
                  : 'text-text-muted hover:text-text-secondary active:text-text-secondary'
              }`}
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon size={24} aria-hidden="true" />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
