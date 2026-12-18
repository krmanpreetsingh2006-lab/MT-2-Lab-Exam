// ==========================================
// PART B: MongoDB Cinema Operations (mongosh)
// Run with: mongosh cinema.mongodb.js
// ==========================================

// Switch to cinemaDB database
use("cinemaDB");

// Reset movies collection for a clean, repeatable run
db.movies.drop();

// Create the movies collection and insert the exact initial 6 movie records from Set C PDF
db.movies.insertMany([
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
  {
    id: 4,
    title: "Dark Alley",
    language: "English",
    genre: "Thriller",
    ticketPrice: 220,
    seatsAvailable: 10,
  },
  {
    id: 5,
    title: "Gaon Ki Kahani",
    language: "Hindi",
    genre: "Drama",
    ticketPrice: 150,
    seatsAvailable: 30,
  },
  {
    id: 6,
    title: "Jungle Quest",
    language: "English",
    genre: "Adventure",
    ticketPrice: 230,
    seatsAvailable: 0,
  },
]);

print("=== Initial 6 Movies Inserted ===");
printjson(db.movies.find().toArray());

// ==========================================
// Q5: Insert movie ID 7 ("Time Loop") and display all Hindi movies
// ==========================================
db.movies.insertOne({
  id: 7,
  title: "Time Loop",
  language: "Hindi",
  genre: "Sci-Fi",
  ticketPrice: 210,
  seatsAvailable: 35,
});

print("=== Q5: All Hindi Movies ===");
printjson(db.movies.find({ language: "Hindi" }).toArray());

// ==========================================
// Q6: Display only title and ticketPrice for movies with ticketPrice between 180 and 230 inclusive
// ==========================================
print("=== Q6: Movies with ticketPrice between 180 and 230 ===");
printjson(
  db.movies
    .find(
      { ticketPrice: { $gte: 180, $lte: 230 } },
      { _id: 0, title: 1, ticketPrice: 1 }
    )
    .toArray()
);

// ==========================================
// Q7: Find Comedy and Drama movies with > 20 available seats, sorted by title ascending
// ==========================================
print("=== Q7: Comedy & Drama Movies with > 20 Seats (Sorted by Title) ===");
printjson(
  db.movies
    .find({
      genre: { $in: ["Comedy", "Drama"] },
      seatsAvailable: { $gt: 20 },
    })
    .sort({ title: 1 })
    .toArray()
);

// ==========================================
// Q8: Increase ticketPrice of every English movie by 20, and add "blockbuster" tag to movie ID 1
// ==========================================
db.movies.updateMany(
  { language: "English" },
  { $inc: { ticketPrice: 20 } }
);

db.movies.updateOne(
  { id: 1 },
  { $addToSet: { tags: "blockbuster" } }
);

print("=== Q8: After Price Increase (English) & Blockbuster Tag (ID 1) ===");
printjson(db.movies.find().toArray());

// ==========================================
// Q9: Single bulkWrite() call with 4 operations in order
// ==========================================
const bulkResult = db.movies.bulkWrite([
  // 1. Insert movie with ID 8
  {
    insertOne: {
      document: {
        id: 8,
        title: "Midnight Express",
        language: "English",
        genre: "Thriller",
        ticketPrice: 200,
        seatsAvailable: 18,
      },
    },
  },
  // 2. Reduce seatsAvailable of movie ID 3 by 2
  {
    updateOne: {
      filter: { id: 3 },
      update: { $inc: { seatsAvailable: -2 } },
    },
  },
  // 3. Upsert movie ID 25 with ticketPrice 260
  {
    updateOne: {
      filter: { id: 25 },
      update: {
        $set: { ticketPrice: 260 },
        $setOnInsert: { id: 25 },
      },
      upsert: true,
    },
  },
  // 4. Delete all movies with zero seatsAvailable
  {
    deleteMany: {
      filter: { seatsAvailable: 0 },
    },
  },
]);

print("=== Q9: bulkWrite() Result ===");
printjson(bulkResult);

print("=== Final Movies Collection ===");
printjson(db.movies.find().toArray());
