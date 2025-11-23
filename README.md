# Real-Time Edge Detection Viewer

This project contains a minimal Android app that captures camera frames, processes them using OpenCV (C++) via JNI, and displays the output using OpenGL ES. It also includes a TypeScript-based web viewer.

## Project Structure

- `android/`: Android Studio project containing the native app.
  - `app/src/main/java`: Java/Kotlin code for Camera and OpenGL setup.
  - `app/src/main/cpp`: C++ code for OpenCV processing and JNI.
  - `app/src/main/res`: Resources (layouts, values).
- `web/`: TypeScript web viewer project.

## Setup Instructions

### Android App
1. Open the `android/` folder in Android Studio.
2. Ensure you have the Android NDK and CMake installed via SDK Manager.
3. Download the OpenCV Android SDK and import it as a module (uncomment lines in `settings.gradle` and `build.gradle` if you have the SDK path).
4. Build and run on an Android device.

### Web Viewer
1. Navigate to the `web/` directory:
   ```bash
   cd web
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## Features
- **Android**: Camera capture, JNI bridge to C++, OpenGL rendering skeleton.
- **Web**: TypeScript project with Vite, displaying mock processed frames and stats.

## Architecture
- **JNI**: `native-lib.cpp` handles communication between Kotlin and C++.
- **OpenGL**: `MyGLRenderer` handles rendering the texture.
- **Web**: Simple HTML/TS setup to visualize data.