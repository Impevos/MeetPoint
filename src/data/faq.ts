export type FaqItem = {
  question: string
  answer: string
}

export type FaqSection = {
  id: string
  title: string
  items: FaqItem[]
}

export const FAQ_SECTIONS: FaqSection[] = [
  {
    id: 'attending',
    title: 'Attending events',
    items: [
      {
        question: 'How do I find events near me?',
        answer:
          'Open the Events page and type a city into the location field. You can narrow the results further by category, price, and date from the filter panel on the left.',
      },
      {
        question: 'Do I need an account to book a ticket?',
        answer:
          'Yes. An account lets us send your ticket, keep your booking history in one place, and notify you if an organizer changes the schedule.',
      },
      {
        question: 'Where do I find my ticket after booking?',
        answer:
          'Your ticket appears in your account right after checkout and is also emailed to you. Each ticket carries a QR code that the organizer scans at the door.',
      },
      {
        question: 'What happens if an event is cancelled?',
        answer:
          'You are notified by email as soon as the organizer cancels, and paid tickets are refunded to the original payment method. Refunds usually settle within a few business days.',
      },
      {
        question: 'Can I cancel a booking myself?',
        answer:
          'It depends on the organizer. Each event page shows its own refund window, and you can cancel from your ticket as long as that window is still open.',
      },
    ],
  },
  {
    id: 'organizing',
    title: 'Organizing events',
    items: [
      {
        question: 'How do I publish an event on MeetPoint?',
        answer:
          'Create an organizer account, then fill in the event form with your title, date, venue, and ticket types. Your event goes live once you publish it.',
      },
      {
        question: 'Can I sell more than one ticket type?',
        answer:
          'Yes. You can define as many ticket types as you need — for example early bird, standard, and VIP — each with its own price and capacity.',
      },
      {
        question: 'How much does it cost to use MeetPoint?',
        answer:
          'Listing a free event costs nothing. For paid tickets, a service fee is added at checkout; the exact rate is shown before you publish.',
      },
      {
        question: 'When do I receive the money from ticket sales?',
        answer:
          'Payouts are sent to your registered bank account after the event ends, once the refund window for your attendees has closed.',
      },
      {
        question: 'Can I edit an event after publishing it?',
        answer:
          'Yes. You can update the description, venue, and schedule at any time. Anyone holding a ticket is notified automatically when you change the date or location.',
      },
    ],
  },
  {
    id: 'payments',
    title: 'Tickets and payments',
    items: [
      {
        question: 'Which payment methods can I use?',
        answer:
          'Major credit and debit cards are accepted at checkout. The available options are shown on the payment step before you confirm.',
      },
      {
        question: 'Is my payment information stored by MeetPoint?',
        answer:
          'No. Card details are handled by our payment provider and never stored on MeetPoint servers. We only keep a record of the transaction itself.',
      },
      {
        question: 'Can I transfer my ticket to someone else?',
        answer:
          'If the organizer allows transfers, you can change the attendee name from your ticket. Events that require ID at the door usually disable this.',
      },
      {
        question: 'I did not receive a confirmation email. What should I do?',
        answer:
          'Check your spam folder first, since confirmation emails are sometimes filtered. If it is still missing, your ticket is always available in your account.',
      },
    ],
  },
  {
    id: 'account',
    title: 'Account and privacy',
    items: [
      {
        question: 'How do I change my email address?',
        answer:
          'Update it from your account settings. We send a confirmation link to the new address, and the change takes effect once you click it.',
      },
      {
        question: 'How do I delete my account?',
        answer:
          'You can request deletion from your account settings. Tickets for events that have not happened yet need to be cancelled or used first.',
      },
      {
        question: 'What data does MeetPoint keep about me?',
        answer:
          'Your profile details, the events you booked, and the messages you sent to organizers. You can export or delete this data from your account settings.',
      },
    ],
  },
]
