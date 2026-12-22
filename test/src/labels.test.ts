import { awaitStableState, tplTest } from "@platforma-sdk/test";
import { deepStrictEqual } from "node:assert";
import { resolve } from "node:path";

tplTest(
  "Label restoration preserves the filtered rows and scores",
  { timeout: 330000 },
  async ({ helper }) => {
    const result = await helper.renderTemplate(
      false,
      {
        type: "from-file",
        path: resolve(import.meta.dirname, "../../workflow/dist/tengo/tpl/test.labels.test.plj.gz"),
      },
      ["row"],
      () => ({}),
    );
    const row = await awaitStableState(
      result.computeOutput("row", (a) => a?.getDataAsJson()),
      300000,
    );
    deepStrictEqual(row, {
      sample1: "first",
      sample2: "second",
      metric: "F1 overlap - CDR3 amino acid only",
      value: "0.25",
    });
  },
);
