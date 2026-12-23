// Fill in every empty value with the REAL details of the business.
// These appear on the Company, Contact, Privacy Policy and Terms pages,
// and must match what is submitted for D-U-N-S and Udyam registration.
export const COMPANY = {
  brand: 'SigmaKraft Studios',
  legalName: '', // exact registered / trading name
  businessType: '', // e.g. Sole Proprietorship
  ownerName: '', // founder / proprietor full name
  founded: '', // year the business started
  addressLine: '', // building, street, area
  city: '',
  state: '',
  pincode: '',
  country: 'India',
  email: 'sigmakraftstudios@gmail.com', // business email shown publicly
  phone: '', // business phone with country code
  udyamNumber: '', // add after Udyam registration (optional)
}

// The studio's own public pages.
export const SOCIAL = [
  ['YouTube', 'https://www.youtube.com/channel/UC4Tva923s9__HmNWBTutUQQ'],
  ['Instagram', 'https://www.instagram.com/sigmakraftstudios/'],
  ['Facebook', 'https://www.facebook.com/profile.php?id=61594665453112'],
  ['X', 'https://x.com/SigmaKraft'],
]

export const show = (value, fallback = '') => (value && String(value).trim() ? value : fallback)

export const fullAddress = () => {
  const c = COMPANY
  const parts = [c.addressLine, c.city, c.state, c.pincode].filter((p) => p && p.trim())
  return parts.length ? `${parts.join(', ')}, ${c.country}` : ''
}

export const missingFields = () =>
  Object.entries(COMPANY)
    .filter(([key, value]) => key !== 'udyamNumber' && !String(value).trim())
    .map(([key]) => key)
