import assert from "node:assert/strict";
import { Readable } from "node:stream";

const testEmail =
  process.env.WAITLIST_TEST_EMAIL || `waitlist-smoke-${Date.now()}@goodlog.app`;
const testSource = process.env.WAITLIST_TEST_SOURCE || "smoke_test_script";
const testLocale = process.env.WAITLIST_TEST_LOCALE || "en-AE";
const testUrl = process.env.WAITLIST_TEST_URL || "";
const testClientIp = process.env.WAITLIST_TEST_IP || `127.0.0.${(Date.now() % 200) + 10}`;

const executeHttpMode = async () => {
  const response = await fetch(testUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "User-Agent": "goodlog-waitlist-smoke-test",
      "X-Forwarded-For": testClientIp,
    },
    body: JSON.stringify({
      email: testEmail,
      source: testSource,
      locale: testLocale,
    }),
  });

  const payload = await response.json().catch(() => ({}));

  assert.equal(response.status, 200, `Expected 200 response, received ${response.status}`);
  assert.equal(payload?.ok, true, "Expected ok=true from waitlist API");
  assert.equal(payload?.lead?.status, "accepted", "Expected accepted waitlist status");
  assert.ok(response.headers.get("x-request-id"), "Expected x-request-id header");
  assert.ok(response.headers.get("x-rate-limit-reset-after-ms"), "Expected reset header");

  return {
    mode: "http",
    statusCode: response.status,
    payload,
  };
};

const executeDirectMode = async () => {
  const { default: handler } = await import("../api/waitlist.js");

  const body = JSON.stringify({
    email: testEmail,
    source: testSource,
    locale: testLocale,
  });

  const req = Readable.from([body]);
  req.method = "POST";
  req.headers = {
    "content-type": "application/json",
    "user-agent": "goodlog-waitlist-smoke-test",
    "accept-language": testLocale,
    "x-forwarded-for": testClientIp,
  };

  let captured;

  const res = {
    statusCode: 200,
    headers: {},
    setHeader(name, value) {
      this.headers[name] = value;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      captured = payload;
      return this;
    },
  };

  await handler(req, res);

  assert.equal(res.statusCode, 200, `Expected 200 response, received ${res.statusCode}`);
  assert.equal(captured?.ok, true, "Expected ok=true from waitlist handler");
  assert.equal(captured?.lead?.status, "accepted", "Expected accepted waitlist status");
  assert.ok(res.headers["x-request-id"], "Expected x-request-id header");
  assert.ok(res.headers["x-rate-limit-reset-after-ms"], "Expected reset header");

  return {
    mode: "direct",
    statusCode: res.statusCode,
    payload: captured,
  };
};

const result = testUrl ? await executeHttpMode() : await executeDirectMode();

console.log(
  JSON.stringify(
    {
      success: true,
      ...result,
    },
    null,
    2,
  ),
);
