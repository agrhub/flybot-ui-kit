Inline notices and banners with `el-alert` (`:closable="false"`, `show-icon`); transient feedback uses `ElMessage` / `ElNotification`.

- `type` sets the colour: `success`, `warning`, `error` (danger), `info`. Never custom classes.
- Always an icon and a title, so meaning never rests on colour. Text stays `text-regular` for contrast on tinted grounds.
- One short title, at most two lines of detail, and the next step when there is one.
- Notifications span the screen on phones.