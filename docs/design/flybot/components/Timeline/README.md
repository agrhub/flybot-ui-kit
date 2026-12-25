Chronological events (alerts, corrections, treatments, audit log) with `el-timeline`, newest first.

- A 2px `border` line joins 12px ring dots; the dot colour follows the event type (`danger`, `warning`, `success`, `primary`, neutral `text-secondary`), always with a text title so colour is not the only signal.
- Title 14px 600, detail 13px `text-regular`, timestamp 12px `text-secondary` in the viewer's timezone and language.
- Group long histories by day and paginate or load more rather than scroll forever.
- Use `el-descriptions` or a table for facts and `Timeline` only when order in time is the point.