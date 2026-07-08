import request from "supertest";
import app from "../app.js";

describe("Authentication", () => {
  test("Register success", async () => {
    const res = await request(app).post("/api/auth/register").send({
      name: "Hoan",
      email: "hoan@gmail.com",
      password: "123456",
    });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.token).toBeDefined();
  });

  test("Duplicate email", async () => {
    await request(app).post("/api/auth/register").send({
      name: "Hoan",
      email: "test@gmail.com",
      password: "123456",
    });

    const res = await request(app).post("/api/auth/register").send({
      name: "Hoan",
      email: "test@gmail.com",
      password: "123456",
    });

    expect(res.statusCode).toBe(400);
  });
});
