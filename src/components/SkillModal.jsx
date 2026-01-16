import { X, Lightbulb, CheckCircle } from 'lucide-react';
import { useEffect } from 'react';

export default function SkillModal({ skill, onClose, onLogSkill }) {
  // Close modal on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  if (!skill) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleLogClick = () => {
    onLogSkill(skill);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black bg-opacity-50 p-0 sm:p-4"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div
        className="bg-card rounded-t-2xl sm:rounded-2xl shadow-modal w-full max-w-2xl max-h-[90vh] overflow-y-auto overscroll-contain"
        onClick={(e) => e.stopPropagation()}
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {/* Header */}
        <div className="sticky top-0 bg-card border-b border-border px-6 py-4 flex items-start justify-between gap-4 rounded-t-2xl">
          <div className="flex-1">
            <h2 id="modal-title" className="text-2xl font-semibold text-text-primary mb-1">
              {skill.name}
            </h2>
            <span
              className="inline-block px-3 py-1 text-sm font-medium rounded-full"
              style={{
                backgroundColor: `${skill.categoryColor}15`,
                color: skill.categoryColor
              }}
            >
              {skill.category}
            </span>
          </div>
          <button
            onClick={onClose}
            className="flex-shrink-0 p-2 rounded-lg hover:bg-primary-light transition-colors focus:outline-none focus:ring-2 focus:ring-accent"
            aria-label="Close modal"
          >
            <X size={24} aria-hidden="true" />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-6 space-y-6">
          {/* Full Description */}
          <div>
            <p className="text-base text-text-primary leading-relaxed">
              {skill.fullDescription}
            </p>
          </div>

          {/* How To Section */}
          <div>
            <h3 className="text-lg font-semibold text-text-primary mb-3">
              How To:
            </h3>
            <ol className="space-y-2">
              {skill.howTo.map((step, index) => (
                <li key={index} className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent text-text-ondark flex items-center justify-center text-sm font-semibold">
                    {index + 1}
                  </span>
                  <span className="text-text-secondary flex-1 pt-0.5">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Examples Section */}
          {skill.examples && skill.examples.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-3">
                Examples:
              </h3>
              <ul className="space-y-2">
                {skill.examples.map((example, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="text-accent flex-shrink-0 mt-1">•</span>
                    <span className="text-text-secondary flex-1">
                      {example}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tips Section */}
          {skill.tips && (
            <div className="bg-accent-light rounded-xl p-4 border border-accent border-opacity-20">
              <div className="flex gap-3">
                <Lightbulb size={20} className="text-accent flex-shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-text-primary mb-1">
                    Tip:
                  </h3>
                  <p className="text-sm text-text-secondary">
                    {skill.tips}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Log Button */}
          <div className="pt-2">
            <button
              onClick={handleLogClick}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-success hover:bg-success/90 text-white rounded-lg font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-success focus:ring-offset-2"
              aria-label={`Log that you used ${skill.name}`}
            >
              <CheckCircle size={20} aria-hidden="true" />
              I Used This Skill
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
