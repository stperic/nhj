const POPUP_WIDTH = 600
const POPUP_HEIGHT = 700

const FALLBACK_URL =
  'https://www.zeffy.com/en-CA/newsletter-form/sinscrire-a-notre-infolettre-sign-up-for-our-newsletter'

export function openSubscribePopup(url?: string) {
  const target = url || FALLBACK_URL
  const left = Math.round(window.screenX + (window.outerWidth - POPUP_WIDTH) / 2)
  const top = Math.round(window.screenY + (window.outerHeight - POPUP_HEIGHT) / 2)
  const popup = window.open(
    target,
    'zeffy-newsletter',
    `popup,width=${POPUP_WIDTH},height=${POPUP_HEIGHT},left=${left},top=${top}`,
  )
  // Fallback: if popup was blocked, navigate in a new tab
  if (!popup || popup.closed) {
    window.open(target, '_blank', 'noopener,noreferrer')
  }
}
