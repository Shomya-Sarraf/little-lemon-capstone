# 🍋 Little Lemon App — React Native Capstone Project

A fully functional React Native mobile app for the Little Lemon restaurant, built with Expo.

## Features

- ✅ **Onboarding Screen** — Collects user details. Next button only enabled when all fields are filled.
- ✅ **Home Screen** — Header, Hero section with search bar, Menu Breakdown categories, Food Menu List
- ✅ **Profile Screen** — Pre-filled with onboarding data, Save Changes, Log Out clears all data
- ✅ **Stack Navigation** — Back button support via React Navigation
- ✅ **Persistent Storage** — AsyncStorage saves profile data across restarts
- ✅ **Menu Search & Filter** — Search by name, filter by category

## Screens

| Screen | Description |
|--------|-------------|
| Onboarding | First-time user setup with form validation |
| Home | Hero + search + category filter + menu list |
| Profile | View/edit profile, save changes, log out |

## Setup & Run

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo Go app on your phone OR Android/iOS emulator

### Steps

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd LittleLemonApp

# 2. Install dependencies
npm install

# 3. Start the app
npm start

# 4. Scan the QR code with Expo Go app on your phone
#    OR press 'a' for Android emulator / 'i' for iOS simulator
```

## Project Structure

```
LittleLemonApp/
├── App.js                  # Root component, navigation setup
├── screens/
│   ├── OnboardingScreen.js # First-time user onboarding
│   ├── HomeScreen.js       # Main home with menu
│   └── ProfileScreen.js    # User profile management
├── package.json
└── babel.config.js
```

## Tech Stack

- **React Native** with Expo
- **React Navigation** (Stack + Bottom Tabs)
- **AsyncStorage** for persistent local storage

## Brand Colors

- Primary Green: `#495E57`
- Primary Yellow: `#F4CE14`

---

*Little Lemon — React Native Capstone Project*
