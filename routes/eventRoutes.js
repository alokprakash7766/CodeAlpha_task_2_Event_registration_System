const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
    getAllEvents,
    getSingleEvent,
    createEvent,
    updateEvent,
    deleteEvent
} = require("../controllers/eventController");

// Get All Events
router.get("/", getAllEvents);

// Get Event Details
router.get("/:id", getSingleEvent);

// Create Event
router.post("/", auth, createEvent);

// Update Event
router.put("/:id", auth, updateEvent);

// Delete Event
router.delete("/:id", auth, deleteEvent);

module.exports = router;