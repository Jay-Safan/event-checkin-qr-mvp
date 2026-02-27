const mongoose = require("mongoose");

const dbStatus = {
  connected: false,
  state: "disconnected",
  lastError: null
};

function updateDbState(state, lastError = null) {
  dbStatus.state = state;
  dbStatus.connected = state === "connected";
  dbStatus.lastError = lastError;
}

mongoose.connection.on("connected", () => {
  updateDbState("connected");
});

mongoose.connection.on("disconnected", () => {
  updateDbState("disconnected");
});

mongoose.connection.on("error", (error) => {
  updateDbState("error", error.message);
});

async function connectMongo(uri) {
  if (!uri) {
    throw new Error("Missing MONGODB_URI");
  }

  updateDbState("connecting");

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 8000,
      connectTimeoutMS: 8000
    });
  } catch (err) {
    updateDbState("error", err.message);
    throw err;
  }
}

function getDbStatus() {
  return { ...dbStatus };
}

module.exports = {
  connectMongo,
  getDbStatus
};