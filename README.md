# NOVA — AI Operations Platform

Product-quality SPA dashboard for running AI agents, tasks, automations, knowledge sources, analytics and team settings.

## Structure

```
nova/
├── index.html
├── css/
│   ├── styles.css      # Design system, components, responsive base
│   └── fixes.css       # Overflow, mobile shell, density, a11y polish
├── js/
│   └── app.js          # Data, router, views, charts, modals, interactions
└── README.md
```

## Run

```bash
cd nova
python3 -m http.server 8080
```

Open **http://localhost:8080**

## Stack

- Vanilla HTML / CSS / JS (no build step)
- Inter (Google Fonts)
- SVG icon set inline
- Client-side mock data (agents, tasks, activity, integrations…)

## Features

- Overview KPIs + main chart
- Agents list / detail (pause, run, tabs)
- Tasks table with filters, bulk select, detail
- Automations wizard
- Knowledge sources + re-sync
- Integrations connect/disconnect
- Analytics ranges
- Team members + invites
- Settings (API key, toggles)
- Command palette (`⌘/Ctrl + K`), toasts, modals, popovers
- Mobile sidebar with scrim

## Fixes in this package

- Inter font actually loaded (was referenced but missing)
- Multi-file structure for maintainability
- Mobile sidebar / shell / topbar overflow hardening
- Table cell wrapping and horizontal scroll safety
- Chart and card overflow containment
- Focus-visible and reduced-motion reinforcement
- Print-friendly hide chrome

## Keyboard

| Shortcut | Action |
|----------|--------|
| `⌘/Ctrl + K` | Command palette |
| `Esc` | Close modal / popover / palette / sidebar |
| `N` (when not typing) | New task |

© NOVA
