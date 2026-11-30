# CAMMS UI/UX implementation

The implementation is in the working tree on `creative`, based on `8d2c4b7`. Findings and priorities are tracked in [UI_UX_AUDIT.md](UI_UX_AUDIT.md).

## Changes

| Area | Implementation |
| --- | --- |
| Design system | Established light and dark semantic surfaces, blue accents and state colors in `app/globals.css`. Kept IBM Plex Sans Thai as the interface font. Updated buttons, field labels, search, badges, empty states, confirmation dialogs and loading feedback through shared components. |
| Navigation and shell | Desktop and mobile use shared route metadata in `components/layout/nav-config.ts`. Updated sidebar collapse, breadcrumbs, current-page indicators, admin shortcuts, the mobile dialog, the skip link and the persisted theme toggle. The shell uses the dynamic viewport height. |
| Dashboard | Added a page heading, aligned the chart and loading layouts, and reused a KPI component inside the existing acquisition and disbursement charts. Existing chart data supplies the KPI values. Increased the acquisition chart’s left margin to fit its numeric labels. |
| Assets, materials and central inventory | Improved responsive filters, focus indication, table scrolling, selection controls and the item inspector. The shared explorer keeps sorting, pagination and bulk selection. Asset-row Enter opens the inspector with browser default activation suppressed. The image zoom affordance is always visible and opens a labeled modal with focus management. |
| Disbursements | Updated list, detail, draft and batch surfaces, status badges and table scrolling. The item picker gives its table a keyboard-accessible scroll region and keeps the footer reachable on compact screens. Catalog cards now have a keyboard-operable detail button and theme-aware stock badges. |
| Login, settings and admin | Updated login typography, visible labels and theme switching. Updated settings navigation and metadata forms, import feedback, user administration, audit logs and profile surfaces. Moved account creation, password reset and email editing into labeled dialogs that contain keyboard focus and restore it on close. |
| Supporting states | Brought shared and route-level error, empty and loading states into the design system. Dashboard skeletons respect reduced motion. |

The diff is scoped to presentation, UI behavior, documentation and tests for the UI migration. The dashboard continues to use existing queries. Dependencies, database migrations, authentication and permissions code, and API contracts are outside the diff.

## Verification

| Check | Result |
| --- | --- |
| Static checks | `npm run lint` exited with zero errors and four warnings in the transaction table and dashboard work-queue test. `npm run typecheck` passed. |
| Automated suite | `npm test` exited successfully after running 238 files. It reported 890 passed, zero failed and 29 skipped tests. |
| Login in Chromium | Passed at 320, 768 and 1440 CSS px in both themes. Checked horizontal reflow, visible fields, Tab order, the skip link, keyboard theme switching and persistence, and the idle-session notice. |
| Authenticated routes in Chromium | Dashboard, assets, materials, central inventory, disbursements, settings, users, audit logs and profile loaded at 320, 390, 768 and 1440 CSS px in light mode and at 390 CSS px in dark mode. Checked visible headings and document-level horizontal overflow. |
| Mobile keyboard and inventory controls | Opened the admin menu with the keyboard and verified Escape and focus restoration. Used Enter and Escape in the asset inspector, advanced pagination, checked and unchecked a row, sorted a column, and applied a category filter with the keyboard. |
| Keyboard table overflow | At 390 CSS px, focused the table scroll region and scrolled horizontally with Arrow Right on assets, materials, settings, user administration and audit logs. |
| Standard user in Chromium | Signed in, confirmed admin shortcuts were absent from the mobile navigation, opened catalog details using Enter, and returned focus to the item after Escape. Also verified acquisition chart tick labels fit after mobile layout settled. |
| Account dialogs in Chromium | At 390 CSS px, verified that create account, reset password and edit email contain Tab focus, close with Escape and return focus to their opening button. |
| Theme contrast | Calculated contrast for the main text, status labels, primary actions, focus rings and field outlines against their semantic surfaces in both themes. Darkened the light field outline so it reaches a 3.14:1 ratio against the page background. |
| PostgreSQL browser smoke | `npm run postgres:verify:browser` passed. It exercised admin sign-in, protected pages, unit and asset creation, three asset edits with stored values verified, anonymous route protection and sign-out. The script cleans up its fixtures. |

Browser captures and command logs are in the ignored `.cache/ui-ux/` folder.

## Remaining verification

- WCAG 2.2 AA is a target. A full conformance assessment, including assistive technologies, all contrast and target-size checks, and extreme zoom or text spacing, remains open.
- Manual checks covered the core routes and selected interactions. A full disbursement lifecycle, every import and export variant, and print layouts were outside the browser run.
