const express = require("express");

const app = express();

const cors = require("cors");

const userRoutes = require("./routes/userRoutes");
const boookRoutes = require("./routes/bookRoutes");

app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");
app.set("views", "./views");
// app.use("/", (req, res) => {
//   res.render("index", { name: "Nithin" });
// });

app.use("/api/users", userRoutes);
app.use("/api/books", boookRoutes);

app.use((req, res, next) => {
  res.status(404).json({ error: "Route not found" });
});
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.statusCode || 500).json({
    error: err.message || "Internal Server Error",
  });
});
app.listen(3000, () => {
  console.log("port is running on 3000");
});
