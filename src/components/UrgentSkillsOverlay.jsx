import { X, Zap } from 'lucide-react';
import { useEffect } from 'react';

export default function UrgentSkillsOverlay({ isOpen, onClose }) {
  // Close overlay on Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    // Prevent body scroll when overlay is open
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 p-4"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="urgent-title"
      style={{
        paddingTop: 'max(1rem, env(safe-area-inset-top))',
        paddingBottom: 'max(1rem, env(safe-area-inset-bottom))',
      }}
    >
      <div
        className="bg-card rounded-2xl shadow-modal w-full max-w-2xl max-h-[90vh] overflow-y-auto overscroll-contain"
        onClick={(e) => e.stopPropagation()}
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {/* Header */}
        <div className="bg-urgent-banner text-text-ondark px-6 py-4 flex items-center justify-between gap-4 rounded-t-2xl">
          <div className="flex items-center gap-3">
            <Zap size={24} fill="currentColor" aria-hidden="true" />
            <h2 id="urgent-title" className="text-2xl font-semibold">
              Urgent Skills
            </h2>
          </div>
          <button
            onClick={onClose}
            className="flex-shrink-0 p-2 rounded-lg hover:bg-white hover:bg-opacity-10 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
            aria-label="Close urgent skills overlay"
          >
            <X size={24} aria-hidden="true" />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-6 space-y-8">
          {/* STOP Skill */}
          <div>
            <h3 className="text-xl font-semibold text-text-primary mb-3 pb-2 border-b-2 border-divider">
              STOP RIGHT NOW
            </h3>
            <ol className="space-y-3">
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-urgent text-text-ondark flex items-center justify-center text-sm font-bold">
                  1
                </span>
                <div className="flex-1 pt-1">
                  <strong className="text-text-primary">STOP</strong>
                  <span className="text-text-secondary"> - Don't react. Freeze. Don't move.</span>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-urgent text-text-ondark flex items-center justify-center text-sm font-bold">
                  2
                </span>
                <div className="flex-1 pt-1">
                  <strong className="text-text-primary">TAKE A STEP BACK</strong>
                  <span className="text-text-secondary"> - Remove yourself from the situation</span>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-urgent text-text-ondark flex items-center justify-center text-sm font-bold">
                  3
                </span>
                <div className="flex-1 pt-1">
                  <strong className="text-text-primary">OBSERVE</strong>
                  <span className="text-text-secondary"> - Notice what's happening inside and outside of you</span>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-urgent text-text-ondark flex items-center justify-center text-sm font-bold">
                  4
                </span>
                <div className="flex-1 pt-1">
                  <strong className="text-text-primary">PROCEED MINDFULLY</strong>
                  <span className="text-text-secondary"> - Act with awareness, considering your goals</span>
                </div>
              </li>
            </ol>
          </div>

          {/* TIP Skill */}
          <div>
            <h3 className="text-xl font-semibold text-text-primary mb-3 pb-2 border-b-2 border-divider">
              QUICK TIP
            </h3>
            <p className="text-text-secondary mb-3">
              Change your body chemistry to reduce extreme emotions:
            </p>
            <ul className="space-y-2">
              <li className="flex gap-3">
                <span className="text-urgent flex-shrink-0 text-xl">•</span>
                <span className="text-text-primary flex-1">
                  Hold <strong>ICE</strong> in your hands or splash cold water on your face
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-urgent flex-shrink-0 text-xl">•</span>
                <span className="text-text-primary flex-1">
                  Do <strong>20 JUMPING JACKS</strong> or run in place
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-urgent flex-shrink-0 text-xl">•</span>
                <span className="text-text-primary flex-1">
                  <strong>BREATHE</strong> slowly: in for 4 counts, out for 6 counts
                </span>
              </li>
            </ul>
          </div>

          {/* Grounding Technique */}
          <div>
            <h3 className="text-xl font-semibold text-text-primary mb-3 pb-2 border-b-2 border-divider">
              5-4-3-2-1 GROUNDING
            </h3>
            <p className="text-text-secondary mb-3">
              Use your senses to ground yourself in the present moment:
            </p>
            <ul className="space-y-2">
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary text-text-ondark flex items-center justify-center text-xs font-bold">
                  5
                </span>
                <span className="text-text-primary flex-1 pt-0.5">
                  Name <strong>5 things</strong> you can see
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary text-text-ondark flex items-center justify-center text-xs font-bold">
                  4
                </span>
                <span className="text-text-primary flex-1 pt-0.5">
                  Name <strong>4 things</strong> you can touch
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary text-text-ondark flex items-center justify-center text-xs font-bold">
                  3
                </span>
                <span className="text-text-primary flex-1 pt-0.5">
                  Name <strong>3 things</strong> you can hear
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary text-text-ondark flex items-center justify-center text-xs font-bold">
                  2
                </span>
                <span className="text-text-primary flex-1 pt-0.5">
                  Name <strong>2 things</strong> you can smell
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary text-text-ondark flex items-center justify-center text-xs font-bold">
                  1
                </span>
                <span className="text-text-primary flex-1 pt-0.5">
                  Name <strong>1 thing</strong> you can taste
                </span>
              </li>
            </ul>
          </div>

          {/* Encouragement */}
          <div className="bg-accent-light rounded-xl p-6 border-2 border-accent border-opacity-30 text-center">
            <p className="text-lg font-semibold text-text-primary mb-2">
              Remember: This feeling will pass.
            </p>
            <p className="text-text-secondary">
              You have the skills to get through this moment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
