// Data for the full-screen Services showcase on the homepage.
// `background` is shown complete (never cropped); `card` is the portrait preview and is
// cropped to fit, so `cardFocus` (CSS object-position) says which part of it to keep.
export const AUTOPLAY_MS = 6500

const dir = '/images/services'

export const showcaseServices = [
  {
    id: 'business',
    number: '01',
    title: 'Business Websites',
    description: 'Professional websites that build trust and help your business grow.',
    background: `${dir}/business-bg.webp`,
    card: `${dir}/business-card.webp`,
    cardFocus: '50% 50%',
    ctaLabel: 'Explore Service',
    ctaTo: '/services',
  },
  {
    id: 'ecommerce',
    number: '02',
    title: 'E-commerce Websites',
    description: 'Online stores designed to showcase products and increase sales.',
    background: `${dir}/ecommerce-bg.webp`,
    card: `${dir}/ecommerce-card.jpeg`,
    cardFocus: '50% 50%',
    ctaLabel: 'Explore Service',
    ctaTo: '/services',
  },
  {
    id: 'portfolio',
    number: '03',
    title: 'Portfolio Websites',
    description: 'Beautiful portfolios that showcase your work and highlight your skills.',
    background: `${dir}/portfolio-bg.jpeg`,
    card: `${dir}/portfolio-card.jpeg`,
    cardFocus: '50% 50%',
    ctaLabel: 'Explore Service',
    ctaTo: '/services',
  },
  {
    id: 'landing',
    number: '04',
    title: 'Landing Pages',
    description: 'Focused landing pages that turn visitors into potential customers.',
    background: `${dir}/landing-bg.jpeg`,
    // No separate portrait card was supplied for this service yet: the background is used,
    // cropped around the laptop. Drop a portrait file in public/images/services and point `card` at it.
    card: `${dir}/landing-card.jpeg`,
    cardFocus: '68% 50%',
    ctaLabel: 'Explore Service',
    ctaTo: '/services',
  },
]
