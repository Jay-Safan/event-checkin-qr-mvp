const mongoose = require("mongoose");
const { Event } = require("../models/event.model");
const { Attendee } = require("../models/attendee.model");
const { generateCheckinToken, buildQrPayload } = require("../utils/token");

async function getCurrentEvent(req, res, next) {
  try {
    const event = await Event.findOne().sort({ createdAt: -1 });

    if (!event) {
      return res.status(200).json({ event: null });
    }

    return res.status(200).json({
      event: {
        id: String(event._id),
        name: event.name,
        date: event.date,
        location: event.location
      }
    });
  } catch (error) {
    next(error);
  }
}

async function createEvent(req, res, next) {
  try {
    const { name, date, location } = req.body;

    if (!name || !String(name).trim()) {
      return res.status(400).json({ error: "name is required" });
    }

    const existingCount = await Event.countDocuments({});
    if (existingCount > 0) {
      return res.status(409).json({ error: "MVP supports one event only" });
    }

    const event = await Event.create({
      name: String(name).trim(),
      date: date || null,
      location: location || ""
    });

    return res.status(201).json({
      event: {
        id: String(event._id),
        name: event.name,
        date: event.date,
        location: event.location
      }
    });
  } catch (error) {
    next(error);
  }
}

async function addAttendee(req, res, next) {
  try {
    const { eventId } = req.params;
    const { name, email } = req.body;

    if (!mongoose.Types.ObjectId.isValid(eventId)) {
      return res.status(400).json({ error: "Invalid eventId" });
    }

    if (!name || !String(name).trim()) {
      return res.status(400).json({ error: "name is required" });
    }

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ error: "Event not found" });
    }

    const token = generateCheckinToken();

    const attendee = await Attendee.create({
      eventId: event._id,
      name: String(name).trim(),
      email: email || "",
      checkinToken: token
    });

    return res.status(201).json({
      attendee: {
        id: String(attendee._id),
        eventId: String(attendee.eventId),
        name: attendee.name,
        email: attendee.email,
        checkedInAt: attendee.checkedInAt,
        qrPayload: buildQrPayload(attendee.checkinToken)
      }
    });
  } catch (error) {
    if (error && error.code === 11000) {
      return res.status(409).json({ error: "Token collision, please retry" });
    }
    next(error);
  }
}

async function getAttendees(req, res, next) {
  try {
    const { eventId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(eventId)) {
      return res.status(400).json({ error: "Invalid eventId" });
    }

    const attendees = await Attendee.find({ eventId }).sort({ createdAt: 1 });

    return res.status(200).json({
      attendees: attendees.map((a) => ({
        id: String(a._id),
        name: a.name,
        email: a.email,
        checkedInAt: a.checkedInAt,
        checkedIn: Boolean(a.checkedInAt),
        qrPayload: buildQrPayload(a.checkinToken)
      }))
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getCurrentEvent,
  createEvent,
  addAttendee,
  getAttendees
};
