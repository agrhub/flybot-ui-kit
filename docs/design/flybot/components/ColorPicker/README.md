Colour choice for user-defined things such as farm plots on the map: `el-color-picker`, or the swatch row alone.

- Field styled like `FormInputs`: a 28px swatch with a 1px `border` and the hex value in the mono family (`--font-mono`); the panel is `surface-raised`, `radius-xl`, `shadow-soft`.
- Offer the `chart-1` to `chart-8` series colours as preset swatches first; free choice is secondary. A chosen colour must stay visible on map tiles and in both themes, so show a preview on both light and dark grounds before saving.
- Always display the hex value as text and let it be typed; the selected swatch has a 2px `primary` outline, so selection never relies on colour alone.
- Arrow keys move in the area, hue and swatches; give the control a label and describe the value ("Zone colour #3ECF8E").
- The app's UI chrome is not user-themable: this picker only colours data.