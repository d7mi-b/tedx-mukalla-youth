import test from "node:test";
import assert from "node:assert/strict";
import { getLaunchRedirect, LAUNCH_AT } from "./launch.ts";

const release = Date.parse(LAUNCH_AT);

test("launch timestamp is 27 December 2026 at 18:00 Yemen time", () => {
  assert.equal(new Date(release).toISOString(), "2026-12-27T15:00:00.000Z");
});

test("before the exact launch time only the homepage routes to coming soon", () => {
  for (const path of ["/", "/ar", "/ar/"]) {
    assert.equal(getLaunchRedirect(path, release - 1), "/coming-soon");
  }
  for (const path of ["/coming-soon", "/ar/coming-soon", "/coming-soon/"]) {
    assert.equal(getLaunchRedirect(path, release - 1), null);
  }
});

test("from the exact launch time landing is open and coming soon redirects home", () => {
  for (const now of [release, release + 1]) {
    for (const path of ["/", "/ar", "/agenda"]) assert.equal(getLaunchRedirect(path, now), null);
    for (const path of ["/coming-soon", "/ar/coming-soon", "/coming-soon/"]) {
      assert.equal(getLaunchRedirect(path, now), "/");
    }
  }
});

test("agenda and unrelated routes are exempt from the launch redirect at all times", () => {
  for (const now of [release - 1, release, release + 1]) {
    for (const path of ["/agenda", "/ar/agenda", "/en/agenda", "/other", "/coming-soon/details"]) {
      assert.equal(getLaunchRedirect(path, now), null);
    }
  }
});
