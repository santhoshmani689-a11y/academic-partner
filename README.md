# Academic Partner

## Overview

Academic Partner is a student-focused Web & Mobile academic management platform designed to organize, manage, search, and access essential academic information and course records.

## Features

- Student authentication (Email & Password with Session Persistence)
- Academic dashboard (Real-time stat cards, GPA summary, syllabus progress)
- Subject management (Course codes, credits, semester, faculty, progress tracking, CRUD modals)
- Course management (Catalog browsing, enrollment status, schedule filters)
- Academic records (Internal marks, evaluation status, attendance %, grades, desktop table & mobile cards)
- Search (Instantaneous multi-entity search across subjects, courses, codes, and faculty)
- Filtering (Filter by semester, department, and course status)
- Student profile (Academic standing, student ID, department details, editable profile modal)
- Cloud database integration (Firebase Firestore cloud sync with offline `AsyncStorage` fallback)
- Responsive Web & Mobile interface (Desktop navigation sidebar + Mobile bottom navigation bar)

## Tech Stack

- **Framework**: React Native (v0.81.5) with Expo (v54.0.33)
- **Web Platform**: React Native Web (`react-native-web`)
- **Language**: TypeScript (v5.9.2)
- **Database & Auth**: Firebase JS SDK (v12.8.0)
- **Navigation**: React Navigation (Native Stack & Bottom Tabs)
- **Storage**: `@react-native-async-storage/async-storage`

## Project Structure

```
academic-partner/
├── app/
│   └── src/
│       ├── components/
│       │   ├── layout/
│       │   │   └── ResponsiveLayout.tsx
│       │   └── ui/
│       │       ├── Badge.tsx
│       │       ├── Button.tsx
│       │       ├── Card.tsx
│       │       ├── DatePickerWeb.tsx
│       │       ├── Input.tsx
│       │       ├── Modal.tsx
│       │       └── SearchBar.tsx
│       ├── screens/
│       │   ├── AcademicRecordsScreen.tsx
│       │   ├── CoursesScreen.tsx
│       │   ├── ProfileScreen.tsx
│       │   ├── SearchScreen.tsx
│       │   ├── SettingsScreen.tsx
│       │   └── SubjectsScreen.tsx
│       ├── services/
│       │   └── academicService.ts
│       ├── theme/
│       │   └── colors.ts
│       ├── DailySchedule.tsx
│       ├── Dashboard.tsx
│       ├── Login.tsx
│       ├── Notes.tsx
│       ├── Register.tsx
│       └── Timetable.tsx
├── assets/
├── .env.example
├── .gitignore
├── firebaseLogin.ts
├── App.tsx
├── app.json
├── package.json
└── README.md
```

## Installation

```bash
git clone <repository-url>
cd academic-partner
npm install
```

## Environment Variables

To configure Firebase credentials, create a `.env` file in the root directory by copying `.env.example`:

```bash
cp .env.example .env
```

Define the required Firebase environment variables in `.env`:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id
```

## Running the Project

Run the web version:
```bash
npm run web
```

Run on Android:
```bash
npm run android
```

Run on iOS:
```bash
npm run ios
```

Start Metro bundler:
```bash
npx expo start
```

## Screenshots

### Dashboard
Add a screenshot here later.

### Academic Records
Add a screenshot here later.

### Mobile Application
Add a screenshot here later.

## Future Improvements

- Automated PDF export for academic transcripts and gradebooks.
- Push notifications for upcoming assignment deadlines and lecture schedules.
- Multi-language localization support.

## Author

Name: YOUR NAME  
GitHub: YOUR_GITHUB  
LinkedIn: YOUR_LINKEDIN  
Email: YOUR_EMAIL
