// Cookie consent for analytics and ad measurement (Google Consent Mode v2).
// index.html sets every signal to "denied" before any Google tag runs and restores a stored "granted" choice.
// This module records the visitor's choice and tells the Google tag about it.
const KEY = 'enevor_consent';

export function getConsent() {
  try {
    return localStorage.getItem(KEY); // 'granted' | 'denied' | null (not asked yet)
  } catch {
    return null;
  }
}

export function setConsent(choice) {
  try {
    localStorage.setItem(KEY, choice);
  } catch {
    // private mode: the choice lasts until the page closes
  }
  const state = choice === 'granted' ? 'granted' : 'denied';
  window.gtag?.('consent', 'update', {
    analytics_storage: state,
    ad_storage: state,
    ad_user_data: state,
    ad_personalization: state,
  });
}

export const OPEN_CONSENT_EVENT = 'enevor:open-consent';
export const openConsentSettings = () => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
