import { Star } from 'lucide-react';

export default function SkillCard({ skill, onSkillClick, isFavorite, onToggleFavorite }) {
  const handleCardClick = () => {
    onSkillClick(skill);
  };

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    onToggleFavorite(skill.id);
  };

  return (
    <div
      onClick={handleCardClick}
      className="bg-card rounded-xl border border-border shadow-card hover:shadow-card-hover active:shadow-card active:scale-[0.98] transition-all cursor-pointer p-4 focus-within:ring-2 focus-within:ring-accent select-none"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCardClick();
        }
      }}
      aria-label={`View details for ${skill.name}`}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="text-lg font-semibold text-text-primary flex-1">
          {skill.name}
        </h3>
        <button
          onClick={handleFavoriteClick}
          className="flex-shrink-0 p-1 rounded-full hover:bg-primary-light transition-colors focus:outline-none focus:ring-2 focus:ring-accent"
          aria-label={isFavorite ? `Remove ${skill.name} from favorites` : `Add ${skill.name} to favorites`}
          aria-pressed={isFavorite}
        >
          <Star
            size={20}
            className={isFavorite ? 'fill-warning text-warning' : 'text-text-muted'}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="mb-3">
        <span
          className="inline-block px-2 py-1 text-xs font-medium rounded-full"
          style={{
            backgroundColor: `${skill.categoryColor}15`,
            color: skill.categoryColor
          }}
        >
          {skill.category}
        </span>
      </div>

      <p className="text-sm text-text-secondary line-clamp-2">
        {skill.shortDescription}
      </p>
    </div>
  );
}
