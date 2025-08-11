const express = require("express");
const {
  getAllUsers,
  createUser,
  getUser,
  updateUser,
} = require("../controllers/userControllers");

const router = express.Router();

router.get("/", getAllUsers);
router.post("/", createUser);
router.get("/:id", getUser);
router.patch("/:id", updateUser);

module.exports = router;
