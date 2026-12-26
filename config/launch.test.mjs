import test from "node:test";
import assert from "node:assert/strict";
import { getLaunchRedirect, LAUNCH_AT } from "./launch.ts";

const release = Date.parse(LAUNCH_AT);

test("launch timestamp is 27 December 2026 at 18:39 Yemen time", () => {
  assert.equal(new Date(release).toISOString(), "2026-12-27T15:39:00.000Z");
});

test("before the exact launch time every public page routes to coming soon", () => {
  for (const path of ["/", "/ar", "/agenda", "/ar/agenda", "/other"]) {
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
