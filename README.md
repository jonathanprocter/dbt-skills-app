# DBT Skills Interactive Reference Tool

A single-page React web application that serves as an interactive reference guide for Dialectical Behavior Therapy (DBT) skills. This tool is designed for therapy clients to quickly look up, learn, and track their use of DBT skills between sessions.

## Features

- **Complete DBT Skills Library**: All 5 main DBT skill categories with detailed information
  - Mindfulness
  - Distress Tolerance
  - Emotion Regulation
  - Interpersonal Effectiveness
  - Addiction Skills

- **Search Functionality**: Real-time search across skill names, descriptions, examples, and tips

- **Category Filtering**: Easy navigation through skill categories

- **Skill Details**: Comprehensive information including:
  - Full descriptions
  - Step-by-step "How To" instructions
  - Real-world examples
  - Helpful tips

- **Skill Tracking**: Log your skill usage with:
  - Effectiveness ratings (1-5 stars)
  - Optional situation notes
  - Usage statistics and trends
  - Export functionality

- **Crisis Support**: Quick access to urgent crisis skills (STOP, TIP, grounding techniques)

- **Favorites**: Star your most-used skills for quick access

- **Offline Capable**: All data stored locally using localStorage - works without internet after initial load

- **Fully Responsive**: Mobile-first design that works on all devices

- **Accessible**: Keyboard navigation, screen reader support, ARIA labels

## Tech Stack

- **React 18.3.1** - UI framework
- **Vite 5.4.2** - Build tool and dev server
- **Tailwind CSS 3.4.10** - Styling
- **Lucide React 0.441.0** - Icons
- **localStorage** - Data persistence

## Design

The app uses the "Therapy Flow" brand aesthetic - a calming watercolor-inspired design with:
- Warm cream background (#F5F0E8)
- Charcoal gray primary color (#3D3D3D)
- Deep crimson accent (#8B2332)
- Soft, rounded corners and gentle shadows
- Professional yet approachable feel

## Prerequisites

- Node.js (version 16 or higher recommended)
- npm or yarn package manager

## Installation

1. Navigate to the project directory:
```bash
cd final
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

### Development Mode

Start the development server:
```bash
npm run dev
```

The application will open automatically in your default browser at `http://localhost:3000`

### Production Build

Build the application for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
final/
├── src/
│   ├── components/          # React components
│   │   ├── Header.jsx       # Top navigation with search and urgent button
│   │   ├── CategoryTabs.jsx # Category filter tabs
│   │   ├── SkillCard.jsx    # Individual skill card
│   │   ├── SkillModal.jsx   # Skill detail modal
│   │   ├── SkillLog.jsx     # Skill tracking and statistics
│   │   ├── UrgentSkillsOverlay.jsx  # Crisis skills overlay
│   │   └── BottomNav.jsx    # Mobile bottom navigation
│   ├── data/
│   │   └── skills.js        # Complete DBT skills data
│   ├── hooks/
│   │   └── useLocalStorage.js  # Custom localStorage hook
│   ├── utils/
│   │   └── search.js        # Search and filter utilities
│   ├── App.jsx              # Main application component
│   ├── main.jsx             # Application entry point
│   └── index.css            # Global styles and Tailwind imports
├── public/                  # Static assets
├── index.html               # HTML template
├── package.json             # Dependencies and scripts
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind CSS configuration
├── postcss.config.js        # PostCSS configuration
└── README.md                # This file
```

## Usage

### Browsing Skills

1. Use the category tabs to filter skills by category
2. Click on any skill card to view detailed information
3. Use the search bar to find specific skills

### Tracking Skill Usage

1. Click on a skill to open the detail modal
2. Click "I Used This Skill" button
3. Enter optional situation notes and effectiveness rating
4. View your logs in the "Log" tab (mobile) or section

### Crisis Support

1. Click the red "Urgent" button in the header at any time
2. Access immediate crisis skills (STOP, TIP, grounding)
3. Follow the step-by-step instructions

### Favorites

1. Click the star icon on any skill card to add to favorites
2. Access favorites through the bottom navigation (mobile) or favorites view

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Data Privacy

All data is stored locally in your browser using localStorage. No data is sent to any server. Your skill logs and favorites remain private on your device.

## Accessibility

This application follows WCAG 2.1 Level AA guidelines:
- Keyboard navigation support
- Screen reader compatible
- Sufficient color contrast (4.5:1 minimum)
- ARIA labels and roles
- Focus indicators
- Respects `prefers-reduced-motion`

## License

This project is for educational and therapeutic use.

## Support

For issues or questions about DBT skills, please consult with a qualified mental health professional or DBT therapist.

---

**Note**: This is a reference tool and does not replace professional therapy or crisis intervention services. If you are in crisis, please contact emergency services or a crisis hotline immediately.
