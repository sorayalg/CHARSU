# Customer support tickets

Customers sign in at `/contactus/` to submit a subject, category and message.
Successful submissions redirect to a private conversation with a UUID tracking
reference. `/support/` lists the signed-in customer's tickets, with status
filtering and pagination. The account menu also links to this page.
The contact page shows five tickets per page, with a link to the complete list.
Both lists show status totals, clickable status filters and sorting by recent
activity, newest creation or oldest creation. Filters and sorting are preserved
when moving between pages. Counts always cover only the current customer's
tickets. Cards show the ticket number, category, status, message count and
relative time of the last activity; the full UUID remains on the detail page.
The new-ticket form is collapsible and opens automatically on validation errors
or when following the New ticket link.

## Conversation states

- New ticket or customer reply: **Waiting for support**.
- Staff reply: **Waiting for customer**.
- Reopened ticket: **Open**.
- Customer or staff closes the conversation: **Closed**.

Closed conversations retain their messages and must be reopened before a reply
can be added. Customers can close and reopen their own tickets. Merely reading
a conversation does not change its state.

## Responding as staff

Open **Pages → Support tickets** at `/admin/pages/ticket/`. Filter by status,
category or priority, or search for a subject, tracking reference, username or
email. Open a ticket and enter a response in **Reply to customer**, then Save.
The response appears in the customer's conversation. An unchanged status moves
automatically to Waiting for customer after a reply; explicitly changing the
status overrides that default. Staff can set Normal or High priority.

Superusers have access automatically. Other active staff need `pages.view_ticket`
and `pages.change_ticket` permissions. Message and status history are read-only;
ticket deletion and direct message editing are disabled in the admin.

Status changes record the actor and timestamp. Replies and transitions lock the
ticket row inside a transaction so concurrent updates do not overwrite each
other. Customers cannot access another customer's conversation, including by
knowing its tracking reference. Messages are escaped when rendered.

## Setup and verification

```text
python manage.py migrate pages
python manage.py test pages.test_tickets --settings=config.test_settings
```

For this repository's Docker setup:

```text
docker compose exec web python manage.py migrate pages
```

This implementation stores conversations in the database. It does not send
email/SMS notifications or accept attachments.
