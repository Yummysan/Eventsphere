# EventSphere

EventSphere is a frontend-only event management and ticketing platform for DevFusion 2.0.

## Features

- Role onboarding for Attendee and Organiser
- Starts empty by default, with an explicit Load Demo Events option for judging/testing
- Attendee discovery with category, city, date, and price filters
- Event detail page with agenda, speakers, venue map preview, FAQ, reviews, and ticket checkout
- Strict organiser event creation with required organiser identity, event details, ticket prices, and capacities
- Multi-ticket sandbox checkout with Free, Early Bird, General, and VIP tickets
- QR code generation for every ticket
- Ticket wallet with downloadable ticket and copyable ticket code
- Wishlist, reminder notifications, public reviews, and attendee networking opt-in
- Organiser dashboard with registrations, revenue, check-in stats, attendee CSV export, refund approvals, and payout simulation
- Check-in panel with manual QR/ticket-code validation
- AI event description generator and smart schedule builder
- Responsive mobile-first layout inspired by modern event discovery apps

## Run Locally

Open `index.html` directly in a browser, or serve the folder with any static server.

The current local preview URL used during development is:

```txt
http://127.0.0.1:4173/
```

## Demo Notes

Recommended demo path:

1. Choose Attendee.
2. Search/filter events.
3. Open an event and show agenda, speakers, map, FAQ.
4. Buy 2 VIP and 1 General ticket with sandbox checkout.
5. Show generated QR ticket in the ticket wallet.
6. Request a refund.
7. Switch to Organiser from the profile chip.
8. Show dashboard, CSV export, refund approve/reject, payout simulation.
9. Open Scan and check in a ticket using the copied ticket code.
10. Open AI and generate event copy plus a smart schedule.
