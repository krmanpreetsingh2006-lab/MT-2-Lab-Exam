# MT2-LABEXAM

**Cinema Ticket Booking Application** — Full Stack Development MT2 Lab Examination project built with Node.js, Express.js (ES6 Modules), and MongoDB (`mongosh`).

## Student Details
- **Student Name:** Manpreet Singh
- **Roll Number:** 2500320230045

## Project Details
- **Project Name:** MT2-LABEXAM
- **Subject:** Full Stack Development
- **Project Title:** Cinema Ticket Booking Application
- **Technologies Used:** Node.js, Express.js, MongoDB

## Project Structure

```text
MT2-LABEXAM/
├── package.json
├── package-lock.json
├── .gitignore
├── README.md
├── expressApp.js
├── cinema.mongodb.js
└── screenshots/
```

## Setup Instructions

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the Express server**

   ```bash
   npm start
   ```

   Or directly with Node.js:

   ```bash
   node expressApp.js
   ```

   The server listens on `http://localhost:3000`.

## Part A: Express.js API Endpoints (`expressApp.js`)

### Q1: HTML Routes
- `GET /` — Returns the HTML welcome page.
- `GET /contact` — Returns cinema name, address, and show timings in HTML.

### Q2: Movie Read Routes (JSON)
- `GET /movies` — Returns all movies.
- `GET /movies/available` — Returns movies with `seatsAvailable > 0` (defined before `/movies/:id`).
- `GET /movies/:id` — Returns a movie by ID, or `404` if not found.

### Q3: Movie Write Routes (JSON)
- `POST /movies` — Adds a new movie.
  - `201` on success.
  - `400` if required fields are missing or `ticketPrice` / `seatsAvailable` / `id` is invalid (`ticketPrice` must be `> 0`).
  - `409` if a movie with the same `id` already exists.
- `PUT /movies/:id` — Updates movie details without changing `id`. Returns `200` or `404` (or `400` for invalid field values).
- `DELETE /movies/:id` — Deletes a movie by ID. Returns `200` or `404`.

### Q4: Error Handling
- Unknown routes return `404` JSON (`{ "error": "Route not found" }`).
- Malformed JSON request bodies return `400` JSON (`{ "error": "Invalid JSON payload" }`).
- Unhandled server errors return `500` JSON (`{ "error": "Internal server error" }`).

## Part B: MongoDB Execution Instructions (`cinema.mongodb.js`)

Ensure MongoDB (`mongod`) is running locally on `127.0.0.1:27017`, then run:

```bash
mongosh cinema.mongodb.js
```

### Queries Included
- **Q5:** Insert movie ID `7` (`Time Loop`) and display all Hindi movies.
- **Q6:** Display only `title` and `ticketPrice` for movies with `ticketPrice` between `180` and `230` inclusive.
- **Q7:** Find `Comedy` and `Drama` movies with `seatsAvailable > 20`, sorted by `title` ascending.
- **Q8:** Increase `ticketPrice` of every `English` movie by `20`, and add `"blockbuster"` tag to movie ID `1` using `$addToSet`.
- **Q9:** Execute a single `bulkWrite()` call in order:
  1. Insert movie with ID `8`.
  2. Reduce `seatsAvailable` of movie ID `3` by `2`.
  3. Upsert movie ID `25` with `ticketPrice: 260`.
  4. Delete all movies with `seatsAvailable: 0`.

## Screenshots

Place your execution screenshots in the `screenshots/` directory before pushing and submitting:
- Running Express server terminal output
- Browser HTML pages (`/` and `/contact`)
- Postman `GET`, `POST`, `PUT`, and `DELETE` requests
- One error response (e.g., `400` or `404`)
- Output of each MongoDB query (`Q5`–`Q9`)
