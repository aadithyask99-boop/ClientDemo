// All content for the Mode investor page concept. Sources: the live page invest.modemobile.com/regs,
// SEC filings (CIK 1748441) and public Google Play reviews. See README.md.
export const offer = {
  price: 0.55,
  minimum: 1375,
  preMoney: 998968554,
  invest: '#concept', // live portal: https://invest.modemobile.com/rega-portal-rega (switched off in the concept)
  circular: 'https://www.sec.gov/Archives/edgar/data/1748441/000149315226041122/partiiandiii.htm',
  tiers: [
    { from: 1950, bonus: 0.05 },
    { from: 4950, bonus: 0.1 },
    { from: 9950, bonus: 0.15 },
    { from: 24950, bonus: 0.2 },
  ],
};

export const figures = [
  { value: 120575342, prefix: '$', label: 'invested to date' },
  { value: 68324, prefix: '', label: 'total investors' },
  { value: 536810786, prefix: '', label: 'total shares sold' },
];

export const loop = ['listen', 'play', 'walk', 'charge', 'shop'];
export const press = ['co01', 'co02', 'co03', 'co04', 'co05', 'co06', 'co07', 'co08', 'co09', 'co10', 'co11'];
export const pressNames = ['CNBC', 'Forbes', 'The Verge', 'VentureBeat', 'Fox Business', 'CoinDesk', 'Entrepreneur', 'Fast Company', 'Business Insider', 'Cheddar', 'Yahoo Finance'];

export const stories = [
  { name: 'Kevin Harrington', role: 'Of Shark Tank', img: 'harrington', video: 'https://player.vimeo.com/video/1232165466', facts: [['Known for', 'Shark Tank']] },
  { name: 'Steve Wozniak', role: 'Co-founder of Apple', img: 'woz', video: 'https://player.vimeo.com/video/1195363268', facts: [['Known for', 'Co-founding Apple']] },
  { name: 'Adam Carolla', role: 'Radio personality', img: 'carolla', video: 'https://www.youtube-nocookie.com/embed/pJzNGPMiYCU', facts: [['Show', 'The Adam Carolla Show'], ['Guest', 'Dan Novaes, CEO']] },
  { name: 'CNBC', role: 'Coin Rush', img: 'int-cnbc', video: '', facts: [['Guest', 'Daniel Novaes'], ['Outlet', 'CNBC']] },
  { name: 'Fox Business', role: 'Exclusive', img: 'int-fox', video: '', facts: [['Guest', 'Daniel Novaes'], ['Outlet', 'Fox Business']] },
  { name: 'Yahoo Finance', role: 'The Final Round', img: 'int-yahoo', video: '', facts: [['Guest', 'Dan Novaes'], ['Outlet', 'Yahoo Finance']] },
];

export const problem = [
  { n: '56%', text: "of Americans don't have $1K in savings", src: 'CNBC, 2022' },
  { n: '6.8B', text: 'people globally earn under $12,000 a year', src: 'Our World in Data, Oxford, 2019' },
  { n: '1B+', text: "people take part in the 'gig economy'", src: 'Our World in Data, Oxford, 2019' },
];

export const ways = ['Listening to music', 'Playing games', 'Tracking fitness', 'Charging your phone', 'Shopping', 'Surfing the web', 'Reading the news', 'Tasks and surveys', 'Watching videos', 'And many more'];

export const newApps = ['JibJab', 'TLDL', 'TrimBox', 'QR Code Reader', 'Smart Cleaner', 'Easy Clean'];

export const comps = [
  { name: 'iPhone', value: '$3.85T', note: 'Phones · Public company' },
  { name: 'Android', value: '$3.82T', note: 'Phones · Public company' },
  { name: 'Revolut', value: '$75B', note: 'Fintech · Late stage financing round' },
  { name: 'Rakuten', value: '$11.5B', note: 'Rewards · Public company' },
  { name: 'Honey', value: '$4B', note: 'Rewards · Acquisition' },
];

// Reported net revenue. 2021-2022: Form 1-A (March 2024). 2023: Form 1-K (April 2025).
// 2024-2025: Form 1-K (May 2026). First half 2026: Form 1-SA (October 2026), unaudited.
export const revenue = [
  { year: '2021', amount: 22.95 },
  { year: '2022', amount: 24.95 },
  { year: '2023', amount: 8.23 },
  { year: '2024', amount: 12.14 },
  { year: '2025', amount: 22.152 },
  { year: 'First half 2026', amount: 26.5 },
];

