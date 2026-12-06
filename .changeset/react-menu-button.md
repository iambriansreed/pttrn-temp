---
'@ptrn/react': minor
---

MenuButton (Preview): a button that opens a menu of actions, like the "more" menu on a table row. Items run their `onClick` or follow their `href`; it follows the menu button pattern in the Authoring Practices Guide from the World Wide Web Consortium (arrow keys, Home and End, Escape returns focus, and Escape stops at the menu inside a Modal). `useMenuButton` (`@ptrn/react/hooks/useMenuButton`) gives the same behavior to a trigger that is not a Button. Breadcrumb's folded pages and AvatarGroup's "+N" overflow now use it; choosing a person in the overflow runs that avatar's `onClick`, and a disabled one is skipped.
