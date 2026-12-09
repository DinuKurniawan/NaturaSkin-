import assert from "node:assert/strict";
import test from "node:test";
import { CONTENT_DEFAULTS, CONTENT_SECTIONS } from "./content-config";

test("every section has default rows", () => {
  for (const section of CONTENT_SECTIONS) {
    const rows = CONTENT_DEFAULTS.filter((row) => row.section === section.key);
    assert.ok(rows.length > 0, `section ${section.key} has no defaults`);
    for (const row of rows) {
      for (const field of section.fields) {
        assert.notEqual(row[field], "", `${section.key}.${field} is empty`);
      }
    }
  }
});

test("positions are unique per section", () => {
  for (const section of CONTENT_SECTIONS) {
    const positions = CONTENT_DEFAULTS.filter((row) => row.section === section.key).map(
      (row) => row.position,
    );
    assert.equal(new Set(positions).size, positions.length, `duplicate position in ${section.key}`);
  }
});

test("fixed about copy keys are unique", () => {
  const labels = CONTENT_DEFAULTS.filter((row) => row.section === "aboutCopy").map(
    (row) => row.label,
  );
  assert.equal(new Set(labels).size, labels.length);
  for (const label of ["intro", "storyTitle", "visionTitle", "teamNote", "footnote"]) {
    assert.ok(labels.includes(label), `missing about copy ${label}`);
  }
});
