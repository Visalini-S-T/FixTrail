const crypto = require("crypto");
const normalizeError = require("./normalizeError");

function generateFingerprint(errorLog) {
  const normalizedLog = normalizeError(errorLog);

  return crypto
    .createHash("sha256")
    .update(normalizedLog)
    .digest("hex");
}

module.exports = generateFingerprint;
