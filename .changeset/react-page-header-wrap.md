---
'@ptrn/react': patch
---

PageHeader: on a narrow screen the actions wrap under the title, and the action buttons and subheader items wrap too, instead of pushing the page wider than the screen. The root is now a `div`, since it holds block content.
