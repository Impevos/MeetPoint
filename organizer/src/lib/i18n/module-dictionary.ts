import type { Dictionary } from "@/lib/i18n/dictionaries";

/** Keys added by parent agent for events/tickets/check-in modules. */
export type MeetPointModuleDictionary = Dictionary & {
  navEvents: string;
  navTickets: string;
  navCheckIn: string;
  eventsTitle: string;
  eventsDesc: string;
  eventsEmpty: string;
  eventsCreate: string;
  eventTitle: string;
  eventStatus: string;
  eventStartsAt: string;
  eventEndsAt: string;
  eventSave: string;
  eventSaved: string;
  eventCreateFailed: string;
  eventStatusDraft: string;
  eventStatusPublished: string;
  eventStatusCancelled: string;
  eventStatusCompleted: string;
  eventsDemoHint: string;
  ticketsTitle: string;
  ticketsDesc: string;
  ticketsEmpty: string;
  ticketsCreate: string;
  ticketBuyerEmail: string;
  ticketEvent: string;
  ticketCode: string;
  ticketSoldAt: string;
  ticketSave: string;
  ticketSaved: string;
  ticketCreateFailed: string;
  ticketsDemoHint: string;
  copyCode: string;
  codeCopied: string;
  checkInTitle: string;
  checkInDesc: string;
  checkInCode: string;
  checkInSubmit: string;
  checkInSuccess: string;
  checkInFailed: string;
  checkInAlready: string;
  checkInNotFound: string;
  checkInDemoHint: string;
  activityEventCreated: string;
  activityTicketSold: string;
  activityCheckIn: string;
};

export function moduleT(t: Dictionary): MeetPointModuleDictionary {
  return t as MeetPointModuleDictionary;
}
