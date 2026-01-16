import { useState, useEffect } from 'react';
import Header from './components/Header';
import CategoryTabs from './components/CategoryTabs';
import SkillCard from './components/SkillCard';
import SkillModal from './components/SkillModal';
import UrgentSkillsOverlay from './components/UrgentSkillsOverlay';
import SkillLog from './components/SkillLog';
import BottomNav from './components/BottomNav';
import { DBT_SKILLS_DATA } from './data/skills';
import { useLocalStorage } from './hooks/useLocalStorage';
import { getAllSkills, searchSkills, filterByCategory } from './utils/search';

function App() {
  // State management
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [showUrgentOverlay, setShowUrgentOverlay] = useState(false);
  const [activeView, setActiveView] = useState('home'); // home, log, favorites
  
  // LocalStorage state
  const [favorites, setFavorites] = useLocalStorage('dbt-skills-favorites', []);
  const [logs, setLogs] = useLocalStorage('dbt-skills-logs', []);

  // Get all skills with category info
  const allSkills = getAllSkills(DBT_SKILLS_DATA);

  // Filter skills based on search, category, and view
  const getFilteredSkills = () => {
    let filtered = allSkills;

    // Filter by favorites view
    if (activeView === 'favorites') {
      filtered = filtered.filter(skill => favorites.includes(skill.id));
    }

    // Filter by category
    filtered = filterByCategory(filtered, activeCategory);

    // Filter by search query
    filtered = searchSkills(filtered, searchQuery);

    return filtered;
  };

  const filteredSkills = getFilteredSkills();

  // Handlers
  const handleSearchChange = (query) => {
    setSearchQuery(query);
  };

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
  };

  const handleSkillClick = (skill) => {
    setSelectedSkill(skill);
  };

  const handleCloseModal = () => {
    setSelectedSkill(null);
  };

  const handleToggleFavorite = (skillId) => {
    setFavorites(prev => {
      if (prev.includes(skillId)) {
        return prev.filter(id => id !== skillId);
      } else {
        return [...prev, skillId];
      }
    });
  };

  const handleLogSkill = (skill) => {
    // Show a simple prompt for situation and effectiveness
    const situation = prompt('Optional: Describe the situation where you used this skill:');
    const effectivenessStr = prompt('How effective was it? (1-5, where 5 is most effective):');
    
    let effectiveness = parseInt(effectivenessStr);
    if (isNaN(effectiveness) || effectiveness < 1 || effectiveness > 5) {
      effectiveness = 3; // Default to 3 if invalid
    }

    const newLog = {
      id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      skillId: skill.id,
      timestamp: new Date().toISOString(),
      situation: situation || '',
      effectiveness: effectiveness
    };

    setLogs(prev => [newLog, ...prev]);
  };

  const handleDeleteLog = (logId) => {
    if (confirm('Are you sure you want to delete this log entry?')) {
      setLogs(prev => prev.filter(log => log.id !== logId));
    }
  };

  const handleViewChange = (view) => {
    setActiveView(view);
    // Reset category when changing views
    if (view !== 'home') {
      setActiveCategory('all');
    }
  };

  // Check for localStorage availability
  useEffect(() => {
    try {
      const test = '__localStorage_test__';
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
    } catch (e) {
      console.warn('localStorage is not available. Progress will not be saved.');
    }
  }, []);

  return (
    <div
      className="min-h-screen bg-background lg:pb-0"
      style={{ paddingBottom: 'calc(5rem + env(safe-area-inset-bottom, 0px))' }}
    >
      {/* Header */}
      <Header
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        onUrgentClick={() => setShowUrgentOverlay(true)}
      />

      {/* Category Tabs - Only show on home view */}
      {activeView === 'home' && (
        <CategoryTabs
          categories={DBT_SKILLS_DATA.categories}
          activeCategory={activeCategory}
          onCategoryChange={handleCategoryChange}
        />
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {activeView === 'home' && (
          <>
            {/* Skills Grid */}
            {filteredSkills.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredSkills.map((skill) => (
                  <SkillCard
                    key={skill.id}
                    skill={skill}
                    onSkillClick={handleSkillClick}
                    isFavorite={favorites.includes(skill.id)}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-text-muted text-lg mb-2">No skills found</p>
                <p className="text-text-secondary text-sm">
                  {searchQuery
                    ? 'Try a different search term'
                    : 'No skills in this category'}
                </p>
              </div>
            )}
          </>
        )}

        {activeView === 'favorites' && (
          <>
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-text-primary mb-2">
                Favorite Skills
              </h2>
              <p className="text-text-secondary">
                Quick access to your most-used skills
              </p>
            </div>

            {filteredSkills.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredSkills.map((skill) => (
                  <SkillCard
                    key={skill.id}
                    skill={skill}
                    onSkillClick={handleSkillClick}
                    isFavorite={true}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-card rounded-xl border border-border shadow-card p-8 text-center">
                <p className="text-text-muted text-lg mb-2">No favorite skills yet</p>
                <p className="text-text-secondary text-sm">
                  Tap the star icon on any skill to add it to your favorites
                </p>
              </div>
            )}
          </>
        )}

        {activeView === 'log' && (
          <SkillLog
            logs={logs}
            onDeleteLog={handleDeleteLog}
            allSkills={allSkills}
          />
        )}
      </main>

      {/* Bottom Navigation - Mobile Only */}
      <BottomNav
        activeView={activeView}
        onViewChange={handleViewChange}
      />

      {/* Skill Detail Modal */}
      {selectedSkill && (
        <SkillModal
          skill={selectedSkill}
          onClose={handleCloseModal}
          onLogSkill={handleLogSkill}
        />
      )}

      {/* Urgent Skills Overlay */}
      <UrgentSkillsOverlay
        isOpen={showUrgentOverlay}
        onClose={() => setShowUrgentOverlay(false)}
      />
    </div>
  );
}

export default App;
