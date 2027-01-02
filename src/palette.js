// One flat colour per game. `light` marks colours that need white text.
export const COLORS = {
  sigmakraft: { bg: '#FFCF33' },
  'puffo-dash': { bg: '#5CC8FF' },
  zoovator: { bg: '#FFC4DC' },
  raybloom: { bg: '#B8EC7A' },
  shellfort: { bg: '#FF9478' },
  'tippy-boat': { bg: '#9DF0D0' },
  eeloop: { bg: '#2B59FF', light: true },
  moletrain: { bg: '#FFC46B' },
  flingstorm: { bg: '#FF7C9C' },
  avalunch: { bg: '#A9E4FF' },
  'colony-ridge': { bg: '#6B3FD4', light: true },
  'tower-tumble': { bg: '#FF9F4A' },
  'sticky-tongue': { bg: '#8BE38A' },
  'magnet-mayhem': { bg: '#3FD0D8' },
  'tilty-house': { bg: '#FFB3A0' },
  'color-sort': { bg: '#CDB8FF' },
  'star-lift': { bg: '#FFA6F2' },
  platforms: { bg: '#7FE3E0' },
  soon: { bg: '#FFE27A' },
  studio: { bg: '#8FE0FF' },
  bonus: { bg: '#FF9F4A' },
  faq: { bg: '#C9F27B' },
  hq: { bg: '#1F9DFF' },
}

export const textOn = (slug) => (COLORS[slug].light ? '#FFFFFF' : '#17143A')
