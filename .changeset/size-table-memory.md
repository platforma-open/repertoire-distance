---
'@platforma-open/milaboratories.repertoire-distance-2': patch
'@platforma-open/milaboratories.repertoire-distance-2.workflow': patch
---

Size the distance calculation from the filtered input rows, input type and downsampling settings. Account for every pair of remaining samples and each selected metric. Size label restoration from the result rows after filtering. Restore sample labels through a lookup table so large mappings survive filtering. Retry distance calculation and table transfers after out-of-memory errors on supported queues.
