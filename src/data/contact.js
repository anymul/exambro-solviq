// The CoachOne sales WhatsApp number: country code then number, digits only (for example 91XXXXXXXXXX).
// While this is empty, no WhatsApp button appears on any page.
export const WHATSAPP_NUMBER = '918409467165';

export const whatsappUrl = (text) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
