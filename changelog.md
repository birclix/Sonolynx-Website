# SonuLabs Changelog

This document details all the architectural and design changes made to the SonuLabs landing page to achieve a premium, clinical, and high-conversion aesthetic.

---

## 28. Interactive Authentication Modal & Domain Transition (May 17, 2026)

### **Files Changed**

- **`src/components/site/Navbar.tsx`** [MODIFY] - Wired both desktop and mobile "Sign In" and "Get Started" actions to the local `openSignIn` auth modal rather than redirecting to external app domains.
- **`src/components/site/Hero.tsx`** [MODIFY] - Wired the primary "Get Started Now" CTA button to open the interactive `SignInModal`.
- **`src/components/site/LandingSections.tsx`** [MODIFY] - Connected the bottom "Get Started Now" button inside `CTASection` to trigger the local auth modal.
- **`.dockerignore`** [MODIFY] - Removed `.env` from ignored files to ensure production builds correctly compile with Supabase secrets at build-time.
- **`public/robots.txt`** [MODIFY] - Updated search crawler sitemap link to the custom domain `https://sonolynx.com/sitemap.xml`.
- **`README.md`** [MODIFY] - Updated README documentation and links to reference `https://sonolynx.com`.
- **`PROJECT_STATUS_REPORT.md`** [MODIFY] - Refined status report structure to mark auth modals as fully integrated and documented docker compilation fixes.
- **`changelog.md`** [MODIFY] - Appended this changelog release entry.

---

## 27. Premium Contact Us Page & Navigation Integration (May 17, 2026)

### **Files Changed**

- **`src/routes/contact.tsx`** [NEW] - Engineered a premium, responsive Contact Us route (`/contact`) complete with direct contact information cards (Email, Phone, Headquarters, System Uptime), a HIPAA compliance advisory notice, and an interactive clinical inquiry form. **Enhancements**: Implemented an elegant typing/typewriter effect (`setInterval`/`useState`) on the main heading ("Get in touch with our clinical workflow experts") with a blinking teal cursor. Applied explicit arbitrary shadows (`shadow-[0_20px_60px_rgba(15,23,42,0.15)]`, `shadow-[0_25px_50px_rgba(13,41,93,0.4)]`), defined borders (`border-2 border-slate-200/90`), and set a soft contrasting page background (`bg-slate-50/80`) so the white cards pop beautifully off the page under Tailwind v4. Wired up the form submission backend directly to the production Formspree endpoint (`https://formspree.io/f/maqkwewb`) with robust async error handling and success state transitions. **Why**: Wow the user with high-tech micro-animations, gorgeous visual hierarchy, and real functional email delivery. **Impact**: Lead Gen / UX
- **`src/components/site/Navbar.tsx`** [MODIFY] - Updated `NAV_LINKS` array to include a direct route link to `/contact`. **Why**: Ensure easy, prominent top-level navigation access to the contact page across all screen sizes.
- **`src/components/site/Footer.tsx`** [MODIFY] - Updated the "Company" column links (Contact, Support, Demo) from generic mailto links to direct route links to `/contact`. **Why**: Unified navigation architecture so all user inquiry paths correctly land on the structured contact page. **Impact**: Navigation

---


## 26. Environment Management & Timeline UI Overhaul (May 16-17, 2026)

### **Files Changed**

