import { scrollToId } from './router';

/**
 * Lets any CTA (service card, pricing plan, project modal) pre-fill the
 * contact form and scroll to it. The Contact section listens for this event.
 * `service` is a service id (see src/data/services.ts) or 'custom'.
 */
export type InquiryPrefill = { service?: string; budget?: string; message?: string };

export const INQUIRY_EVENT = 'nexora:inquiry';

export function startInquiry(prefill: InquiryPrefill = {}) {
  window.dispatchEvent(new CustomEvent<InquiryPrefill>(INQUIRY_EVENT, { detail: prefill }));
  scrollToId('contact');
}
