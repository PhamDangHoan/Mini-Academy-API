import request from "supertest";
import app from "../app.js";
import Course from "../models/Course.js";

beforeEach(async () => {
  await Course.deleteMany({});

  await Course.create([
    {
      title: "NodeJS",
      description: "NodeJS Basic",
      instructor: "Hoan",
      price: 500000,
    },
    {
      title: "ReactJS",
      description: "ReactJS Complete Course",
      instructor: "Nam",
      price: 700000,
    },
  ]);
});

describe("Course API", () => {
  test("GET /api/courses", async () => {
    const res = await request(app).get("/api/courses");

    expect(res.statusCode).toBe(200);

    expect(res.body.success).toBe(true);

    expect(Array.isArray(res.body.data)).toBe(true);
  });

  test("Search course", async () => {
    const res = await request(app).get("/api/courses?search=node");

    expect(res.statusCode).toBe(200);

    expect(res.body.data.length).toBe(1);
  });
});
