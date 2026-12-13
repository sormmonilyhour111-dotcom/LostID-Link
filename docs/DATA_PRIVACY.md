# Data Privacy and Safety

## Current data handling

LostID Link is a demonstration application. Its data handling differs by feature:

### Lost-ID report, replacement request and tracking

- The report form collects a name, date of birth, optional national ID number, loss location, loss date, reason/circumstances and phone number.
- After the report is submitted, the report and workflow state are saved in the user's browser `localStorage` under `lostid-link:v1`.
- The replacement-request timestamp, tracking stage, generated pickup code and Emergency Pass request timestamp are also stored in that browser storage.
- The current lost-ID workflow does not send these report details to a government database or to the project's Supabase contact-message table.
- Data may remain on the device between visits, but can be removed if browser storage is cleared, blocked or unavailable. This is not a secure production identity-data vault.

### Contact form

The contact form is a separate server-side workflow. Submitted name, phone number and message are validated and inserted into the Supabase `contact_messages` table. Normal submissions also trigger an email notification to the project owner through the configured email integration. Do not enter sensitive identity or medical information in this form.

## Safe demonstration practices

- Use fictional names and clearly artificial values.
- Do not enter real national ID numbers or upload identity-card images.
- Do not enter real biometric data, face images, medical information or sensitive personal details.
- Avoid using real phone numbers, home addresses or other identifying details in screenshots and demonstrations.
- Never commit personal data, screenshots containing personal data, API keys, passwords, access tokens or environment secrets to Git.
- Do not use the sample Emergency Pass as an identity document or present it as an official credential.

## Before any real deployment

A real service would require, at minimum:

- Formal authorization and a clearly established legal basis from the responsible Cambodian authorities.
- Clear identification of the data controller, processors and permitted data-sharing purposes.
- A privacy impact assessment and a public-facing privacy notice.
- Data minimization and purpose limitation.
- Secure transport and encryption at rest, with managed keys.
- Strong authentication, role-based access controls and least-privilege access.
- Auditable access and administrative actions.
- Defined retention, correction and deletion procedures.
- Secure handling of identity documents and biometric data, if their use is lawful, necessary and approved.
- Incident response, vulnerability management, backups and independent security testing.
- Human review, appeal and assisted-service options for people who cannot complete digital verification.

## Verification and misuse prevention

A self-reported loss is not proof that an ID card is lost or that the submitter is its rightful holder. A real process would need identity verification approved by the responsible authority, safeguards against impersonation and false reports, and a process for correcting disputed or inaccurate records.

A lost-card status must only affect the legal validity of an identity credential through an authorized government process. The current app cannot revoke a card, search official records, notify banks or hospitals, or guarantee that third parties will recognize a status.

## Important limitation

The safeguards above are recommendations, not controls fully implemented by this prototype. Do not use the app to process real national identity records or other sensitive personal information.
