import type { BlockParams } from "@platforma-open/milaboratories.repertoire-distance-2.kind";
import type { PlRef } from "@platforma-sdk/model";
import { plRefsEqual } from "@platforma-sdk/model";
import { createDefaultMetrics } from "./metrics";
import type { BlockData } from "./types";

/**
 * Derives the params a project exported as a template hands the block it seeds —
 * the inverse of {@link applyParams}.
 *
 * `lastAppliedModality` travels with `metrics` because it is what stops the UI
 * from reseeding the list on the applied input. `datasetLabel` is
 * re-snapshotted from the dataset options, and `graphState` is heatmap view
 * state.
 */
export function deriveTemplateParams(data: BlockData): BlockParams {
  return {
    abundanceRef: data.abundanceRef,
    filterRef: data.filterRef,
    metrics: data.metrics,
    lastAppliedModality: data.lastAppliedModality,
    customBlockLabel: data.customBlockLabel,
  };
}

/**
 * Puts params onto block data — the inverse of {@link deriveTemplateParams}. A block created
 * from params gets them on top of its defaults; a block reconfigured by them gets them on top
 * of its current data.
 *
 * Every field the params carry is projected, so each is written from them and an absent one
 * is the default: no input, no subset, the default metric set, no applied modality, no custom
 * label. The metric rows hold nothing the params leave out, so the list is the params' own.
 *
 * `datasetLabel` is the picked input's label, snapshotted by the UI; it is kept while the
 * input and subset stay the same and cleared when they change, so the UI takes the new
 * input's label once the options resolve. `graphState` is view state and is kept.
 */
export function applyParams(data: BlockData, params: BlockParams): BlockData {
  const sameInput =
    sameRef(data.abundanceRef, params.abundanceRef) && sameRef(data.filterRef, params.filterRef);
  return {
    ...data,
    abundanceRef: params.abundanceRef,
    filterRef: params.filterRef,
    metrics: params.metrics ?? createDefaultMetrics(),
    lastAppliedModality: params.lastAppliedModality,
    customBlockLabel: params.customBlockLabel ?? "",
    datasetLabel: sameInput ? data.datasetLabel : undefined,
  };
}

// Internals

function sameRef(a: PlRef | undefined, b: PlRef | undefined): boolean {
  if (a === undefined || b === undefined) return a === b;
  // The label names the column, not whether enrichments are requested.
  return plRefsEqual(a, b, true);
}
