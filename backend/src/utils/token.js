const crypto = require("crypto");

function generateCheckinToken() {
  return `ckn_${crypto.randomBytes(12).toString("hex")}`;
}

function buildQrPayload(token) {
  return JSON.stringify({ v: 1, token });
}

module.exports = {
  generateCheckinToken,
  buildQrPayload
};
