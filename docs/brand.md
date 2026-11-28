# Heard brand theme

Heard's palette is anchored to the exact greens in its supplied vector logo.

Shared product surfaces use this palette:

- primary: `#027A64` for primary actions, navigation, and high-emphasis text;
- spruce: `#17372F` for hover and deep supporting surfaces;
- teal: `#027A64` for interactive secondary emphasis and positive status;
- sage: `#64A48E` for restrained highlights and supporting accents;
- paper: `#F8FCF7`, `#F3F8F4`, and `#F4FAF5` for light surfaces and backgrounds.

Haiven Labs product themes should start from the exact greens in their product
logo, then build the rest of the surface language around that anchor instead of
adding unrelated accent families. Heard's logo greens are:

- darkest: `#17372F` for deep supporting surfaces;
- middle: `#027A64` for business-facing operational energy;
- lightest: `#64A48E` for restrained highlights and welcoming support.

Heard should stay in the middle-green lane with `#027A64` as the primary UI
anchor. Supporting colors should remain adjacent to that family so the brand
reads as one system, not a collection of unrelated palettes.

The supplied vector logo is stored at `apps/web/public/brand/heard-logo.svg`. Shared
headers render its mark with a readable Heard wordmark so the compact navigation
lockup remains accessible at every viewport size.

Public account creation and sign-in are one branded journey: `/start` and
`/login` must use `BrandBackdrop`, `PublicHeader`, the same display/body font
roles, and matching account-card hierarchy. Do not introduce route-local paper
or typography treatments for either route.

The public marketing backdrop uses a repeating, low-contrast hexagon lattice
that fades toward the bottom right. Keep the pattern at or below the contrast of
the previous grid and use the shared backdrop component so marketing and account
routes stay visually consistent.

Restaurant-provided logos, campaign artwork, and semantic feedback states may
use their own colors when needed to communicate restaurant identity or response
meaning. They must remain visually compatible with the core green-first theme.
