/**
 * Booking (Cal.com) — single source for the inline scheduler on the home page.
 * Links and availability mirror https://cal.com/franprzdev:
 * two event types (`30min`, `15min`), Mon–Fri 15:00–19:00 ART (GMT-3),
 * Cal Video, confirmed instantly.
 */
import { CV, type Localized } from "@/data/cv";

export type BookingEventId = "30min" | "15min";

export interface BookingEvent {
  id: BookingEventId;
  /** Cal link handed to the embed: `<username>/<event-slug>`. */
  calLink: string;
  minutes: number;
}

export const BOOKING_EVENTS: BookingEvent[] = [
  { id: "30min", calLink: "franprzdev/30min", minutes: 30 },
  { id: "15min", calLink: "franprzdev/15min", minutes: 15 },
];

export const BOOKING = {
  /** Public booking profile (fallback when the embed cannot load). */
  url: CV.booking,
  defaultEvent: "30min" as BookingEventId,
  availability: {
    es: "Lun–Vie · 15:00–19:00 ART (GMT-3)",
    en: "Mon–Fri · 15:00–19:00 ART (GMT-3)",
  } satisfies Localized<string>,
  location: {
    es: "Cal Video",
    en: "Cal Video",
  } satisfies Localized<string>,
  confirmation: {
    es: "Confirmación instantánea",
    en: "Instantly confirmed",
  } satisfies Localized<string>,
};
