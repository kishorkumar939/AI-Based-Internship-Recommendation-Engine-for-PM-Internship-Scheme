# AI-Based Internship Recommendation Engine - Project Structure

## 📁 Directory Structure

```
ai-internship-recommendation-engine/
├── public/                           # Static assets
│   ├── vite.svg                     # Vite logo
│   └── favicon.ico                  # Website favicon
├── src/                             # Source code
│   ├── components/                  # React components
│   │   ├── Header.tsx              # Multi-language header with navigation
│   │   ├── CandidateForm.tsx       # Comprehensive candidate profile form
│   │   └── RecommendationResults.tsx # Internship recommendation display
│   ├── contexts/                    # React contexts
│   │   └── LanguageContext.tsx     # Multi-language state management
│   ├── data/                        # Static data files
│   │   └── internships.json        # Sample internship database (25+ entries)
│   ├── services/                    # API services
│   │   └── api.ts                  # Recommendation algorithm & API simulation
│   ├── types/                       # TypeScript type definitions
│   │   └── index.ts                # Interface definitions
│   ├── App.tsx                      # Main application component
│   ├── main.tsx                     # Application entry point
│   ├── index.css                    # Global styles with Tailwind
│   └── vite-env.d.ts               # Vite environment types
├── .gitignore                       # Git ignore rules
├── eslint.config.js                 # ESLint configuration
├── package.json                     # Dependencies and scripts
├── package-lock.json                # Dependency lock file
├── postcss.config.js                # PostCSS configuration
├── tailwind.config.js               # Tailwind CSS configuration
├── tsconfig.json                    # TypeScript configuration
├── tsconfig.app.json                # App-specific TypeScript config
├── tsconfig.node.json               # Node-specific TypeScript config
├── vite.config.ts                   # Vite build configuration
├── README.md                        # Project documentation
└── PROJECT_STRUCTURE.md             # This file - project structure guide
```

## 🏗️ Architecture Overview

### Frontend Architecture
- **Framework**: React 18.3.1 with TypeScript
- **Build Tool**: Vite 5.4.2 for fast development and building
- **Styling**: Tailwind CSS 3.4.1 for utility-first styling
- **Icons**: Lucide React for consistent iconography
- **State Management**: React Context API for global state

### Component Hierarchy
```
App.tsx
├── LanguageProvider (Context)
├── Header.tsx
│   ├── Language Switcher
│   └── Navigation
├── CandidateForm.tsx (Conditional)
│   ├── Personal Information Section
│   ├── Education Level Section
│   ├── Skills Selection Section
│   ├── Sector Interests Section
│   └── Location Preferences Section
└── RecommendationResults.tsx (Conditional)
    ├── Results Header
    ├── Internship Cards Grid
    └── Back to Form Button
```

## 📊 Data Flow

1. **User Input**: Candidate fills out the comprehensive form
2. **Data Processing**: Form data is structured into CandidateProfile type
3. **Algorithm Processing**: Rule-based recommendation algorithm processes the profile
4. **Scoring**: Each internship is scored based on multiple factors
5. **Filtering**: Top 5 recommendations are selected
6. **Display**: Results are displayed in responsive card layout

## 🔧 Key Files Explanation

### Core Application Files
- **`src/App.tsx`**: Main application component managing view state
- **`src/main.tsx`**: Application entry point with React StrictMode
- **`src/index.css`**: Global styles and Tailwind CSS imports

### Components
- **`Header.tsx`**: Multi-language header with 13 Indian language support
- **`CandidateForm.tsx`**: Comprehensive form with validation and multi-select
- **`RecommendationResults.tsx`**: Results display with responsive cards

### Services & Logic
- **`services/api.ts`**: Recommendation algorithm and API simulation
- **`contexts/LanguageContext.tsx`**: Multi-language state management
- **`types/index.ts`**: TypeScript interfaces for type safety

### Configuration Files
- **`vite.config.ts`**: Vite configuration for build optimization
- **`tailwind.config.js`**: Tailwind CSS customization
- **`tsconfig.json`**: TypeScript compiler configuration
- **`eslint.config.js`**: Code quality and linting rules

## 🚀 Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

4. **Preview Production Build**:
   ```bash
   npm run preview
   ```

## 📱 Responsive Design

The application is built with a mobile-first approach:
- **Mobile**: 320px - 768px (Single column layout)
- **Tablet**: 768px - 1024px (Two column layout)
- **Desktop**: 1024px+ (Three column layout)

## 🌐 Multi-Language Support

Supports 13 Indian languages with complete translations:
- English, Hindi, Tamil, Telugu, Bengali, Marathi
- Gujarati, Kannada, Malayalam, Punjabi, Odia, Assamese, Urdu

## 🔍 Recommendation Algorithm

Rule-based scoring system:
- **Education Level**: 40% weight
- **Skills Match**: 30% weight
- **Sector Interest**: 20% weight
- **Location Preference**: 10% weight

## 📈 Future Enhancements

- Machine Learning integration
- Real-time API connections
- Advanced filtering options
- User authentication system
- Analytics dashboard

This structure ensures clean code organization, maintainability, and scalability for the SIH project submission.