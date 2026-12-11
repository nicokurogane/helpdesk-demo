# Requirements (v1)

## Problem

A small company receives support requests by chat and email. They get lost, nobody knows who has them, and there is no history.

## Roles

| Role          | Can                                                              |
| ------------- | ---------------------------------------------------------------- |
| Requester     | Create tickets, view and comment on their own                    |
| Agent         | View all tickets, take them, change status and priority, comment |
| Administrator | Everything an agent can, plus manage users and categories        |

## User stories and acceptance criteria

### H1. Sign in

- With a valid email and password, the user signs in and sees only what their role allows.
- With invalid credentials, the user sees a generic message (it does not reveal whether the email exists).
- After several failed attempts, sign-in is temporarily rate-limited.

### H2. Create a ticket

- Asks for title, description, category and priority; validates on the client and on the server.
- The ticket starts in the `open` status and appears in the requester's list.

### H3. Handle a ticket

- An agent can take it and move it through `open → in progress → resolved → closed`.
- The requester can reopen a `resolved` ticket.
- A disallowed transition is rejected by the server.

### H4. Comment

- Requester and agent comment in chronological order.
- An agent can leave internal notes that the requester cannot see (not even through the API).

### H5. History

- Every change of status, priority and assignment shows who made it and when.

### H6. Search and filter

- By status, priority, category, assignee and text, with server-side pagination.

### H7. Summary

- Open tickets, unassigned tickets and average resolution time.

## Non-functional

- **Accessibility:** target WCAG 2.1 AA in flows H1 to H4: keyboard, visible focus, labels, contrast.
- **Responsive:** usable from 360 px wide.
- **Security:** permissions verified on the server, hashed passwords, secrets kept out of the repository.
- **Testing:** every acceptance criterion has at least one automated test.
- **Internationalization:** the interface is available in English and Spanish ([decision 005](decisiones/005-i18n-con-react-i18next.md)).
  - All visible text comes from translation files, not from the code.
  - The initial language is the saved choice, then the browser language, then English.
  - A keyboard-accessible, labeled selector changes the language without reloading, and the choice is saved.
  - `<html lang>` and the page title follow the active language.
  - English and Spanish have exactly the same translation keys.
  - The API sends stable error codes, never text meant for the user; the frontend translates them.
  - Dates and numbers will use the browser's `Intl` with the active language when they first appear (H5).

## Out of scope for v1

Inbound email, attachments, real-time notifications, several companies in one installation, and AI features inside the product (see Phase 5 of the plan).
