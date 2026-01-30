const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

/* 1. Explicit collection books */
router.post("/books", async (req, res) => {
  await mongoose.connection.db.createCollection("books", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["title"],
        properties: {
          title: {
            bsonType: "string",
            minLength: 1
          }
        }
      }
    }
  });
  res.send("Books collection created");
});

/* 2. Implicit collection authors */
router.post("/authors", async (req, res) => {
  const authors = mongoose.connection.db.collection("authors");
  await authors.insertOne({ name: "George Orwell" });
  res.send("Authors collection created implicitly");
});

/* 3. Capped collection logs */
router.post("/logs/capped", async (req, res) => {
  await mongoose.connection.db.createCollection("logs", {
    capped: true,
    size: 1024 * 1024
  });
  res.send("Capped logs collection created");
});

/* 4. Index on books title */
router.post("/books/index", async (req, res) => {
  await mongoose.connection.db.collection("books").createIndex({ title: 1 });
  res.send("Index created on title");
});

module.exports = router;
