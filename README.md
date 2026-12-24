# FieldNotes 📒

A note-taking mobile app built with **React Native + Expo** for the *Mobile Applications* course (Kielce University of Technology).
Users log in, read, create and edit notes, attach a photo from the **camera**, and **shake the phone** (accelerometer) to refresh the list.

## How the project meets the requirements

| # | Requirement | How it is done | Where in the code |
|---|---|---|---|
| 1 * | At least 8 screens | **10 screens**: Login, Notes, Sensors, Profile, Settings, Note Details, New Note, Edit Note, Camera, About | `src/screens/` |
| 2 * | API with GET, POST, PUT | [DummyJSON](https://dummyjson.com) REST API via axios. **GET** `/posts`, `/posts/:id`, `/users/:id` · **POST** `/auth/login`, `/posts/add` · **PUT** `/posts/:id` | `src/api/client.js` |
| 3 * | Two types of navigation | **Three** are used: **Stack navigator** (`@react-navigation/native-stack`), **Bottom tab navigator** (`@react-navigation/bottom-tabs`) and **Drawer / side menu** (`@react-navigation/drawer`). Nesting: Stack → Drawer → Tabs | `src/navigation/AppNavigator.js` |
| 4 | Framework with ready-made controls | **React Native Paper** (Material Design 3): Card, Button, TextInput, FAB, Searchbar, Chip, Snackbar, Switch, List… | all screens |
| 5 * | Two device sensors | **Camera** (`expo-camera`): photos for notes. **Accelerometer** (`expo-sensors`): shake to refresh + spirit level | `src/screens/CameraScreen.js`, `src/hooks/useShake.js`, `src/screens/SensorsScreen.js` |
| 6 | Remote repository | GitHub | |
| 7 | ≥ 5 commits per person | Team of 5, see the Git history | |

## Screens and navigation

```
Stack navigator
├── Login                      (shown when logged out)
├── Main  ── Drawer (side menu: ☰ button or swipe from the left)
│          ├── Home ── Bottom tabs
│          │          ├── Notes      GET list, search, shake to refresh, + button
│          │          ├── Sensors    live accelerometer + spirit level
│          │          ├── Profile    GET user
│          │          └── Settings   dark mode, shake on/off
│          ├── About
│          └── Log out
├── NoteDetails                GET one note
├── CreateNote                 POST
├── EditNote                   PUT
└── Camera                     take photo
```

## Run it

You need **Node.js 20+** and the **Expo Go** app on your phone (Play Store / App Store).

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go (Android) or the Camera app (iPhone). Phone and computer must be on the same Wi-Fi; if not, use `npx expo start --tunnel`.

**Login:** `emilys` / `emilyspass` (demo account from DummyJSON, already filled in).

> The camera and accelerometer only work on a real phone, not in a web browser.

> DummyJSON is a test API: it answers POST and PUT correctly but does not really save the data on the server. The app keeps created/edited notes in memory so you can see the result. That's normal and fine to explain during the defence.

## Project structure

```
App.js                     theme + providers + navigation container
src/api/client.js          all GET / POST / PUT requests
src/context/AppContext.js  global state (user, notes, settings, photos)
src/hooks/useShake.js      accelerometer shake detection
src/navigation/            stack + drawer + tab navigators
src/components/             NoteCard, NoteForm
src/screens/               the 10 screens
```
