# Todo App - React Native + Expo

A simple and intuitive Todo application built with React Native and Expo, featuring local storage and stack navigation.

## Features

- ✅ Add new todos with title and description
- ✏️ Edit existing todos
- 🗑️ Delete todos with confirmation dialog
- ✔️ Mark todos as complete/incomplete
- 💾 Local storage persistence using AsyncStorage
- 📱 Stack navigation between two screens
- 🔄 Pull-to-refresh functionality
- 📊 Progress tracking (completed vs total todos)
- 🎨 Clean and intuitive UI design

## Tech Stack

- **React Native** 0.79.5
- **React** 19
- **Expo Go** for development and testing
- **React Navigation** (Stack Navigator)
- **AsyncStorage** for local data persistence

## Project Structure

```
src/
├── screens/
│   ├── TodoListScreen.js     # Main todo list view
│   └── AddEditTodoScreen.js  # Add/edit todo form
├── components/
│   └── TodoItem.js           # Individual todo item component
└── utils/
    └── storage.js            # AsyncStorage helper functions
```

## Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ToDoList
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on device/simulator**
   - **iOS**: `npm run ios` (requires macOS)
   - **Android**: `npm run android`
   - **Web**: `npm run web`
   - **Expo Go**: Scan QR code with Expo Go app

## Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS device/simulator (macOS only)
- `npm run web` - Run in web browser

## App Screens

### 1. Todo List Screen
- Displays all todos with completion status
- Shows progress (completed vs total)
- Pull-to-refresh functionality
- Floating action button to add new todos
- Clear all todos option

### 2. Add/Edit Todo Screen
- Form to add new or edit existing todos
- Title field (required, max 100 characters)
- Description field (optional, max 500 characters)
- Character counters for both fields
- Save/Cancel actions with confirmation

## Data Persistence

The app uses AsyncStorage to persist todos locally on the device. All todo operations (add, edit, delete, toggle complete) are automatically saved and will persist between app sessions.

## Development

### Key Files
- `App.js` - Main app component with navigation setup
- `src/screens/TodoListScreen.js` - Main todo list interface
- `src/screens/AddEditTodoScreen.js` - Todo creation/editing form
- `src/components/TodoItem.js` - Individual todo item component
- `src/utils/storage.js` - AsyncStorage utilities

### State Management
- Uses React hooks (useState, useEffect, useCallback)
- Local state management (no external state library)
- Focus-based data refresh using `useFocusEffect`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly on both iOS and Android
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).
