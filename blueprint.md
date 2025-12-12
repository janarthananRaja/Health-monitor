# Health and Fitness Tracker - Blueprint

## Overview

This document outlines the design, features, and implementation of the Health and Fitness Tracker application. The application is designed to help users track their health and fitness goals, including weight loss, water intake, and daily steps. The application is built using React and Vite, and it uses local storage for data persistence. It features a modern, responsive, and engaging user interface with a dark theme.

## Features

*   **Onboarding:** A simple and intuitive onboarding process to create a user profile with their name, age, weight goals, and other preferences.
*   **Home Dashboard:** A central dashboard that provides an at-a-glance view of the user's daily progress, including:
    *   A welcome message.
    *   Cards for tracking daily steps, water intake, and a daily checklist.
    *   A progress ring that visualizes the user's weight loss progress.
    *   The user's latest recorded weight.
*   **History Page:** A dedicated page to view historical data for weight and water intake, presented in easy-to-read charts.
*   **Live Step Counting:** Real-time step tracking using the device's accelerometer, with the ability to start and stop tracking.
*   **Water Intake Tracking:** The ability to log daily water intake with a simple click of a button.
*   **Weight Logging:** A modal for logging the user's current weight, which is then used to update their weight loss progress.
*   **Data Export:** The ability to export all user data (profile, water intake, and weight log) as a JSON file for backup or analysis.
*   **Responsive Design:** A responsive layout that works seamlessly across different screen sizes.

## Design and Styling

The application features a modern and visually appealing dark theme. The design is clean, intuitive, and easy to navigate.

*   **Color Palette:** The primary colors are a dark background (#1a1a1a), slightly lighter cards (#2a2a2a), and a vibrant blue (#00aaff) for interactive elements and accents. Text is white (#fff) for high contrast and readability.
*   **Typography:** The application uses the "Poppins" font, which is a modern and clean sans-serif font. The font sizes are used to create a clear visual hierarchy.
*   **Icons:** The application uses the `react-icons` library to provide intuitive icons for different sections and actions.
*   **Cards:** The layout is based on a card system. Cards have rounded corners, a subtle box-shadow, and a hover effect to create a sense of depth and interactivity.
*   **Progress Ring:** A custom-built progress ring component is used to visualize the user's weight loss progress in an engaging way.

## Project Structure

The project follows a standard React project structure:

*   `src/`: Contains the main source code for the application.
    *   `components/`: Contains reusable React components (e.g., `ProgressRing`, `LogWeightModal`, `Navbar`).
    *   `pages/`: Contains the main pages of the application (e.g., `Home`, `Onboarding`, `History`).
    *   `hooks/`: Contains custom React hooks (e.g., `useStepCounter`).
    *   `db.ts`: Contains functions for interacting with local storage for data persistence.
    *   `App.tsx`: The main application component that handles routing.
    *   `main.tsx`: The entry point of the application.
    *   `index.css`: Contains the global styles for the application.
*   `public/`: Contains the static assets for the application.
*   `package.json`: Contains the project's dependencies and scripts.
*   `capacitor.config.ts`: Configuration file for Capacitor.

## Implementation Details

*   **Framework:** The application is built using React with Vite.
*   **Routing:** Routing is handled by the `react-router-dom` library.
*   **Data Persistence:** All user data is stored in the browser's local storage.
*   **Styling:** Styling is done using plain CSS with a focus on modern CSS features. The design is implemented with a dark theme, a responsive layout, and a card-based design.
*   **Icons:** The `react-icons` library is used for icons.
*   **Charts:** The `recharts` library is used to create the charts on the History page.
*   **Step Counting:** The `@capacitor/motion` plugin is used to access the device's accelerometer for live step counting.

