# Demonstration Data

This folder is reserved for documentation and carefully reviewed synthetic data assets used by the LostID Link Cambodia demonstration.

## Synthetic data only

Do not add real or identifiable personal information to this repository. In particular, never commit:

- Real Cambodian national identity numbers or identity-card scans.
- Real names combined with dates of birth, phone numbers or addresses.
- Photographs, face templates, biometric samples or medical information.
- Passwords, access tokens, API keys or other secrets.
- Screenshots that expose personal or confidential information.

Use fictional names and clearly artificial values for demonstrations. Do not generate sample values that could be mistaken for valid identity credentials.

## Current implementation

The lost-ID report and workflow state are stored in the browser's `localStorage` by `src/lib/lostid-store.ts`. The sample Emergency Pass currently displays fictional placeholder details directly in the interface. These are demonstration values, not official government records.

The separate contact form submits contact details to the server and stores messages in the Supabase `contact_messages` table. Do not use that feature to transmit sensitive identity, biometric or medical information.

## Before adding a data file

Confirm that the file contains only synthetic data, has a clear purpose, and does not include hidden metadata or personal information. Keep the dataset as small as possible and document its origin and intended use.
