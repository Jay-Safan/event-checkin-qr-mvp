const express = require("express");
const cors = require("cors");

const eventsRoutes = require("./routes/events.routes");
const checkinRoutes = require("./routes/checkin.routes");
const { getDbStatus } = require("./db/mongo");
const { notFoundHandler, errorHandler } = require("./middleware/error.middleware");

const app = express();
const isDev = process.env.NODE_ENV !== "production";

if (isDev) {
  app.use(cors());
} else {
  app.use(
    cors({
      origin: ["http://localhost:5173"]
    })
  );
}

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    db: getDbStatus()
  });
});

app.use("/events", eventsRoutes);
app.use("/checkin", checkinRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = { app };
