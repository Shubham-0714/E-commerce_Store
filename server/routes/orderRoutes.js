const express = require("express");
const router = express.Router();

const {
  addOrderItems,
  getMyOrders,
  updateOrderToPaid,
  updateOrderToDelivered,
} = require("../controllers/orderController");

const { protect, admin } = require("../middleware/authMiddleware");

// Create order
router.post("/", protect, addOrderItems);

// Get user orders
router.get("/myorders", protect, getMyOrders);

// Mark as paid
router.put("/:id/pay", protect, updateOrderToPaid);

// Mark as delivered (admin)
router.put("/:id/deliver", protect, admin, updateOrderToDelivered);

module.exports = router;