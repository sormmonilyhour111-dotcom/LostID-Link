<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- The report, new-ID request and tracking stage are stored in the browser only, through `src/lib/lostid-store.ts`; never send them to the backend. Why: the owner asked for report data to stay on the device.
- Flow rules (validation, stage changes) are pure functions in `src/lib/lostid-logic.ts`, tested in `src/test/lostid-logic.test.ts`; the store and routes only call them. Why: keeps the rules testable without a browser.
- The contact form saves through the server function in `src/lib/contact.functions.ts` (table `contact_messages`) and then emails the project owner with `notifyOwner`. Why: messages must reach a person.
- Every page's head comes from `pageHead()` in `src/lib/seo.ts`, giving titles of the form "LostID Link – <page>". Why: one title pattern.
- All interface copy is Khmer; colours come from the tokens in `src/styles.css` (`primary` navy, `teal`, `bg-hero`). Why: matches the reference site.
- The phone-width column is set once in `src/routes/__root.tsx` and `BottomNav`; pages add no wider breakpoints. Why: the owner wants a phone-only app.
- The emergency pass (`/emergency-pass`) is reached through `/emergency-request`; the pass page redirects there until the on-device request exists. Why: the pass must be requested first.
- Tracking shows one message card per stage reached, oldest first, in `src/routes/tracking.tsx`; a new stage is a new card plus a step in `advanceStage`. Why: the owner wants the stacked-message format.
