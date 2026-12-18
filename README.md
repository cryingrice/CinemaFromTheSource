Cinema From The Source
------------------------
A React frontend for a movie-review app. Browse movies by critic rating or release date, then open a movie to see its details and critic reviews.
## Features

- Browse movies sorted by critic rating and release date
- View movie details, including synopsis, release date, runtime, and reviews
- See loading, error, and empty states when retrieving movie data

## Built with

- React and TypeScript
- Vite
- React Router
- Tailwind CSS and Bootstrap

## Getting started

### Prerequisites

- Node.js and npm
- The movie API running locally (see [API configuration](#api-configuration))

### Install and run

```bash
npm install
npm run dev
```
The frontend requests data from https://localhost:7243/api/movies. The API must be running and its HTTPS development certificate trusted by your browser.
It expects these endpoints:
•	GET /api/movies — movie list
•	GET /api/movies/{id} — movie details and critic reviews
If your API uses a different address, update API_URL in src/components/Home.tsx and src/components/MovieDetails.tsx.