- **`.env` & `.env.example`** [NEW] - Created template files defining essential environment variables for Supabase (DB & Auth), Calendly (Demo Scheduling), Stripe (Billing/Subscriptions), and Server Configuration (`PORT=3000`). **Why**: Provide secure local secret management and version-controlled configuration documentation as recommended in project status reports. **Impact**: Security/Config
- **`src/components/site/LandingSections.tsx`** [MODIFY]
  - **Workflow Card Proportions**: Reduced step card dimensions from `w-28 h-28` to `w-20 h-20` and icon dimensions from `h-12 w-12` to `h-8 w-8`. Set icon `strokeWidth={1.25}`. **Why**: Create generous visual padding and cleaner proportions across the 6-step horizontal timeline.
  - **Animated Light Beam**: Upgraded the timeline connector line (`top-10`) to include a looping, glowing teal light beam (`w-36` with teal drop-shadow) traveling from `-20%` to `110%` every 3.5s with a 1.5s delay. **Why**: Introduce premium, high-tech micro-interactions that draw the user's eye across the workflow steps.
  - **Showcase Slideshow Tuning**: Adjusted auto-advance interval to exactly 20 seconds (`20000ms`) and cut transition animation time to `0.25s`. Converted timer from `setInterval` to `setTimeout` tied to `activeTab`. **Why**: Ensure snappy tab transitions while giving users ample time to read each slide. Resetting the timer on tab click prevents sudden auto-advancing right after a manual click.
  - **Curated Step Color Themes**: Updated the workflow step icons, badges, and hover glow effects to use robust, arbitrary hex colors (`#0284c7`, `#6366f1`, `#10b981`, `#f59e0b`, `#f43f5e`, `#06b6d4`). **Why**: Previously, step numbers were invisible white-on-white circles and icons were dark slate because Tailwind v4's inline `@theme` restricted default color classes. Using robust arbitrary hex codes guarantees vibrant, flawless rendering for every step badge and icon. **Impact**: UI/UX
  - **Curated Feature Grid Color Themes**: Added distinct, meaningful color themes for each of the 6 Power Features (HL7 Cyan, AI Purple, DICOM Sky Blue, Isolation Coral, Analytics Amber, Audit Emerald) with custom pills and hover zoom effects. **Why**: Differentiate each feature card visually based on its clinical utility rather than using monotone slate icons. **Impact**: UI/UX
- **`public/favicon.png`** [NEW] & **`src/routes/__root.tsx`** [MODIFY] - Generated a crisp PNG favicon derived from the high-fidelity SonoLynx brand logo and updated the document head link metadata (`image/png`). **Why**: Previously, the route meta links pointed to a non-existent `favicon.svg`, causing the browser tab to display a broken/default icon. **Impact**: Branding/UI

---

## 25. Public Route Smoke Tests

### **Files Changed**

- **`tests/routes-smoke.test.tsx`** - Added a minimal smoke-test script that renders `/`, `/pricing`, `/billing`, `/account/subscription`, `/checkout/success`, and `/checkout/cancel` through the route components and asserts that each one produces HTML without crashing. **Why**: verify that the public routes stay render-safe. **Impact**: tests
- **`package.json`** - Added a `test` script that runs the smoke-test script with `tsx`. **Why**: make the route check easy to run from the existing project scripts. **Impact**: config
- **`package-lock.json`** - Updated the lockfile for the `tsx` test runner dependency. **Why**: keep installed packages in sync with the test setup. **Impact**: config
- **`src/routes/__root.tsx`** - Moved `ModalsProvider` and the global sign-in/demo modal mount into the root route shell. **Why**: the shared navbar appears on all public pages, and the provider needed to exist outside the homepage so those routes would render safely. **Impact**: UI/logic
- **`src/routes/index.tsx`** - Removed the homepage-only modal provider wrapper after centralizing modal state in the root route. **Why**: avoid duplicate provider setup and keep modal state consistent across routes. **Impact**: UI/logic
- **`src/lib/supabase.ts`** - Added a Node-safe fallback from `import.meta.env` to `process.env` when reading Supabase credentials. **Why**: the smoke test runner executes in Node, and the helper needed to avoid crashing outside Vite. **Impact**: logic/config
- **`changelog.md`** - Added this smoke-test entry. **Why**: document the new route coverage and the runtime fixes it exposed. **Impact**: docs

---

## 24. Performance and Accessibility Pass

### **Files Changed**

