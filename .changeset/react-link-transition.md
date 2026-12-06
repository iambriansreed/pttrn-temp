---
'@ptrn/react': patch
---

Link: a page showing a Link with a `trailingIcon` now updates inside a transition. Each render used to make a new lazy icon and suspend on it, so an update in a transition, such as every React Router 7 navigation, never finished and the page stayed as it was.
