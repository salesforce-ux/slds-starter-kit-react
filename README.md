# SLDS Starter Kit (React)

Prototype Salesforce experiences, switch between SLDS 1 and SLDS 2, and preview in dark mode. Build locally, then publish a link to share your prototype.

Built with React, TypeScript, Vite, Salesforce Lightning Design System (SLDS), and [`@salesforce/design-system-react`](https://github.com/salesforce/design-system-react). It is the React counterpart of the [SLDS Starter Kit (LWC)](https://github.com/salesforce-ux/slds-starter-kit-lwc).

## Get started

Clone or copy this repository, open it in your coding agent, and ask:

> Run this project.

Requires Node.js 24 or later.

To run it yourself:

```bash
npm install
npm run dev
```

If `npm install` reports peer dependency conflicts, run `npm install --legacy-peer-deps`.

## Build with your coding agent

Describe the experience you want to create:

> Create an account dashboard with summary cards and a contacts table.

Project instructions and working examples help your agent use Salesforce components and follow existing patterns.

Iterate by describing changes, sharing screenshots, or pointing to an existing experience as a reference.

## What's included

- SLDS styles and `design-system-react` components.
- Standard, Console, and Builder app layouts.
- Sample Home, Icons, Contacts, and contact detail pages.
- Light and dark themes, with a switch between SLDS 1 and SLDS 2.
- Local development with hot reload and page navigation.
- Unit tests (Vitest) and browser tests (Playwright).

## Share your prototype

Ask your agent:

> Deploy this project to GitHub Pages and give me the link.

Run `npm run deploy` to publish.

## Further reading

- [Lightning Design System](https://lightningdesignsystem.com)
- [`design-system-react`](https://github.com/salesforce/design-system-react)
- [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [License](LICENSE.txt)
