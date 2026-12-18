export function createFallbackPoster(title) {
  const safeTitle = title.replace(/[&<>"']/g, '').substring(0, 22);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="750">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#2a2a2a"/>
      <stop offset="1" stop-color="#080808"/>
    </linearGradient></defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <text x="50%" y="48%" text-anchor="middle" fill="#fff" font-family="Arial" font-size="30" font-weight="700">${safeTitle}</text>
    <text x="50%" y="55%" text-anchor="middle" fill="#e50914" font-family="Arial" font-size="20" font-weight="700">MOVIEMATCH</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}
