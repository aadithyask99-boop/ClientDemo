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
      { word: 'Schools', image: 'sc-schools', alt: 'A MacBook on a bright study desk with a plant and a notebook' },
      { word: 'Hospitals', image: 'sc-hospitals', alt: 'A Surface laptop in clean white light' },
      { word: 'Councils', image: 'sc-councils', alt: 'A Windows business laptop on a white desk' },
      { word: 'Hotels', image: 'sc-hotels', alt: 'A laptop with a vivid screen by a window' },
    ],
    interval: 5300,
    // Option B (device-led): one real device per sector, turning with the pointer, on a solid colour that changes with the sector
    deviceHero: [
      { word: 'Schools', image: 'cutb-laptop', alt: 'A laptop for the classroom', bg: '#4663ff', fg: '#ffffff', line: 'Chromebooks, charging and cases for classrooms and whole trusts.', cards: ['Chromebooks for classrooms', 'Tablets and charging', 'Trusts and multi-site orders'] },
      { word: 'Hospitals', image: 'cut-tablet', alt: 'A tablet for the ward', bg: '#16181b', fg: '#f2f0eb', line: 'Laptops and tablets for wards, clinics and back offices, with old kit collected for recycling.', cards: ['NHS and health', 'Below-threshold purchases', 'Refurbished and recycled'] },
      { word: 'Councils', image: 'cut-printer', alt: 'A desktop PC for the service desk', bg: '#e6e1d6', fg: '#16181b', line: 'Desktops and laptops for service desks, libraries and depots, priced against the quote you hold.', cards: ['Councils and local government', 'Below-threshold purchases', 'Multi-site roll-outs'] },
      { word: 'Hotels', image: 'cutb-headset', alt: 'A headset for the front desk', bg: '#1f2226', fg: '#f2f0eb', line: 'Front-desk machines, headsets and displays for every site, replaced fast when something fails.', cards: ['Front-desk laptops', 'Tablets and displays', 'Fast replacements'] },
    ],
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
      { name: 'Priya', role: 'Head of IT, academy trust', text: 'We needed 200 Chromebooks across five schools by the first week of term. One quote, one order, and every box arrived labelled for the right site.' },
      { name: 'Mark', role: 'Finance Director, property group', text: 'They beat the quote we were holding by a clear margin, and the 30-day terms fitted our accounts process without any chasing.' },
      { name: 'Helen', role: 'Practice Manager, health centre', text: 'Laptops for three surgeries, checked and boxed before they left, and our old machines collected for recycling. It was the easiest refresh we have done.' },
      { name: 'Tom', role: 'Operations Manager, hotel group', text: 'Tablets and front-desk machines for four hotels, delivered next day. Someone always picked up the phone, which is rare with a supplier.' },
      { name: 'Aisha', role: 'Procurement Officer, county council', text: 'We had to compare against a framework price. They matched the specification line for line, came in lower, and the paperwork was ready for our approval process.' },
      { name: 'David', role: 'School Business Manager, secondary school', text: 'Ordering for the whole school used to mean five suppliers. Now it is one quote and one invoice, and every laptop arrives checked.' },
      { name: 'Claire', role: 'Operations Director, care group', text: 'They collected our old laptops for recycling at the same time as the delivery. One less thing for my team to organise.' },
    ],
  },
  quote: {
    heading: 'Tell us what you need',
    products: ['Chromebooks', 'Windows laptops', 'MacBooks', 'iPads and tablets', 'Desktops and monitors', 'Printers and ink', 'Projectors and smartboards', 'Accessories and software', 'Something else'],
    quantities: ['10', '30', '60', '100', '250+'],
    whens: ['this month', 'next month', 'before September', 'later this year'],
    defaults: { product: 'Chromebooks', quantity: '30', when: 'before September' },
    confirm: 'Thank you. Here is your request, ready to send:',
    objects: ['cut-laptop', 'cut-headset', 'cut-tablet', 'cut-printer'],
  },
  suppliers: {
    title: 'Every major supplier.',
    sub: 'One quote, one invoice.',
    cta: { name: 'Not on the list?', line: 'If it exists, we can source it.', button: 'Ask us' },
    items: [
      { name: 'Apple', logo: 'apple', line: 'MacBook and iPad', photo: 'sup-apple' },
      { name: 'Dell', logo: 'dell', line: 'Latitude and OptiPlex', photo: 'sup-dell' },
      { name: 'HP', logo: 'hp', line: 'EliteBook and ProBook', photo: 'sup-hp' },
      { name: 'Lenovo', logo: 'lenovo', line: 'ThinkPad and ThinkCentre', photo: 'sup-lenovo' },
      { name: 'Microsoft', logo: 'microsoft', line: 'Surface and Windows', photo: 'sup-microsoft' },
      { name: 'Samsung', logo: 'samsung', line: 'Galaxy Tab and displays', photo: 'sup-samsung' },
      { name: 'Acer', logo: 'acer', line: 'Chromebook and TravelMate', photo: 'sup-acer' },
      { name: 'ASUS', logo: 'asus', line: 'ExpertBook and Chromebook', photo: 'sup-asus' },
      { name: 'Google', logo: 'google', line: 'Chromebook and Workspace', photo: 'sup-google' },
      { name: 'Cisco', logo: 'cisco', line: 'Networking and Webex', photo: 'sup-cisco' },
      { name: 'Logitech', logo: 'logitech', line: 'Headsets and webcams', photo: 'sup-logitech' },
      { name: 'Epson', logo: 'epson', line: 'Projectors and printers', photo: 'sup-epson' },
      { name: 'Canon', logo: 'canon', line: 'Printers and scanners', photo: 'sup-canon' },
      { name: 'Brother', logo: 'brother', line: 'Printers and labels', photo: 'sup-brother' },
    ],
  },
  process: {
    title: 'How an order works.',
    sub: 'From request to invoice.',
    steps: [
      { title: 'Send your request', line: 'Tell us what, how many and by when. A person picks it up and comes back with a price.' },
      { title: 'We price it against yours', line: 'Send the quote you already hold and we try to beat it, line by line.' },
      { title: 'Raise your purchase order', line: 'We take purchase orders from schools, trusts, councils and companies, and confirm each one.' },
      { title: 'Delivered to every site', line: 'Next-day delivery across the UK, split by site, checked and boxed before it leaves.' },
      { title: 'Paid in 30 days', line: '30-day credit for approved accounts. Your old kit is collected for recycling.' },
    ],
    docs: {
      request: { title: 'Your request', rows: [['Item', 'Chromebooks'], ['Quantity', '30'], ['Needed by', 'Before September'], ['Deliver to', '3 sites']], note: 'Sent in under a minute. A person replies with a price.' },
      compare: {
        title: 'Price against yours', held: 'The quote you hold', heldShort: 'Your quote', heldTotal: '£8,670', ours: 'UK Thech', oursTotal: '£8,130', saving: 'You save £540',
        lines: [['30 Chromebooks', '£289 each', '£271 each'], ['Delivery to 3 sites', 'Extra', 'Included']], note: 'Prices exclude VAT.',
      },
      po: {
        title: 'Purchase order PO-20418',
        rows: [['Buyer', 'Oakfield Learning Trust'], ['Supplier', 'UK Thech'], ['Order', '30 Chromebooks, £8,130'], ['Terms', '30 days from invoice']],
        sign: 'Authorised by the Trust office', stamp: 'Accepted',
      },
      delivery: {
        title: 'Delivery note', ref: 'For PO-20418, split by site',
        sites: [{ name: 'Main office', qty: '10 units' }, { name: 'North campus', qty: '12 units' }, { name: 'South campus', qty: '8 units' }],
        when: 'Delivered tomorrow, signed for at every site',
      },
      invoice: { title: 'Invoice INV-20418', rows: [['Order', 'PO-20418'], ['Issued', '4 November'], ['Due', '4 December']], amount: '£8,130', due: 'Due in 30 days', start: 'Day 0', end: 'Day 30' },
    },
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
    links: ['How it works', 'Sustainability and recycling', 'Privacy and GDPR', 'Contact', 'Photo credits'],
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
