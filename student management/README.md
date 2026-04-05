# Student Management System

## Overview
This is a **Student Management System** built using React.js, following the MVC (Model-View-Controller) design pattern. The application allows users to manage student records with full CRUD (Create, Read, Update, Delete) functionality. It uses LocalStorage for data persistence and includes a responsive, visually appealing UI styled with Bootstrap and custom CSS. Additional features like search and sort make the system practical and user-friendly.

## Features
- **CRUD Operations**: Add, edit, delete, and view student records.
- **React Router**: Seamless navigation between Home, Add Student, View Students, and a 404 page.
- **Form Validation**: Inline validation with user feedback for incorrect inputs.
- **Data Persistence**: Stores student data in LocalStorage for persistence across sessions.
- **Reusable Components**: Modular components like `Button`, `Card`, `StudentForm`, and `StudentList`.
- **Responsive Design**: Styled with Bootstrap and custom CSS for a modern, attractive UI.
- **Search Functionality**: Search students by name or roll number.
- **Sort Functionality**: Sort students by name, age, or class.
- **Enhanced UI**: Custom colors (blue, green, coral), gradients, shadows, hover effects, and a styled navbar.

## Setup Instructions
Follow these steps to set up and run the project locally:

1. Clone the repository or unzip the project folder.
2. Navigate to the project directory:
   ```
   cd student-management-system
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Start the development server:
   ```
   npm start
   ```
5. Open `http://localhost:3000` in your browser to view the app.

## Folder Structure

```
student-management-system/
 src/
   components/       # Reusable components
     Button.js     # Custom button component
     Card.js       # Card component for UI blocks
     StudentForm.js # Form for adding/editing students
     StudentList.js # Component to display student list
   pages/           # Route-specific pages
      Home.js      # Home page
      AddStudent.js # Page for adding students
      ViewStudents.js # Page for viewing and managing students
      NotFound.js  # 404 page for invalid routes
   utils/           # Helper functions
      storage.js   # LocalStorage utilities for data persistence
      App.js           # Route configuration and main layout
      index.js         # App entry point
      App.css          # Global styles for the app
      index.css        # Bootstrap overrides and custom styles
   package.json         # Project dependencies and scripts
   README.md            # Project documentation
```



## Design Choices
- **MVC Pattern**:
  - **Model**: LocalStorage (`utils/storage.js`) manages data persistence; `useState` and `useEffect` handle state management.
  - **View**: React components (`Button`, `Card`, `StudentForm`, `StudentList`) render the UI.
  - **Controller**: Logic in pages (`ViewStudents`, `AddStudent`) handles CRUD operations and user interactions.
- **UI/UX**:
  - Bootstrap ensures a responsive and clean design.
  - Custom CSS adds a modern look with a color palette (blue, green, coral), gradients, shadows, and hover effects.
  - A styled navbar with a gradient background enhances navigation.
  - Search and sort UI elements improve usability.
- **Validation**: Inline form validation prevents invalid submissions with clear error messages.
- **Routing**: React Router provides seamless navigation between pages.
- **Additional Features**:
  - Search by name or roll number for quick access to student records.
  - Sort by name, age, or class for better data organization.

## Technologies Used
- **React.js**: Frontend framework for building the UI.
- **React Router**: For client-side routing.
- **Bootstrap**: For responsive design and pre-built components.
- **LocalStorage**: For persisting student data.
- **CSS**: Custom styles for enhanced visuals.

## Submission
- **Submitted by**: Turab Hashmi, Manal Rana
- **Assignment**: SE203-T Assignment-6
- **Date**: 22-May-2025
