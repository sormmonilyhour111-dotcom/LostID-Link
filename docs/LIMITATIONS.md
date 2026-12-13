# Prototype Limitations

LostID Link Cambodia is a demonstration application. It illustrates a proposed user experience and does not operate as an official Cambodian government service.

## Feature status

| Feature | Current status |
| --- | --- |
| Lost-ID report | Four-step front-end form; submitted report is saved in browser `localStorage` |
| Phone OTP | Simulated; no SMS is sent and phone ownership is not verified; any six-digit code passes |
| Face verification | Timed visual animation and simulated success state; no camera, biometric model or government-record comparison |
| Government identity database | No connection |
| Lost-card search | No real search operation is performed |
| Replacement request | Local demo timestamp and confirmation only; no official request is submitted |
| Tracking | Local demonstration stages; the test button advances the stage without a live case update |
| In-person verification | Example instructions and document checklist only; not validated official requirements |
| Emergency Pass request | Marked approved in local demo state; no authority reviews or issues it |
| Emergency Pass card | Fictional sample UI; not an official credential or proof of identity |
| Pickup code | Generated locally for the demonstration; not a valid collection authorization |
| Contact form | Server-side form submission to Supabase `contact_messages` and email notification; not an official government support channel |

## Data and privacy limitations

The lost-ID report, replacement request, tracking stage, pickup code and Emergency Pass request timestamp are stored in browser local storage. They are not sent to an official government system by the current implementation. Browser storage is not a secure production identity-data platform and may be cleared or unavailable.

The contact form is different: it sends the submitted contact details and message to the project's server function, which stores them in Supabase and sends an email notification for normal submissions. Users should not submit sensitive identity or medical information through it.

## Process details requiring validation

The seven-business-day search period, example supporting-document list, two-to-four-week production period, verification steps and any proposed Emergency Pass use are illustrative interface content. They must be confirmed with the relevant Cambodian authorities and service providers before being described as official requirements or service commitments.

## What is needed next

1. Validate the proposed workflow and all procedural details with the responsible authorities.
2. Confirm legal authority, data-controller responsibilities and permitted data uses.
3. Define the intended purpose, eligibility, validity period and acceptance rules for any Emergency Pass concept with relevant health and identity authorities.
4. Design and security-review an authorized backend and case-management workflow.
5. Implement approved identity and phone verification, including fallback and appeal procedures.
6. Establish secure notifications, status updates, retention and deletion processes.
7. Conduct usability, accessibility, privacy and security testing.
8. Pilot only with formal authorization and appropriate safeguards.

## Appropriate use

Use this build for demonstrations, feedback sessions and prototype evaluation with synthetic data only. Do not use it to report a real lost ID, verify a person's identity, request an official replacement, obtain medical services or make decisions about the validity of an identity card.
