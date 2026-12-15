
const request = require("supertest");
const app = require("../server");

describe("FixTrail API Authentication Tests", () => {
  test("GET / should return the welcome message", async () => {
    const response = await request(app).get("/");

    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe("Welcome to FixTrail API!");
  });

  test("GET /api/errors should reject requests without a token", async () => {
    const response = await request(app).get("/api/errors");

    expect(response.statusCode).toBe(401);
    expect(response.body.message).toBe(
      "Authentication required. Please log in."
    );
  });

  test("GET /api/errors should reject an invalid token", async () => {
    const response = await request(app)
      .get("/api/errors")
      .set("Authorization", "Bearer invalid-token");

    expect(response.statusCode).toBe(401);
    expect(response.body.message).toBe("Invalid or expired token");
  });
});
