import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { addYears, erasurePlan, inactivityErasure } from "./retention.js";
import { detailedReportDueBy, missingFields } from "./breach.js";

const d = (s) => new Date(s);
const schema = readFileSync(new URL("./schema.sql", import.meta.url), "utf8");

function database() {
  const db = new DatabaseSync(":memory:");
  db.exec("PRAGMA foreign_keys = ON");
  db.exec(schema);
  db.exec("INSERT INTO notices VALUES (12, 'offers-1', 'hi', 'text', '2027-05-13')");
  return db;
}
const consent = (db, action, notice, purpose = "whatsapp_offers") =>
  db.prepare("INSERT INTO consent_events (user_id, purpose, action, notice_id, at) VALUES ('u1', ?, ?, ?, '2027-06-01')")
    .run(purpose, action, notice);
const allowed = (db, purpose = "whatsapp_offers") =>
  db.prepare("SELECT allowed FROM current_consent WHERE user_id = 'u1' AND purpose = ?").get(purpose)?.allowed;

test("the latest event decides, for each purpose separately", () => {
  const db = database();
  assert.equal(allowed(db), undefined);
  consent(db, "given", 12);
  assert.equal(allowed(db), 1);
  assert.equal(allowed(db, "analytics"), undefined);
  consent(db, "withdrawn", null);
  assert.equal(allowed(db), 0);
});

test("consent needs a real notice, and withdrawal does not", () => {
  const db = database();
  assert.throws(() => consent(db, "given", null), /CHECK/);
  assert.throws(() => consent(db, "given", 99), /FOREIGN KEY/);
  consent(db, "withdrawn", null);
});

test("consent events and notices cannot be edited or deleted", () => {
  const db = database();
  consent(db, "given", 12);
  assert.throws(() => db.exec("UPDATE consent_events SET action = 'withdrawn'"), /new event/);
  assert.throws(() => db.exec("DELETE FROM consent_events"), /evidence/);
  assert.throws(() => db.exec("UPDATE notices SET body = 'x'"), /frozen/);
  assert.throws(() => db.exec("DELETE FROM notices"), /evidence/);
});

test("a request cannot be due more than 90 days after it arrives", () => {
  const db = database();
  const add = (due) => db.prepare("INSERT INTO requests (user_id, kind, received_at, due_at) VALUES ('u1', 'grievance', '2027-06-01', ?)").run(due);
  add("2027-08-30");
  assert.throws(() => add("2027-08-31"), /CHECK/);
});

test("data is kept for one year after the last processing", () => {
  const plan = erasurePlan({ endedAt: d("2027-08-01"), lastProcessedAt: d("2027-07-10") });
  assert.deepEqual(plan, { stopUsingAt: d("2027-08-01"), eraseAt: d("2028-07-10") });
});

test("another law can require a longer period", () => {
  const plan = erasurePlan({
    endedAt: d("2027-08-01"), lastProcessedAt: d("2027-07-10"), otherLawUntil: d("2034-12-31"),
  });
  assert.deepEqual(plan.eraseAt, d("2034-12-31"));
});

test("data is not erased before the purpose ends", () => {
  const plan = erasurePlan({ endedAt: d("2030-01-01"), lastProcessedAt: d("2027-01-01") });
  assert.deepEqual(plan.eraseAt, d("2030-01-01"));
});

test("29 February plus one year is 1 March", () => {
  assert.deepEqual(addYears(d("2028-02-29"), 1), d("2029-03-01"));
});

test("inactivity erasure counts from the later date and warns 48 hours before", () => {
  const plan = inactivityErasure({ lastContactAt: d("2024-01-01"), rulesCommencedAt: d("2027-05-13") });
  assert.deepEqual(plan, { warnUserBy: d("2030-05-11"), eraseAt: d("2030-05-13") });
});

// guide/05-retention-and-erasure.md, "Copies in your other tables"
test("a copied name is erased only if it is cleaned before the user is deleted", () => {
  const clean = "UPDATE reviews SET author_name = 'Deleted user' WHERE user_id = 'u1'";
  const remove = "DELETE FROM users WHERE id = 'u1'";
  const nameAfter = (...steps) => {
    const db = new DatabaseSync(":memory:");
    db.exec(`PRAGMA foreign_keys = ON;
      CREATE TABLE users (id TEXT PRIMARY KEY);
      CREATE TABLE reviews (
        id INTEGER PRIMARY KEY,
        user_id TEXT REFERENCES users (id) ON DELETE SET NULL,
        author_name TEXT NOT NULL,
        body TEXT NOT NULL
      );
      INSERT INTO users VALUES ('u1');
      INSERT INTO reviews VALUES (1, 'u1', 'Asha', 'Good tea');`);
    for (const step of steps) db.exec(step);
    return db.prepare("SELECT author_name FROM reviews").get().author_name;
  };
  assert.equal(nameAfter(remove, clean), "Asha"); // 0 rows matched, and no error
  assert.equal(nameAfter(clean, remove), "Deleted user");
});

test("the detailed breach report is due 72 hours after becoming aware", () => {
  assert.deepEqual(detailedReportDueBy(d("2027-06-01T10:00:00Z")), d("2027-06-04T10:00:00Z"));
});

test("missing breach report fields are listed", () => {
  assert.deepEqual(
    missingFields("user", { description: "x", consequences: "x", contact: "x" }),
    ["measuresTaken", "safetySteps"],
  );
  assert.throws(() => missingFields("press", {}));
});
