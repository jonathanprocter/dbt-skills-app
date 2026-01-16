/**
 * Search skills by query string
 * Searches across skill name, description, how-to steps, examples, and tips
 * @param {Array} skills - Array of skill objects
 * @param {string} query - Search query string
 * @returns {Array} - Filtered array of skills matching the query
 */
export function searchSkills(skills, query) {
  if (!query || query.trim() === '') {
    return skills;
  }

  const searchTerm = query.toLowerCase().trim();

  return skills.filter(skill => {
    // Search in skill name
    if (skill.name.toLowerCase().includes(searchTerm)) {
      return true;
    }

    // Search in category
    if (skill.category.toLowerCase().includes(searchTerm)) {
      return true;
    }

    // Search in short description
    if (skill.shortDescription.toLowerCase().includes(searchTerm)) {
      return true;
    }

    // Search in full description
    if (skill.fullDescription.toLowerCase().includes(searchTerm)) {
      return true;
    }

    // Search in how-to steps
    if (skill.howTo && skill.howTo.some(step => step.toLowerCase().includes(searchTerm))) {
      return true;
    }

    // Search in examples
    if (skill.examples && skill.examples.some(example => example.toLowerCase().includes(searchTerm))) {
      return true;
    }

    // Search in tips
    if (skill.tips && skill.tips.toLowerCase().includes(searchTerm)) {
      return true;
    }

    return false;
  });
}

/**
 * Get all skills from all categories
 * @param {Object} skillsData - The DBT_SKILLS_DATA object
 * @returns {Array} - Flat array of all skills with category info
 */
export function getAllSkills(skillsData) {
  const allSkills = [];
  
  skillsData.categories.forEach(category => {
    category.skills.forEach(skill => {
      allSkills.push({
        ...skill,
        categoryId: category.id,
        categoryName: category.name,
        categoryColor: category.color,
        categoryIcon: category.icon
      });
    });
  });

  return allSkills;
}

/**
 * Filter skills by category
 * @param {Array} skills - Array of skill objects
 * @param {string} categoryId - Category ID to filter by
 * @returns {Array} - Filtered array of skills
 */
export function filterByCategory(skills, categoryId) {
  if (!categoryId || categoryId === 'all') {
    return skills;
  }

  return skills.filter(skill => skill.categoryId === categoryId);
}
