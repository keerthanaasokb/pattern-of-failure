# 🔍 Pattern of Failure

## Project Information

**Developed by:** Keerthana Asok  
**Register Number:** 26BCE0971

## 1. Project Overview

Pattern of Failure is a web application designed to help users understand their failures and identify recurring patterns. Users can record unsuccessful attempts, analyse repeated problems, investigate possible root causes, and create experiments to measure improvements.

**Target Audience:** Students, individuals and anyone interested in understanding their mistakes and improving their performance through data-driven reflection.

**Live Website:** https://keerthanaasokb.github.io/pattern-of-failure/#/

## 2. Design

The website features a modern, futuristic interface with a dark theme, violet accents, interactive visualisations and a clean dashboard layout. Its design focuses on making failure tracking, pattern identification and progress monitoring simple and intuitive.

## 3. Features and Functionality

- **Dashboard:** Displays an overview of attempts, successful outcomes, failures, recurring patterns and improvement scores.
- **Failure Journal:** Record, edit, delete, search and filter failure entries.
- **Pattern Analysis:** Identifies recurring failure patterns using recorded data and displays supporting evidence.
- **Root Cause Explorer:** Investigates underlying causes using the Five Whys technique.
- **Improvement Lab:** Create measurable experiments, add milestones and track progress over time.
- **Reports and Analytics:** Visualise monthly trends, failure categories, project-wise statistics and recurring patterns.
- **Data Export:** Export personal data in JSON format and generate downloadable reports.
- **Settings:** Customise preferences, manage demo data and control application settings.

## 4. Technology Stack

- **React.js:** Building reusable UI components and managing the application interface.
- **JavaScript:** Implementing application logic, pattern detection and interactive functionality.
- **HTML5:** Structuring the application.
- **CSS3:** Styling and designing the interface.
- **Tailwind CSS:** Utility-based styling.
- **React Router:** Managing navigation between application pages.
- **Recharts:** Creating interactive charts and data visualisations.
- **Framer Motion:** Adding animations and transitions.
- **Lucide React:** Providing interface icons.
- **LocalStorage:** Storing application records and preferences in the browser.
- **Vite:** Development server and production build tool.

## 5. Data Management

The application uses browser LocalStorage to maintain records, investigations, experiments and user preferences. It also supports exporting personal data in JSON format.

Pattern identification is based on recorded entries and keyword-based analysis. The application presents possible causes and recommendations to help users investigate recurring issues.

## 6. Setup Instructions

**Prerequisites:** Node.js and npm.

1. Clone the repository:

```bash
git clone https://github.com/keerthanaasokb/pattern-of-failure.git
```

2. Navigate to the project directory:

```bash
cd pattern-of-failure
```

3. Install the required dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in the terminal to access the application.

### Run Tests

```bash
npm test
```

### Build for Production

```bash
npm run build
```

## 7. Deployment

The application is deployed using **GitHub Pages** with an automated GitHub Actions workflow.
