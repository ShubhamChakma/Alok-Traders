import { test } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";

import app from "../app.js";

test("Empty enquiries are rejected", async () => {
  const response = await request(app)
    .post("/api/enquiries")
    .send({});

  assert.equal(response.status, 400);
});

test("Customer enquiries are not public", async () => {
  const response = await request(app)
    .get("/api/enquiries");

  assert.equal(response.status, 401);
});