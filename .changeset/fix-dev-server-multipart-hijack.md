---
"@callstack/repack-dev-server": patch
---

Fix Fastify `ERR_HTTP_HEADERS_SENT` crash in the `/index.bundle` route handler by hijacking the reply after the multipart writer ends the response. Without `reply.hijack()` Fastify's `onSend` hook fires with a fresh reply and collides with the already-ended multipart, producing "Reply was already sent" warnings followed by header-after-send crashes whenever the compile takes long enough for the race window to open.
