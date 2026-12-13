# User Flow

This document describes the journey implemented in the current LostID Link interface. The screens and status messages are illustrative. They do not establish official Cambodian government procedures or confirm that a real report or replacement request has been submitted.

## 1. Home

The home page links to four main functions:

1. Report a lost national ID card (`/report`).
2. Track the demonstration process (`/tracking`).
3. Start a replacement-card request (`/request`).
4. Request a sample Emergency Pass (`/emergency-request`).

The fixed bottom navigation links to Home, Tracking and Contact.

## 2. Report a lost ID

The report page is a four-step form:

1. **Personal information:** full name and date of birth; national ID number is optional.
2. **Loss information:** location, date and reason/circumstances of the loss.
3. **Phone and OTP demonstration:** enter a phone number, activate the simulated OTP control and enter any six-digit code. No SMS is sent and phone ownership is not verified.
4. **Face-verification demonstration:** start a timed scan animation. The interface then displays a simulated success state. No camera capture, biometric comparison or government-record lookup takes place.

After submission, the report is saved to the browser's local storage and a confirmation screen links to Tracking.

## 3. Track progress

The tracking page displays a sequence of illustrative message cards:

1. **Initial search:** shows a proposed seven-business-day search period and a link to the replacement-request page.
2. **In-person verification:** appears after the replacement request and displays an example document checklist and an illustrative two-to-four-week production period.
3. **Emergency Pass approved:** appears at the next demonstration stage and links to the sample pass.
4. **New ID ready for pickup:** displays a generated demonstration pickup code.

The stage-advance button is labelled as a test action. It changes local demo state only; it does not contact an authority, search for a card or update an official case.

## 4. Request a replacement card

The replacement page reuses the report details stored in the browser. If no report exists, the user is directed to report the loss first. Submitting the request records a local timestamp and displays a confirmation message.

This is not an official replacement application and is not transmitted to a government authority.

## 5. Request and view the Emergency Pass

The Emergency Pass has two screens:

- `/emergency-request`: explains the proposed temporary-pass concept and lets the user request the sample pass. In the current demo, the request is immediately marked approved in local browser state.
- `/emergency-pass`: displays a sample card after a request exists. Direct access without a saved request redirects to the request page.

The displayed card uses fictional sample information. It is a design demonstration only, not a government-issued credential, proof of identity, medical record or guarantee of acceptance by a hospital, bank or other institution.

## 6. Contact

The contact page displays example contact details and collects a name, phone number and message. Unlike the lost-ID workflow, this form submits to a server function. The server validates the input, stores the message in the Supabase `contact_messages` table and sends an email notification to the project owner for normal submissions.

## Suggested demonstration narration

“LostID Link illustrates how a person could report a lost national ID, follow a proposed process, reuse information for a replacement request and request a temporary-pass concept for urgent needs. The current app is a demonstration: identity checks, OTP, government case handling, card search, replacement processing and the Emergency Pass are not connected to official services. The report workflow is stored in the browser, while the separate contact form is submitted to the project team's contact system.”
