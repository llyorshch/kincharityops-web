# kincharityops.org

Promotional website of [Kin Charity Ops](https://github.com/llyorshch/kincharityops), the open-source
management app for family-oriented non-profit associations.

- Static site built with [Astro](https://astro.build); no JavaScript framework, no cookies, no tracking.
- Three languages: English (`/`), Spanish (`/es/`) and Valencian (`/ca/`). Texts live in `src/i18n/`.
- Screenshots (`src/assets/screens/`) and the intro video (`public/video/`) come from the public demo,
  whose data is entirely fictitious.

## Development

Requires Node.js 22.23.4 or later (see `.node-version`).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # astro check + static build into dist/
```

## Deployment

`.github/workflows/deploy.yml` builds every push and pull request and, on `main`, deploys `dist/` to the
Cloudflare Pages project `kincharityops-web` and attaches the custom domains `kincharityops.org` and
`www.kincharityops.org`.

Repository configuration:

| Kind | Name | Value |
|---|---|---|
| Secret | `CLOUDFLARE_API_TOKEN` | API token with *Account › Cloudflare Pages › Edit* (and *Zone › DNS › Edit* on `kincharityops.org` so the domain records can be created) |
| Variable | `CLOUDFLARE_ACCOUNT_ID` | Cloudflare account ID |

## Licence

[AGPL-3.0](LICENSE), like the application.
