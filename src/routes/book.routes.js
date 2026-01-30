const express = require("express");
const Book = require("../models/Book");
const Log = require("../models/Log");
const router = express.Router();

/* 5. Insert one book */
router.post("/", async (req, res) => {
  const book = await Book.create(req.body);
  res.json(book);
});

/* 6. Insert many books */
router.post("/batch", async (req, res) => {
  const books = await Book.insertMany(req.body);
  res.json(books);
});

/* 7. Insert log */
router.post("/logs", async (req, res) => {
  const log = await Log.create(req.body);
  res.json(log);
});

/* 8. Update book year */
router.patch("/:title", async (req, res) => {
  await Book.updateOne(
    { title: req.params.title },
    { $set: { year: 2022 } }
  );
  res.send("Book updated");
});

/* 9. Find by title */
router.get("/title", async (req, res) => {
  const book = await Book.findOne({ title: req.query.title });
  res.json(book);
});

/* 10. Between years */
router.get("/year", async (req, res) => {
  const books = await Book.find({
    year: { $gte: +req.query.from, $lte: +req.query.to }
  });
  res.json(books);
});

/* 11. Genre includes */
router.get("/genre", async (req, res) => {
  const books = await Book.find({ genres: req.query.genre });
  res.json(books);
});

/* 12. Skip & Limit */
router.get("/skip-limit", async (req, res) => {
  const books = await Book.find()
    .sort({ year: -1 })
    .skip(2)
    .limit(3);
  res.json(books);
});

/* 13. Year integer */
router.get("/year-integer", async (req, res) => {
  const books = await Book.find({ year: { $type: "int" } });
  res.json(books);
});

/* 14. Exclude genres */
router.get("/exclude-genres", async (req, res) => {
  const books = await Book.find({
    genres: { $nin: ["Horror", "Science Fiction"] }
  });
  res.json(books);
});

/* 15. Delete before year */
router.delete("/before-year", async (req, res) => {
  await Book.deleteMany({ year: { $lt: +req.query.year } });
  res.send("Deleted");
});

/* 16. Aggregate 1 */
router.get("/aggregate1", async (req, res) => {
  const result = await Book.aggregate([
    { $match: { year: { $gt: 2000 } } },
    { $sort: { year: -1 } }
  ]);
  res.json(result);
});

/* 17. Aggregate 2 */
router.get("/aggregate2", async (req, res) => {
  const result = await Book.aggregate([
    { $match: { year: { $gt: 2000 } } },
    { $project: { title: 1, author: 1, year: 1, _id: 0 } }
  ]);
  res.json(result);
});

/* 18. Aggregate 3 */
router.get("/aggregate3", async (req, res) => {
  const result = await Book.aggregate([
    { $unwind: "$genres" }
  ]);
  res.json(result);
});

/* 19. Aggregate 4 */
router.get("/aggregate4", async (req, res) => {
  const result = await Book.aggregate([
    {
      $lookup: {
        from: "logs",
        localField: "_id",
        foreignField: "_id",
        as: "logs"
      }
    }
  ]);
  res.json(result);
});

module.exports = router;
