const express = require("express");
const {
  getCurrentEvent,
  createEvent,
  addAttendee,
  getAttendees
} = require("../controllers/events.controller");

const router = express.Router();

router.get("/current", getCurrentEvent);
router.post("/", createEvent);
router.post("/:eventId/attendees", addAttendee);
router.get("/:eventId/attendees", getAttendees);

module.exports = router;
