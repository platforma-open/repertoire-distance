import type {
  BlockParams,
  MetricUI,
} from "@platforma-open/milaboratories.repertoire-distance-2.kind";
import type { PlRef } from "@platforma-sdk/model";
import { describe, expect, test } from "vitest";
import { blockDataModel } from "./index";
import { createDefaultMetrics, createPeptideMetrics } from "./metrics";
import { applyParams, deriveTemplateParams } from "./params";
import type { BlockData } from "./types";

const defaults = (): BlockData => blockDataModel.getDefaultData().data;

/** Params and data as the block receives them: they cross a JSON boundary, which drops undefined keys. */
const viaJson = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

const ref = (blockId: string, name: string): PlRef => ({ __isRef: true, blockId, name });

const abundance = ref("clonotyping00000000000001", "abundance");
const otherAbundance = ref("clonotyping00000000000002", "abundance");
const subset = ref("labeling0000000000000001", "label");

function customMetrics(): MetricUI[] {
  return [
    {
      id: "f2-cdr3aavj",
      type: "F2",
      intersection: "CDR3aaVJ",
      downsampling: { type: "top", valueChooser: "fixed", n: 1000 },
      isExpanded: true,
    },
    {
      id: "metric-1700000000000",
      type: undefined,
      intersection: undefined,
      downsampling: { type: "none", valueChooser: "auto" },
      isExpanded: false,
    },
  ];
}

/** A configured block that also carries what the params do not describe: label snapshot, view state. */
function filled(): BlockData {
  return {
    ...defaults(),
    abundanceRef: abundance,
    filterRef: subset,
    metrics: customMetrics(),
    lastAppliedModality: "antibody_tcr",
    customBlockLabel: "Cohort overlap",
    datasetLabel: "Clonotyping / IGH / Label A",
    graphState: {
      title: "Distance Analysis",
      template: "heatmapClustered",
      currentTab: "axes",
      layersSettings: {
        heatmap: { normalizationDirection: null },
        heatmapClustered: { normalizationDirection: "row" },
      },
    },
  };
}

function peptideParams(): BlockParams {
  return {
    abundanceRef: otherAbundance,
    metrics: createPeptideMetrics().slice(0, 2),
    lastAppliedModality: "peptide",
    customBlockLabel: "Peptides",
  };
}

const dataCases: [string, () => BlockData][] = [
  ["defaults", defaults],
  ["filled", filled],
  [
    "filled, no subset or label",
    () => ({ ...filled(), filterRef: undefined, customBlockLabel: "" }),
  ],
];

const paramsCases: [string, () => BlockParams][] = [
  ["empty", () => ({})],
  ["from filled data", () => deriveTemplateParams(filled())],
  ["peptide input", peptideParams],
  ["input with no metrics", () => ({ abundanceRef: abundance, metrics: [] })],
];

describe("applyParams and deriveTemplateParams", () => {
  describe("the projection of applied params does not depend on the data they land on", () => {
    for (const [dataName, data] of dataCases) {
      for (const [paramsName, params] of paramsCases) {
        test(`${paramsName} params onto ${dataName} data`, () => {
          const p = viaJson(params());
          expect(viaJson(deriveTemplateParams(applyParams(data(), p)))).toEqual(
            viaJson(deriveTemplateParams(applyParams(defaults(), p))),
          );
        });
      }
    }
  });

  describe("applying data's own params leaves the data as it is", () => {
    for (const [dataName, data] of dataCases) {
      test(dataName, () => {
        const d = viaJson(data());
        expect(applyParams(d, viaJson(deriveTemplateParams(d)))).toEqual(d);
      });
    }
  });

  test("params onto defaults build what init built from the same params", () => {
    const p = viaJson(peptideParams());
    expect(applyParams(defaults(), p)).toEqual({
      abundanceRef: otherAbundance,
      filterRef: undefined,
      metrics: createPeptideMetrics().slice(0, 2),
      lastAppliedModality: "peptide",
      customBlockLabel: "Peptides",
      datasetLabel: undefined,
      graphState: defaults().graphState,
    });
    expect(applyParams(defaults(), {})).toEqual(defaults());
  });

  test("absent fields are unset, not kept", () => {
    const applied = applyParams(filled(), {});
    expect(applied.abundanceRef).toBeUndefined();
    expect(applied.filterRef).toBeUndefined();
    expect(applied.metrics).toEqual(createDefaultMetrics());
    expect(applied.lastAppliedModality).toBeUndefined();
    expect(applied.customBlockLabel).toBe("");
  });

  test("the heatmap view state is kept", () => {
    const applied = applyParams(filled(), viaJson(peptideParams()));
    expect(applied.graphState).toEqual(filled().graphState);
  });

  test("the input label is kept for the same input and cleared for another one", () => {
    const same = viaJson({ ...deriveTemplateParams(filled()), customBlockLabel: "Renamed" });
    expect(applyParams(filled(), same).datasetLabel).toBe(filled().datasetLabel);

    const enriched = viaJson<BlockParams>({
      ...deriveTemplateParams(filled()),
      abundanceRef: { ...abundance, requireEnrichments: true },
    });
    expect(applyParams(filled(), enriched).datasetLabel).toBe(filled().datasetLabel);

    const otherInput = viaJson({ ...deriveTemplateParams(filled()), abundanceRef: otherAbundance });
    expect(applyParams(filled(), otherInput).datasetLabel).toBeUndefined();

    const noSubset = viaJson({ ...deriveTemplateParams(filled()), filterRef: undefined });
    expect(applyParams(filled(), noSubset).datasetLabel).toBeUndefined();
  });

  test("the metric list is the params' own", () => {
    const p = viaJson(peptideParams());
    expect(applyParams(filled(), p).metrics).toEqual(p.metrics);
  });
});
