Grid of trap photos (history, detection, camera playback) built from `el-image` with `fit="cover"`, `loading="lazy"` and `:alt`, opening a full-size preview on click.

- Tiles 4:3, `radius-xl`, 1px `border`; 2 columns on phones, 4 on desktop, 12px gap. The selected photo gets a 2px `primary` ring.
- Overlay chip with the detection count on `surface-raised` (text `text-primary`, 12px 600), so it reads on any photo.
- Boxes drawn on detections come from the image itself (`AnnotatedSnapshot`), not CSS.
- Lazy-load, reserve the aspect ratio to avoid jumps, and show a `Skeleton` tile while loading and an icon on `fill-light` when a photo fails.
- Every photo needs alt text with the camera and time, and the gallery must be reachable by keyboard.