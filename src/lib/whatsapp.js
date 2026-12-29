import { BUSINESS } from '../config'

// Builds a wa.me link with a prefilled enquiry message.
export function whatsappLink(message = 'Hello Casa Fresca Cleaning, I would like to enquire about a cleaning service.') {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`
}
