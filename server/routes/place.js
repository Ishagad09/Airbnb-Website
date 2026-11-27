const express = require("express");
const router = express.Router();
const { isLoggedIn } = require("../middleware/user");

const {
  addPlace,
  updatePlace,
  singlePlace,
  userPlaces,
  searchPlaces,
} = require("../controllers/PlaceController");

router.route("/add-place").post(isLoggedIn, addPlace);
router.route("/user-places").get(isLoggedIn, userPlaces);
router.route("/update-place").put(isLoggedIn, updatePlace);
router.route("/:id").get(singlePlace);
router.route("/search/:key").get(searchPlaces);

module.exports = router;
