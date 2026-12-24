import { awaitStableState, tplTest } from "@platforma-sdk/test";
import { deepStrictEqual, ok } from "node:assert";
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
      ["small", "large", "empty"],
      () => ({}),
    );
    for (const name of ["small", "large", "empty"] as const) {
      const output = await awaitStableState(
        result.computeOutput(name, (a) => a?.getDataAsString()),
        300000,
      );
      ok(output);
      const rows = output
        .trim()
        .split("\n")
        .map((row) => JSON.parse(row));
      const first = {
        sample1: name === "empty" ? "001" : "first",
        sample2: name === "empty" ? "b" : "second",
        metric: "F1 overlap - CDR3 amino acid only",
        value: "0.25",
      };
      deepStrictEqual(rows, [
        first,
        {
          sample1: "1",
          sample2: name === "large" ? "item1999" : "s1999",
          metric: "unknown",
          value: "0.50",
        },
        first,
      ]);
    }
  },
);
