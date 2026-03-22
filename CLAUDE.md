@AGENTS.md

# CLAUDE.md — Frontend Website Rules

## Project Version & Stack

**Project:** Glomar Solutions website
**Version:** 2.0 (Next.js)
**Stack:**
- Next.js 16.2.1
- React 19.2.4
- TypeScript 5
- Tailwind CSS v4
- shadcn/ui (via `shadcn` ^4.1.0 + `radix-ui`)
- next-intl ^4.8.3 (i18n / RO+EN)
- Resend ^6.9.4 (email)
- lucide-react (icons)
- class-variance-authority + clsx + tailwind-merge

**Repo path:** `/Users/waken/Projects/glomar-solutions-next/`

## Always Do First
- **Invoke the `frontend-design` skill** before writing any frontend code, every session, no exceptions.

## Reference Images
- If a reference image is provided: match layout, spacing, typography, and color exactly. Swap in placeholder content (images via `https://placehold.co/`, generic copy). Do not improve or add to the design.
- If no reference image: design from scratch with high craft (see guardrails below).
- Screenshot your output, compare against reference, fix mismatches, re-screenshot. Do at least 2 comparison rounds. Stop only when no visible differences remain or user says so.

## Local Server
- **Always serve on localhost** — never screenshot a `file:///` URL.
- `cd /Users/waken/Projects/glomar-solutions-next && npm run dev` → runs at `http://localhost:3000`
- If the server is already running, do not start a second instance.

## Screenshot Workflow
- Puppeteer is installed in `/Users/waken/Projects/glomar-solutions-next/node_modules/puppeteer/`. Chrome cache is at `/Users/waken/.cache/puppeteer/`.
- `screenshot.mjs` lives in `/Users/waken/Projects/glomar-solutions-next/`. Run from that directory.
- **Always screenshot from localhost:** `node screenshot.mjs http://localhost:3000`
- Screenshots are saved automatically to `./temporary screenshots/screenshot-N.png` (auto-incremented, never overwritten).
- Optional label suffix: `node screenshot.mjs http://localhost:3000 label` → saves as `screenshot-N-label.png`
- After screenshotting, read the PNG from `temporary screenshots/` with the Read tool — Claude can see and analyze the image directly.
- When comparing, be specific: "heading is 32px but reference shows ~24px", "card gap is 16px but should be 24px"
- Check: spacing/padding, font size/weight/line-height, colors (exact hex), alignment, border-radius, shadows, image sizing

## Brand Assets
- Brand assets live in `public/brand_assets/`. Always check there before designing.
- If assets exist there, use them. Do not use placeholders where real assets are available.
- If a logo is present, use it. If a color palette is defined, use those exact values — do not invent brand colors.

## Anti-Generic Guardrails
- **Colors:** Never use default Tailwind palette (indigo-500, blue-600, etc.). Pick a custom brand color and derive from it.
- **Shadows:** Never use flat `shadow-md`. Use layered, color-tinted shadows with low opacity.
- **Typography:** Never use the same font for headings and body. Pair a display/serif with a clean sans. Apply tight tracking (`-0.03em`) on large headings, generous line-height (`1.7`) on body.
- **Gradients:** Layer multiple radial gradients. Add grain/texture via SVG noise filter for depth.
- **Animations:** Only animate `transform` and `opacity`. Never `transition-all`. Use spring-style easing.
- **Interactive states:** Every clickable element needs hover, focus-visible, and active states. No exceptions.
- **Images:** Add a gradient overlay (`bg-gradient-to-t from-black/60`) and a color treatment layer with `mix-blend-multiply`.
- **Spacing:** Use intentional, consistent spacing tokens — not random Tailwind steps.
- **Depth:** Surfaces should have a layering system (base → elevated → floating), not all sit at the same z-plane.

## Bilingual Content (RO/EN)
- All copy lives in `messages/ro.json` and `messages/en.json`. Edit both files simultaneously — never add a key to one without adding it to the other.
- Use `next-intl` hooks (`useTranslations`) in components — never hardcode visible strings.
- Form placeholder translations follow the same pattern via the messages files.

## Mobile Version
- After every change, always take a mobile screenshot at 390px viewport width to verify the mobile layout.
- Use the custom screenshot script approach: set viewport to `{ width: 390, height: 844 }` before screenshotting.
- Mobile nav must show **only** the logo (left) and hamburger button (right) — no nav links visible on mobile until the menu is opened.
- Every section must stack to a single column on mobile — no horizontal overflow, no text overflow.
- Mobile checklist after every change: nav collapses correctly, hero stacks (text above, photo below), all grids are single column, dark CTA text is legible, footer stacks cleanly.

## Hard Rules
- Do not add sections, features, or content not in the reference
- Do not "improve" a reference design — match it
- Do not stop after one screenshot pass
- Do not use `transition-all`
- Do not use default Tailwind blue/indigo as primary color
