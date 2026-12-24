import { awaitStableState, tplTest } from "@platforma-sdk/test";
import { deepStrictEqual } from "node:assert";
import { resolve } from "node:path";

tplTest(
  "Distance sizing counts distinct samples remaining after subset filtering",
  { timeout: 330000 },
  async ({ helper }) => {
    const result = await helper.renderTemplate(
      false,
      {
        type: "from-file",
        path: resolve(
          import.meta.dirname,
          "../../workflow/dist/tengo/tpl/test.samples.test.plj.gz",
        ),
      },
      ["all", "filtered"],
      () => ({}),
    );
    for (const [name, samples] of [
      ["all", 2],
      ["filtered", 1],
    ] as const) {
      const stats = await awaitStableState(
        result.computeOutput(name, (a) => a?.getDataAsJson()),
        300000,
      );
      deepStrictEqual(stats, { samples });
    }
  },
);
