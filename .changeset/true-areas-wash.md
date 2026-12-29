---
"@brazier/react": patch
---

This patch includes quality of life changes for consumers of `@brazier/react`:

- The changelog is now separate from that of `@brazier/client`.
- Added an export of `BrazierClient` from `@brazier/client` to make the package usable without the need to separately install the client package.
- Added JSDoc to `useBrazierQuery` and `defineQuery`.
