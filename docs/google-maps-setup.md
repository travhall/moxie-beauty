# Google Maps on the Contact page

The map is Google's plain embed, an iframe built in `app/contact/page.tsx`
from `siteConfig.address`. It needs no API key, Google Cloud project or
billing account.

The iframe is allowed by the `frame-src` entry in `next.config.ts`.

## Brand tint

The embed cannot be styled from inside, so `.map-tint` in `app/globals.css`
recolours it from outside with a CSS filter and blend layers, one set for
light mode and one for dark. Clicks pass through to the map.

Google's map terms do not allow altering or hiding attribution. The tint
keeps the logo and credits readable but recolours them. To show the map as
Google draws it, remove the `map-tint` class in `app/contact/page.tsx`.

## Why not the Maps JavaScript API

The site used it until December 2026. Google requires a billing account on
the key's project even for free usage, and the map stopped working when
billing was not enabled. Exact brand styling is not worth a card on file.

## Leftover cleanup

`NEXT_PUBLIC_GOOGLE_MAPS_KEY` is no longer read. It can be removed from the
hosting environment, and the key deleted in Google Cloud.
