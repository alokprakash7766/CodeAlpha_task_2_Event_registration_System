const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
    registerEvent,
    myRegistrations,
    cancelRegistration
} = require("../controllers/registrationController");

// Register for Event
router.post("/:eventId", auth, registerEvent);

// View My Registrations
router.get("/my", auth, myRegistrations);

// Cancel Registration
router.delete("/:id", auth, cancelRegistration);

module.exports = router;