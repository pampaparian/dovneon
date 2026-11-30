import assert from "node:assert/strict";
import { test } from "node:test";
import { checkCode, format, issueCode, readSession, sameSecret, signSession } from "../access/codes.ts";

const S = "test-secret-test-secret-test-secret-0123";

test("issued codes verify and expire", async () => {
  const { code, expires } = await issueCode(S, 30);
  assert.match(code, /^[0-9A-Z]{4}(-[0-9A-Z]{4}){3}$/);
  assert.equal(await checkCode(S, code), expires.getTime());
  assert.equal(await checkCode(S, code.toLowerCase().replace(/-/g, " ")), expires.getTime());
  assert.equal(await checkCode(S, code, "", expires.getTime() + 1), null);
});

test("forged, altered, revoked and foreign codes fail", async () => {
  const { code } = await issueCode(S, 30);
  const flip = code[0] === "A" ? "B" + code.slice(1) : "A" + code.slice(1);
  assert.equal(await checkCode(S, flip), null);
  assert.equal(await checkCode(S, "0000-0000-0000-0000"), null);
  assert.equal(await checkCode(S, ""), null);
  assert.equal(await checkCode(S, code, `XXXX, ${format(code)}`), null);
  assert.equal(await checkCode(S.replace("0", "1"), code), null);
});

test("sessions are signed and checked", async () => {
  const exp = Date.now() + 60_000;
  const token = await signSession(S, { role: "guest", code: "ABC", exp });
  assert.deepEqual(await readSession(S, token), { role: "guest", code: "ABC", exp });
  const [body, sig] = token.split(".");
  const owner = Buffer.from(JSON.stringify({ role: "owner", code: "", exp })).toString("base64url");
  assert.equal(await readSession(S, `${owner}.${sig}`), null);
  assert.equal(await readSession(S, `${body}.${sig.slice(0, -2)}AA`), null);
  assert.equal(await readSession(S, token, "ABC"), null);
  assert.equal(await readSession(S, token, "", exp + 1), null);
  assert.equal(await readSession(S, "garbage"), null);
});

test("owner passcode comparison", async () => {
  assert.equal(await sameSecret(S, "a-long-passcode", "a-long-passcode"), true);
  assert.equal(await sameSecret(S, "a-long-passcode", "a-long-passcodf"), false);
});