// Five-star reviews copied word for word from Google Play (read 26 December 2026). Surnames shortened.
export const reviews = [
  { n: 'Gary P.', d: 'Dec 2026', t: 'Was very buggy at the beginning like 3 yrs ago but getting better. Next big update it needs is to their play apps/games section. Other than that you can make a ton of money (upwards of $100+/month doing the minimum, 20-30 mins usually but can depend on game) …' },
  { n: 'Andres R.', d: 'Dec 2026', t: "awesome interface. navigetion is easy and well set up. great games, lots of choices on surveys, offers, tasks, etc.. Man, I can't get enough of the way this app feels and looks. simply amazing 🤩" },
  { n: 'Dawood M.', d: 'Dec 2026', t: 'Great rewards app with plenty of ways to earn points—from background radio stations and daily missions to games and surveys. Everything is clearly organized and easy to navigate.' },
  { n: 'Kimberly F.', d: 'Dec 2026', t: "My most FAVORITE app of all time. They have great games and surveys and the payouts are even better. If you don't have this app, you need to download it, what are you waiting for!?!" },
  { n: 'Lou R.', d: 'Dec 2026', t: "I'm so glad to admit that I once had an issue and Mode promptly fixed it and we've been stellar ever since! Five stars indeed!" },
  { n: 'Shantel', d: 'Dec 2026', t: 'I love this app you can listen to music and play games at the same time and get paid for both of them at the same time and at night I get paid just to charge my phone this app is the best 💓' },
  { n: 'Joy M.', d: 'Nov 2026', t: 'I was away from the app for a long time and decided to log back in. All of my rewards were still there. I loved how they did not expire and I was immediately giving many other opportunities to earn easily.' },
  { n: 'Dollie W.', d: 'Oct 2026', t: 'I love this app because, there are so many ways you can earn. I can put on some music while cleaning my house, and the points just add up. There is also games you can play in your spare time to help you earn more!!!' },
  { n: 'Pyro M.', d: 'Oct 2026', t: "definitely worth the download and time. this is a legit app that pays out and doesn't take forever to do so and has multiple different rewards offered and a huge selection of apps and rewards" },
  { n: 'Marcino S.', d: 'Dec 2026', t: "I'm enjoying the Mode Earn App. It's easy to use and offers a fun way to earn rewards. I hope to see more earning opportunities and faster withdrawals in the future. Keep up the good work!" },
];
export const winners = [
  { img: 'lesley', t: 'I made extra cash on the side by just listening to music, playing games and taking surveys', who: 'Lesley U., sweepstakes winner' },
  { img: 'dane', t: "This is INSANE, I can't believe it!", who: 'Dane, won $30,000 in a sweepstakes', video: 'https://www.youtube-nocookie.com/embed/XD6nOyKD5JQ' },
  { img: 'kyle', t: 'Mode has changed my life. I won over $29,000, and the check showed up on my birthday!', who: 'Kyle S., sweepstakes winner' },
];

export const leaders = [
  ['dan', 'Dan Novaes', 'CEO, Co-Founder'], ['kiran', 'Kiran Panesar', 'CTO, Co-Founder'], ['prakash', 'Prakash Ramachandran', 'Chief Financial Officer'], ['jonathan', 'Jonathan Liu', 'Chief Data Officer'],
  ['kathy', 'Kathy DeKam', 'Chief People Officer'], ['matt', 'Matt Turetzky', 'GM, Mode Mobile'], ['inman', 'Inman Breaux', 'GM, Mode Media'], ['judd', 'Judd Hines', 'General Counsel'],
];
export const advisors = [
  ['jeff', 'Jeff Epstein', 'Partner, Bessemer. Former CFO of Oracle'], ['mark', 'Mark Lawrence', 'Founder and CEO, SpotHero'], ['daniel', 'Daniel Hoffer', 'Managing Director, Autotech Ventures'],
  ['eddie', 'Eddie Lou', 'Co-Founder, ShiftGig'], ['ross', 'Ross Holdren', 'Principal, Garland Capital Group'],
];
export const alumni = ['Best Buy', 'Amazon', 'BMO', 'Intel', 'Activision Blizzard', 'Nubank', 'Google', 'Y Combinator', 'Meta', 'Samsung', 'AdColony', 'Microsoft', 'Epic Games', "America's Navy", 'Morgan Stanley', 'Nielsen', 'Goldman Sachs'];

export const faq = [
  ["What's your share price?", '$0.55 per share, plus a 2.9% investor transaction fee.'],
  ['What is the minimum investment?', '$1,375.'],
  ['What kind of shares are you issuing?', 'Class AAA Common Stock.'],
  ['How much are you raising?', '$45.3M.'],
  ["What is Mode Mobile's pre-money valuation?", '$998,968,554: the total number of shares outstanding multiplied by the price per share offered in this raise, before any new funds are added.'],
  ['Are you profitable?', 'EBITDA was positive in 2025. Pro forma EBITDA, which includes full year numbers of the businesses acquired in 2025, was $11.8M. The reported result for 2025 was a net loss of $5.9M.'],
  ['Can I sell my shares?', 'Shares are not traded on a public exchange, so they cannot easily be sold. It can take 5 to 7 years or longer to see a distribution or trading, and in many cases there will be no return.'],
  ['Where are your headquarters?', 'Chicago, IL.'],
];
