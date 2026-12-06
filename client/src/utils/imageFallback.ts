// Product images are plain URLs that the browser loads directly (the server never fetches them).
// If a URL is broken or isn't an image, show this neutral placeholder instead of a broken icon.
const PLACEHOLDER_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
  <rect width="600" height="400" fill="#eceff1"/>
  <g fill="none" stroke="#b0bec5" stroke-width="12" stroke-linejoin="round">
    <rect x="220" y="130" width="160" height="130" rx="10"/>
    <path d="M232 245 l45-50 35 35 25-25 32 40"/>
  </g>
  <circle cx="340" cy="165" r="12" fill="#b0bec5"/>
</svg>`

export const PLACEHOLDER_IMAGE = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(PLACEHOLDER_SVG)}`

export function showImagePlaceholder(event: Event) {
  const img = event.target as HTMLImageElement
  // Guard against an endless error loop if the placeholder itself ever failed
  if (img.dataset.fallback) return
  img.dataset.fallback = 'true'
  img.src = PLACEHOLDER_IMAGE
}
