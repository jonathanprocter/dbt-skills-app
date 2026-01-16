import { useState } from 'react';
import { Star, Trash2, Download, Calendar, TrendingUp } from 'lucide-react';

export default function SkillLog({ logs, onDeleteLog, allSkills }) {
  const [showLogForm, setShowLogForm] = useState(false);

  // Get skill name by ID
  const getSkillName = (skillId) => {
    const skill = allSkills.find(s => s.id === skillId);
    return skill ? skill.name : 'Unknown Skill';
  };

  // Format date
  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    });
  };

  // Calculate stats
  const getStats = () => {
    const now = new Date();
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    const logsThisWeek = logs.filter(log => new Date(log.timestamp) >= oneWeekAgo);
    
    // Count skill usage
    const skillCounts = {};
    logs.forEach(log => {
      skillCounts[log.skillId] = (skillCounts[log.skillId] || 0) + 1;
    });
    
    // Get most used skills
    const sortedSkills = Object.entries(skillCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([skillId, count]) => ({
        name: getSkillName(skillId),
        count
      }));

    return {
      thisWeek: logsThisWeek.length,
      total: logs.length,
      mostUsed: sortedSkills
    };
  };

  const stats = getStats();

  // Export logs as text
  const handleExport = () => {
    let exportText = 'DBT Skills Log\n';
    exportText += '='.repeat(50) + '\n\n';
    
    logs.forEach(log => {
      exportText += `Date: ${formatDate(log.timestamp)}\n`;
      exportText += `Skill: ${getSkillName(log.skillId)}\n`;
      exportText += `Effectiveness: ${'★'.repeat(log.effectiveness)}${'☆'.repeat(5 - log.effectiveness)}\n`;
      if (log.situation) {
        exportText += `Situation: ${log.situation}\n`;
      }
      exportText += '\n' + '-'.repeat(50) + '\n\n';
    });

    // Copy to clipboard
    navigator.clipboard.writeText(exportText).then(() => {
      alert('Log copied to clipboard!');
    }).catch(() => {
      // Fallback: create download
      const blob = new Blob([exportText], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'dbt-skills-log.txt';
      a.click();
      URL.revokeObjectURL(url);
    });
  };

  // Render stars
  const renderStars = (rating) => {
    return (
      <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={16}
            className={star <= rating ? 'fill-warning text-warning' : 'text-text-muted'}
            aria-hidden="true"
          />
        ))}
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-text-primary mb-2">
          My Skill Log
        </h2>
        <p className="text-text-secondary">
          Track your DBT skill usage and see your progress over time
        </p>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {/* This Week Stats */}
        <div className="bg-card rounded-xl border border-border shadow-card p-6">
          <div className="flex items-center gap-3 mb-2">
            <Calendar size={24} className="text-accent" aria-hidden="true" />
            <h3 className="text-lg font-semibold text-text-primary">This Week</h3>
          </div>
          <p className="text-3xl font-bold text-accent">{stats.thisWeek}</p>
          <p className="text-sm text-text-secondary">skills practiced</p>
        </div>

        {/* Most Used Skills */}
        <div className="bg-card rounded-xl border border-border shadow-card p-6">
          <div className="flex items-center gap-3 mb-3">
            <TrendingUp size={24} className="text-success" aria-hidden="true" />
            <h3 className="text-lg font-semibold text-text-primary">Most Used</h3>
          </div>
          {stats.mostUsed.length > 0 ? (
            <ul className="space-y-1">
              {stats.mostUsed.map((skill, index) => (
                <li key={index} className="text-sm text-text-secondary">
                  <strong className="text-text-primary">{skill.name}</strong> ({skill.count}x)
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-text-muted">No skills logged yet</p>
          )}
        </div>
      </div>

      {/* Export Button */}
      {logs.length > 0 && (
        <div className="mb-6">
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-hover text-text-ondark rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            aria-label="Export log to clipboard"
          >
            <Download size={18} aria-hidden="true" />
            Export Log
          </button>
        </div>
      )}

      {/* Log Entries */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-text-primary">
          Recent Entries
        </h3>
        
        {logs.length === 0 ? (
          <div className="bg-card rounded-xl border border-border shadow-card p-8 text-center">
            <p className="text-text-muted mb-2">No skills logged yet</p>
            <p className="text-sm text-text-secondary">
              Click "I Used This Skill" on any skill to start tracking your practice
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {logs.map((log) => (
              <div
                key={log.id}
                className="bg-card rounded-xl border border-border shadow-card p-4 hover:shadow-card-hover transition-shadow"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="text-lg font-semibold text-text-primary">
                        {getSkillName(log.skillId)}
                      </h4>
                      {renderStars(log.effectiveness)}
                    </div>
                    <p className="text-sm text-text-muted mb-2">
                      {formatDate(log.timestamp)}
                    </p>
                    {log.situation && (
                      <p className="text-sm text-text-secondary italic">
                        "{log.situation}"
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => onDeleteLog(log.id)}
                    className="flex-shrink-0 p-2 rounded-lg hover:bg-accent-light text-text-muted hover:text-urgent transition-colors focus:outline-none focus:ring-2 focus:ring-accent"
                    aria-label={`Delete log entry for ${getSkillName(log.skillId)}`}
                  >
                    <Trash2 size={18} aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
