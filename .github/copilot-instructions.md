<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Todo App React Native Project Instructions

This is a React Native Todo application built with Expo. When working with this codebase, please follow these guidelines:

## Project Structure
- `src/screens/` - Contains the main screens (TodoListScreen and AddEditTodoScreen)
- `src/components/` - Reusable UI components (TodoItem)
- `src/utils/` - Utility functions, including storage helpers for AsyncStorage

## Key Technologies
- React Native 0.79.5
- React 19
- Expo Go
- React Navigation (Stack Navigator)
- AsyncStorage for local data persistence

## Code Style Guidelines
- Use functional components with hooks
- Follow React Native styling conventions
- Use async/await for asynchronous operations
- Include proper error handling for storage operations
- Use meaningful component and variable names
- Add proper TypeScript types if converting to TypeScript

## Features Implemented
- Add new todos with title and description
- Edit existing todos
- Delete todos with confirmation
- Mark todos as complete/incomplete
- Local storage persistence using AsyncStorage
- Two-screen navigation (TodoList and AddEditTodo)
- Pull-to-refresh functionality
- Empty state handling
- Character limits for inputs
- Loading states and error handling

## Development Notes
- The app uses stack navigation with two main screens
- Data is persisted locally using AsyncStorage
- All todo operations are async and include error handling
- The app follows iOS/Android design patterns for better UX