- **`src/routes/index.tsx`** - Lazy-loaded the sign-in and request-demo modals and kept them behind a `Suspense` boundary so the first paint does less work. **Why**: reduce initial client-side JavaScript and keep non-critical UI out of the critical path. **Impact**: UI/logic
- **`src/components/site/Navbar.tsx`** - Added primary navigation semantics, aria labels, and proper mobile menu state attributes. **Why**: improve accessibility without changing the header behavior or layout. **Impact**: UI
- **`src/components/site/Hero.tsx`** - Added a minimum height to the animated headline and clearer aria labels for the hero actions. **Why**: prevent layout shift while the typewriter text settles and make the primary calls to action more accessible. **Impact**: UI
- **`src/components/site/LandingSections.tsx`** - Added accessible FAQ controls, and kept the auto-rotating showcase disabled on mobile and reduced-motion setups. **Why**: lower motion cost and improve keyboard/screen-reader support. **Impact**: UI/logic
- **`src/components/ui/MediaPlaceholder.tsx`** - Removed motion wrappers from decorative placeholder cards and hid chrome/badge visuals from assistive tech. **Why**: cut animation overhead and reduce semantic noise on non-critical visuals. **Impact**: UI
- **`src/styles.css`** - Added motion-safe and mobile-safe overrides that neutralize heavy hover/animation effects and shimmer/pulse treatments. **Why**: reduce animation cost on phones and respect reduced-motion preferences. **Impact**: config/UI
- **`changelog.md`** - Added this performance and accessibility entry. **Why**: document the scope of the optimization pass. **Impact**: docs

---

## 23. Account Dropdown Visibility & Positioning

### **Files Changed**

- **`src/components/site/Navbar.tsx`** - Removed `overflow-hidden` from the navbar shell to prevent the account menu from being clipped and improved the dropdown's alignment relative to the user icon. **Why**: fix the issue where the account menu was invisible or cut off. **Impact**: UI
- **`changelog.md`** - Documented the dropdown visibility fix. **Why**: track UI usability improvements. **Impact**: docs

---

## 22. Login Modal Data Cleanup & Validation

### **Files Changed**

- **`src/components/site/SignInModal.tsx`** - Removed automatic/pre-filled email and password data, added sample placeholders, and implemented robust validation conditions (email format, password length). **Why**: ensure a clean, professional login experience. **Impact**: UI/Auth
- **`Sign In and Demo/src/components/site/SignInModal.tsx`** - Synchronized the secondary modal version with the same data cleanup and validation logic. **Why**: maintain consistency across all modal versions in the repository. **Impact**: UI/Auth
- **`changelog.md`** - Documented the login flow refinements. **Why**: track changes to the authentication UI. **Impact**: docs

---

## 21. Legal Placeholder Routes

### **Files Changed**

- **`src/routes/privacy.tsx`** - Added a new `/privacy` page with SonoLynx/Bricklix placeholder privacy content, explicit pre-production legal-review notice, and `support@bricklix.com` contact. **Why**: replace footer dead links with a real placeholder legal route. **Impact**: docs/UI
- **`src/routes/terms.tsx`** - Added a new `/terms` page with SonoLynx/Bricklix placeholder terms content, explicit pre-production legal-review notice, and `support@bricklix.com` contact. **Why**: replace footer dead links with a real placeholder legal route. **Impact**: docs/UI
- **`src/components/site/Footer.tsx`** - Updated legal links from `#` to `/privacy` and `/terms`. **Why**: make footer legal navigation functional. **Impact**: UI
- **`changelog.md`** - Added this legal-route update entry. **Why**: document requested footer/legal route changes and scope. **Impact**: docs

---

## 20. Performance and Accessibility Pass

### **Files Changed**

- **`src/routes/index.tsx`** - Wrapped the below-the-fold landing sections in a lazy-loaded Suspense boundary and added mobile motion reduction at the route level. **Why**: reduce initial JavaScript cost and calm animations on small screens. **Impact**: config/UI
- **`src/components/site/LandingPageSections.tsx`** - Added a deferred wrapper for the non-critical homepage sections. **Why**: split the heavier landing content out of the initial render path. **Impact**: UI
- **`src/components/site/Logo.tsx`** - Switched the logo image to the new SVG asset and added configurable loading behavior. **Why**: improve asset weight and let non-critical logo usage load lazily. **Impact**: UI/config
- **`public/logo.svg`** - Added a lightweight SVG brand mark for the navbar, footer, and browser-visible logo surfaces. **Why**: replace the large PNG with a sharper, smaller asset. **Impact**: UI/asset
- **`src/components/site/Footer.tsx`** - Loaded the footer logo lazily and added an aria label to the icon-only contact link. **Why**: improve accessibility and keep non-critical imagery out of the critical path. **Impact**: UI
- **`src/components/site/Hero.tsx`** - Hid decorative background layers from assistive tech and tightened one SVG prop typing issue. **Why**: improve semantics without changing the visible layout. **Impact**: UI
- **`src/components/site/LandingSections.tsx`** - Disabled the auto-rotating showcase on mobile or reduced-motion setups. **Why**: reduce motion and client-side churn on smaller devices. **Impact**: UI/logic
- **`src/components/site/SectionHeader.tsx`** - Marked the decorative status dot as aria-hidden. **Why**: keep screen readers focused on meaningful content. **Impact**: UI
- **`src/components/ui/MediaPlaceholder.tsx`** - Hid decorative layers from assistive tech. **Why**: improve semantic clarity for the placeholder cards. **Impact**: UI
- **`src/components/ui/Typewriter.tsx`** - Added mobile/reduced-motion fallbacks that render static text instead of animating the typewriter effect. **Why**: reduce heavy motion and layout churn on the hero and typed headings. **Impact**: UI/logic
- **`changelog.md`** - Added this performance and accessibility entry. **Why**: document the optimization scope and affected files. **Impact**: docs

