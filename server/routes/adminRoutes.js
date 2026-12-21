
const express = require("express");
const router = express.Router();

const Booking = require("../models/Booking");
const Table = require("../models/Table");
const User = require("../models/User");

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");

// Protect every route in this file
router.use(protect, adminOnly);

// ADMIN DASHBOARD STATISTICS
router.get("/stats", async (req, res) => {
  try {
    const [
      totalBookings,
      confirmedBookings,
      cancelledBookings,
      todayBookings,
      totalTables,
      totalCustomers,
    ] = await Promise.all([
      Booking.countDocuments(),
      Booking.countDocuments({ status: "confirmed" }),
      Booking.countDocuments({ status: "cancelled" }),
      Booking.countDocuments({
        date: new Date().toISOString().split("T")[0],
        status: "confirmed",
      }),
      Table.countDocuments(),
      User.countDocuments({ role: "customer" }),
    ]);

    res.json({
      totalBookings,
      confirmedBookings,
      cancelledBookings,
      todayBookings,
      totalTables,
      totalCustomers,
    });
  } catch (error) {
    console.error("Admin stats error:", error);
    res.status(500).json({
      message: "Failed to load dashboard statistics.",
    });
  }
});

// GET ALL BOOKINGS
router.get("/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("user", "name email")
      .populate("table")
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    console.error("Admin bookings error:", error);
    res.status(500).json({
      message: "Failed to load bookings.",
    });
  }
});

// GET ALL TABLES
router.get("/tables", async (req, res) => {
  try {
    const tables = await Table.find().sort({ createdAt: -1 });
    res.json(tables);
  } catch (error) {
    console.error("Admin tables error:", error);
    res.status(500).json({
      message: "Failed to load tables.",
    });
  }
});

module.exports = router;
