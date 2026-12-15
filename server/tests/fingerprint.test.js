
const generateFingerprint = require("../utils/fingerprint");
const normalizeError = require("../utils/normalizeError");

describe("Error Fingerprint Tests", () => {
  test("should generate a 64-character SHA-256 fingerprint", () => {
    const result = generateFingerprint("Database connection failed");

    expect(result).toHaveLength(64);
    expect(result).toMatch(/^[a-f0-9]{64}$/);
  });

  test("should generate the same fingerprint for identical errors", () => {
    const error1 = "Database connection failed";
    const error2 = "Database connection failed";

    expect(generateFingerprint(error1)).toBe(
      generateFingerprint(error2)
    );
  });

  test("should generate different fingerprints for different errors", () => {
    const error1 = "Database connection failed";
    const error2 = "Authentication failed";

    expect(generateFingerprint(error1)).not.toBe(
      generateFingerprint(error2)
    );
  });

  test("should ignore different timestamps when generating fingerprints", () => {
    const error1 = "Error at 2026-12-15T10:30:00Z";
    const error2 = "Error at 2026-12-16T11:45:00Z";

    expect(generateFingerprint(error1)).toBe(
      generateFingerprint(error2)
    );
  });

  test("should normalize extra whitespace", () => {
    expect(normalizeError("Database   connection   failed")).toBe(
      normalizeError("Database connection failed")
    );
  });

  test("should reject empty error logs", () => {
    expect(() => generateFingerprint("")).toThrow(
      "Error log must be a non-empty string"
    );
  });
});
