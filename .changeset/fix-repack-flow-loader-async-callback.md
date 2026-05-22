---
"@callstack/repack": patch
---

Fix `flowLoader` hanging the build forever when `flow-remove-types` throws on unsupported syntax (e.g. the new Flow syntax shipped with React Native 0.80+). The synchronous throw used to escape before `this.async()`'s callback was invoked, leaving the loader pipeline unresolved (commonly observed as a stall at ~10% progress). The throw is now caught and forwarded via `callback(err)` so the bundler can report the failure normally.
