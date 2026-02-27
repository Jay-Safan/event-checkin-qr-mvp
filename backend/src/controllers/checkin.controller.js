const { Attendee } = require("../models/attendee.model");

async function checkin(req, res, next) {
  try {
    const { token } = req.body;

    if (!token || typeof token !== "string") {
      return res.status(400).json({ error: "Invalid QR payload or token" });
    }

    const now = new Date();

    const updated = await Attendee.findOneAndUpdate(
      { checkinToken: token, checkedInAt: null },
      { $set: { checkedInAt: now, updatedAt: now } },
      { new: true }
    );

    if (updated) {
      return res.status(200).json({
        status: "checked_in",
        attendee: {
          id: String(updated._id),
          name: updated.name,
          checkedInAt: updated.checkedInAt
        }
      });
    }

    const existing = await Attendee.findOne({ checkinToken: token });
    if (!existing) {
      return res.status(404).json({ error: "Token not found" });
    }

    return res.status(409).json({ error: "Attendee already checked in" });
  } catch (error) {
    next(error);
  }
}

module.exports = { checkin };
