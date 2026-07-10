const Registration = require("../models/Registration");

// Register Event
exports.registerEvent = async (req, res) => {

    try {

        const userId = req.user.id;
        const eventId = req.params.eventId;

        const alreadyRegistered = await Registration.findOne({
            user: userId,
            event: eventId
        });

        if (alreadyRegistered) {
            return res.status(400).json({
                success: false,
                message: "Already Registered"
            });
        }

        const registration = await Registration.create({
            user: userId,
            event: eventId
        });

        res.status(201).json({
            success: true,
            message: "Registration Successful",
            registration
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// My Registrations
exports.myRegistrations = async (req, res) => {

    try {

        const registrations = await Registration.find({
            user: req.user.id
        })
        .populate("event")
        .populate("user", "name email");

        res.status(200).json({
            success: true,
            registrations
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Cancel Registration
exports.cancelRegistration = async (req, res) => {

    try {

        const registration = await Registration.findById(req.params.id);

        if (!registration) {
            return res.status(404).json({
                success: false,
                message: "Registration Not Found"
            });
        }

        await Registration.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "Registration Cancelled Successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};