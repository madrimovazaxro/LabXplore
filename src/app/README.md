# LabXplore - Global Science Learning Platform

A modern, multilingual platform where students share science experiments and learn from each other through videos, quizzes, and collaboration.

## ✨ Features

### 🌍 Multilingual Support
- **3 Languages**: English, Uzbek (O'zbek), Russian (Русский)
- **Live Translation**: Switch languages instantly using the language selector
- All content, UI, and quizzes are automatically translated

### 🔐 Authentication System
- **Sign In Options**:
  - Email-based sign in
  - Google sign in (demo)
- **User Profile**: Name, username, class/grade, school
- **Profile Management**: Edit profile information, change theme, logout

### 🎨 Dark/Light Theme
- Toggle between dark and light themes
- Preference saved per user
- Smooth transitions

### 📤 Upload Experiments
- Upload science experiment videos
- Add title, description, subject (Chemistry, Physics, Biology)
- **Required Quiz Creation**: Add quiz questions with multiple choice answers
- Earn +10 points for each upload

### 🔍 Search Functionality
- Search for experiments by title
- Filter by subject
- Real-time search results

### 🏆 Gamification System
- **Points System**:
  - Watch a video: +2 points
  - Upload experiment: +10 points
  - Complete quiz: +5 points
  - Create quiz: +7 points
  - Get 10 likes: +15 points
  - 7-day streak: +20 points
- **Badges & Achievements**:
  - Lab Starter
  - Science Voyager
  - Quiz Master
  - Global Explorer
  - Video Creator
  - Knowledge Seeker

### 👤 User Profile
- Personal statistics dashboard
- Track labs posted, watched, quizzes solved, awards earned
- View and edit personal information
- Theme settings
- Account management

### 🎨 Eye-Catching Design
- Animated gradient backgrounds
- Floating particles
- Smooth transitions and hover effects
- Responsive design for all devices
- Modern, futuristic UI

## 🛠️ Tech Stack

- **React** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling
- **Motion (Framer Motion)** - Animations
- **Shadcn/ui** - Component library
- **Lucide React** - Icons
- **Context API** - State management

## 📱 Components

### Main Components
- `Navigation` - Header with search, language toggle, auth
- `Hero` - Landing section with CTA buttons
- `HowItWorks` - Step-by-step guide
- `TrendingLabs` - Featured experiments grid
- `ProfilePreview` - Profile showcase
- `AwardsSystem` - Points and badges
- `MultilingualFeature` - Language features
- `Contact` - Social media links
- `Footer` - Site footer

### Dialogs & Sheets
- `SignInDialog` - Authentication modal
- `ProfileSheet` - User profile sidebar
- `UploadDialog` - Upload experiment form
- `SearchDialog` - Search interface

### Contexts
- `LanguageContext` - Translation management
- `AuthContext` - User authentication state
- `ThemeContext` - Dark/light theme

## 🚀 How to Use

1. **Switch Language**: Click the language selector (🇺🇿 Uzb | 🇬🇧 Eng | 🇷🇺 Rus) in the navigation
2. **Sign In**: Click "Sign In" and either:
   - Sign in with Google (demo)
   - Enter email and complete profile information
3. **Upload Experiment**:
   - Click "Upload Experiment" in navigation
   - Fill in experiment details
   - Add at least one quiz question with 4 options
   - Mark the correct answer
   - Publish to earn +10 points
4. **Search**: Click the search bar to find experiments
5. **Profile**: Click your profile avatar to:
   - View statistics
   - Edit profile
   - Toggle dark/light theme
   - Logout

## 🎯 Key Features Working

✅ Full multilingual translation (Uzb/Eng/Rus)  
✅ Sign in with email or Google  
✅ User profile with stats  
✅ Upload experiments with mandatory quizzes  
✅ Search functionality  
✅ Dark/light theme toggle  
✅ Points and badges system  
✅ Responsive design  
✅ Animated backgrounds  
✅ Complete user flow  

## 🎨 Design Philosophy

The design combines:
- **Modern**: Clean, contemporary aesthetics
- **Colorful**: Blue, green, purple gradient themes
- **Engaging**: Animations and interactive elements
- **Accessible**: Multi-language support
- **Youth-focused**: Appeals to students and STEM enthusiasts

## 📝 Notes

- All quiz questions must be completed before publishing
- Experiments require both video URL and quiz questions
- Points are awarded immediately upon actions
- Profile information can be edited at any time
- Theme preference persists across sessions
