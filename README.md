# CineRoza — Movie Discovery App

Discover the magic of Studio Ghibli cinema with CineRoza, a movie discovery application that lets you explore films, search for your favourites, view detailed movie information, and build your personal watchlist.

## Overview

CineRoza is a responsive, JavaScript-based movie discovery application powered by the Studio Ghibli API. It provides a simple interface for exploring Studio Ghibli films and keeping track of movies you want to watch.

## Features

- **Movie Discovery:** Browse movies fetched dynamically from the Studio Ghibli API.
- **Live Search:** Search for movies by title with dynamically filtered results.
- **Personal Watchlist:** Save your favourite movies and remove them whenever you want.
- **Dynamic Bookmark Icons:** Bookmark icons visually reflect whether a movie is saved.
- **Movie Details Modal:** View additional information, including descriptions, ratings, runtime, director, producer, and release date.
- **Responsive Navigation:** Mobile-friendly navigation menu with an interactive hamburger icon.
- **Dynamic Movie Cards:** Movie information and posters are generated dynamically using JavaScript.

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive layout |
| JavaScript (ES6+) | Application logic and DOM manipulation |
| Fetch API | Retrieving movie data |
| Studio Ghibli API | Movie information and images |
| Font Awesome | Icons and visual elements |

## API Integration

CineRoza uses the Studio Ghibli API to retrieve movie information.

**API Endpoint:**
`https://ghibliapi.vercel.app/films/`

The Fetch API retrieves the movie data, which is then processed and dynamically displayed in the application.

## Project Structure

```text
CineRoza/
│
├── index.html
├── style.css
├── script.js
├── hero-sec-bg.webp
└── README.md
```

## Getting Started

Follow these steps to run the project locally.

**1. Clone the repository**

```bash
git clone YOUR_REPOSITORY_URL
```

**2. Navigate to the project directory**

```bash
cd CineRoza
```

**3. Open the project**

Open `index.html` in your browser or use the Live Server extension in VS Code.

**Note:** An internet connection is required to retrieve movie data from the external API and load the Font Awesome CDN resources.

## How It Works

1. The application fetches movie data from the Studio Ghibli API.
2. Retrieved movies are stored in a JavaScript array.
3. Movie cards are dynamically generated and displayed.
4. Users can search for movies by title.
5. Selected movies can be added to or removed from the watchlist.
6. Clicking a movie poster opens a detailed information modal.

## Current Limitations

- Watchlist data is stored in memory and resets when the page is refreshed.
- The application does not currently include user accounts or cloud-based data storage.

## Future Improvements

- Persistent watchlists using Local Storage.
- Genre-based filtering and sorting.
- Improved movie recommendations.
- Enhanced movie detail pages.
- Backend integration for user accounts and synchronized watchlists.

## Acknowledgements

- [Studio Ghibli API](https://ghibliapi.vercel.app/) — Movie data.
- [Font Awesome](https://fontawesome.com/) — Icons.


## Author

**Abdul Rehman**

Frontend Developer | JavaScript Enthusiast

---

If you enjoyed this project, consider giving the repository a ⭐ on GitHub!

**Built with passion and curiosity by Abdul Rehman.**



