# Google Maps on the Contact page

The map is Google's plain embed, an iframe built in `app/contact/page.tsx`
from `siteConfig.address`. It needs no API key, Google Cloud project or
billing account.

The iframe is allowed by the `frame-src` entry in `next.config.ts`.

## Why not the Maps JavaScript API

The site used it until December 2026. Google requires a billing account on
the key's project even for free usage, and the map stopped working when
billing was not enabled. Brand colours on the map are not worth a card on
file.

## Leftover cleanup

`NEXT_PUBLIC_GOOGLE_MAPS_KEY` is no longer read. It can be removed from the
hosting environment, and the key deleted in Google Cloud.
