# Stage 2 - Notification System (Frontend)

## Goals

- Show all notifications with pagination support.
- Provide a Priority Inbox that surfaces the most important unread items first.
- Distinguish new vs viewed notifications without any backend storage.
- Keep the UI responsive for desktop and mobile, with a clean information hierarchy.

## Candidate Details

- Roll No: RA2311003011368
- Name: Prieethivan S,
- Email: ps2527@srmist.edu.in
- Access Code: QkbpxH

## Key Decisions

### Data source

- All notifications are fetched from the provided Notification API.
- The frontend never creates or persists notifications in a database.

### Viewed vs new

- A notification is considered **viewed** when a user opens its details in the UI.
- The UI stores a set of viewed notification IDs in `localStorage`.
- This keeps the implementation purely frontend while remaining deterministic for the same browser profile.

### Priority Inbox

Priority score is computed per notification:

- `typeWeight`: Placement > Result > Event
- `recencyWeight`: newer timestamps score higher
- `viewedPenalty`: viewed items are penalized so unread items rank above read items

The Priority Inbox requests a larger page from the API (configurable in the UI), scores locally, then shows the top `n`.

### API access and security

- The Notification and Log APIs are protected routes.
- The frontend uses Next.js API routes as a thin proxy so secrets stay server-side.
- The access token is read from environment variables at runtime on the server.

### Logging

- No `console.log` style logging is used for app flow.
- A reusable `Log(stack, level, package, message)` function posts structured logs via the provided Log API.
