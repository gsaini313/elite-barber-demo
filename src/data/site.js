// ─────────────────────────────────────────────────────────────
//  All business content lives here. Edit this file to update
//  prices, hours, team, reviews, images or the booking link.
// ─────────────────────────────────────────────────────────────

export const BOOKING_URL = 'https://elite1zqy.setmore.com'

export const business = {
  name: 'Elite Barber',
  tagline: 'Precision. Craft. Character.',
  street: '646 Upper James St, Unit 2',
  city: 'Hamilton, ON L9C 2Z2',
  phone: '(365) 227-0096',
  phoneHref: 'tel:+13652270096',
  email: 'elitebarberhamilton@gmail.com',
  instagram: 'https://www.instagram.com/elitebarberhamilton/',
  instagramHandle: '@elitebarberhamilton',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Elite+Barber+646+Upper+James+St+Unit+2+Hamilton+ON',
  mapsEmbed:
    'https://maps.google.com/maps?q=Elite%20Barber%2C%20646%20Upper%20James%20St%2C%20Hamilton%2C%20ON&z=15&output=embed',
  ratings: [
    { source: 'Setmore', value: '5.0', count: '783' },
    { source: 'Google', value: '4.9', count: '504' },
  ],
}

// Swappable stock imagery (Unsplash, free licence). Replace ids or full URLs.
export const img = (id, w = 1600, q = 78) =>
  id.startsWith('http')
    ? id
    : `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`

export const images = {
  hero: 'photo-1503951914875-452162b0f3f1',
  about: 'photo-1585747860715-2ba37e788b70',
  aboutDetail: 'photo-1621605815971-fbc98d665033',
  booking: 'photo-1773904215697-e6c21fc27ac2',
  cut: 'photo-1599351431202-1e0f0137899a',
  beard: 'photo-1517832606299-7ae9b720a186',
  shave: 'photo-1533808232502-bee53575c3af',
  kids: 'photo-1635273051937-a0ddef9573b6',
  facial: 'photo-1644258559678-2eac1b8b79b6',
}

export const gallery = [
  { id: 'photo-1599351431202-1e0f0137899a', caption: 'Razor detail' },
  { id: 'photo-1647140655214-e4a2d914971f', caption: 'Scissor over comb' },
  { id: 'photo-1621645582931-d1d3e6564943', caption: 'The chair' },
  { id: 'photo-1517832606299-7ae9b720a186', caption: 'Beard sculpting' },
  { id: 'photo-1657105052497-f996284ffff8', caption: 'Texture work' },
  { id: 'photo-1536520002442-39764a41e987', caption: 'The room' },
  { id: 'photo-1533808232502-bee53575c3af', caption: 'Hot towel ritual' },
  { id: 'photo-1621605815971-fbc98d665033', caption: 'Tools of the trade' },
]

export const serviceGroups = [
  {
    title: 'The Cut',
    image: 'cut',
    items: [
      { name: "Men's Cut", note: 'Consultation, cut, line-up and style', time: '30 min', price: 40 },
      { name: 'Hair & Beard', note: 'Full cut plus beard shape and line-up', time: '40 min', price: 50, featured: true },
    ],
  },
  {
    title: 'The Beard',
    image: 'beard',
    items: [
      { name: 'Beard Trim & Neck Clean', note: 'Shape, balance and a crisp neckline', time: '20 min', price: 30 },
      { name: 'Beard Dye', note: 'Natural-looking colour, blended in', time: '15 min', price: 30 },
    ],
  },
  {
    title: 'The Ritual',
    image: 'facial',
    items: [
      { name: 'Facial Package', note: 'Hair, beard and full facial treatment', time: '60 min', price: 130, featured: true },
      { name: 'Facial', note: 'Deep cleanse, steam and mask', time: '25 min', price: 60 },
      { name: 'Nose & Ear Wax', note: 'Quick, clean finishing touch', time: '10 min', price: 10 },
    ],
  },
  {
    title: 'The Young Gents',
    image: 'kids',
    items: [
      { name: 'Kids Cut · Under 12', note: 'Patient hands, sharp results', time: '20 min', price: 30 },
      { name: 'Teen Cut · 13 to 16', note: 'The styles they actually ask for', time: '25 min', price: 35 },
    ],
  },
]

export const team = [
  { name: 'Monir', mark: 'M', role: 'Owner & Master Barber', blurb: 'The name clients ask for by name. Sharp fades, sharper detail.' },
  { name: 'T', mark: 'T', role: 'Senior Barber', blurb: 'Two decades in the chair. Fathers now bring their sons.' },
  { name: 'Mohammad', mark: 'Mo', role: 'Barber', blurb: 'Clean tapers, textured crops and precise beard work.' },
  { name: 'Jaafar', mark: 'J', role: 'Barber', blurb: 'Modern cuts with classic technique, every time.' },
]

// Real client words from Google / Setmore reviews.
export const reviews = [
  { quote: 'I have been going to T for over 20 years. Now I take my son. I highly recommend this place.', author: 'Manny B.', source: 'Google' },
  { quote: 'These guys really know about the hair. Book your appointment with Munir and that’s it. Here you are in good hands for sure.', author: 'Mohit C.', source: 'Google' },
  { quote: 'Super nice place and positive atmosphere, great service!', author: 'Google reviewer', source: 'Google' },
  { quote: 'I got a haircut today from Monir and he showed his magic.', author: 'Google reviewer', source: 'Google' },
  { quote: 'I got an excellent haircut today. I love it.', author: 'Emmanuel', source: 'Google' },
]

// 0 = Sunday … 6 = Saturday. [open, close] in 24h, America/Toronto.
export const hours = [
  { day: 'Sunday', open: '10:00', close: '20:00' },
  { day: 'Monday', open: '10:00', close: '17:00' },
  { day: 'Tuesday', open: '10:00', close: '20:00' },
  { day: 'Wednesday', open: '10:00', close: '20:00' },
  { day: 'Thursday', open: '10:00', close: '20:00' },
  { day: 'Friday', open: '10:00', close: '20:00' },
  { day: 'Saturday', open: '10:00', close: '20:00' },
]

export const marquee = [
  'Skin Fades',
  'Beard Sculpting',
  'Scissor Cuts',
  'Hot Towel',
  'Line-Ups',
  'Facials',
  'Kids Cuts',
  'Tapers',
]
