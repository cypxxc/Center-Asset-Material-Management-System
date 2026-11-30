# CAMMS UI/UX audit

Scope: the `creative` branch at baseline `8d2c4b7`. This checklist prioritizes barriers to completing everyday inventory work, then consistency and visual hierarchy.

| Priority | Finding and impact | Affected paths | Proposed improvement |
| --- | --- | --- | --- |
| P0 | Global scrollbar suppression conceals additional columns and content. The fixed shell also uses the layout viewport on mobile. | `app/globals.css`, `app/(dashboard)/layout.tsx`, `components/ui/data-table.tsx` | Restore native scrollbars, make horizontal overflow reachable by keyboard, and use the dynamic viewport for the shell. |
| P0 | Desktop and mobile duplicate routing metadata and expose different disbursement shortcuts. Collapsed desktop links lose visible labels. | `components/layout/{nav-config,sidebar,mobile-navigation,header}.*` | Share destination, active-state and role metadata. Provide accessible names and expose the existing admin shortcuts at both breakpoints. |
| P0 | Some controls are visually hidden until hover. Compact field labels, errors, and filter options are harder to read or operate. | `components/ui/{form,search-input,filter-dropdown,confirm-dialog}*`, `features/items/components/`, `features/materials/`, `features/disbursements/components/` | Make actions discoverable without a pointer, strengthen focus and selection indicators, and use accessible modal focus management. |
| P1 | Theme tokens coexist with light-only controls and badges. No shell theme control is available. | `app/globals.css`, `app/layout.tsx`, `components/ui/{status-badge,loading-overlay,loading-spinner,form}*` | Use semantic surfaces, readable state colors, and a persistent light/dark preference. Keep printed labels on their intended paper colors. |
| P1 | Dashboard and login need clearer headings and primary actions. | `app/(dashboard)/dashboard/`, `components/dashboard/`, `app/(auth)/login/`, `features/auth/components/` | Surface the existing KPIs and work queues with clearer hierarchy, and simplify login around a readable form. Reuse the data already fetched for the page. |
| P1 | Inventory workspaces combine dense filters, table actions, and inspectors in limited width. | `app/(dashboard)/{items,materials,central-items}/`, `features/{items,materials}/` | Reflow controls, preserve both list and grid entry points, and verify browsing and inspection with narrow viewports. |
| P1 | Operational lists and administration screens carry dense controls and inconsistent surfaces. Some account forms open without modal focus management. | `app/(dashboard)/{disbursements,settings,admin,profile}/`, `features/{disbursements,settings,admin}/components/` | Improve layout, state feedback, and discoverability across lists, editors, and details. Use labeled, keyboard-operable account dialogs. Preserve permission checks and workflow transitions. |
| P2 | Supporting views need the same visual and accessibility baseline. | `app/{not-found,global-error}.tsx`, route `loading.tsx` files, `features/reports/components/`, `features/depreciation/components/` | Inherit tokens and shared primitives. Review legacy report and print styles independently from interactive pages. |
| P0 | Image enlargement lacked modal focus containment and its visual affordance appeared only on hover. The item picker could also crowd out its table and footer on a short screen. | `components/ui/zoomable-image.tsx`, `features/items/components/item-inspector-drawer.tsx`, `features/disbursements/components/disbursement-item-picker-modal.tsx` | Show the zoom control on touch screens. Keep modal content in the current dialog layer. Allow keyboard scrolling within the picker and keep its actions reachable. |
| P1 | Initial mobile screenshots showed avoidable blank rows between filter groups. Chart axis labels could be clipped at the left edge. | `features/items/components/items-filter-bar.tsx`, `components/dashboard/dashboard-acquisition-plot.tsx` | Let filters share the same wrapping row at narrow widths and reserve more room for numeric tick labels. |

## Route coverage

The main workspaces are login, dashboard, assets, materials, central inventory, disbursements, settings, users, audit logs, and profile. Central inventory follows the same explorer path through `app/(dashboard)/items/items-page-content.tsx`. Item and material creation and editing use the shared fields in `features/items/components/item-form.tsx`. Disbursement detail, edit, and batch routes use `features/disbursements/components/` and `app/(dashboard)/disbursements/`. The root route is a redirect. File and API endpoints are outside the visual audit.

## Implementation order

1. Establish semantic tokens, focus and scrolling, then update shared primitives without changing their public props.
2. Unify navigation and apply the system to the shell, dashboard, login, and operational workspaces. Keep existing server boundaries, data, and state transitions.
3. Verify lint, types, tests and browser journeys. Record viewport, keyboard, theme and authentication coverage in the implementation report.