---

## 19. Browser Tab Branding Update

### **Files Changed**

- **`src/routes/__root.tsx`** - Updated the root document title to `SonoLynx | Structured Ultrasound Reporting` and wired in SVG favicon links for standard, shortcut, and Apple touch icon usage. **Why**: refresh the browser tab branding and ensure the icon is available in the tab, bookmarks, and production build. **Impact**: config
- **`public/favicon.svg`** - Added a lightweight SVG favicon based on the blue healthcare logo style. **Why**: provide a readable small-size brand mark for browser chrome. **Impact**: UI/config
- **`changelog.md`** - Added this branding update entry. **Why**: document the metadata and favicon change. **Impact**: docs

---

## 18. Navbar Transparency Increase

### **Files Changed**

- **`src/components/site/Navbar.tsx`** - Lowered the opacity of the floating navbar shell, inner pill, and mobile panel so the header feels more transparent and glass-like. **Why**: make the navbar visually lighter without changing links or layout. **Impact**: UI
- **`changelog.md`** - Added this transparency update entry. **Why**: document the scope of the header refinement. **Impact**: docs

---

## 17. Hero Clearance Fix

### **Files Changed**

- **`src/components/site/Hero.tsx`** - Increased the hero's top padding so the fixed navbar no longer overlaps the headline on the home page. **Why**: clear the title area after removing the announcement badge and keep the top of the page readable. **Impact**: UI
- **`changelog.md`** - Added this hero spacing fix entry. **Why**: document the layout correction and scope. **Impact**: docs

---

## 16. Hero Top Space Cleanup

### **Files Changed**

- **`src/components/site/Hero.tsx`** - Removed the top “New” badge and tightened the hero spacing so the headline sits higher on the page. **Why**: match the requested cleaner home page layout and remove extra empty space. **Impact**: UI
- **`changelog.md`** - Added this hero spacing cleanup entry. **Why**: document the visual-only adjustment and scope. **Impact**: docs

---

## 15. Navbar Divider Removal

### **Files Changed**

- **`src/components/site/Navbar.tsx`** - Removed the vertical separator lines between the desktop nav links while keeping the capsule wrapper, spacing, and mobile menu intact. **Why**: match the requested cleaner Antrosys-style navbar without changing behavior. **Impact**: UI
- **`changelog.md`** - Added this navbar cleanup entry. **Why**: document the visual tweak and scope. **Impact**: docs

---

## 14. Global Brand Color Shift

### **Files Changed**

- **`src/styles.css`** - Updated the shared theme tokens, gradients, shadows, and utility accents so the app-wide teal brand color now resolves to `#0d295d`. **Why**: shift the full UI from the old teal accent to the new navy brand color without touching layout or behavior. **Impact**: UI/config
- **`src/components/site/Hero.tsx`** - Replaced one-off teal glow and button shadow values with navy equivalents. **Why**: remove the last hardcoded accent color from the hero section. **Impact**: UI
- **`src/components/site/Pricing.tsx`** - Updated the pricing card shadow accent to the new navy tone. **Why**: keep the pricing section visually consistent with the rest of the brand update. **Impact**: UI
- **`src/components/site/Footer.tsx`** - Updated the footer glow accent to the new navy tone. **Why**: remove a leftover teal background effect in the footer. **Impact**: UI
- **`src/components/site/Navbar.tsx`** - Updated the navbar button shadow accents to the new navy tone. **Why**: keep the floating header aligned with the new brand color. **Impact**: UI
- **`changelog.md`** - Added this color update entry. **Why**: document the full UI palette change and scope. **Impact**: docs

