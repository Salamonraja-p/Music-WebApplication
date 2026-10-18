# R#  Music-Web Application

## Overview

Inklidox Music is a React-based music library application built with Vite. Users can register and log in, add songs, browse a responsive collection, search songs by name, and persist data in the browser using LocalStorage.

## Features

- User registration and login with LocalStorage
- Add songs with name, artist, YouTube URL, and image URL
- Browse songs using responsive cards
- Search songs by name
- Delete songs and persist changes locally
- Pagination on the music management page
- Responsive layout with reusable header, sidebar, and song card components

## Technologies Used

- React 19
- Vite
- JavaScript (ES6+)
- React Router
- React Icons
- Tailwind CSS
- LocalStorage

## Project Structure

```text
src/
├── components/   # Header, layout, sidebar, and song card components
├── pages/        # Home, login, register, and music pages
├── utils/        # Authentication and song LocalStorage helpers
├── App.jsx       # Application routes
└── main.jsx      # React entry point
```

## Available Routes

- `/` — Login page
- `/register` — Registration page
- `/home` — Song browsing page
- `/music` — Song management page

## Getting Started

```bash
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## Other Commands

```bash
npm run build   # Create a production build
npm run lint    # Run ESLint
```

## LocalStorage Data

- `users` — registered users
- `currentUser` — current login session
- `songs` — saved music entries

## Future Improvements

- Add edit functionality to the music interface
- Add protected routes
- Add delete confirmation
- Add playlists and favorites
- Replace LocalStorage with a backend database

## Author

Salamonraja P  
LinkedIn: [https://www.linkedin.com/in/salamonrajap/](https://www.linkedin.com/in/salamonrajap/)

## License

This project is intended for educational purposes.
