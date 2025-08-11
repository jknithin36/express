const express = require("express");
const { getAllUsers } = require("../controllers/userControllers");
const router = express.Router();

router.get("/", getAllUsers);

router.post("/", (req, res) => {
  res.json({
    message: "user Received",
    data: req.body,
  });
});

module.exports = router;
