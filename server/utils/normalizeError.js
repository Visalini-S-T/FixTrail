function normalizeError(errorLog) {
  if (typeof errorLog !== "string" || !errorLog.trim()) {
    throw new Error("Error log must be a non-empty string");
  }

  let normalized = errorLog;

  // Remove timestamps
  normalized = normalized.replace(
    /\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}:\d{2}(?:\.\d+)?Z?/g,
    "<TIMESTAMP>"
  );

  // Replace UUIDs
  normalized = normalized.replace(
    /\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/gi,
    "<UUID>"
  );

  // Replace common request IDs
  normalized = normalized.replace(
    /(requestId|request_id|traceId|trace_id)(\s*[:=]\s*)[a-zA-Z0-9_-]+/gi,
    "$1$2<REQUEST_ID>"
  );

  // Replace file line and column numbers
  normalized = normalized.replace(
    /(:\d+:\d+)(?=\)?(?:\s|$))/g,
    ":<LINE>:<COLUMN>"
  );

  return normalized.trim().replace(/\s+/g, " ");
}

module.exports = normalizeError;
