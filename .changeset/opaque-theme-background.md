---
'@ankhorage/contracts': major
---

Require the semantic theme `background` mapping, the root backdrop, to be opaque: `alpha` must be omitted or `1` in both color modes. It is now typed as `ThemeOpaqueColorSwatchReference`, and theme validation rejects lower values. Every other swatch reference keeps its alpha support. To migrate, remove `alpha` from `colors.mapping.<mode>.roles.background` or set it to `1`.
