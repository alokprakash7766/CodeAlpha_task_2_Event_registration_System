const Event = require("../models/Events.js");
// Get All Events
exports.getAllEvents = async (req, res) => {

    try {

        const events = await Event.find();

        res.status(200).json({
            success: true,
            events
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Get Single Event
exports.getSingleEvent = async (req, res) => {

    try {

        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({
                success: false,
                message: "Event Not Found"
            });
        }

        res.status(200).json({
            success: true,
            event
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Create Event
exports.createEvent = async (req, res) => {

    try {

        const event = await Event.create(req.body);

        res.status(201).json({
            success: true,
            message: "Event Created Successfully",
            event
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Update Event
exports.updateEvent = async (req, res) => {

    try {

        const event = await Event.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!event) {
            return res.status(404).json({
                success: false,
                message: "Event Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Event Updated",
            event
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Delete Event
exports.deleteEvent = async (req, res) => {

    try {

        const event = await Event.findByIdAndDelete(req.params.id);

        if (!event) {
            return res.status(404).json({
                success: false,
                message: "Event Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Event Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};