---

## 13. Navbar Scroll Refinement

### **Files Changed**

- **`src/components/site/Navbar.tsx`** - Refined the existing header so it starts wider and more transparent at the top of the page, then shrinks into a tighter floating glass capsule on scroll while keeping the same links and CTA behavior. **Why**: better match the Antrosys-style scroll behavior without changing page structure. **Impact**: UI
- **`changelog.md`** - Added this navbar refinement entry. **Why**: document the requested visual behavior update and scope. **Impact**: docs

---

## 12. Capsule Navbar Refresh

### **Files Changed**

- **`src/components/site/Navbar.tsx`** - Reworked the existing navbar into a floating capsule layout with centered desktop links, rounded CTA pills, and a responsive mobile panel while preserving the current link targets and CTA behavior. **Why**: match the requested Antrosys-style header treatment without changing site sections or routing. **Impact**: UI
- **`changelog.md`** - Added this navbar update entry. **Why**: document the scope of the visual-only header change. **Impact**: docs

---

## 11. Bricklix Contact Update

### **Files Changed**

- **`src/components/site/Footer.tsx`** - Replaced placeholder `.example` email links with Bricklix contact details and added the provided email, phone number, and address in the footer contact area. **Why**: remove stale placeholder contact info and surface the real support channel. **Impact**: UI
- **`src/components/site/LandingSections.tsx`** - Updated the contact-sales CTA mailto link to the Bricklix support address. **Why**: remove placeholder contact info from the existing contact CTA. **Impact**: UI
- **`src/routes/__root.tsx`** - Updated the page author metadata to Bricklix. **Why**: replace placeholder company metadata with the real company name. **Impact**: config
- **`changelog.md`** - Added this contact update entry. **Why**: document the requested placeholder-contact replacement and scope. **Impact**: docs

---

## 10. Demo Billing Data Refresh

### **Files Changed**

- **`src/lib/demo-data.ts`** - Updated demo renewal dates and billing history amounts to match the current pricing plans, replacing old Clinic demo amounts with Individual, Clinic, and Enterprise values. **Why**: keep the subscription UI aligned with the current pricing model and avoid stale invoice examples. **Impact**: logic
- **`src/lib/subscription/mock-subscription.ts`** - Updated the mock subscription renewal date to a future-safe demo date. **Why**: prevent stale subscription timing in the demo dashboard. **Impact**: logic
- **`changelog.md`** - Added this demo billing refresh entry. **Why**: document the requested data update and its scope. **Impact**: docs

---

## 9. Pricing Plan Update

### **Files Changed**

- **`src/lib/pricing/plans.ts`** - Replaced the Free plan with an Individual plan, set the price to $99/month, updated the yearly equivalent, CTA text/link, slug, and internal template tier mapping. **Why**: align the pricing model with the requested plan structure. **Impact**: logic
- **`changelog.md`** - Added this pricing update entry. **Why**: document the change and its scope. **Impact**: docs

---

## 8. Typecheck Script

### **Files Changed**

- **`package.json`** - Added a `typecheck` script that runs `tsc --noEmit`. **Why**: make type checking easy to run from the project scripts. **Impact**: config
- **`changelog.md`** - Added this entry documenting the script update. **Why**: record the requested change and its scope. **Impact**: docs

---

## 7. Prettier / Line Ending Cleanup

### **Files Changed**

