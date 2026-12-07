import { test } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";

import app from "../app.js";

test("Product creation requires administrator", async () => {
  const response = await request(app)
    .post("/api/products")
    .send({ name: "Test Product" });

  assert.equal(response.status, 401);
});

test("Product deletion requires administrator", async () => {
  const response = await request(app)
    .delete("/api/products/123");

  assert.equal(response.status, 401);
});