import express from "express";

const app = express();
const PORT = 3000;

// Middleware to parse incoming JSON request bodies
app.use(express.json());

// Initial in-memory array of movies (Set C)
const movies = [
  {
    id: 1,
    title: "Space Voyager",
    language: "English",
    genre: "Sci-Fi",
    ticketPrice: 250,
    seatsAvailable: 40,
  },
  {
    id: 2,
    title: "Dil Ka Safar",
    language: "Hindi",
    genre: "Romance",
    ticketPrice: 200,
    seatsAvailable: 0,
  },
  {
    id: 3,
    title: "Laugh Riot",
    language: "Hindi",
    genre: "Comedy",
    ticketPrice: 180,
    seatsAvailable: 25,
  },
];

// ==========================================
// Q1: Basic HTML Routes
// ==========================================

// GET / - HTML welcome page
app.get("/", (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>Starlight Cinema</title>
      </head>
      <body>
        <h1>Welcome to Starlight Cinema</h1>
        <p>Book tickets, explore showtimes, and browse our latest movie listings.</p>
        <ul>
          <li><a href="/contact">Contact &amp; Show Timings</a></li>
          <li><a href="/movies">All Movies (JSON)</a></li>
          <li><a href="/movies/available">Available Movies (JSON)</a></li>
        </ul>
      </body>
    </html>
  `);
});

// GET /contact - Cinema name, address, and show timings in HTML
app.get("/contact", (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>Contact - Starlight Cinema</title>
      </head>
      <body>
        <h1>Starlight Cinema</h1>
        <p><strong>Address:</strong> 42 MG Road, Sector 14, Bengaluru - 560001</p>
        <h2>Show Timings</h2>
        <ul>
          <li>Morning Show: 10:00 AM</li>
          <li>Matinee Show: 1:30 PM</li>
          <li>Evening Show: 5:00 PM</li>
          <li>Night Show: 8:30 PM</li>
        </ul>
      </body>
    </html>
  `);
});

// ==========================================
// Q2: Movie Read Routes (GET)
// ==========================================

// GET /movies - Return all movies as JSON
app.get("/movies", (req, res) => {
  res.status(200).json(movies);
});

// GET /movies/available - Return movies with seatsAvailable > 0
// Defined BEFORE /movies/:id so "available" is not treated as an :id parameter
app.get("/movies/available", (req, res) => {
  const availableMovies = movies.filter((movie) => movie.seatsAvailable > 0);
  res.status(200).json(availableMovies);
});

// GET /movies/:id - Return a single movie by ID
app.get("/movies/:id", (req, res) => {
  const movieId = Number(req.params.id);
  const movie = movies.find((m) => m.id === movieId);

  if (!movie) {
    return res.status(404).json({ error: "Movie not found" });
  }

  res.status(200).json(movie);
});

// ==========================================
// Q3: Movie Create, Update, Delete Routes
// ==========================================

// POST /movies - Add a new movie
app.post("/movies", (req, res) => {
  const { id, title, language, genre, ticketPrice, seatsAvailable } = req.body;

  // Validate required fields
  if (
    id === undefined ||
    !title ||
    !language ||
    !genre ||
    ticketPrice === undefined ||
    seatsAvailable === undefined
  ) {
    return res.status(400).json({
      error:
        "Missing required fields: id, title, language, genre, ticketPrice, seatsAvailable",
    });
  }

  // Validate numeric fields
  if (typeof id !== "number" || Number.isNaN(id)) {
    return res.status(400).json({ error: "id must be a valid number" });
  }

  if (typeof ticketPrice !== "number" || Number.isNaN(ticketPrice) || ticketPrice <= 0) {
    return res.status(400).json({
      error: "ticketPrice must be a positive number",
    });
  }

  if (
    typeof seatsAvailable !== "number" ||
    Number.isNaN(seatsAvailable) ||
    seatsAvailable < 0
  ) {
    return res.status(400).json({
      error: "seatsAvailable must be a non-negative number",
    });
  }

  // Check for duplicate ID
  const existingMovie = movies.find((m) => m.id === id);
  if (existingMovie) {
    return res.status(409).json({ error: "Movie with this ID already exists" });
  }

  const newMovie = {
    id,
    title,
    language,
    genre,
    ticketPrice,
    seatsAvailable,
  };

  movies.push(newMovie);
  res.status(201).json({
    message: "Movie added successfully",
    movie: newMovie,
  });
});

// PUT /movies/:id - Update movie details without changing ID
app.put("/movies/:id", (req, res) => {
  const movieId = Number(req.params.id);
  const movie = movies.find((m) => m.id === movieId);

  if (!movie) {
    return res.status(404).json({ error: "Movie not found" });
  }

  const { title, language, genre, ticketPrice, seatsAvailable } = req.body;

  // Validate ticketPrice if provided
  if (
    ticketPrice !== undefined &&
    (typeof ticketPrice !== "number" || Number.isNaN(ticketPrice) || ticketPrice <= 0)
  ) {
    return res.status(400).json({
      error: "ticketPrice must be a positive number",
    });
  }

  // Validate seatsAvailable if provided
  if (
    seatsAvailable !== undefined &&
    (typeof seatsAvailable !== "number" ||
      Number.isNaN(seatsAvailable) ||
      seatsAvailable < 0)
  ) {
    return res.status(400).json({
      error: "seatsAvailable must be a non-negative number",
    });
  }

  // Update allowed fields while keeping movie.id unchanged
  if (title !== undefined) movie.title = title;
  if (language !== undefined) movie.language = language;
  if (genre !== undefined) movie.genre = genre;
  if (ticketPrice !== undefined) movie.ticketPrice = ticketPrice;
  if (seatsAvailable !== undefined) movie.seatsAvailable = seatsAvailable;

  res.status(200).json(movie);
});

// DELETE /movies/:id - Delete a movie by ID
app.delete("/movies/:id", (req, res) => {
  const movieId = Number(req.params.id);
  const movieIndex = movies.findIndex((m) => m.id === movieId);

  if (movieIndex === -1) {
    return res.status(404).json({ error: "Movie not found" });
  }

  const [deletedMovie] = movies.splice(movieIndex, 1);
  res.status(200).json({ message: "Movie deleted", movie: deletedMovie });
});

// ==========================================
// Q4: 404 & Error-Handling Middleware
// ==========================================

// Catch-all handler for unknown routes (returns 404 JSON)
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Global error-handling middleware
app.use((err, req, res, next) => {
  // Handle invalid JSON syntax errors from express.json()
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "Invalid JSON payload" });
  }

  console.error("Server error:", err);
  res.status(500).json({ error: "Internal server error" });
});

// Start the Express server
app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});

export default app;
