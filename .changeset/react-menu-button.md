---
'@ptrn/react': minor
---

MenuButton (Preview): a button that opens a menu of actions, like the "more" menu on a table row. Items run their `onClick` or follow their `href`; it follows the WAI-ARIA menu button pattern (arrows, Home and End, Escape returns focus, and Escape stops at the menu inside a Modal). `useMenuButton` (`@ptrn/react/hooks/useMenuButton`) gives the same behavior to a trigger that is not a Button. Breadcrumb's folded pages and AvatarGroup's "+N" overflow now use it; choosing a person in the overflow runs that avatar's `onClick`, and a disabled one is skipped.
