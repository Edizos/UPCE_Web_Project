import test from "node:test";
import assert from "node:assert/strict";

const BASE_URL = process.env.TEST_URL || "http://localhost:3001";

test("GET /api/health returns ok", async () => {
  const res = await fetch(`${BASE_URL}/api/health`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.status, "ok");
});

test("GET /api/club returns club info and subteams", async () => {
  const res = await fetch(`${BASE_URL}/api/club`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.name, "IKU Roverium");
  assert.ok(Array.isArray(body.subteams));
});

test("GET /api/posts returns seeded posts array", async () => {
  const res = await fetch(`${BASE_URL}/api/posts`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.ok(Array.isArray(body));
  assert.ok(body.length >= 1);
});

test("GET /api/applications requires authentication", async () => {
  const res = await fetch(`${BASE_URL}/api/applications`);
  assert.equal(res.status, 401);
});

test("POST /api/auth/login returns JWT token for default admin", async () => {
  const res = await fetch(`${BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: "admin@roverium.iku.edu.tr",
      password: "Roverium2026!",
    }),
  });
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.ok(body.token);
  assert.equal(body.user.role, "admin");
});