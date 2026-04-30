const express = require("express");
const router = express.Router();
const upload = require("../middleware/uploadMiddleware");
const { protect, admin } = require("../middleware/authMiddleware");

// Upload image
router.post("/", protect, admin, upload.single("image"), (req, res) => {
  res.send({
    message: "Image uploaded",
    image: `/uploads/${req.file.filename}`,
  });
});

module.exports = router;