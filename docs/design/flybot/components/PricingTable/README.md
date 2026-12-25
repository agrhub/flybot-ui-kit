Plan comparison cards for the marketing site. The current app has no prices: the `#pricing` section of `Home.vue` is a "Who it is for" page. This component is extrapolated for when plans are published, and the plan names, features and prices in the preview are placeholders, not FlyBot's offer.

- 3 cards on `surface-raised`, `radius-2xl`, 1px `border`; the recommended plan has a 2px `primary` border and a text tag ("Most chosen"), never colour alone. Plan name 16px 600, price in `stat-value` 26px 600 with the period in `text-secondary`.
- Feature rows start with a tick in `primary` (decorative) and read as full sentences, same order in every card so they compare; the primary button only on the recommended plan.
- Prices and currency (VND) from one source, localised for vi and en; say what is included, not what is missing.
- Phones stack the cards, recommended first. Do not use gradients, glows or countdown pressure.