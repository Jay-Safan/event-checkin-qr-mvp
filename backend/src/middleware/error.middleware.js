function notFoundHandler(req, res) {
  res.status(404).json({ error: "Route not found" });
}

function errorHandler(err, req, res, next) {
  console.error(err);
  const message = err && err.message ? err.message : "Internal server error";
  res.status(500).json({ error: message });
}

module.exports = {
  notFoundHandler,
  errorHandler
};
