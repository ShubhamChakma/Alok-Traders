import { test } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";

import app from "../app.js";

test("Admin profile requires authentication", async () => {
  const response = await request(app)
    .get("/api/auth/me");

  assert.equal(response.status, 401);
});

test("Invalid login body is rejected", async () => {
  const response = await request(app)
    .post("/api/auth/login")
    .send({});

  assert.equal(response.status, 400);
});