# Architecture

## Overview

LostID Link Cambodia is a mobile-first, Khmer-language web application that demonstrates a proposed lost-national-ID reporting and follow-up journey. It is built with React, TypeScript, TanStack Start/Router and Vite.

The report, replacement-request and tracking workflow is deliberately kept on the user's device in browser storage. The contact form is separate: it uses a server function to store contact messages in Supabase and notify the project owner by email.

## Application structure

- `src/routes/`: TanStack file-based routes and page components.
- `src/routes/__root.tsx`: root document, shared app shell, query provider and bottom navigation.
- `src/components/`: shared components, including the app logo and bottom navigation.
- `src/components/ui/`: reusable interface primitives.
- `src/lib/lostid-logic.ts`: browser-independent report validation and workflow-stage rules.
- `src/lib/lostid-store.ts`: browser-only workflow store backed by `localStorage`.
- `src/lib/contact.functions.ts`: server function for contact form submission.
- `src/lib/contact-schema.ts`: contact form validation schema.
- `src/lib/seo.ts`: shared page-title and metadata helper.
- `src/integrations/supabase/`: Supabase integration, including server-side client configuration.
- `src/test/`: automated tests and test setup.
- `public/`: static assets.

## Main routes

| Route file | URL | Purpose |
| --- | --- | --- |
| `index.tsx` | `/` | Home page and feature navigation |
| `report.tsx` | `/report` | Four-step lost-ID report |
| `tracking.tsx` | `/tracking` | Illustrative process timeline and demo stage control |
| `request.tsx` | `/request` | Replacement-request demonstration |
| `emergency-request.tsx` | `/emergency-request` | Request the sample Emergency Pass |
| `emergency-pass.tsx` | `/emergency-pass` | Display the sample Emergency Pass after a request |
| `contact.tsx` | `/contact` | Contact details and server-submitted contact form |

## State and data flow

### Lost-ID workflow

`src/lib/lostid-store.ts` stores the report, replacement-request timestamp, tracking stage, pickup code and Emergency Pass request timestamp in the browser's `localStorage` under the key `lostid-link:v1`.

The store uses `useSyncExternalStore` to expose state to React components. The pure transition and validation functions live in `src/lib/lostid-logic.ts`, so they can be tested independently of browser APIs.

The stored report includes the submitted name, date of birth, optional ID number, loss location/date/reason, phone number and submission timestamp. This information is not submitted to a government database by the current implementation. It remains in the browser profile and may be lost if browser storage is cleared or unavailable.

### Tracking stages

1. Initial lost-ID search.
2. In-person identity verification stage, after a replacement request.
3. Emergency Pass approved in the demonstration workflow.
4. Sample new-ID pickup stage, with a generated demonstration pickup code.

The tracking page shows one message card for each reached stage. The user-facing stage-advance control is explicitly labelled as a test/demo action.

### Contact messages

The contact form calls `sendContactMessage` in `src/lib/contact.functions.ts`. The server function validates the input, inserts the message into the Supabase `contact_messages` table and, for a normal submission, sends an email notification using Lovable's email integration.

The Supabase admin client and service-role key are server-side only. Required configuration is supplied through environment secrets, not committed source code.

## Technology

- React 19 and TypeScript
- TanStack Start and TanStack Router
- Vite
- Tailwind CSS 4
- Radix UI primitives and local shared UI components
- Lucide React icons
- TanStack Query
- Supabase (contact-message storage)
- Lovable email integration (owner notification)
- Zod (input validation)
- Vitest and Testing Library

## Production considerations

This repository is a demonstration application, not an authorized government identity service. A production implementation would require formal government authorization, a reviewed legal basis, a secure and approved identity-verification design, privacy impact assessment, threat modelling, access controls, audit logging, incident response, retention/deletion rules, operational support and approved integrations. None of those capabilities should be inferred from the current demo workflow.
