import { Search, Zap } from 'lucide-react';

export default function Header({ searchQuery, onSearchChange, onUrgentClick }) {
  return (
    <header className="sticky top-0 z-40 bg-card shadow-card border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo/Title */}
          <div className="flex-shrink-0">
            <h1 className="text-xl md:text-2xl font-semibold text-primary">
              DBT Skills
            </h1>
            <p className="text-xs text-text-secondary hidden sm:block">Therapy Flow</p>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search 
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted" 
                size={18}
                aria-hidden="true"
              />
              <input
                type="search"
                placeholder="Search skills..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                aria-label="Search DBT skills"
              />
            </div>
          </div>

          {/* Urgent Button */}
          <button
            onClick={onUrgentClick}
            className="flex-shrink-0 flex items-center justify-center gap-2 px-4 py-2 min-h-[44px] min-w-[44px] bg-urgent hover:bg-urgent-banner active:bg-urgent-banner active:scale-95 text-text-ondark rounded-lg font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-urgent focus:ring-offset-2"
            aria-label="Open urgent crisis skills"
          >
            <Zap size={18} fill="currentColor" aria-hidden="true" />
            <span className="hidden sm:inline">Urgent</span>
          </button>
        </div>
      </div>
    </header>
  );
}
