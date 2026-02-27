const { app } = require("./app");
const { env } = require("./config/env");
const { connectMongo } = require("./db/mongo");

async function start() {
  try {
    await connectMongo(env.MONGODB_URI);
    console.log("Mongo connected, starting server...");

    app.listen(env.PORT, "0.0.0.0", () => {
      console.log(`API running on http://0.0.0.0:${env.PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
}

start();