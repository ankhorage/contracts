---
'@ankhorage/contracts': major
---

Color values no longer vary by breakpoint. At a published color position
`findInvalidThemeColorReferences` accepts only a string that the `colorDomain` accepts or a valid
swatch reference, and reports everything else with the new reason `unsupported-color-value`:
responsive records and color lists, arrays at a single color, and strings outside a declared
domain. Author one color or color list instead. Responsive non-color values are unaffected.