- **`.prettierrc`** - Added `"endOfLine": "auto"` so Prettier tolerates Windows line endings in this workspace. **Why**: `npm run lint` was failing on CRLF detection. **Impact**: config
- **`changelog.md`** - Added this formatting cleanup entry. **Why**: document the config and formatting pass requested. **Impact**: docs
- **`src/components/dashboard/Subscription.tsx`** - Prettier formatting only. **Why**: normalize style after the repo-wide format pass. **Impact**: UI
- **`src/components/site/Footer.tsx`** - Prettier formatting only. **Why**: normalize style after the repo-wide format pass. **Impact**: UI
- **`src/components/site/Hero.tsx`** - Prettier formatting only. **Why**: normalize style after the repo-wide format pass. **Impact**: UI
- **`src/components/site/LandingSections.tsx`** - Prettier formatting only. **Why**: normalize style after the repo-wide format pass. **Impact**: UI
- **`src/components/site/Logo.tsx`** - Prettier formatting only. **Why**: normalize style after the repo-wide format pass. **Impact**: UI
- **`src/components/site/Navbar.tsx`** - Prettier formatting only. **Why**: normalize style after the repo-wide format pass. **Impact**: UI
- **`src/components/site/Pricing.tsx`** - Prettier formatting only. **Why**: normalize style after the repo-wide format pass. **Impact**: UI
- **`src/components/site/SectionHeader.tsx`** - Prettier formatting only. **Why**: normalize style after the repo-wide format pass. **Impact**: UI
- **`src/components/ui/MediaPlaceholder.tsx`** - Prettier formatting only. **Why**: normalize style after the repo-wide format pass. **Impact**: UI
- **`src/components/ui/Typewriter.tsx`** - Prettier formatting only. **Why**: normalize style after the repo-wide format pass. **Impact**: UI
- **`src/lib/demo-data.ts`** - Prettier formatting only. **Why**: normalize style after the repo-wide format pass. **Impact**: logic
- **`src/lib/pricing/plans.ts`** - Prettier formatting only. **Why**: normalize style after the repo-wide format pass. **Impact**: logic
- **`src/lib/subscription/api-placeholders.ts`** - Prettier formatting only after the TypeScript fix. **Why**: keep the file consistent with the rest of the repo. **Impact**: logic
- **`src/lib/subscription/feature-gates.ts`** - Prettier formatting only. **Why**: normalize style after the repo-wide format pass. **Impact**: logic
- **`src/lib/subscription/schema.ts`** - Prettier formatting only. **Why**: normalize style after the repo-wide format pass. **Impact**: logic
- **`src/routeTree.gen.ts`** - Prettier formatting only. **Why**: normalize style after the repo-wide format pass. **Impact**: config
- **`src/routes/__root.tsx`** - Prettier formatting only. **Why**: normalize style after the repo-wide format pass. **Impact**: UI
- **`src/routes/account/subscription.tsx`** - Prettier formatting only. **Why**: normalize style after the repo-wide format pass. **Impact**: UI
- **`src/routes/billing.tsx`** - Prettier formatting only. **Why**: normalize style after the repo-wide format pass. **Impact**: UI
- **`src/routes/checkout.cancel.tsx`** - Prettier formatting only. **Why**: normalize style after the repo-wide format pass. **Impact**: UI
- **`src/routes/checkout.success.tsx`** - Prettier formatting only. **Why**: normalize style after the repo-wide format pass. **Impact**: UI
- **`src/routes/pricing.tsx" - Prettier formatting only. **Why**: normalize style after the repo-wide format pass. **Impact\*\*: UI
- **`src/server.ts`** - Prettier formatting only. **Why**: normalize style after the repo-wide format pass. **Impact**: config
- **`src/styles.css`** - Prettier formatting only. **Why**: normalize style after the repo-wide format pass. **Impact**: UI

---

## 6. Subscription API Type Fix

### **File: `src/lib/subscription/api-placeholders.ts`**

- **TanStack Start API Update**: Replaced invalid `.validator` usage with the installed `.inputValidator` API.
- **Type Safety**: Added explicit input types for checkout and feature-access placeholders so handler `data` is typed instead of `any`.
- **Safe Placeholder Behavior**: Kept all functions as non-production stubs with no Stripe, database, or billing logic.
- **Why**: Required to make the TypeScript build pass for this module against the installed TanStack Start version.
- **Impact**: Logic, tests

---

## 1. Branding & Navigation

### **File: `src/components/site/Navbar.tsx`**

- **External Authentication**: Redirected all "Sign In" buttons to the production environment at `https://sonulabs-app.fly.dev/login`.
- **Layout Optimization**: Adjusted the navbar height from `h-100` to a compact `h-80` to provide more screen real estate for clinical data.

