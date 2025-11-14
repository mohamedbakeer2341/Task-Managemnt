# Task Manager App

A simple and intuitive Task Manager application built with React Native and Expo. This app allows users to add tasks, mark them as complete, and delete them with a clean and modern user interface.

## Features

- **Add Task**: Users can add new tasks with a brief description through an input field
- **Mark Task as Complete**: Tap on any task to toggle its completion status. Completed tasks are visually distinguished with a checkmark and strikethrough text
- **Delete Task**: Remove tasks from the list with a delete button
- **Task List**: View all tasks (both complete and incomplete) in a scrollable list
- **Visual Feedback**: The app provides smooth animations and visual feedback for all user interactions
- **Task Counter**: Header displays the total number of tasks

## Screenshots

The app features:

- A purple-themed header with task count
- Clean white task cards with rounded corners
- Checkbox indicators for task completion
- Delete buttons for easy task removal
- Empty state message when no tasks exist

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v20.11.0 or higher, **v20.19.4+ recommended** for best compatibility)
  - Download from [nodejs.org](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn** package manager
- **Expo Go app** on your mobile device (must be **latest version** supporting SDK 54)
  - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
  - [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

## Quick Start

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd React-Native-Task-Manager-App
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

4. **Open the app:**
   - **On mobile**: Scan the QR code with Expo Go app (make sure Expo Go is updated to latest version)
     - **iOS Tip**: If Expo Go doesn't show the scan option, use your iPhone's Camera app to scan the QR code - it will open in Expo Go automatically
   - **On web**: Press `w` in the terminal
   - **On Android emulator**: Press `a` in the terminal
   - **On iOS simulator** (macOS only): Press `i` in the terminal

That's it! The app should work directly. 🎉

## Detailed Setup Instructions

### Step 1: Install Dependencies

```bash
npm install
```

This will install all required packages including:

- Expo SDK 54
- React 19.1.0
- React Native 0.81.5
- All other dependencies

### Step 2: Start the Development Server

```bash
npm start
```

Or use one of these alternatives:

```bash
# Start with cleared cache (if you encounter issues)
npm run start:clear

# Start in tunnel mode (works across different networks)
npm run start:tunnel
```

### Step 3: Connect Your Device

- **Physical Device**:
  1. Ensure your phone and computer are on the **same Wi-Fi network**
  2. Open Expo Go app (make sure it's updated to latest version)
  3. Scan the QR code shown in the terminal
     - **iOS Tip**: If Expo Go doesn't show the scan option or doesn't detect the app, use your iPhone's Camera app directly to scan the QR code - it will automatically open in Expo Go
- **Emulator/Simulator**: Press `a` for Android or `i` for iOS in the terminal

- **Web Browser**: Press `w` in the terminal

## Project Structure

```
React-Native-Task-Manager-App/
├── App.js                 # Main application component with state management
├── components/
│   ├── AddTaskForm.js     # Component for adding new tasks
│   └── TaskItem.js        # Component for displaying individual tasks
├── package.json           # Project dependencies and scripts
├── app.json               # Expo configuration
├── babel.config.js        # Babel configuration for Expo
└── README.md              # This file
```

## How to Use

1. **Adding a Task:**

   - Type your task description in the input field at the top
   - Press the "Add" button or press "Done" on your keyboard
   - The task will appear in the list below

2. **Completing a Task:**

   - Tap anywhere on a task card to mark it as complete
   - Completed tasks show a checkmark and have strikethrough text
   - Tap again to mark as incomplete

3. **Deleting a Task:**
   - Press the red "Delete" button on any task card
   - The task will be removed from the list with a smooth animation

## Technical Details

### State Management

The app uses React's built-in `useState` hook for local component state management. All tasks are stored in memory and will be cleared when the app is closed (no persistent storage).

### Components

- **App.js**: Main component that manages the tasks array and handles add, toggle, and delete operations
- **AddTaskForm.js**: Form component with input field and add button
- **TaskItem.js**: Individual task display component with checkbox, text, and delete button

### Key React Native Concepts Demonstrated

- **State Management**: Using `useState` hook to manage task list
- **Props**: Passing data and callbacks between components
- **Event Handling**: Touch events, text input, and form submission
- **Lists**: Using `FlatList` for efficient rendering of task items
- **Styling**: Using `StyleSheet` for component styling
- **Animations**: Using `Animated` API for smooth delete animations

## Third-Party Libraries

- **Expo (~54.0.0)**: Framework and platform for React Native development
  - Purpose: Simplifies React Native development with pre-configured tools and APIs
  - Note: Updated to SDK 54 for compatibility with latest Expo Go app and security fixes
- **expo-status-bar (~3.0.8)**: Status bar component for Expo
  - Purpose: Provides consistent status bar styling across platforms

## Code Quality

- Clean and well-organized component structure
- Descriptive variable and function names
- Comments where necessary for clarity
- Consistent code formatting
- Separation of concerns (components in separate files)

## Browser/Platform Support

- iOS (via Expo Go or standalone build)
- Android (via Expo Go or standalone build)
- Web (via Expo web support)

## Future Enhancements (Not Implemented)

While not part of the current requirements, potential future enhancements could include:

- Persistent storage using AsyncStorage
- Task editing functionality
- Task categories or tags
- Due dates and reminders
- Task search and filter
- Dark mode support

## Troubleshooting

### If the App Doesn't Work After Cloning

**Most common issues and quick fixes:**

1. **"Project is incompatible with this version of Expo Go"**

   - **Solution**: Update Expo Go app to the latest version from App Store/Play Store
   - The project uses Expo SDK 54, so Expo Go must support SDK 54

2. **"Runtime not ready" or connection issues**

   - **Solution**: Clear cache and restart
     ```bash
     npm run start:clear
     ```
   - Force close and reopen Expo Go app on your device
   - Ensure device and computer are on the same Wi-Fi network
   - Try tunnel mode (works across different networks):
     ```bash
     npm run start:tunnel
     ```
   - Check firewall/antivirus isn't blocking port 8081
   - If using web version works, the issue is with mobile connection, not code

3. **"TurboModule registry" or "PlatformConstants" errors**

   - **Solution**:
     1. Update Expo Go app to latest version (must support SDK 54)
     2. Force close and reopen Expo Go app completely
     3. Clear all caches:
        ```bash
        # Windows PowerShell:
        Remove-Item -Recurse -Force .expo -ErrorAction SilentlyContinue
        Remove-Item -Recurse -Force node_modules\.cache -ErrorAction SilentlyContinue
        npm run start:clear
        ```
     4. Try tunnel mode: `npm run start:tunnel --clear`
     5. Verify versions: `npx expo install --fix`

4. **Metro bundler errors**

   - **Solution**: Clear cache
     ```bash
     npm run start:clear
     ```

5. **Node modules issues**

   - **Solution**: Delete and reinstall
     ```bash
     # Windows PowerShell:
     Remove-Item -Recurse -Force node_modules
     Remove-Item -Force package-lock.json
     npm install
     ```

6. **Node.js version warnings**

   - **Note**: Node.js v20.11.0 works but v20.19.4+ is recommended
   - These are warnings, not errors - the app will still work

7. **Port 8081 already in use**

   - **Solution**: Either stop the other process or use a different port (Expo will prompt you)

8. **iOS: Expo Go doesn't show scan option or doesn't detect the app**
   - **Solution**: Use your iPhone's Camera app directly to scan the QR code
   - The Camera app will automatically detect the QR code and offer to open it in Expo Go
   - This is often more reliable than using the built-in scanner in Expo Go

### Getting Help

If you encounter issues not covered here:

1. Make sure all prerequisites are met (Node.js version, Expo Go updated)
2. Try `npm run start:clear` first
3. Check that your device and computer are on the same Wi-Fi network
4. Verify Expo Go app is the latest version

## License

This project is created for educational purposes.

## Author

Created as a React Native technical assessment project.
