# ARTIST WORLD HQ — Starter

This is the first deployable UI foundation for the multi-artist platform.

## Included
- Responsive dashboard for desktop and mobile
- Artist workspace switcher and starter roster
- Add-artist interaction
- Navigation for artist projects, references, website, merchandise, store, brand, campaigns, community, analytics, and settings
- Four core studio entry points

## Current limitations
This is a UI starter, not the complete commerce or publishing platform. Artist data is currently held in React state and is not persisted to a database. Authentication, reference uploads, website publishing, payments, inventory, and external store integrations are not connected yet.

## Deploy
Import this repository into Vercel. Vercel should detect Next.js automatically. No environment variables are needed for this starter.

## Run locally
Requires Node.js 20.9+.
- `npm install`
- `npm run dev`
- Open `http://localhost:3000`

## Next phases
1. Database and strict artist-level data isolation
2. Authentication and roles
3. Reference image upload and asset storage
4. Website builder with page sections and responsive preview
5. Merchandise designer, variants, mockups, and collections
6. Storefront publishing and commerce integrations
