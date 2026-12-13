# LostID Link Cambodia

LostID Link is a Khmer-language, mobile-first demonstration app for a proposed lost Cambodian National ID reporting and follow-up journey. It also includes a sample Emergency Pass request and display flow.

> **Important:** This repository contains a demonstration application, not an official Cambodian government service. It does not report a real lost ID, verify a person's identity, search government records, submit an official replacement request or issue a valid Emergency Pass.

## What the app demonstrates

- A four-step lost-ID report form.
- A simulated phone OTP step.
- A simulated face-scan animation.
- A local tracking timeline with demonstration stages.
- A replacement-request confirmation that reuses the report details.
- An Emergency Pass request and fictional sample-card screen.
- A contact form that submits messages to the project contact system.

## Current implementation and data handling

The lost-ID report, replacement-request timestamp, tracking stage, pickup code and Emergency Pass request timestamp are stored in the browser's `localStorage`. They are not sent to a government database by the current implementation.

The OTP and face-verification screens are simulations. No SMS is sent, no face is captured or analyzed, and no government identity records are checked. Tracking stage changes, replacement processing and Emergency Pass approval are also demonstration behavior.

The contact form is separate from the lost-ID workflow. It submits contact details and a message to a server function, which stores the message in the Supabase `contact_messages` table and sends an email notification to the project owner for normal submissions.

Use synthetic information only. Do not enter real national ID numbers, identity-card images, biometric data or sensitive personal information.

## Main pages

| Page | URL | Description |
| --- | --- | --- |
| Home | `/` | Main navigation |
| Report | `/report` | Four-step lost-ID report |
| Tracking | `/tracking` | Demonstration progress timeline |
| Replacement request | `/request` | Local request confirmation |
| Emergency Pass request | `/emergency-request` | Request the sample pass |
| Emergency Pass | `/emergency-pass` | View the sample pass after requesting it |
| Contact | `/contact` | Contact information and message form |

## Documentation

- [Architecture](docs/ARCHITECTURE.md) — application structure, routes, state and integrations.
- [User Flow](docs/USER_FLOW.md) — the current demonstration journey.
- [Data Privacy and Safety](docs/DATA_PRIVACY.md) — data handling and safeguards.
- [Prototype Limitations](docs/LIMITATIONS.md) — simulated features and next steps.
- [Data Sources](DATA_SOURCES.md) — current data use and sources to validate.
- [AI and Development Tool Disclosure](AI_DISCLOSURE.md) — development tools and simulated AI functionality.
- [Components and Libraries](COMPONENTS.md) — principal dependencies.
- [Demonstration Data](data/README.md) — rules for synthetic data.

## Technology

- React 19 and TypeScript
- TanStack Start and TanStack Router
- Vite
- Tailwind CSS 4
- Supabase for contact-message storage
- Lovable email integration for contact notifications
- Vitest and Testing Library

## Development setup

Requirements: Node.js and npm, or Bun.

```sh
git clone https://github.com/sormmonilyhour111-dotcom/lostidlink.git
cd lostidlink
bun install
bun run dev
```

You can also use npm:

```sh
npm install
npm run dev
```

The development server will print the local URL when it starts.

## Available scripts

| Command | Purpose |
| --- | --- |
| `bun run dev` | Start the development server |
| `bun run build` | Create a production build |
| `bun run preview` | Preview the production build |
| `bun run lint` | Run ESLint |
| `bun run test` | Run the Vitest test suite |

Use the equivalent `npm run` commands if you installed dependencies with npm.

## Environment and secrets

Some server-side integrations require environment configuration, including Supabase and the Lovable email integration. Configure required values through the deployment platform's secret manager or a local untracked environment file. Never commit `.env`, service-role keys, API keys, passwords or tokens.

The Supabase admin client is intended for trusted server-side operations only. Do not import it into browser components or expose its service-role key to client code.

## Project editor

This repository is connected to [Lovable](https://lovable.dev/projects/48ff6bfe-470b-440b-b623-ac284b57320d). Changes pushed to the connected branch may sync back to the Lovable project. Keep the main branch in a working state and do not rewrite published Git history.

## Project status

The current application is suitable for demonstrations, feedback sessions and prototype evaluation using synthetic data. Before any real-world use, the team must validate the process with responsible Cambodian authorities and complete the required legal, privacy, security and operational work.
