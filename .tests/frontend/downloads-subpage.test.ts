import { test } from "vite-plus/test";
import assert from "node:assert/strict";

import { resolveDownloadsSubpage } from "../../frontend/src/pages/Settings/sections/DownloadsSection.tsx";
import { PathMappingDetail } from "../../frontend/src/pages/Settings/sections/downloads/PathMappings.tsx";

const base = {
  activeClient: undefined,
  availableClients: [],
  managedSlskdAvailable: false,
};

test("the new-mapping route renders the add form, not the Downloads list", () => {
  const subpage = resolveDownloadsSubpage({ ...base, item: "mapping", mapping: { index: null } });
  assert.ok(subpage);
  assert.equal(subpage.type, PathMappingDetail);
  assert.equal(subpage.props.index, null);
});

test("an existing mapping route renders the edit form", () => {
  const subpage = resolveDownloadsSubpage({ ...base, item: "mapping-0", mapping: { index: 0 } });
  assert.equal(subpage?.type, PathMappingDetail);
  assert.equal(subpage?.props.index, 0);
});

test("no mapping route falls through to the Downloads list", () => {
  assert.equal(resolveDownloadsSubpage({ ...base, item: null, mapping: null }), null);
});