### **File: `src/components/site/Logo.tsx`**

- **Permanent High-Fidelity Logo**: Enlarged the brand logo to `h-16` (64px) and removed hover-only scaling in favor of a permanent, prominent brand presence.
- **Improved UX**: Ensured the entire logo and brand name are clickable, serving as a primary "Back to Home" navigation element.

---

## 2. Hero & Core Interactions

### **File: `src/components/site/Hero.tsx`**

- **Multi-Segment Typewriter**: Implemented a sophisticated typewriter effect for the main headline.
  - _Reason_: To capture user attention immediately while highlighting the "From Patient Queue to Signed Report" workflow.
- **Color Preservation**: Engineered the typewriter to support styled segments, allowing the teal brand color to remain intact during the animation.
- **Whitespace Management**: Reduced top padding (`pt-32` to `pt-20`) to eliminate the large gap caused by the compact navbar.

### **File: `src/components/ui/Typewriter.tsx` [NEW]**

- **Scroll-Triggered Logic**: Developed a performance-optimized component using Framer Motion's `useInView` to ensure animations only fire when visible to the user.
- **Styling Support**: Added `MultiSegmentTypewriter` to handle complex layouts with mixed text colors and line breaks.

---

## 3. Workflow & Automation

### **File: `src/components/site/LandingSections.tsx`**

- **Automated Workflow Slideshow**: Converted the static workflow tabs into an automated slideshow.
  - _Reason_: To demonstrate the platform's efficiency "hands-free," allowing potential users to see the full 1-6 step process (Admin -> Patient -> Worksheet -> Reporting) without manual interaction.
- **Icon Enhancement**: Increased workflow icon sizes by 2x and added subtle zoom/shadow animations to signify interactive elements.
- **Visual Polish**: Centered the connector lines between workflow nodes to ensure a clean, enterprise-grade timeline.

---

## 4. Pricing & Rebranding

### **File: `src/lib/pricing/plans.ts`**

- **Strategic Rebranding**: Migrated all references of "Hospital" to the more professional **"Enterprise"** tier.
- **Price Adjustment**:
  - Updated **Clinic** plan to **$399/mo**.
  - Updated **Enterprise** plan to **$799/mo**.
- **Yearly Incentive**: Introduced a **25% discount** for yearly billing across all tiers to encourage long-term retention.

### **File: `src/components/site/Pricing.tsx`**

- **Discount Visualization**: Added a "Save 25%" badge and updated the pricing toggle logic to reflect the new yearly savings model.
- **Comparison Table**: Updated the feature comparison list to reflect the rebranding and enterprise-exclusive features like the DICOM viewer.

---

## 5. Global Styling

### **File: `src/styles.css`**

- **Animation Refinement**: Standardized transition durations and easing functions for a smoother, more "clinical" feel across the site.
- **Component Depth**: Enhanced card shadows and hover states to meet modern healthcare UI standards.

---

## 6. Dev Server Startup Fix

### **File: `vite.config.ts`**

- **Config Loader Compatibility**: Kept the TanStack Start wrapper but added dev-safe Vite settings so the project can start under this environment.
- **Dependency Optimization Guard**: Disabled the dev dependency optimizer for local startup, which avoids the esbuild path-resolution failure.
- **File-System Scope**: Restricted Vite's server file access to the project root to keep path resolution predictable.
- **Why**: `npm run dev` was failing before the app could start.
- **Area**: Config

### **File: `package.json`**

- **Script Update**: Switched `dev`, `build`, `build:dev`, and `preview` to use Vite's `--configLoader runner` mode.
- **Why**: The default config bundling path was crashing on startup in this workspace.
- **Area**: Config

### **Follow-up Revert (Same Day)**

- Reverted the Vite script/config workaround (`--configLoader runner` and dev dep-optimizer override) after it caused degraded runtime behavior in the normal local browser flow.
- Restored standard scripts and baseline `vite.config.ts` so the app behaves as originally designed on your machine.
- **Area**: Config

---

**Last Updated**: 2026-05-17
**Status**: Final Polish Complete
