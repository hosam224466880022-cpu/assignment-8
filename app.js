const express = require("express");
const connectDB = require("./config/db");

const app = express();
connectDB();

app.use(express.json());
app.use("/collection", require("./routes/collection.routes"));
app.use("/books", require("./routes/book.routes"));

app.listen(3000, () => console.log("Server running on port 3000"));
