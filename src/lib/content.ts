// The page's evidence and answers, kept apart from the layout so they are easy to update.
// Coverage cards are carried over from the Webflow site with their real story links.
import nineTravel from '../assets/mastheads/nine-travel.webp';
import newscomau from '../assets/mastheads/newscomau.webp';
import realestate from '../assets/mastheads/realestate.webp';
import dailyMail from '../assets/mastheads/daily-mail.webp';
import afr from '../assets/mastheads/afr.webp';
import australian from '../assets/mastheads/the-australian.webp';
import sevenNews from '../assets/mastheads/7news.webp';
import nineNews from '../assets/mastheads/9news.webp';
import canberra from '../assets/mastheads/canberra-times.webp';
import heraldSun from '../assets/mastheads/herald-sun.webp';

export const MASTHEADS = [
  { name: 'Australian Financial Review', logo: afr },
  { name: 'The Australian', logo: australian },
  { name: 'news.com.au', logo: newscomau },
  { name: '7NEWS', logo: sevenNews },
  { name: '9News', logo: nineNews },
  { name: 'Daily Mail Australia', logo: dailyMail },
  { name: 'Herald Sun', logo: heraldSun },
  { name: 'realestate.com.au', logo: realestate },
  { name: 'The Canberra Times', logo: canberra },
];

export interface Coverage {
  masthead: string; logo: ImageMetadata; lede: string; headline: string; url: string;
  reach: string; pickups: string[]; points: string[];
}

export const COVERAGE: Coverage[] = [
  {
    masthead: 'news.com.au', logo: newscomau,
    lede: 'Brisbane households are paying 14 per cent more than the national average for electricity, the analysis found.',
    headline: '‘Cruel irony’: End of double rebates spell trouble for power bills in Brisbane',
    url: 'https://www.news.com.au/finance/money/costs/cruel-irony-end-of-double-rebates-spell-trouble-for-power-bills-in-brisbane/news-story/a15801424aec32294fcbb41d2046154f',
    reach: '10m+', pickups: ['The Australian', 'The Daily Telegraph', '35 more'],
    points: ['Brisbane power bills up 21%', 'Brisbane now the priciest market', 'Price rise hidden by rebates'],
  },
  {
    masthead: 'realestate.com.au', logo: realestate,
    lede: 'New analysis from buyersagent.com.au has exposed the true cost of simply living in a property.',
    headline: 'The cut Aussies are begging for, and it’s not from the RBA',
    url: 'https://www.realestate.com.au/news/the-cut-aussies-are-begging-for-and-its-not-from-the-rba/',
    reach: '12.7m', pickups: ['Herald Sun', 'Yahoo Finance', '21 more'],
    points: ['Housing costs up 100% in 60 years', 'Average housing budget: $28,417', 'Biggest cost in the family budget'],
  },
  {
    masthead: '9Travel', logo: nineTravel,
    lede: 'New research from travelinsurance.com.au shows the Pacific islands had their biggest month ever for Australian travellers.',
    headline: 'Island country on Australia’s doorstep sees huge 130 per cent surge in visitors',
    url: 'https://travel.nine.com.au/destinations/things-to-do-vanuatu-pacific-islands-increase-in-travellers/36c2c74c-2270-43a0-a402-52a75efe8aae',
    reach: '11.46m', pickups: ['Explore Travel', 'Travel Weekly'],
    points: ['Pacific tourism record', 'Vanuatu up 130% year on year', '8% above pre-Covid levels'],
  },
  {
    masthead: 'Daily Mail Australia', logo: dailyMail,
    lede: 'More retirees than ever will be stuck renting and using their super to pay landlords.',
    headline: 'Property expert reveals how millions of Australians are facing a retirement nightmare',
    url: 'https://www.dailymail.co.uk/news/article-15086613/Retirement-rental-nightmare-new-cities.html',
    reach: '8.3m', pickups: ['MSN', 'Newswire'],
    points: ['Record retirees without a home', 'Renting retirees up 202% by 2056'],
  },
];

export const QUOTES = {
  green: {
    text: 'Working with DigitalPR has been an excellent investment. Their program launched quickly and precisely, we were part of the journey and the ROI has been awesome. Cannot recommend DigitalPR and the team enough.',
    name: 'David Green', role: 'CEO, Green.com.au',
  },
  greenShort: {
    // Verbatim from the Google review (July 2025), as on the Webflow site.
    text: 'Digital PR have been wonderful to work with. A genuinely outcome driven origination that actually delivers results that drive brand recognition, digital and search presence all while driving and establishing our brand’s authority in our industry.',
    name: 'David Green', role: 'CEO, Green.com.au',
  },
  airteam: {
    text: 'The team at Digital PR worked hard to drive brand recognition for us through digital media. Always thinking of different story angles and taking a data-driven and sometimes divergent approach to news.',
    name: 'Patrick Goffin', role: 'Executive Director, Airteam',
  },
};

export const FAQS = [
  {
    q: 'How is this different from other digital PR?',
    a: 'Most digital PR starts with a headline and builds a survey to fit it. We start with real data, find what is genuinely new in it, and then take it to journalists. The research is done by Primara Research’s team of analysts, so it stands up when a journalist checks it. And it is yours: hosted on your site, used in your channels, not left in one article.',
  },
  {
    q: 'How do you charge?',
    a: 'A monthly plan, sized by how much research you want each month. You pay for research you can use, not hours or retainers for meetings, and it costs less than a traditional PR agency. We give you a number on the first call, once we know what you need.',
  },
  {
    q: 'How long until we see results?',
    a: 'Your first stories usually go to media within weeks of starting. Coverage and links build from there. Search and AI visibility take longer to move: most clients see a real difference in three to four months.',
  },
  {
    q: 'Do you guarantee coverage?',
    a: 'Nobody honest can promise a journalist will run a story. What we do promise: if a piece of research gets no coverage, we recut it and send it out again at no extra cost.',
  },
  {
    q: 'Do you buy backlinks?',
    a: 'Never. Every link comes from a journalist choosing to cite your research. Paid links get found out, and when they do, the damage lands on your site, not the seller’s.',
  },
  {
    q: 'We already have a PR agency or an SEO team. Can you work with them?',
    a: 'Yes. We supply the research and run the media pitching, and we can hand the data to your agency or brief your SEO team on hosting it. Plenty of our clients run both.',
  },
  {
    q: 'Who does the research?',
    a: 'Primara Research, a Sydney research and data firm. Its analysts and mathematician find the story in the data and check every number. Our media team takes it to the journalists who cover your market.',
  },
];
