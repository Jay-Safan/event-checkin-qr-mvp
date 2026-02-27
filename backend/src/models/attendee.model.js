const mongoose = require("mongoose");

const attendeeSchema = new mongoose.Schema(
  {
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
      index: true
    },
    name: { type: String, required: true, trim: true },
    email: { type: String, default: "", trim: true },
    checkinToken: { type: String, required: true, unique: true, index: true },
    checkedInAt: { type: Date, default: null }
  },
  { timestamps: true }
);

const Attendee = mongoose.model("Attendee", attendeeSchema);

module.exports = { Attendee };
