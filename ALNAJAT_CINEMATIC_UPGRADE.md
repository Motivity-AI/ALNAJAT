# ALNAJAT Cinematic Upgrade v1

## Scope
This branch adds a presentation-only cinematic director. It does not edit canonical story data, scene IDs, choices, literal targets, effects, branches, endings, Story Lock, player save keys, analytics, network calls, or privacy settings.

## Implemented
- Subtle scene-entry motion for existing scene text and artwork.
- A brief chapter-opening title card derived only from the existing chapter heading; no new story text is introduced.
- Cinematic framing and a restrained camera drift for existing artwork.
- A bilingual, accessible motion toggle.
- Respect for `prefers-reduced-motion`; motion is disabled automatically for users requesting reduced motion.
- Separate preference key: `alnajat_cinematic_v1`.
- No external images, fonts, audio, libraries, or network requests.

## Not claimed
- No new character animation, filmed footage, dialogue lip-sync, or adaptive score is included in v1.
- No real-device, assistive-technology, or live Pages deployment verification has been performed by this branch creation.
- The current layer is a lightweight first pass; richer scene-specific direction should be added only against authored scene metadata and tested on low-end phones.

## Acceptance checks
1. Original story content and save keys remain untouched.
2. Reduced-motion preference suppresses animation.
3. Toggle works in Arabic and English and persists independently.
4. No third-party asset requests.
5. Main branch and published site remain unchanged until review and explicit release.
