const express = require("express");
const router = express.Router();
const { isLoggedIn } = require("../middleware/user");

const {
  createBookings,
  getBookings,
  cancelBooking,
} = require("../controllers/bookingController");

router.route("/").post(isLoggedIn, createBookings)
router.route("/").get(isLoggedIn, getBookings);
router.route("/").delete(isLoggedIn, cancelBooking);

module.exports = router;
