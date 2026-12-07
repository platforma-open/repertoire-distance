import type { MetricUI } from "@platforma-open/milaboratories.repertoire-distance-2.kind";

export const createDefaultMetrics = (): MetricUI[] => [
  {
    id: "f1-cdr3ntvj",
    type: "F1",
    intersection: "CDR3ntVJ",
    downsampling: { type: "hypergeometric", valueChooser: "auto" },
    isExpanded: false,
  },
  {
    id: "f2-cdr3ntvj",
    type: "F2",
    intersection: "CDR3ntVJ",
    downsampling: { type: "hypergeometric", valueChooser: "auto" },
    isExpanded: false,
  },
  {
    id: "jaccard-cdr3ntvj",
    type: "jaccard",
    intersection: "CDR3ntVJ",
    downsampling: { type: "hypergeometric", valueChooser: "auto" },
    isExpanded: false,
  },
  {
    id: "d-cdr3ntvj",
    type: "D",
    intersection: "CDR3ntVJ",
    downsampling: { type: "hypergeometric", valueChooser: "auto" },
    isExpanded: false,
  },
  {
    id: "shared-cdr3ntvj",
    type: "sharedClonotypes",
    intersection: "CDR3ntVJ",
    downsampling: { type: "hypergeometric", valueChooser: "auto" },
    isExpanded: false,
  },
  {
    id: "correlation-cdr3ntvj",
    type: "correlation",
    intersection: "CDR3ntVJ",
    downsampling: { type: "hypergeometric", valueChooser: "auto" },
    isExpanded: false,
  },
];

// Peptide inputs have no V/J genes — sequence-only intersections only. Use
// amino-acid sequences as the default (most common for peptide discovery).
export const createPeptideMetrics = (): MetricUI[] => [
  {
    id: "f1-cdr3aa",
    type: "F1",
    intersection: "CDR3aa",
    downsampling: { type: "hypergeometric", valueChooser: "auto" },
    isExpanded: false,
  },
  {
    id: "f2-cdr3aa",
    type: "F2",
    intersection: "CDR3aa",
    downsampling: { type: "hypergeometric", valueChooser: "auto" },
    isExpanded: false,
  },
  {
    id: "jaccard-cdr3aa",
    type: "jaccard",
    intersection: "CDR3aa",
    downsampling: { type: "hypergeometric", valueChooser: "auto" },
    isExpanded: false,
  },
  {
    id: "d-cdr3aa",
    type: "D",
    intersection: "CDR3aa",
    downsampling: { type: "hypergeometric", valueChooser: "auto" },
    isExpanded: false,
  },
  {
    id: "shared-cdr3aa",
    type: "sharedClonotypes",
    intersection: "CDR3aa",
    downsampling: { type: "hypergeometric", valueChooser: "auto" },
    isExpanded: false,
  },
  {
    id: "correlation-cdr3aa",
    type: "correlation",
    intersection: "CDR3aa",
    downsampling: { type: "hypergeometric", valueChooser: "auto" },
    isExpanded: false,
  },
];
