User avatar (`UserAvatar.vue`): the person's photo as a circle, falling back to initials, then a neutral placeholder. The assistant uses its own image (`avatar-assistant.jpg`).

- Initials on `primary-light-9` with `primary` text and a `primary-light-7` ring; placeholder on `fill-light`.
- Sizes 28, 36, 48px. Crop uploads to a square before saving.
- Give images `alt` with the name; decorative repeats beside a visible name use empty alt.