/**
 * Booking (Cal.com) — single source for the inline scheduler on the home page.
 * One event type only: `30min` (30 min meeting, Cal Video), mirroring
 * https://cal.com/franprzdev: Mon–Fri 15:00–19:00 ART (GMT-3), confirmed
 * instantly. The embed never pins a timezone: Cal.com detects the visitor's
 * browser timezone and keeps its timezone selector visible.
 */
import { CV, type Localized } from "@/data/cv";

export interface BookingEvent {
  /** Cal link handed to the embed: `<username>/<event-slug>`. */
  calLink: string;
  minutes: number;
}

export const BOOKING_EVENT: BookingEvent = {
  calLink: "franprzdev/30min",
  minutes: 30,
};

export const BOOKING = {
  /** Public booking profile (fallback when the embed cannot load). */
  url: CV.booking,
  event: BOOKING_EVENT,
  availability: {
    es: "Lun–Vie · 15:00–19:00 ART (GMT-3)",
    en: "Mon–Fri · 15:00–19:00 ART (GMT-3)",
  } satisfies Localized<string>,
  timezone: {
    es: "Horarios en tu zona horaria",
    en: "Times in your timezone",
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
