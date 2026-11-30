// All content for the UK Thech homepage concept. Anything marked TO_CONFIRM is a placeholder the client has not confirmed.
// It is shown on the page as a labelled placeholder, never as fact (see README).
const m = (n: string) => `media/${n}.webp`;

export const site = {
  brand: { name: 'UK Thech', note: 'Working name only. The client is renaming; replace the wordmark when the new name arrives.' },
  contact: {
    person: 'Talk to a person',                // TO_CONFIRM: a real named person and photo
    phone: '0000 000 0000',                  // TO_CONFIRM: direct number
    email: 'quotes@example.com',             // TO_CONFIRM: quote inbox (used for the mailto fallback)
    address: 'Serving schools, councils and businesses across the UK', // TO_CONFIRM: registered address
    replyTime: 'a reply time we will confirm', // TO_CONFIRM
    company: 'Company number 13801574',      // from the client's current site
  },
  nav: {
    links: [
      { id: 'education', label: 'Education', title: 'Education', items: ['Chromebooks for classrooms', 'Windows laptops for staff', 'Tablets and charging', 'Trusts and multi-site orders'], image: 'hero-school' },
      { id: 'public', label: 'Public sector', title: 'Public sector', items: ['NHS and health', 'Councils and local government', 'Below-threshold purchases', 'Refurbished and recycled'], image: 'hero-ward' },
      { id: 'hospitality', label: 'Hospitality', title: 'Hospitality', items: ['Front-desk laptops', 'Multi-site roll-outs', 'Tablets and displays', 'Fast replacements'], image: 'hero-hotel' },
      { id: 'property', label: 'Property', title: 'Property and business', items: ['Landlords and agents', 'Construction and site offices', 'Small business refresh', 'Accessories'], image: 'hero-council' },
      { id: 'how', label: 'How it works', title: 'How it works', items: ['Tell us what, how many, by when', 'We source and price it', 'It arrives with its paperwork', 'Send us a quote to beat'], image: 'promise-desk' },
    ],
  },
  hero: {
    lead: 'Tech for',
    trust: ['UK based', 'Next-day delivery', '30-day credit'], // TO_CONFIRM: the client's own claims from its current site
    scenes: [
      { word: 'Schools', image: 'hero-school', alt: 'An empty school corridor at dusk with a charging trolley of laptops in warm low sun' },
      { word: 'Hospitals', image: 'hero-ward', alt: 'A curved wooden reception counter in a quiet health building at night' },
      { word: 'Councils', image: 'hero-council', alt: 'A council service counter in late afternoon light with a laptop and folders' },
      { word: 'Hotels', image: 'hero-hotel', alt: 'A dark timber hotel front desk with a stool in the evening glow' },
    ],
    interval: 5300,
    cta: 'Get a quote',
    toast: { title: 'Hold a quote already?', line: 'Send it over and we will look.', image: 'promise-desk-alt' },
    media: m,
  },
  statement: {
    // The four sector words are set inline (marked by []). Words brighten with scroll.
    text: 'We are an extension of your procurement team. We source the technology [schools], [hospitals], [councils] and [hotels] need, from every major supplier, at a price that beats the quote you hold.',
    range: ['Name it, we got it.', 'Laptops', 'Desktops', 'MacBooks', 'iPads', 'Chromebooks', 'Printers', 'Ink and toner', 'Projectors', 'Smartboards', 'Software', 'Accessories'],
  },
  // The 'Most requested' carousel (108's 'Most picked'): the range, one buyer-benefit line each, a quote button that pre-fills the product.
  range: {
    title: 'Most requested.',
    sub: 'Whatever the desk needs.',
    cta: 'Get a quote',
    items: [
      { name: 'Chromebooks', line: 'Built for classrooms. New, boxed and fully warranted.', image: 'dev-chromebooks', product: 'Chromebooks' },
      { name: 'Windows laptops', line: 'For staff, front desks and shared spaces.', image: 'dev-windows', product: 'Windows laptops' },
      { name: 'MacBooks', line: 'For design, media and leadership teams.', image: 'dev-macbooks', product: 'MacBooks' },
      { name: 'iPads and tablets', line: 'For young learners, wards and front of house.', image: 'dev-tablets', product: 'iPads and tablets' },
      { name: 'Desktops and monitors', line: 'Dependable desks for offices, libraries and receptions.', image: 'dev-desktops', product: 'Desktops and monitors' },
      { name: 'Printers, ink and toner', line: 'Print and scan, and never run dry.', image: 'dev-printers', product: 'Printers and ink' },
      { name: 'Projectors and smartboards', line: 'For classrooms, boardrooms and training rooms.', image: 'dev-projectors', product: 'Projectors and smartboards' },
      { name: 'Accessories and software', line: 'Headsets, chargers, licences and the small things.', image: 'dev-accessories', product: 'Accessories and software' },
    ],
  },
  // 'Kind words' (108's testimonials): the two quotes from the client's current site, word for word. {brand} follows the rename.
  testimonials: {
    title: 'Kind words.',
    sub: 'Trusted by businesses across the UK.',
    items: [
      { name: 'John', role: 'CEO', text: '{brand} helped us find the perfect laptops for our team. Their personalized approach made all the difference.' },
      { name: 'Sarah', role: 'IT Manager', text: 'The customization options at {brand} allowed us to create tech solutions that perfectly align with our business needs' },
    ],
  },
  quote: {
    heading: 'Tell us what you need',
    products: ['Chromebooks', 'Windows laptops', 'MacBooks', 'iPads and tablets', 'Desktops and monitors', 'Printers and ink', 'Projectors and smartboards', 'Accessories and software', 'Something else'],
    quantities: ['10', '30', '60', '100', '250+'],
    whens: ['this month', 'next month', 'before September', 'later this year'],
    defaults: { product: 'Chromebooks', quantity: '30', when: 'before September' },
    confirm: 'Thank you. Here is your request, ready to send:',
    objects: ['cut-chromebooks', 'cut-trolley', 'cut-tablets', 'cut-parcel'],
  },
  order: {
    title: 'Ordered today. With you tomorrow.',
    steps: [
      { title: 'Ordered today', line: 'Tell us what, how many and by when. We source it from every major supplier with stock.' },
      { title: 'With you tomorrow', line: 'Next-day delivery across the UK, checked and boxed before it leaves us.' },
      { title: 'Paid in 30 days', line: '30-day credit for approved accounts, and your old kit collected for recycling.' },
    ],
    note: 'UK based, with bulk recycling of old technology built in.',
  },
  promise: {
    line1: 'Send us the quote you hold.',
    line2: 'We will try to beat it.',
    drop: 'Drop your quote in the tray',
    after: 'Received. A named person will reply.',
    image: 'promise-desk',
  },
  footer: {
    sectors: ['Education', 'Public sector', 'Hospitality', 'Property and business'],
    links: ['How it works', 'Sustainability and recycling', 'Privacy and GDPR', 'Contact'],
    promises: ['UK based', 'Next-day delivery', '30-day credit for approved accounts', 'Sustainable by design'],
    van: 'obj-van',
  },
  // Builder C (order, promise, footer, easter eggs): interface copy only, no new facts
  uiC: {
    orderAlt: 'A cardboard parcel opening on a table, with the delivery pack lifting out of it',
    promiseAlt: 'A wooden desk beside a sash window with a wire in-tray of papers, a closed laptop, a mug and an angled lamp',
    promiseFile: 'Choose the quote you hold',
    promiseName: 'File chosen:',
    footerQuote: 'Get a quote',
    stamp: 'Received',
  },
};
export type Site = typeof site;
