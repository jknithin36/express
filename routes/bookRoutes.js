const express = require("express");
const {
  getAllBooks,
  getBook,
  createBook,
  updateBook,
  deleteBook,
} = require("../controllers/bookControllers");
const router = express.Router();

router.get("/", getAllBooks);
router.post("/", createBook);
router.get("/:id", getBook);
router.patch("/:id", updateBook);
router.delete("/:id", deleteBook);
module.exports = router;
