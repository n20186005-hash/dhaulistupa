import { CONTENT_DATE, entity } from '../config';

export type GuideFact = {
  label: string;
  value: string;
  href?: string;
};

export type GuideCard = {
  title: string;
  text: string;
};

export type GuideSection = {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  paragraphs?: string[];
  bullets?: string[];
  cards?: GuideCard[];
  note?: string;
};

export type GuideFaq = {
  q: string;
  a: string;
};

export type GuideSource = {
  label: string;
  url: string;
};

export type GuideRelated = {
  title: string;
  href: string;
  description: string;
};

export type GuidePriority = 'P0' | 'P1' | 'P2';

export type Guide = {
  slug: string;
  path: string;
  category: string;
  categoryEnglish: string;
  priority: GuidePriority;
  title: string;
  description: string;
  h1: string;
  h1Alt: string;
  intro: string;
  enIntro: string;
  facts: GuideFact[];
  sections: GuideSection[];
  faqs: GuideFaq[];
  sources: GuideSource[];
  related: GuideRelated[];
};

const reviewedFact: GuideFact = { label: 'ଶେଷ ସମୀକ୍ଷା', value: CONTENT_DATE };
const mapsFact: GuideFact = { label: 'ମାନଚିତ୍ର', value: 'Google Maps', href: entity.mapsUrl };
const dhauliSource = {
  label: 'Odisha Tourism - Dhauli Shanti Stupa',
  url: 'https://odishatourism.gov.in/en/places/dhauli-shanti-stupa-dhauli-hills',
};
const lightShowSource = {
  label: 'Odisha Tourism - Light & Sound Shows',
  url: 'https://odishatourism.gov.in/en/light-sound-shows',
};
const tourismHomeSource = {
  label: 'Odisha Tourism - Official portal',
  url: 'https://odishatourism.gov.in/en/home',
};
const tourismSiteMapSource = {
  label: 'Odisha Tourism - Site map',
  url: 'https://odishatourism.gov.in/en/site-map',
};
const goldenTriangleSource = {
  label: 'Odisha Tourism - Golden Triangle route',
  url: 'https://apps.odishatourism.gov.in/tour/odisha-golden-triangle-i',
};

export const guides: Guide[] = [
  {
    slug: 'history/kalinga-war',
    path: '/history/kalinga-war/',
    category: 'ଇତିହାସ',
    categoryEnglish: 'History',
    priority: 'P0',
    title: 'କଳିଙ୍ଗ ଯୁଦ୍ଧ ଓ ଧଉଳିର ପ୍ରସଙ୍ଗ | Kalinga War and Dhauli Guide',
    description:
      'Dhauli visit context for the Kalinga War: what can be stated from widely used history summaries, what should stay marked as memory or tradition, and how to read the site responsibly.',
    h1: 'କଳିଙ୍ଗ ଯୁଦ୍ଧ ଓ ଧଉଳି',
    h1Alt: 'Kalinga War historical context',
    intro:
      'ଧଉଳିକୁ ଅନେକ ଯାତ୍ରୀ କଳିଙ୍ଗ ଯୁଦ୍ଧ ସହ ଯୋଡି ଦେଖନ୍ତି। କିନ୍ତୁ ଆଜି ଯାହା ଦେଖୁଛନ୍ତି ତାହାରେ ପ୍ରାଚୀନ ଯୁଦ୍ଧ-ସ୍ମୃତି, ଅଶୋକୀୟ ସନ୍ଦର୍ଭ, ଓ ଆଧୁନିକ ଶାନ୍ତି ସ୍ତୂପ ତିନୋଟି ସ୍ତର ଅଛି।',
    enIntro:
      'Use this page as historical framing for a Dhauli visit, not as proof that every modern viewpoint corresponds to a documented battlefield location.',
    facts: [
      reviewedFact,
      { label: 'Best use', value: 'Pre-visit history context' },
      { label: 'On-site match', value: 'Pair with rock edicts and peace pagoda' },
      mapsFact,
    ],
    sections: [
      {
        id: 'what-we-know',
        eyebrow: 'ଇତିହାସ ସୀମା · Historical scope',
        title: 'କଣ ନିଶ୍ଚିତ ଭାବରେ କୁହିପାରିବେ',
        lead:
          'ଧଉଳି ପରିସରକୁ ଅଶୋକଙ୍କ ପରିବର୍ତ୍ତନ ଓ କଳିଙ୍ଗ ଯୁଦ୍ଧ ସ୍ମୃତିରେ ପଢାଯାଏ, କିନ୍ତୁ ଯାତ୍ରୀ ଗାଇଡ୍‌ର ଭାଷା ନିଶ୍ଚିତ ତଥ୍ୟ ଓ ଲୋକପ୍ରିୟ କଥନକୁ ଅଲଗା ରଖିବା ଉଚିତ।',
        paragraphs: [
          'ସରଳ ଭାବରେ କହିଲେ, Dhauli narrativeର ମୁଖ୍ୟ ଖାମ୍ବା ହେଲା କଳିଙ୍ଗ ଯୁଦ୍ଧ, ଅଶୋକଙ୍କ ଦୃଷ୍ଟିଭଙ୍ଗୀର ପରିବର୍ତ୍ତନ, ଏବଂ ପରେ ଶାନ୍ତିର ପ୍ରତୀକ ଭାବେ ସ୍ଥାନଟିର ପୁନଃପାଠ।',
          'ଏହି ପୃଷ୍ଠା ଯୁଦ୍ଧକୁ sensational story ଭାବରେ ନୁହେଁ, ବରଂ ପଠକଙ୍କ ପାଇଁ ଐତିହାସିକ ପରିପ୍ରେକ୍ଷ୍ୟ ଭାବରେ ରଖେ: କାହିଁକି Dhauli ଆଜି remorse, dhamma, ଓ memory ମାଧ୍ୟମରେ ପଢାଯାଏ।',
        ],
        bullets: [
          'ପ୍ରାଚୀନ ସ୍ମୃତି: କଳିଙ୍ଗ ଯୁଦ୍ଧ ସହ ଧଉଳିର ଗଭୀର ସମ୍ପର୍କ।',
          'ସ୍ଥାନୀୟ ଅର୍ଥାନୁବାଦ: Daya River ଓ ପାହାଡ଼ ଆଜି ଐତିହାସିକ ଧ୍ୱନି ବୋହି ନେଇଛି।',
          'ଆଧୁନିକ ସ୍ତର: ଶାନ୍ତି ସ୍ତୂପ ଏହି memory landscape ଉପରେ ଅଧୁନିକ ଅର୍ଥ ଯୋଡେ।',
        ],
      },
      {
        id: 'what-not-to-overclaim',
        eyebrow: 'ତଫାତ ରଖନ୍ତୁ · Avoid overclaiming',
        title: 'କଣକୁ ଅତିରଞ୍ଜିତ ଭାବେ ଲେଖିବା ଉଚିତ ନୁହେଁ',
        paragraphs: [
          'ଆଜିର viewing point, road edge, କିମ୍ବା modern railingକୁ ସିଧାସଳଖ ଯୁଦ୍ଧ-ଘଟଣାର ପ୍ରମାଣିତ ସ୍ଥାନ ଭାବରେ ଦେଖାଇବା ଠିକ୍ ନୁହେଁ।',
          'Daya River ସମ୍ବନ୍ଧୀୟ ଲୋକପ୍ରିୟ କଥାକୁ tradition କିମ୍ବା later memory ଭାବେ ଲେଖନ୍ତୁ; verified battlefield cartography ଭାବେ ନୁହେଁ।',
        ],
        cards: [
          {
            title: 'ଲେଖିପାରିବେ',
            text: 'Dhauli is widely interpreted as a key memory site for Ashoka after the Kalinga War.',
          },
          {
            title: 'ଲେଖିବେ ନାହିଁ',
            text: 'This exact modern lookout is the verified place where Ashoka watched the battlefield.',
          },
          {
            title: 'ଭଲ ଭାଷା',
            text: 'Visitors use Dhauli to understand how the war is remembered, interpreted, and commemorated.',
          },
        ],
      },
      {
        id: 'visit-use',
        eyebrow: 'ଦର୍ଶନରେ ବ୍ୟବହାର · On-site use',
        title: 'ଏହି ଇତିହାସ ଜାଣି ଦେଖିବାର ଠିକ୍ ଅନୁକ୍ରମ',
        paragraphs: [
          'ପ୍ରଥମେ ଶିଳାଲେଖ ଓ rock-cut elephant ଦେଖନ୍ତୁ, ତାପରେ ଶାନ୍ତି ସ୍ତୂପକୁ ଯାଆନ୍ତୁ। ତେବେ ପ୍ରାଚୀନ edict ଓ modern peace message ମଧ୍ୟର ସମ୍ପର୍କ ସ୍ପଷ୍ଟ ହୁଏ।',
          'ଯଦି ଆପଣଙ୍କ ପାଖରେ କେବଳ 2 ଘଣ୍ଟା ଅଛି, ତେବେ history context ଏହି ପୃଷ୍ଠାରୁ ପଢି ଯାଇଲେ ଅନେକ signboard ନ ଥିଲେ ମଧ୍ୟ ସ୍ଥାନଟି ବୁଝି ପାରିବେ।',
        ],
        bullets: [
          'Rock edicts -> peace pagoda -> river viewpoint',
          'Ancient evidence first, memorial interpretation after',
          'Do not collapse all three layers into one construction date',
        ],
        note:
          'ସାଇଟ୍‌ଭିତର ଲିଙ୍କ୍‌ ଯୋଡିବା ବେଳେ ଏହି ପୃଷ୍ଠାକୁ /heritage/ashokan-rock-edicts/ ଓ /itineraries/2-hour-dhauli-heritage-walk/ ସହ ଯୋଡନ୍ତୁ।',
      },
    ],
    faqs: [
      {
        q: 'ଧଉଳିରେ ଯୁଦ୍ଧକ୍ଷେତ୍ର ସିଧାସଳଖ ଦେଖିପାରିବେ କି?',
        a: 'ଏହି ଗାଇଡ୍ ସେମିତି କୌଣସି exact battlefield viewpoint ଦାବି କରୁନାହିଁ। Dhauliକୁ historical memory site ଭାବେ ବୁଝିବା ଅଧିକ ସଠିକ୍।',
      },
      {
        q: 'ଏହି ପୃଷ୍ଠା କାହା ପାଇଁ ସବୁଠାରୁ ଉପଯୁକ୍ତ?',
        a: 'ଇତିହାସ ପଢି ଯାଇଥିବା ଯାତ୍ରୀ, family educator, ଏବଂ itinerary ପୃଷ୍ଠାକୁ context ଦରକାର ଥିବା ପଠକଙ୍କ ପାଇଁ।',
      },
    ],
    sources: [dhauliSource, tourismHomeSource, lightShowSource],
    related: [
      {
        title: 'ଅଶୋକ ଶିଳାଲେଖ ଗାଇଡ୍',
        href: '/heritage/ashokan-rock-edicts/',
        description: 'ଧଉଳିର ପ୍ରାଚୀନ ସାକ୍ଷ୍ୟକୁ on-site କିପରି ପଢିବେ।',
      },
      {
        title: '2 ଘଣ୍ଟା heritage walk',
        href: '/itineraries/2-hour-dhauli-heritage-walk/',
        description: 'ଇତିହାସ ଭିତ୍ତିକ short visit ଅନୁକ୍ରମ।',
      },
    ],
  },
  {
    slug: 'heritage/ashokan-rock-edicts',
    path: '/heritage/ashokan-rock-edicts/',
    category: 'ଐତିହ୍ୟ',
    categoryEnglish: 'Heritage',
    priority: 'P0',
    title: 'ଧଉଳିର ଅଶୋକ ଶିଳାଲେଖ | Ashokan Rock Edicts at Dhauli',
    description:
      'Visitor guide to the Ashokan rock edicts at Dhauli: how they differ from the peace pagoda, where they fit in a visit, and what to pay attention to on site.',
    h1: 'ଅଶୋକ ଶିଳାଲେଖ',
    h1Alt: 'Ashokan Rock Edicts at Dhauli',
    intro:
      'ଧଉଳିର ସବୁଠାରୁ ଗଭୀର historical layer ହେଉଛି ଅଶୋକୀୟ ଶିଳାଲେଖ ଓ ପାଥର କଟା ହାତୀ। ଏହା modern white stupaଠାରୁ ପୁରା ଅଲଗା ସ୍ମାରକ।',
    enIntro:
      'This page is for visitors who want the ancient site first, instead of treating the entire hill as one undifferentiated attraction.',
    facts: [
      reviewedFact,
      { label: 'Type', value: 'Ancient inscription site' },
      { label: 'Visit pairing', value: 'Best seen before the peace pagoda' },
      mapsFact,
    ],
    sections: [
      {
        id: 'why-it-matters',
        eyebrow: 'ପ୍ରାଥମିକ ମୂଲ୍ୟ · Why it matters',
        title: 'ଏହାକୁ ଧଉଳିର ମୁଖ୍ୟ ଐତିହାସିକ ପୃଷ୍ଠା କାହିଁକି କରିବା ଉଚିତ',
        paragraphs: [
          'SEO ଦୃଷ୍ଟିରୁ ମଧ୍ୟ Ashokan Rock Edicts ପୃଷ୍ଠା ଅତ୍ୟନ୍ତ ଦରକାରୀ, କାରଣ ଏହା ମୂଳ ପୃଷ୍ଠାଠାରୁ ଅଲଗା ସନ୍ଧାନ ଉଦ୍ଦେଶ୍ୟ ସେବା କରେ: inscription, Ashoka, edict, elephant carving, archaeology.',
          'ପଠକ ପାଇଁ ଏହାର ମୂଲ୍ୟ ମଧ୍ୟ ଉଚ୍ଚ: ଅନେକ ଯାତ୍ରୀ ଶାନ୍ତି ସ୍ତୂପ ଦେଖି ଯାନ୍ତି, କିନ୍ତୁ ancient remainsର ଅର୍ଥ ବୁଝି ନଥାନ୍ତି। ଏହି ପୃଷ୍ଠା ସେହି ଖାଲିକୁ ପୂରଣ କରେ।',
        ],
        bullets: [
          'Ancient evidence, not modern memorial architecture',
          'ଇତିହାସ ଓ itinerary ପୃଷ୍ଠାରୁ ଶକ୍ତିଶାଳୀ internal link target',
          'ଛାତ୍ର, ଗାଇଡ୍, ଓ history-focused travellers ପାଇଁ ଉପକାରୀ',
        ],
      },
      {
        id: 'how-to-see',
        eyebrow: 'ଦେଖିବା ଉପାୟ · How to visit',
        title: 'ସ୍ଥାନରେ କଣ ଦେଖିବେ',
        lead:
          'ଅନ-ସାଇଟ୍ ଅନୁଭବରେ ବଡ଼ ସାହାଯ୍ୟ କରେ ଯଦି ପଠକ ପୂର୍ବରୁ ଜାଣି ଯାଆନ୍ତି ଯେ ଏଠାରେ ଧ୍ୟାନ modern dome ଉପରେ ନୁହେଁ, rock surface ଓ inscription context ଉପରେ।',
        cards: [
          {
            title: 'ପ୍ରଥମେ ଯାହା ଲକ୍ଷ୍ୟ କରନ୍ତୁ',
            text: 'Rock surface, inscription zone, and the carved elephant should be read as part of one heritage stop.',
          },
          {
            title: 'କେତେ ସମୟ ଦିଅନ୍ତୁ',
            text: 'Short stop: 20-30 minutes. History-focused stop with reading: around 30-40 minutes.',
          },
          {
            title: 'ପରେ କେଉଁଠି ଯିବେ',
            text: 'Continue uphill to the peace pagoda to compare ancient message and modern memorial symbolism.',
          },
        ],
      },
      {
        id: 'content-rules',
        eyebrow: 'ସଠିକ୍ ଭାଷା · Editorial guardrails',
        title: 'ଏହି ପୃଷ୍ଠାରେ କେଉଁ ଭୁଲଗୁଡିକ ଏଡାଇବା ଉଚିତ',
        paragraphs: [
          'ଶିଳାଲେଖ, rock-cut elephant, ଓ white peace pagodaକୁ ଏକେ construction phaseର ବିଷୟ ଭାବେ ଲେଖିଲେ ଇତିହାସ ଧୁସର ହୋଇଯାଏ।',
          'ଯଦି on-site access pattern, barrier, କିମ୍ବା viewing angle ବଦଳିଥାଏ, ପୃଷ୍ଠାରେ verified note ଯୋଡିବା ଉଚିତ; ଅନୁମାନ ଲେଖିବା ନୁହେଁ।',
        ],
        bullets: [
          'Do not assign the 1970s peace pagoda date to the inscription site.',
          'Do not promise exact reading access unless recently verified.',
          'ଏହି ପୃଷ୍ଠାକୁ ସବୁବେଳେ ମୁଖ୍ୟ timings ପୃଷ୍ଠା ଓ itinerary ପୃଷ୍ଠା ସହ ପୁଣି ଯୋଡନ୍ତୁ।',
        ],
      },
    ],
    faqs: [
      {
        q: 'ଅଶୋକ ଶିଳାଲେଖ ଓ ଶାନ୍ତି ସ୍ତୂପ ଏକେ ଟିକେଟ୍‌ରେ କି?',
        a: 'ଦିନବେଳା visit intentରେ ଏମାନେ ଏକ ଅଞ୍ଚଳର ଅଲଗା heritage elements। ସାଧାରଣ ଦର୍ଶନ ଶୁଳ୍କ ବିଷୟରେ ପୃଥକ timings ପୃଷ୍ଠା ଯାଞ୍ଚ କରନ୍ତୁ।',
      },
      {
        q: 'ଏହି ପୃଷ୍ଠାରେ elephant carving ମଧ୍ୟ ଦେଖାଯିବ କି?',
        a: 'ହଁ, ଏହି stopକୁ inscription context ସହ ପଢିବା ଉଚିତ; କିନ୍ତୁ elephant carving ପାଇଁ ଆଗକୁ ଏକ ଅଲଗା ଗଭୀର ପୃଷ୍ଠା ମଧ୍ୟ ଯୋଡାଯାଇପାରେ।',
      },
    ],
    sources: [dhauliSource, tourismSiteMapSource, mapsFact.href ? { label: 'Google Maps - Dhauli', url: mapsFact.href } : dhauliSource],
    related: [
      {
        title: 'Kalinga War context',
        href: '/history/kalinga-war/',
        description: 'ଏହି heritage stopର historical framing.',
      },
      {
        title: '2 ଘଣ୍ଟା ଧଉଳି heritage walk',
        href: '/itineraries/2-hour-dhauli-heritage-walk/',
        description: 'ପ୍ରଥମେ ଶିଳାଲେଖ, ପରେ ଶାନ୍ତି ସ୍ତୂପ - ଏକ practical route।',
      },
    ],
  },
  {
    slug: 'visit/timings-and-entry',
    path: '/visit/timings-and-entry/',
    category: 'ଭ୍ରମଣ',
    categoryEnglish: 'Visit',
    priority: 'P0',
    title: 'ଧଉଳି ସମୟ ଓ ପ୍ରବେଶ ଶୁଳ୍କ | Dhauli Timings and Entry Guide',
    description:
      'Current visitor planning guide for Dhauli Shanti Stupa: daytime opening hours, no-general-entry-fee note, source differences, and what to check before leaving.',
    h1: 'ସମୟ ଓ ପ୍ରବେଶ',
    h1Alt: 'Dhauli timings and entry',
    intro:
      'ଧଉଳି ପାଇଁ ସବୁଠାରୁ practical ସନ୍ଧାନ ଉଦ୍ଦେଶ୍ୟ ଏହାହିଁ: କେବେ ଖୋଲେ, ଟିକେଟ୍ ଲାଗେ କି, ଏବଂ ଦିନବେଳା ଦର୍ଶନ ସୂଚନା ଓ evening show informationକୁ କିପରି ଅଲଗା କରିବେ।',
    enIntro:
      'This page exists because users should not have to infer timings from the homepage or mix the light show with the daytime monument visit.',
    facts: [
      reviewedFact,
      { label: 'Odisha Tourism', value: '06:00-18:00' },
      { label: 'Google Maps snapshot', value: '06:30-18:30' },
      { label: 'General entry', value: 'Usually listed as free' },
    ],
    sections: [
      {
        id: 'source-difference',
        eyebrow: 'ସୂତ୍ର ତଫାତ · Source check',
        title: 'ଦୁଇଟି ମୁଖ୍ୟ ସୂତ୍ର, ଗୋଟିଏ ସରଳ ନିଷ୍କର୍ଷ',
        paragraphs: [
          'ସାଧାରଣ daytime visit ପାଇଁ Odisha Tourism ପୃଷ୍ଠା 06:00-18:00 ଦେଖାଏ। Google Maps listingର recent snapshot 06:30-18:30 କହିପାରେ।',
          'ଏହି ତଫାତର ଠିକ୍ ପଠକ takeaway ହେଉଛି: early morning କିମ୍ବା closing-edge visit plan କରୁଛନ୍ତି ଯଦି, departure ପୂର୍ବରୁ current local timing ଆଉଥରେ ଯାଞ୍ଚ କରନ୍ତୁ।',
        ],
        cards: [
          {
            title: 'ନିରାପଦ ପ୍ଲାନ୍',
            text: 'Arrive within the middle of the published daytime window, not right at opening or closing.',
          },
          {
            title: 'ଭୁଲ ବ୍ୟାଖ୍ୟା',
            text: 'Do not assume the evening light show proves the monument stays open for daytime access later.',
          },
          {
            title: 'ପେଜ୍ ଉଦ୍ଦେଶ୍ୟ',
            text: 'Help users decide whether they can fit Dhauli into a same-day Bhubaneswar plan.',
          },
        ],
      },
      {
        id: 'entry-fee',
        eyebrow: 'ଶୁଳ୍କ · Entry expectations',
        title: 'ସାଧାରଣ ଦର୍ଶନ ସାଧାରଣତଃ ମାଗଣା, କିନ୍ତୁ ସବୁକିଛି ମାଗଣା ନୁହେଁ',
        paragraphs: [
          'Official tourism informationରେ ଦିନବେଳା peace pagoda visit ପାଇଁ general entry fee ନ ଥିବା କଥା ଦେଖାଯାଏ। କିନ୍ତୁ ଏହା parking, private transport, guide service, କିମ୍ବା evening eventକୁ cover କରିବା ନୁହେଁ।',
          'Website UX ପାଇଁ ଏହି ଏକ ଲାଇନ୍ ବହୁତ ଜରୁରୀ: “Day visit is generally listed as free; special events and transport are separate.”',
        ],
        bullets: [
          'ଦିନବେଳା visit fee ଓ light show ticketକୁ ଅଲଗା ରଖନ୍ତୁ',
          'Parking charge ଥାଇଲେ page update କରନ୍ତୁ, ଅନୁମାନ କରିବେ ନାହିଁ',
          'School group କିମ୍ବା event day rules ଆଲଗା ହୋଇପାରେ',
        ],
      },
      {
        id: 'before-you-go',
        eyebrow: 'ଯିବା ପୂର୍ବରୁ · Before leaving',
        title: 'ଘରୁ ବାହାରିବା ପୂର୍ବରୁ ତିନୋଟି ଜିନିଷ ଯାଞ୍ଚ କରନ୍ତୁ',
        bullets: [
          'Current daytime opening window',
          'Whether you also plan the separate light and sound show',
          'Your drop-off or parking plan for the uphill visit',
        ],
        paragraphs: [
          'ଏହି ପୃଷ୍ଠାକୁ transport ଓ parking ପୃଷ୍ଠା ସହ ଲିଙ୍କ୍ କଲେ ପଠକଙ୍କ ଯାତ୍ରା-ଲଜିକ୍ ସମ୍ପୂର୍ଣ୍ଣ ହୁଏ: time -> arrival method -> on-site sequence.',
        ],
      },
    ],
    faqs: [
      {
        q: 'ଧଉଳି ପାଇଁ ସାଧାରଣ ପ୍ରବେଶ ଶୁଳ୍କ ଅଛି କି?',
        a: 'ସାର୍ବଜନୀନ tourism listing ଅନୁସାରେ ଦିନବେଳା visit ସାଧାରଣତଃ ମାଗଣା ଭାବେ ଦେଖାଯାଏ। ତଥାପି ସ୍ଥାନୀୟ ନିୟମ ଓ event charges ପୃଥକ ଯାଞ୍ଚ କରନ୍ତୁ।',
      },
      {
        q: 'Light show timing ଏହି ପୃଷ୍ଠାରେ ଧରିବେ କି?',
        a: 'ନା। ଏହାକୁ ଅଲଗା ପୃଷ୍ଠାରେ ରଖିବା ଉଚିତ, ଯାହାଦ୍ୱାରା daytime visit ଓ evening event ମିଶି ନଯାଏ।',
      },
    ],
    sources: [dhauliSource, lightShowSource, { label: 'Google Maps - Dhauli listing', url: entity.mapsUrl }],
    related: [
      {
        title: 'Light & Sound Show',
        href: '/visit/light-and-sound-show/',
        description: 'ସନ୍ଧ୍ୟା event ସୂଚନାକୁ ଦିନବେଳା visitଠାରୁ ଅଲଗା ପଢନ୍ତୁ।',
      },
      {
        title: 'Parking and drop-off',
        href: '/visit/parking-and-dropoff/',
        description: 'Opening hour ଜାଣିବା ପରେ arrival planning ପାଇଁ।',
      },
    ],
  },
  {
    slug: 'visit/light-and-sound-show',
    path: '/visit/light-and-sound-show/',
    category: 'ଭ୍ରମଣ',
    categoryEnglish: 'Visit',
    priority: 'P0',
    title: 'ଧଉଳି Light and Sound Show ଗାଇଡ୍ | Dhauli Light and Sound Show',
    description:
      'Separate planning page for the Dhauli light and sound show: why it should not be merged with daytime timings, what is usually listed, and what travellers must verify before going.',
    h1: 'Light & Sound Show',
    h1Alt: 'Dhauli Light and Sound Show guide',
    intro:
      'ସନ୍ଧ୍ୟା Light & Sound Show ହେଉଛି ଧଉଳିର ଅଲଗା ପଠକ ଉଦ୍ଦେଶ୍ୟ। ଏହାକୁ daytime opening hours ପୃଷ୍ଠାର ଗୋଟିଏ paragraph ଭିତରେ ଲୁଚାଇ ରଖିବା ଉଚିତ ନୁହେଁ।',
    enIntro:
      'This page targets evening visit planning: schedule, tickets, closure patterns, and how to combine the show with a late-afternoon visit.',
    facts: [
      reviewedFact,
      { label: 'Show length', value: 'About 35 minutes' },
      { label: 'Typical note', value: 'Separate ticketed event' },
      { label: 'Official check', value: 'Monday closure note may apply', href: lightShowSource.url },
    ],
    sections: [
      {
        id: 'what-is-separate',
        eyebrow: 'ଅଲଗା event · Separate planning',
        title: 'ଦିନବେଳା ସ୍ତୂପ visit ଠାରୁ ଏହା କାହିଁକି ଅଲଗା ପୃଷ୍ଠା',
        paragraphs: [
          'Evening showର schedule, language, weekly closure, and ticket rules ଦିନବେଳା pagoda hoursଠାରୁ ପୃଥକ ହୋଇପାରେ। SEO ଓ usability ଦୁହେଁ ପାଇଁ ଏହାକୁ dedicated ପୃଷ୍ଠାରେ ରଖିବା ସଠିକ୍।',
          'ଏହି ପୃଷ୍ଠାର ମୂଳ ଉଦ୍ଦେଶ୍ୟ ହେଉଛି ପଠକଙ୍କ ଆଶାକୁ ଠିକ୍ କରିଦେବା: ଦିନର ଶେଷଭାଗରେ show ପାଇଁ ପହଞ୍ଚିବା ଅନୁଭବ ସାଧାରଣ daylight heritage visit ସମାନ ନୁହେଁ।',
        ],
      },
      {
        id: 'what-to-check',
        eyebrow: 'ଚେକଲିଷ୍ଟ · What to verify',
        title: 'ଯାତ୍ରା ପୂର୍ବରୁ ନିଶ୍ଚିତ କରିବା ଦରକାର',
        bullets: [
          'ଆପଣଙ୍କ ଋତୁ ପାଇଁ ବର୍ତ୍ତମାନର show time',
          'Adult ଓ student ticket rate ବର୍ତ୍ତମାନ କେତେ',
          'Language କିମ୍ବା narration availability',
          'Weekly closure କିମ୍ବା holiday exception ଅଛି କି ନାହିଁ',
          'Seating କିମ୍ବା entry control ପାଇଁ କେତେ ସିଗ୍ରେ ପହଞ୍ଚିବେ',
        ],
        note:
          'ଏହି ପୃଷ୍ଠାରେ verification date ସ୍ପଷ୍ଟ ଭାବେ ଦେଖାଯିବା ଉଚିତ, କାରଣ ଐତିହାସିକ contentଠାରୁ ଏହି ସୂଚନା ଶୀଘ୍ର ବଦଳିଯାଇପାରେ।',
      },
      {
        id: 'how-to-combine',
        eyebrow: 'ରୁଟ୍ ଯୋଜନା · Combine with visit',
        title: 'ସବୁଠାରୁ ଭଲ ବ୍ୟବହାର: late afternoon + evening show',
        paragraphs: [
          'Best conversion path ପାଇଁ ଏହି ପୃଷ୍ଠାକୁ /itineraries/late-afternoon-light-show/ ସହ ଆଉ ଯୋଡାଯାଇପାରେ; ଏବେ ପ୍ରଥମ ଚରଣରେ ଏହା timings ପୃଷ୍ଠା ଓ parking ପୃଷ୍ଠା ସହ ଅନ୍ତର୍ନିହିତ ଲିଙ୍କ୍ ରଖିଲେ ଚାଲିବ।',
          'ପଠକଙ୍କ ପାଇଁ ସରଳ ପରାମର୍ଶ ହେଉଛି: projection experience ମାତ୍ର ନୁହେଁ, hilltop daylight view ମଧ୍ୟ ଚାହୁଁଥିଲେ sunset ପୂର୍ବରୁ ପହଞ୍ଚନ୍ତୁ।',
        ],
        cards: [
          {
            title: 'Good fit',
            text: 'Travellers staying in Bhubaneswar who want one heritage stop plus an evening event.',
          },
          {
            title: 'Less ideal',
            text: 'Visitors with a tight return train schedule or unclear late-night transport back.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Light show ପାଇଁ ସାଧାରଣ stupa timing page ଦେଖିଲେ ହେବ କି?',
        a: 'ନା। ସନ୍ଧ୍ୟା showର timing ଓ ticketing ଅଲଗା ପୃଷ୍ଠାରେ ଯାଞ୍ଚ କରିବା ଭଲ।',
      },
      {
        q: 'ଏହା ପ୍ରତିଦିନ ହୁଏ କି?',
        a: 'Official listingର closure pattern ବଦଳିପାରେ; Monday closure note ଦେଖାଯାଇପାରେ। ଯିବାର ଦିନ ପୂର୍ବରୁ ସେହି page ଯାଞ୍ଚ କରନ୍ତୁ।',
      },
    ],
    sources: [lightShowSource, dhauliSource, tourismHomeSource],
    related: [
      {
        title: 'ସମୟ ଓ ପ୍ରବେଶ',
        href: '/visit/timings-and-entry/',
        description: 'ଦିନବେଳା visit କେଉଁ ସମୟରେ କରିବେ।',
      },
      {
        title: 'Parking and drop-off',
        href: '/visit/parking-and-dropoff/',
        description: 'ସନ୍ଧ୍ୟା event ପୂର୍ବରୁ arrival friction କମାନ୍ତୁ।',
      },
    ],
  },
  {
    slug: 'visit/how-long-to-spend',
    path: '/visit/how-long-to-spend/',
    category: 'ଭ୍ରମଣ',
    categoryEnglish: 'Visit',
    priority: 'P0',
    title: 'ଧଉଳିରେ କେତେ ସମୟ ଦିଅନ୍ତୁ | How Long to Spend at Dhauli',
    description:
      'Practical planning page for 1-hour, 2-hour, and 3-hour Dhauli visits, with advice on what to prioritise and what to skip if time is limited.',
    h1: 'କେତେ ସମୟ ଦିଅନ୍ତୁ',
    h1Alt: 'How long to spend at Dhauli',
    intro:
      'ଧଉଳିକୁ କେହି 45-minute stop ଭାବେ କରନ୍ତି, କେହି half-day learning stop ଭାବେ। ଠିକ୍ ପ୍ରଶ୍ନ “କେତେ ବଡ଼ ଜାଗା?” ନୁହେଁ; ବରଂ “ଆପଣ କଣ ଦେଖିବାକୁ ଆସୁଛନ୍ତି?”।',
    enIntro:
      'This page helps travellers allocate time based on intent: quick landmark stop, heritage understanding, or relaxed visit with viewpoints and pauses.',
    facts: [
      reviewedFact,
      { label: 'Quick stop', value: 'About 1 hour' },
      { label: 'Balanced visit', value: 'About 2 hours' },
      { label: 'Expanded visit', value: 'Up to 3 hours with slow pacing' },
      mapsFact,
    ],
    sections: [
      {
        id: 'one-hour',
        eyebrow: 'ଦ୍ରୁତ ରୁଟ୍ · Quick stop',
        title: '1 ଘଣ୍ଟା ଥିଲେ',
        paragraphs: [
          'ଏହା landmark-style visit। Arrival uncertainty କମ ଥାଇଲେ ମାତ୍ର କରନ୍ତୁ। ମୁଖ୍ୟ focus ରଖନ୍ତୁ hilltop peace pagoda କିମ୍ବା one paired heritage stop ଉପରେ।',
          'ଏହି scenarioରେ deep reading କିମ୍ବା multiple pauses ଭଲ ହୁଏ ନାହିଁ। Airport transfer କିମ୍ବା Puri-bound route stop ପାଇଁ ଯୋଗ୍ୟ।',
        ],
      },
      {
        id: 'two-hours',
        eyebrow: 'ସବୁଠାରୁ ଭଲ ବିକଳ୍ପ · Best balance',
        title: '2 ଘଣ୍ଟା ଥିଲେ ସର୍ବଶ୍ରେଷ୍ଠ ବ୍ୟବହାର',
        bullets: [
          'Ashokan rock edicts and elephant stop',
          'Move uphill with buffer for parking or drop-off',
          'Peace pagoda visit with time to read symbolism',
          'Short river-facing pause if conditions allow',
        ],
        paragraphs: [
          'ଏହାହିଁ ଆମର ପ୍ରାଥମିକ recommendation। ଧଉଳିର historical meaning ଓ visual experience ଦୁହେଁ ଏଇ ମାପରେ ସବୁଠାରୁ ସମତୁଳିତ ଭାବେ ମିଳେ।',
        ],
      },
      {
        id: 'three-hours',
        eyebrow: 'ଧୀର ଦର୍ଶନ · Slow visit',
        title: '3 ଘଣ୍ଟା କେବେ ଉପଯୁକ୍ତ',
        paragraphs: [
          'Senior travellers, family groups, photography pauses, କିମ୍ବା history-focused reading stop ଥିଲେ 3 ଘଣ୍ଟା ନେଇପାରନ୍ତି।',
          'ଯଦି ଆପଣଙ୍କର ଲକ୍ଷ୍ୟ only “cover the site” ତେବେ 3 ଘଣ୍ଟା ଆବଶ୍ୟକ ନୁହେଁ। କିନ୍ତୁ relaxed pace ଚାହୁଁଛନ୍ତି ହେଲେ ଏହି ସମୟ ବହୁତ ସହାୟକ।',
        ],
        cards: [
          {
            title: 'Families',
            text: 'Need breaks, shade, water, and slower transitions between stops.',
          },
          {
            title: 'History readers',
            text: 'Need time to connect the war context, inscriptions, and the modern memorial.',
          },
          {
            title: 'Photographers',
            text: 'Need flexible pacing for light and crowd conditions.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'ଧଉଳି ପାଇଁ 2 ଘଣ୍ଟା ପର୍ଯ୍ୟାପ୍ତ କି?',
        a: 'ହଁ, ଅଧିକାଂଶ independent visitors ପାଇଁ 2 ଘଣ୍ଟା ସବୁଠାରୁ ଭଲ balance ଦିଏ।',
      },
      {
        q: 'ଯଦି ମୋ ପାଖରେ କେବଳ 1 ଘଣ୍ଟା ଅଛି?',
        a: 'ତେବେ quick-stop mentality ନିଅନ୍ତୁ ଏବଂ ସବୁକିଛି cover କରିବାକୁ ଚେଷ୍ଟା କରିବେ ନାହିଁ।',
      },
    ],
    sources: [dhauliSource, { label: 'Google Maps - route planning', url: entity.mapsUrl }],
    related: [
      {
        title: '2 ଘଣ୍ଟା heritage walk',
        href: '/itineraries/2-hour-dhauli-heritage-walk/',
        description: 'ଏହି time budgetକୁ practical sequenceରେ ଦେଖନ୍ତୁ।',
      },
      {
        title: 'From Bhubaneswar',
        href: '/transport/from-bhubaneswar/',
        description: 'ସହରରୁ ଆସିଲେ total half-day block କେତେ ରଖିବେ।',
      },
    ],
  },
  {
    slug: 'visit/parking-and-dropoff',
    path: '/visit/parking-and-dropoff/',
    category: 'ଭ୍ରମଣ',
    categoryEnglish: 'Visit',
    priority: 'P0',
    title: 'ଧଉଳି parking ଓ drop-off ଗାଇଡ୍ | Dhauli Parking and Drop-off',
    description:
      'Arrival planning page for Dhauli Shanti Stupa: parking, drop-off logic, uphill movement, and how to avoid wasting limited visit time on approach confusion.',
    h1: 'Parking ଓ Drop-off',
    h1Alt: 'Dhauli parking and drop-off guide',
    intro:
      'ଧଉଳିରେ ସମୟ ବ୍ୟର୍ଥ ହୁଏ ଅଧିକାଂଶ ସମୟ “କେଉଁଠି ଉତରିବି?” ପ୍ରଶ୍ନରେ। ସେଥିପାଇଁ parking ଓ drop-off ପାଇଁ ଅଲଗା ପୃଷ୍ଠା ଆଗମନ ଅନୁଭବକୁ ସିଧା ପ୍ରଭାବିତ କରେ। ଯାତାୟାତ ପୃଷ୍ଠା କୁହେ ଆପଣ କେଉଁଠାରୁ ଆସୁଛନ୍ତି; ଏହି ପୃଷ୍ଠା କୁହେ ଶେଷ ଅଳ୍ପ ଦୂରତା କିପରି ସମ୍ଭାଳିବେ: କେଉଁଠି ରୁକିବେ, ଉପରକୁ ଯିବା ଅଂଶ କିପରି କରିବେ, ଓ ଶକ୍ତି କିପରି ବଞ୍ଚାଇବେ।',
    enIntro:
      'This page helps visitors reduce last-leg friction by choosing the simplest arrival pattern for their group, timing, and route plan.',
    facts: [
      reviewedFact,
      { label: 'Best for', value: 'Self-drive, taxi, family groups' },
      { label: 'Decision point', value: 'Foot of hill vs hilltop approach' },
      mapsFact,
    ],
    sections: [
      {
        id: 'why-this-page',
        eyebrow: 'ଶେଷ ଭାଗ ଯାତ୍ରା · Final approach',
        title: 'ଏହି ପୃଷ୍ଠା କାହିଁକି ଉଚ୍ଚ-ଉଦ୍ଦେଶ୍ୟର',
        paragraphs: [
          'ପଠକ ଉଦ୍ଦେଶ୍ୟର ଦୃଷ୍ଟିରୁ parking ଓ drop-off ପୃଷ୍ଠା ଅତ୍ୟନ୍ତ ସରାସରି ପ୍ରୟୋଜନର। ପଠକ ଆସିବାକୁ ଆଗରୁ ନିଷ୍ପତ୍ତି ନେଇସାରିଛନ୍ତି; ଏବେ ସେମାନଙ୍କୁ ଦରକାର ଏତିକି ଭରସା ଯେ ଆଗମନ ତାଙ୍କ ଦଳ ପାଇଁ ସହଜ ହେବ କି ନାହିଁ।',
          'ଏହା ପରିବାର, ଜ୍ୟେଷ୍ଠ ଯାତ୍ରୀ, ଚାଳକ, ଓ ଏକେ ଦିନରେ ଯାତ୍ରା ସାରିବାକୁ ଚାହୁଁଥିବା ପଠକଙ୍କ ପାଇଁ ବିଶେଷ ଉପକାରୀ।',
        ],
      },
      {
        id: 'arrival-logic',
        eyebrow: 'ପ୍ରାକ୍ତିକ ନିଷ୍ପତ୍ତି · Arrival logic',
        title: 'କିପରି ଭାବନ୍ତୁ: ସ୍ଥଳକୁ ନୁହେଁ, ଦଳକୁ ଧ୍ୟାନରେ ରଖନ୍ତୁ',
        cards: [
          {
            title: 'Taxi or auto',
            text: 'ଉତରିବା ପୂର୍ବରୁ exact drop-off point ଓ ଫେରିବା ଯୋଜନା ନିଶ୍ଚିତ କରନ୍ତୁ, ବିଶେଷକରି closing time କିମ୍ବା evening show ସମୟ ପାଖରେ।',
          },
          {
            title: 'Self-drive',
            text: 'ସରଳତା ଓ ସବୁଠାରୁ କମ୍ backtrackingକୁ ଅଗ୍ରଗଣ୍ୟ କରନ୍ତୁ; ପ୍ରତ୍ୟେକ stop ଗାଡ଼ି ପାଇଁ ସମାନ ସହଜ ହେବ ବୋଲି ଧରିନିଅନ୍ତୁ ନାହିଁ।',
          },
          {
            title: 'Family or seniors',
            text: 'ଅନାବଶ୍ୟକ ଢାଳ ଚାଲିବା କିମ୍ବା ପୁଣିପୁଣି ଗାଡ଼ି ବଦଳାଇବା କମାନ୍ତୁ। ଅନେକ ସମୟରେ କିଛି ମିନିଟ୍ ଡ୍ରାଇଭ୍‌ଠାରୁ ସହଜ drop-off ଅଧିକ ମହତ୍ତ୍ୱପୂର୍ଣ୍ଣ।',
          },
        ],
      },
      {
        id: 'what-to-confirm',
        eyebrow: 'ଯାଞ୍ଚ ତାଲିକା · Confirm before arrival',
        title: 'ପହଞ୍ଚିବା ପୂର୍ବରୁ କେଉଁ କଥା ସ୍ପଷ୍ଟ କରିବେ',
        bullets: [
          'ପ୍ରଥମେ କେଉଁ ଜିନିଷ ଦେଖିବେ: ଶିଳାଲେଖ କି ଶାନ୍ତି ସ୍ତୂପ',
          'ଆପଣଙ୍କ ଚାଳକ ଅପେକ୍ଷା କରିବେ କି ବାହାରିଯିବେ',
          'ଉତରିବା ପରେ ଆଉ କେତେ ଉପରକୁ ଚାଲିବା ରହିବ',
          'ସୂର୍ଯ୍ୟାସ୍ତ ପରେ ସେହି ଗାଡ଼ିରେ ଫେରିବେ କି ନାହିଁ',
        ],
        paragraphs: [
          'ଏହି ପୃଷ୍ଠାରେ ଯାଞ୍ଚ ନହୋଇଥିବା parking inventory ଗଢି ଲେଖିବାଠାରୁ ନିଷ୍ପତ୍ତି ନେବାର ଖାକା ଦେବା ଅଧିକ ଉପକାରୀ, ଯେପର୍ଯ୍ୟନ୍ତ field verification ହେଉନାହିଁ।',
        ],
      },
    ],
    faqs: [
      {
        q: 'ଧଉଳି ପାଇଁ self-drive ଭଲ କି taxi?',
        a: 'ଏହା ଦଳର ପ୍ରକୃତି ଉପରେ ନିର୍ଭର କରେ। ଦ୍ରୁତ independent visit ପାଇଁ taxi drop-off ସରଳ ହୋଇପାରେ; family logistics ପାଇଁ self-drive ଉପକାରୀ ହୋଇପାରେ।',
      },
      {
        q: 'ଏହି ପୃଷ୍ଠାରେ exact parking charge ଥିବା ଉଚିତ କି?',
        a: 'କେବଳ field-verified ହେଲେ ମାତ୍ର। ନହେଲେ planning guidance ଓ map-based arrival logic ଅଧିକ ସଠିକ୍।',
      },
    ],
    sources: [dhauliSource, { label: 'Google Maps - arrival planning', url: entity.mapsUrl }],
    related: [
      {
        title: 'From Bhubaneswar',
        href: '/transport/from-bhubaneswar/',
        description: 'ସହରରୁ approach logic ସହ ଯୋଡନ୍ତୁ।',
      },
      {
        title: 'How long to spend',
        href: '/visit/how-long-to-spend/',
        description: 'Arrival friction ଆପଣଙ୍କ visit durationକୁ କିପରି ପ୍ରଭାବିତ କରେ।',
      },
    ],
  },
  {
    slug: 'transport/from-bhubaneswar',
    path: '/transport/from-bhubaneswar/',
    category: 'ଯାତାୟାତ',
    categoryEnglish: 'Transport',
    priority: 'P0',
    title: 'ଭୁବନେଶ୍ୱରରୁ ଧଉଳି କିପରି ଯିବେ | From Bhubaneswar to Dhauli',
    description:
      'Practical route planning from central Bhubaneswar to Dhauli Shanti Stupa, including when this works as a short add-on and when it deserves a dedicated outing.',
    h1: 'ଭୁବନେଶ୍ୱରରୁ ଧଉଳି',
    h1Alt: 'From Bhubaneswar to Dhauli',
    intro:
      'ଏହା ସବୁଠାରୁ ସରଳ high-intent transport ପୃଷ୍ଠା। Bhubaneswar city stay କରୁଥିବା ଅଧିକାଂଶ ପଠକ ଏହି ପୃଷ୍ଠାରୁ ନିଷ୍ପତ୍ତି ନେବେ ଧଉଳିକୁ quick detour କରିବେ କି dedicated half-day outing।',
    enIntro:
      'The main job of this page is not exact live traffic prediction. It is to help travellers choose the right level of commitment before they leave the city.',
    facts: [
      reviewedFact,
      { label: 'Best use', value: 'Half-day or strong short add-on' },
      { label: 'Suitable modes', value: 'Taxi, app cab, self-drive, auto in some cases' },
      mapsFact,
    ],
    sections: [
      {
        id: 'who-this-is-for',
        eyebrow: 'ସହର ରୁଟ୍ · City departure',
        title: 'କାହା ପାଇଁ ଏହି ରୁଟ୍ ପୃଷ୍ଠା ଦରକାର',
        paragraphs: [
          'Bhubaneswarରେ ରାତି ରୁହୁଥିବା ଯାତ୍ରୀ, temple circuit କରୁଥିବା ପଠକ, ଏବଂ same-day planning କରୁଥିବା domestic travellerମାନେ ସବୁଠାରୁ ଅଧିକ ଏହି ପୃଷ୍ଠା ଖୋଜିପାରନ୍ତି।',
          'ଏହି ପୃଷ୍ଠାର ମୂଳ ପ୍ରତିଶ୍ରୁତି ହେଉଛି clarity: Dhauli ସହରର ସୂଚୀରେ ଫିଟ୍ ହୋଇପାରେ, କିନ୍ତୁ ତଥାପି ଯଥାଯଥ arrival ଓ time budgeting ଦରକାର।',
        ],
      },
      {
        id: 'best-mode',
        eyebrow: 'ମୋଡ୍ ଚୟନ · Choose your mode',
        title: 'ଯାତ୍ରା ମାଧ୍ୟମ କିପରି ଚୟନ କରିବେ',
        cards: [
          {
            title: 'App cab or taxi',
            text: 'Best for most visitors who want direct arrival without handling parking and city navigation.',
          },
          {
            title: 'Self-drive',
            text: 'Good if Dhauli is one stop in a longer city-and-surroundings circuit and your group wants flexibility.',
          },
          {
            title: 'Auto or mixed local transport',
            text: 'Possible for budget travellers, but last-leg clarity and return planning matter much more.',
          },
        ],
      },
      {
        id: 'time-block',
        eyebrow: 'ସମୟ ବ୍ଲକ୍ · Time budgeting',
        title: 'କେତେ ସମୟ ସହର scheduleରୁ ରଖିବେ',
        bullets: [
          'Quick city add-on: keep at least a clear 2-3 hour block including travel',
          'Balanced heritage stop: treat it as a half-day segment',
          'Late afternoon plus light show: reserve an evening return plan in advance',
        ],
        paragraphs: [
          'ଏହି guidance exact minutes promise କରୁନାହିଁ; ଏହା schedule realism ଦିଏ, ଯାହା search user ପାଇଁ ଅଧିକ ଉପକାରୀ।',
        ],
      },
    ],
    faqs: [
      {
        q: 'Bhubaneswarରୁ ଧଉଳି quick trip ହୋଇପାରେ କି?',
        a: 'ହଁ, କିନ୍ତୁ “quick” ବୋଲି ଭାବି arrival friction ଓ on-site timeକୁ ଅଣଦେଖା କରିଲେ visit rushed ହୋଇଯାଏ।',
      },
      {
        q: 'ସବୁଠାରୁ ସହଜ ମୋଡ୍ କଣ?',
        a: 'ଅଧିକାଂଶ independent travellers ପାଇଁ direct taxi କିମ୍ବା app cab ସରଳ ଅନୁଭବ ଦିଏ।',
      },
    ],
    sources: [dhauliSource, { label: 'Google Maps - Bhubaneswar to Dhauli', url: entity.mapsUrl }],
    related: [
      {
        title: 'Parking and drop-off',
        href: '/visit/parking-and-dropoff/',
        description: 'ସହରରୁ ପହଞ୍ଚିବା ପରେ ଶେଷ approach କିପରି।',
      },
      {
        title: 'How long to spend',
        href: '/visit/how-long-to-spend/',
        description: 'ସହର scheduleରେ କେତେ ବ୍ଲକ୍ ରଖିବେ।',
      },
    ],
  },
  {
    slug: 'transport/from-railway-station',
    path: '/transport/from-railway-station/',
    category: 'ଯାତାୟାତ',
    categoryEnglish: 'Transport',
    priority: 'P0',
    title: 'ଭୁବନେଶ୍ୱର ରେଳୱେ ଷ୍ଟେସନ୍‌ରୁ ଧଉଳି | From Bhubaneswar Railway Station to Dhauli',
    description:
      'Travel planning page for visitors starting from Bhubaneswar railway station, including when a station-to-Dhauli trip is realistic and what return assumptions to avoid.',
    h1: 'ରେଳୱେ ଷ୍ଟେସନ୍‌ରୁ ଧଉଳି',
    h1Alt: 'From Bhubaneswar railway station to Dhauli',
    intro:
      'Train-based visitorsର ଆବଶ୍ୟକତା ଅଲଗା: luggage, fixed departure times, and less tolerance for return uncertainty. ସେଥିପାଇଁ station departure pageର search intent ସ୍ୱତନ୍ତ୍ର।',
    enIntro:
      'This page helps users decide whether Dhauli fits before hotel check-in, after check-out, or only on a fully free day.',
    facts: [
      reviewedFact,
      { label: 'Best for', value: 'Early arrivals, flexible departures, light luggage' },
      { label: 'Watch out for', value: 'Return timing and baggage handling' },
      mapsFact,
    ],
    sections: [
      {
        id: 'when-it-works',
        eyebrow: 'ଯେତେବେଳେ ସମ୍ଭବ · When it works',
        title: 'କେଉଁ ପ୍ରକାର ରେଳ ଯାତ୍ରୀ ପାଇଁ ଏହା ଭଲ fit',
        paragraphs: [
          'ଯଦି ଆପଣ station ପହଞ୍ଚି hotel check-in ପୂର୍ବରୁ କିଛି ସମୟ ରଖିଛନ୍ତି, କିମ୍ବା departure dayରେ ଏକ ଖାଲି block ଅଛି, Dhauli କେବେ କେବେ ଭଲ station-side excursion ହୋଇପାରେ।',
          'କିନ୍ତୁ tight onward train, heavy luggage, କିମ୍ବା uncertain return transport ଥିଲେ ଏହାକୁ forced stop କରିବା ଉଚିତ ନୁହେଁ।',
        ],
      },
      {
        id: 'station-logic',
        eyebrow: 'ପ୍ରାକ୍ତିକ ବିଚାର · Station logic',
        title: 'ଷ୍ଟେସନ୍‌ରୁ ଯାତ୍ରା ଭାବନା',
        bullets: [
          'Secure luggage first or schedule the visit after check-in',
          'Use a direct mode if your next train matters',
          'Avoid building the plan around exact closing-edge arrival',
        ],
        paragraphs: [
          'Search userଙ୍କୁ exact fare list ଠାରୁ ଏହି decision framework ଅଧିକ ସାହାଯ୍ୟ କରେ।',
        ],
      },
      {
        id: 'best-scenarios',
        eyebrow: 'ଠିକ୍ ପରିସ୍ଥିତି · Best scenarios',
        title: 'ସବୁଠାରୁ ଭଲ station-to-Dhauli use cases',
        cards: [
          {
            title: 'Morning arrival',
            text: 'Good if you can refresh, store luggage, and keep a proper half-day block.',
          },
          {
            title: 'Midday gap',
            text: 'Works if you are already based nearby and do not need to rush back for a train.',
          },
          {
            title: 'Late evening return',
            text: 'Less ideal unless the entire transport and show plan is already fixed.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'ରେଳୱେ ଷ୍ଟେସନ୍‌ରୁ ସିଧା ଧଉଳି ଯିବା ଭଲ କି?',
        a: 'କେବଳ ତେବେ ଯେତେବେଳେ luggage ଓ return timing ସ୍ପଷ୍ଟ ଅଛି। ନହେଲେ hotel-based departure ବହୁତ ସରଳ ହୋଇପାରେ।',
      },
      {
        q: 'ଏହାକୁ same-day train itineraryରେ ରଖିବା ଠିକ୍ କି?',
        a: 'Buffer time ଥିଲେ ହଁ। Tight departure dayରେ ଏହାକୁ optional ରଖିବା ଭଲ।',
      },
    ],
    sources: [dhauliSource, { label: 'Google Maps - station area to Dhauli', url: entity.mapsUrl }],
    related: [
      {
        title: 'From Bhubaneswar city',
        href: '/transport/from-bhubaneswar/',
        description: 'Hotel-based departure scenario ପାଇଁ ସହର ପୃଷ୍ଠା ଦେଖନ୍ତୁ।',
      },
      {
        title: 'Timings and entry',
        href: '/visit/timings-and-entry/',
        description: 'Train schedule ସହ opening window ମେଳ କରନ୍ତୁ।',
      },
    ],
  },
  {
    slug: 'transport/from-bbi-airport',
    path: '/transport/from-bbi-airport/',
    category: 'ଯାତାୟାତ',
    categoryEnglish: 'Transport',
    priority: 'P0',
    title: 'BBI ବିମାନବନ୍ଦରରୁ ଧଉଳି | From BBI Airport to Dhauli',
    description:
      'Airport-side planning page for Dhauli: when it makes sense as an arrival-day stop, what to do with luggage, and how to avoid fragile schedules.',
    h1: 'BBI ବିମାନବନ୍ଦରରୁ ଧଉଳି',
    h1Alt: 'From BBI Airport to Dhauli',
    intro:
      'Airport travellers ପାଇଁ ଧଉଳି ଅନେକ ସମୟ “landing-day idea” ଭାବରେ ଉଠେ। କିନ୍ତୁ ଏହା ସବୁ flight schedule ପାଇଁ ଭଲ fit ନୁହେଁ।',
    enIntro:
      'This page is designed for travellers deciding whether Dhauli belongs before hotel check-in, after check-in, or on a later day altogether.',
    facts: [
      reviewedFact,
      { label: 'Best fit', value: 'Daylight arrival with buffer' },
      { label: 'Poor fit', value: 'Tight flight windows or heavy luggage' },
      mapsFact,
    ],
    sections: [
      {
        id: 'arrival-day-fit',
        eyebrow: 'Landing-day planning',
        title: 'କେବେ arrival-day stop କରିପାରିବେ',
        paragraphs: [
          'ଯଦି ଆପଣ ଦିନର ପ୍ରଥମ ଅର୍ଦ୍ଧରେ ପହଞ୍ଚନ୍ତି, hotel logistics ସରଳ, ଏବଂ ଆଉ ଗୋଟିଏ full activity ନାହିଁ, ତେବେ Dhauli ଏକ ଭଲ first-day cultural stop ହୋଇପାରେ।',
          'Late arrival, children, heat fatigue, କିମ୍ବା uncertain check-in ଥିଲେ ଏହାକୁ next-day visit କରିବା ଭଲ।',
        ],
      },
      {
        id: 'airport-practical',
        eyebrow: 'ପ୍ରାକ୍ତିକ ଭାବନା · Practical concerns',
        title: 'Airport-side visitରେ କେଉଁ practical କଥା ମନେ ରଖିବେ',
        bullets: [
          'Luggage handling comes before sightseeing',
          'Do not plan around the last open hour of the monument',
          'Keep return flexibility if your driver will not stay',
        ],
        paragraphs: [
          'Airport search usersକୁ exact cab fare list ଠାରୁ “should I do this today?” decision support ବେଶି ସାହାଯ୍ୟ କରେ।',
        ],
      },
      {
        id: 'best-combination',
        eyebrow: 'ଠିକ୍ ସଂଯୋଜନ · Best combination',
        title: 'କେଉଁ ପ୍ରକାର itineraryରେ ଭଲ ମେଳ ହୁଏ',
        cards: [
          {
            title: 'Arrival with free afternoon',
            text: 'Good for travellers who want one meaningful stop without committing to a dense city circuit.',
          },
          {
            title: 'Business trip with short free window',
            text: 'Possible only if transport is direct and expectations stay limited.',
          },
          {
            title: 'Family landing tired',
            text: 'Usually better moved to the next morning or next day.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'ବିମାନବନ୍ଦରରୁ ସିଧା ଧଉଳି ଯିବା practical କି?',
        a: 'Buffer time ଓ luggage plan ଥିଲେ practical ହୋଇପାରେ। ନହେଲେ hotel-based departure ଅଧିକ ସରଳ।',
      },
      {
        q: 'Arrival dayରେ light show ସହ combine କରିପାରିବି କି?',
        a: 'କେବଳ flight timing ବହୁତ ସ୍ଥିର ଓ return plan ସ୍ପଷ୍ଟ ଥିଲେ। ଅଧିକାଂଶ ପଠକ ପାଇଁ ଏହା second-day plan ଭଲ।',
      },
    ],
    sources: [dhauliSource, { label: 'Google Maps - airport side planning', url: entity.mapsUrl }],
    related: [
      {
        title: 'Timings and entry',
        href: '/visit/timings-and-entry/',
        description: 'Arrival day slot opening window ସହ ମେଳ କରନ୍ତୁ।',
      },
      {
        title: 'How long to spend',
        href: '/visit/how-long-to-spend/',
        description: 'Landing day visitକୁ realistic ଭାବେ short କିମ୍ବା balanced ରଖନ୍ତୁ।',
      },
    ],
  },
  {
    slug: 'nearby/hirapur-chaushathi-yogini',
    path: '/nearby/hirapur-chaushathi-yogini/',
    category: 'ନିକଟସ୍ଥ ସ୍ଥାନ',
    categoryEnglish: 'Nearby',
    priority: 'P0',
    title: 'ଧଉଳି ଓ Hirapur Chausathi Yogini | Dhauli and Hirapur Half-Day Pairing',
    description:
      'Nearby page for travellers pairing Dhauli with Hirapur Chausathi Yogini Temple, including why the combination works and how to set expectations for a half-day culture route.',
    h1: 'ଧଉଳି + Hirapur',
    h1Alt: 'Dhauli and Hirapur Chausathi Yogini',
    intro:
      'ଧଉଳି ସହ Hirapur Chausathi Yogini Templeର ଯୁଗଳ ପୃଷ୍ଠା P0 priority ପାଇଁ ଯୋଗ୍ୟ, କାରଣ ଏହା clear itinerary value ଦିଏ ଏବଂ Odisha cultural routeର ଅନୁଭବକୁ ଗଭୀର କରେ।',
    enIntro:
      'This is not a walkable “next door” attraction page. It is a deliberate cultural pairing for travellers with a half-day window.',
    facts: [
      reviewedFact,
      { label: 'Best format', value: 'Half-day cultural pairing' },
      { label: 'Why pair it', value: 'Distinct heritage character from Dhauli' },
      { label: 'Reference', value: 'Odisha Tourism route context', href: goldenTriangleSource.url },
    ],
    sections: [
      {
        id: 'why-this-pairing',
        eyebrow: 'ଯୁଗଳ ରୁଟ୍ · Why pair them',
        title: 'ଏହି ଦୁଇଟି ସ୍ଥାନ ଏକାସାଥି କାହିଁକି ଭଲ କାମ କରେ',
        paragraphs: [
          'Dhauli peace-memory landscape ଦିଏ; Hirapur Chausathi Yogini ଅନ୍ୟ ଧରଣର sacred-historical atmosphere ଦିଏ। ଦୁହେଁକୁ ଏକ ରୁଟ୍‌ରେ ରଖିଲେ half-dayରେ ସମୃଦ୍ଧ cultural contrast ମିଳେ।',
          'ଏହା search userଙ୍କୁ ଏକ ନିଷ୍ପତ୍ତି ଦିଏ: if you want more than a single monument, this is one of the strongest next stops.',
        ],
      },
      {
        id: 'how-to-frame',
        eyebrow: 'ଠିକ୍ ଫ୍ରେମିଙ୍ଗ · Proper framing',
        title: 'ଭୁଲ label ଏଡାନ୍ତୁ',
        bullets: [
          'Do not describe Hirapur as walkable from the peace pagoda',
          'Do not market it as a casual roadside add-on without time planning',
          'Present it as a separate cultural stop that pairs well in one outing',
        ],
        paragraphs: [
          'User trust ପାଇଁ ଏହି distinction ବହୁତ ଦରକାରୀ। “Nearby” categoryରେ ଥିଲେ ମଧ୍ୟ practical travel effort ଲୁଚାଇବା ଉଚିତ ନୁହେଁ।',
        ],
      },
      {
        id: 'who-should-do-it',
        eyebrow: 'କାହା ପାଇଁ · Best audience',
        title: 'କେଉଁ ଯାତ୍ରୀ ପାଇଁ ଏହି combination ସବୁଠାରୁ ଭଲ',
        cards: [
          {
            title: 'History-minded visitors',
            text: 'Good for travellers who want deeper cultural context instead of only a photo stop.',
          },
          {
            title: 'Repeat Bhubaneswar visitors',
            text: 'Useful when major city temples are already covered and you want a different route.',
          },
          {
            title: 'Short-trip tourists',
            text: 'Worth it only if you can reserve a clear half day rather than squeeze it in at the end.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Hirapur କି ଧଉଳି ପାଖରେ walking distanceରେ?',
        a: 'ନା। ଏହାକୁ nearby route pairing ଭାବେ ଦେଖାନ୍ତୁ, walk-up extension ଭାବେ ନୁହେଁ।',
      },
      {
        q: 'ଏହି ଦୁଇଟିକୁ କେତେ ସମୟରେ କରିପାରିବି?',
        a: 'ସର୍ବଶ୍ରେଷ୍ଠ ଭାବେ half-day block ରଖିଲେ। ରଶ୍ କରି କଲେ ଦୁହୋଟିର value କମିଯାଏ।',
      },
    ],
    sources: [goldenTriangleSource, tourismSiteMapSource, dhauliSource],
    related: [
      {
        title: 'ଧଉଳି + Hirapur half-day itinerary',
        href: '/itineraries/dhauli-and-hirapur-half-day/',
        description: 'ଏହି pairingକୁ actual route ଭାବେ ପଢନ୍ତୁ।',
      },
      {
        title: 'From Bhubaneswar',
        href: '/transport/from-bhubaneswar/',
        description: 'ସହରରୁ half-day outing setup.',
      },
    ],
  },
  {
    slug: 'food/restaurants-near-dhauli',
    path: '/food/restaurants-near-dhauli/',
    category: 'ଖାଦ୍ୟ',
    categoryEnglish: 'Food',
    priority: 'P0',
    title: 'ଧଉଳି ପାଖରେ ଖାଇବା ସ୍ଥାନ | Restaurants Near Dhauli Shanti Stupa',
    description:
      'Practical food planning page for Dhauli visitors: when to eat, what kind of stop to look for, and how to use verified map-linked options without pretending to endorse or officially inspect them.',
    h1: 'ଧଉଳି ପାଖରେ ଖାଇବା',
    h1Alt: 'Restaurants near Dhauli Shanti Stupa',
    intro:
      'ଖାଦ୍ୟ ପୃଷ୍ଠାରେ quality control ସବୁଠାରୁ ଦରକାରୀ। ଏହି site non-commercial ଥିବାରୁ ଆମର କାମ “best restaurant” ବୋଲି ପୁଷ୍ କରିବା ନୁହେଁ; ବରଂ ପଠକଙ୍କୁ route-fit meal planning ସାହାଯ୍ୟ ଦେବା।',
    enIntro:
      'This page is a practical meal-planning guide, not a sponsored recommendation list. It should help users decide where in the route to eat and what type of stop they need.',
    facts: [
      reviewedFact,
      { label: 'ବର୍ତ୍ତମାନ ଅଭିଗମ', value: 'ପ୍ରଥମେ ଗୋଟିଏ quality-controlled overview ପୃଷ୍ଠା' },
      { label: 'Best for', value: 'Lunch planning after Dhauli or simple refreshment stop' },
      mapsFact,
    ],
    sections: [
      {
        id: 'how-to-use',
        eyebrow: 'ଖାଦ୍ୟ ରଣନୀତି · Meal strategy',
        title: 'ଖାଦ୍ୟ ପୃଷ୍ଠାକୁ search utility ଭାବେ ରଖନ୍ତୁ',
        paragraphs: [
          'User ମୂଳତଃ ତିନି ପ୍ରଶ୍ନର ଉତ୍ତର ଚାହିଁବେ: କେବେ ଖାଇବି, କଣ ପ୍ରକାର ସ୍ଥାନ ଖୋଜିବି, ଏବଂ Dhauli ପରେ କେଉଁ ଦିଗକୁ ଯିବି।',
          'ଦୋକାନ ପ୍ରତି ସ୍ଥିର recommendation ଦେବା ପୂର୍ବରୁ map, category, operating status, and route logic ଯାଞ୍ଚ କରିବା ଦରକାର।',
        ],
      },
      {
        id: 'three-use-cases',
        eyebrow: 'ଭୋଜନ ପରିସ୍ଥିତି · ସାଧାରଣ ବ୍ୟବହାର',
        title: 'ଧଉଳି food planningର ତିନୋଟି ସାଧାରଣ ପରିସ୍ଥିତି',
        cards: [
          {
            title: 'Quick refreshment',
            text: 'For short visits where you only need tea, coffee, water, or a simple snack before heading back.',
          },
          {
            title: 'Simple budget meal',
            text: 'For travellers who want a practical lunch stop without detouring far from the route.',
          },
          {
            title: 'Post-visit city meal',
            text: 'For visitors who prefer to eat properly after returning toward Bhubaneswar.',
          },
        ],
      },
      {
        id: 'editorial-standard',
        eyebrow: 'ଗୁଣ ନିୟନ୍ତ୍ରଣ · Editorial standard',
        title: 'ଏହି pageରେ ଯାହା ଅବଶ୍ୟ ଥିବା ଉଚିତ',
        bullets: [
          'Map-linked place names and route context',
          'Suitable meal type: breakfast, lunch, or short refreshment',
          'Vegetarian suitability if verifiable',
          'Last-checked note for operating status',
          'Neutral language, no “officially recommended” tone',
        ],
        paragraphs: [
          'ପ୍ରଥମ ଚରଣରେ comprehensive overview ପୃଷ୍ଠା ରଖିବା ଭଲ। ପ୍ରୟାପ୍ତ verified listings ମିଳିଲେ ପରେ ମାତ୍ର sub-pages ଅଲଗା କରନ୍ତୁ।',
        ],
      },
    ],
    faqs: [
      {
        q: 'ଧଉଳି ପାଖରେ ପ୍ରଥମେ ଗୋଟିଏ ପୃଷ୍ଠା ହିଁ କାହିଁକି?',
        a: 'କାରଣ verified food data ସୀମିତ ଥିଲେ multiple thin pages କରିବାଠାରୁ ଗୋଟିଏ ଭଲ overview ଅଧିକ ଉପକାରୀ।',
      },
      {
        q: 'ଏହି site କି ନିର୍ଦ୍ଦିଷ୍ଟ ଦୋକାନ recommend କରୁଛି?',
        a: 'ନା। ଏହା ଏକ independent planning guide; place types, route fit, and verification status ଉପରେ ଧ୍ୟାନ ଦିଏ।',
      },
    ],
    sources: [tourismHomeSource, { label: 'Google Maps - Dhauli area', url: entity.mapsUrl }],
    related: [
      {
        title: 'From Bhubaneswar',
        href: '/transport/from-bhubaneswar/',
        description: 'Meal stopକୁ city return direction ସହ ଯୋଡନ୍ତୁ।',
      },
      {
        title: 'Dhauli + Hirapur half day',
        href: '/itineraries/dhauli-and-hirapur-half-day/',
        description: 'Longer outingରେ lunch slot କେଉଁଠି ରଖିବେ।',
      },
    ],
  },
  {
    slug: 'itineraries/2-hour-dhauli-heritage-walk',
    path: '/itineraries/2-hour-dhauli-heritage-walk/',
    category: 'ରୁଟ୍',
    categoryEnglish: 'Itineraries',
    priority: 'P0',
    title: '2 ଘଣ୍ଟା ଧଉଳି heritage walk | 2 Hour Dhauli Heritage Walk',
    description:
      'A practical two-hour sequence for Dhauli: rock edicts, movement buffer, peace pagoda, and historical reflection points without rushing the site into a photo-only stop.',
    h1: '2 ଘଣ୍ଟା heritage walk',
    h1Alt: '2 hour Dhauli heritage walk',
    intro:
      'ଏହା first-phase expansionର ସବୁଠାରୁ ସ୍ପଷ୍ଟ itinerary ପୃଷ୍ଠା। “I have two hours, what exactly should I do?” ପ୍ରଶ୍ନର ସିଧା ଉତ୍ତର ଦେଏ।',
    enIntro:
      'This itinerary turns the site from a generic stop into a coherent sequence: ancient evidence first, memorial interpretation second, and scenic reflection last.',
    facts: [
      reviewedFact,
      { label: 'Ideal duration', value: 'About 2 hours' },
      { label: 'ଯୋଗ୍ୟ ପଠକ', value: 'First-time visitors and history-minded travellers' },
      mapsFact,
    ],
    sections: [
      {
        id: 'sequence',
        eyebrow: 'ରୁଟ୍ ଅନୁକ୍ରମ · Route sequence',
        title: 'ପ୍ରସ୍ତାବିତ ଅନୁକ୍ରମ',
        bullets: [
          'Ashokan rock edicts and elephant zone: about 30 minutes',
          'Transfer and uphill movement buffer: about 20-30 minutes',
          'Peace pagoda visit: about 40 minutes',
          'River-facing reflection stop: about 20 minutes if conditions allow',
        ],
        paragraphs: [
          'ଏହି ସମୟ ମାପ field-tested minute promise ନୁହେଁ; planning template ଭାବେ ଦିଆଯାଇଛି। Group pace, traffic, and weather ଅନୁଯାୟୀ ବଦଳିପାରେ।',
        ],
      },
      {
        id: 'why-this-order',
        eyebrow: 'ଏହି କ୍ରମ କାହିଁକି · Why this order',
        title: 'ପ୍ରଥମେ ପ୍ରାଚୀନ ସାକ୍ଷ୍ୟ, ପରେ ଆଧୁନିକ ପ୍ରତୀକ',
        paragraphs: [
          'ଯଦି ଆପଣ ପ୍ରଥମେ white pagodaକୁ ଦେଖନ୍ତି, siteଟି କେବଳ photo stop ଭାବେ ଲାଗିପାରେ। ଶିଳାଲେଖରୁ ଆରମ୍ଭ କଲେ Dhauliର depth ତୁରନ୍ତ ଖୋଲିଯାଏ।',
          'ଏହି କ୍ରମ education-friendly ଓ family-friendly ଦୁହେଁ, କାରଣ story progression ଧୀରେ ଧୀରେ ବନେ।',
        ],
      },
      {
        id: 'who-should-adjust',
        eyebrow: 'ଏଡଜାଷ୍ଟ କରନ୍ତୁ · When to adjust',
        title: 'କେବେ ଏହି walkକୁ ସଂକ୍ଷିପ୍ତ କିମ୍ବା ଧୀର କରିବେ',
        cards: [
          {
            title: 'Senior travellers',
            text: 'Keep more transfer buffer and fewer standing interpretation stops.',
          },
          {
            title: 'Families with children',
            text: 'Shorten reading time, keep the sequence, and add water or rest pauses.',
          },
          {
            title: 'Tight schedules',
            text: 'Do not pretend to “cover everything”; reduce the scope instead.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: '2 ଘଣ୍ଟା walkରେ light show ଧରିହେବ କି?',
        a: 'ସାଧାରଣତଃ ନା। Evening showକୁ ଏହି daytime heritage walkଠାରୁ ଅଲଗା planning କରନ୍ତୁ।',
      },
      {
        q: 'ଏହା walking-only route କି?',
        a: 'ନା। ଏହା practical visit sequence; site movementରେ transfer buffer ମଧ୍ୟ ଧରାଯାଇଛି।',
      },
    ],
    sources: [dhauliSource, lightShowSource, { label: 'Google Maps - Dhauli route anchor', url: entity.mapsUrl }],
    related: [
      {
        title: 'How long to spend',
        href: '/visit/how-long-to-spend/',
        description: '1, 2, କିମ୍ବା 3 ଘଣ୍ଟାରେ କେମିତି ଚୟନ କରିବେ।',
      },
      {
        title: 'Ashokan rock edicts',
        href: '/heritage/ashokan-rock-edicts/',
        description: 'ପ୍ରଥମ stopର historical context.',
      },
    ],
  },
  {
    slug: 'itineraries/dhauli-and-hirapur-half-day',
    path: '/itineraries/dhauli-and-hirapur-half-day/',
    category: 'ରୁଟ୍',
    categoryEnglish: 'Itineraries',
    priority: 'P0',
    title: 'ଧଉଳି ଓ Hirapur half-day itinerary | Dhauli and Hirapur Half Day',
    description:
      'Half-day cultural itinerary linking Dhauli with Hirapur Chausathi Yogini, designed for travellers who want more than one landmark without pretending the route is frictionless.',
    h1: 'ଧଉଳି + Hirapur half day',
    h1Alt: 'Dhauli and Hirapur half day itinerary',
    intro:
      'ଏହି itinerary ପୃଷ୍ଠା nearby pairing ପୃଷ୍ଠାର ପ୍ରାକ୍ତିକ ବିସ୍ତାର। “ଏକାସାଥି କରିପାରିବି କି?” ପ୍ରଶ୍ନର ଉତ୍ତର ଏଠାରେ route logic ଭାବେ ମିଳେ।',
    enIntro:
      'This is a deliberate half-day culture route, not a casual add-on after an already packed schedule.',
    facts: [
      reviewedFact,
      { label: 'Duration', value: 'Half day' },
      { label: 'Best for', value: 'Cultural travellers with a clear free block' },
      { label: 'Key rule', value: 'Do not frame Hirapur as walkable from Dhauli' },
    ],
    sections: [
      {
        id: 'route-logic',
        eyebrow: 'ରୁଟ୍ ତର୍କ · Route logic',
        title: 'ଏହି half-day route କେମିତି ଭଲ କାମ କରେ',
        paragraphs: [
          'Dhauliରେ ଆରମ୍ଭ କଲେ ପଠକ ପ୍ରଥମେ peace-memory narrative ପାଆନ୍ତି; Hirapurରେ ପହଞ୍ଚିଲେ sacred architectural characterର ଅନ୍ୟ ପାଠ ମିଳେ।',
          'ଦୁହେଁ ମିଶି Odisha cultural outingକୁ ଏକ ସ୍ୱର ଦିଏ, ଯାହା ସାଧାରଣ city sightseeingଠାରୁ ଅଧିକ ସ୍ମରଣୀୟ।',
        ],
      },
      {
        id: 'timing-shape',
        eyebrow: 'ସମୟ ବିନ୍ୟାସ · Timing shape',
        title: 'Half-day routeର ସମୟ ଗଢନ କିପରି ଭାବିବେ',
        bullets: [
          'Start with Dhauli in a calmer daylight window',
          'Allow transfer buffer instead of compressing the route',
          'Keep Hirapur as a second focused stop, not an exhausted final check box',
          'Insert a meal or refreshment stop only if the outing really has room for it',
        ],
        paragraphs: [
          'ଏହି ପୃଷ୍ଠା ପଠକଙ୍କୁ minute-by-minute tracking ନୁହେଁ, but realistic half-day pacing ଦେବା ଉଚିତ।',
        ],
      },
      {
        id: 'who-should-skip',
        eyebrow: 'କେବେ କରିବେ ନାହିଁ · When to skip',
        title: 'କେଉଁ ପରିସ୍ଥିତିରେ ଏହି route ରଖିବେ ନାହିଁ',
        cards: [
          {
            title: 'Very short city visit',
            text: 'If you only have a small window, Dhauli alone is usually the better choice.',
          },
          {
            title: 'Late start',
            text: 'A delayed departure makes the second site feel rushed and less rewarding.',
          },
          {
            title: 'Low-energy groups',
            text: 'Seniors or children may enjoy one well-paced site more than two compressed stops.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'ଧଉଳି ଓ Hirapur ଏକଦିନରେ କରିପାରିବି କି?',
        a: 'ହଁ, କିନ୍ତୁ best result ପାଇଁ ଏହାକୁ half-day block ଭାବେ ନିଅନ୍ତୁ, rushed add-on ଭାବେ ନୁହେଁ।',
      },
      {
        q: 'ଏହା family-friendly କି?',
        a: 'ସମ୍ଭବ, କିନ୍ତୁ group energy ଓ transfer tolerance ଉପରେ ନିର୍ଭର କରେ। ପରିବାର ପାଇଁ one-site relaxed plan କେବେ କେବେ ଭଲ।',
      },
    ],
    sources: [goldenTriangleSource, tourismSiteMapSource, dhauliSource],
    related: [
      {
        title: 'Nearby: Dhauli and Hirapur',
        href: '/nearby/hirapur-chaushathi-yogini/',
        description: 'ଏହି pairingର cultural logic ପୂର୍ବରୁ ପଢନ୍ତୁ।',
      },
      {
        title: 'Restaurants near Dhauli',
        href: '/food/restaurants-near-dhauli/',
        description: 'Half-day outingରେ meal stop କେଉଁଠି ରଖିବେ।',
      },
    ],
  },
  {
    slug: 'history/ashoka-after-kalinga',
    path: '/history/ashoka-after-kalinga/',
    category: 'ଇତିହାସ',
    categoryEnglish: 'History',
    priority: 'P1',
    title: 'କଳିଙ୍ଗ ପରେ ଅଶୋକ | Ashoka After Kalinga at Dhauli',
    description:
      'Historical interpretation page about Ashoka after Kalinga, written for Dhauli visitors who want to understand remorse, dhamma, and why the site is framed through non-violence and memory.',
    h1: 'କଳିଙ୍ଗ ପରେ ଅଶୋକ',
    h1Alt: 'Ashoka after Kalinga',
    intro:
      'ଧଉଳିର narrativeରେ ଅଶୋକଙ୍କ ପରିବର୍ତ୍ତନ କେନ୍ଦ୍ରୀୟ ଭୂମିକା ନିଏ। ଏହି ପୃଷ୍ଠାର ଲକ୍ଷ୍ୟ heroic myth ବଢାଇବା ନୁହେଁ; ବରଂ remorse, dhamma, ଓ later memory କିପରି Dhauli interpretationକୁ ଗଢେ ତାହା ବୁଝାଇବା।',
    enIntro:
      'This page works best as a bridge between the Kalinga War page and the rock-edicts page.',
    facts: [
      reviewedFact,
      { label: 'Best for', value: 'History-first visitors' },
      { label: 'Use with', value: 'Kalinga War + rock edicts' },
      mapsFact,
    ],
    sections: [
      {
        id: 'why-ashoka-matters',
        eyebrow: 'ବ୍ୟାଖ୍ୟାର କେନ୍ଦ୍ର · Why it matters',
        title: 'ଧଉଳିରେ ଅଶୋକୀୟ ପରିବର୍ତ୍ତନ କାହିଁକି ମୁଖ୍ୟ',
        paragraphs: [
          'Dhauli visitor narrativeରେ ଯୁଦ୍ଧ ଠାରୁ ଅଧିକ ସ୍ମରଣୀୟ ଯାହା, ସେହିଟା ହେଉଛି ଯୁଦ୍ଧ ପରେ moral turnର ବ୍ୟାଖ୍ୟା। ଏହା siteକୁ କେବଳ battlefield memory ନୁହେଁ, ethical reflection site ଭାବେ ମଧ୍ୟ ସ୍ଥାପନ କରେ।',
          'ସେଥିପାଇଁ “Ashoka after Kalinga” ପୃଷ୍ଠାଟି ସନ୍ଧାନ ଉଦ୍ଦେଶ୍ୟରେ ଅଲଗା ମୂଲ୍ୟ ରଖେ: ଏହା ଶୁଦ୍ଧ ଇତିହାସ, ସାଧାରଣ itinerary, ଓ peace symbolismକୁ ଏକ ଧାଗାରେ ଯୋଡେ।',
        ],
      },
      {
        id: 'how-to-write-carefully',
        eyebrow: 'ସଠିକ୍ ଲେଖନ · Editorial care',
        title: 'ପରିବର୍ତ୍ତନକୁ କିପରି ସାବଧାନ ଭାବେ ଲେଖିବେ',
        bullets: [
          'Write in terms of interpretation, moral shift, and dhamma, not miracle story.',
          'Keep ancient edicts separate from the later peace pagoda memorial.',
          'Do not turn later cultural memory into a precise eyewitness narrative.',
        ],
        paragraphs: [
          'User trust ପାଇଁ ଏହି nuance ବହୁତ ଜରୁରୀ। Search ପୃଷ୍ଠାର ମୂଲ୍ୟ ତେବେ ବଢେ ଯେତେବେଳେ ଏହା exaggerated certainty କମାଏ।',
        ],
      },
      {
        id: 'best-reading-order',
        eyebrow: 'ପଢିବାର କ୍ରମ · Best reading order',
        title: 'କେଉଁ ପୃଷ୍ଠା ପରେ ଏହା ପଢିବା ଭଲ',
        cards: [
          {
            title: 'Before the visit',
            text: 'Read after the Kalinga War page to understand why Dhauli is narrated through remorse and non-violence.',
          },
          {
            title: 'On site',
            text: 'Pair with the rock-edicts page to connect moral interpretation with material remains.',
          },
          {
            title: 'After the hilltop stop',
            text: 'Continue to the peace-pagoda history page to see how a much later structure reframed that memory.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'ଏହି ପୃଷ୍ଠା କି ଅଶୋକଙ୍କ ଜୀବନୀ ପୂରା କହେ?',
        a: 'ନା। ଏହା Dhuali visit context ପାଇଁ ଅଶୋକଙ୍କ post-Kalinga interpretationକୁ କେନ୍ଦ୍ର କରେ।',
      },
      {
        q: 'ଏହି ପୃଷ୍ଠା କୁଣ୍ଡେ ପୃଷ୍ଠା ସହ ସବୁଠାରୁ ଭଲ କାମ କରେ?',
        a: 'Kalinga War, Ashokan Rock Edicts, ଏବଂ Peace Pagoda history pages ସହ।',
      },
    ],
    sources: [dhauliSource, tourismHomeSource, lightShowSource],
    related: [
      {
        title: 'କଳିଙ୍ଗ ଯୁଦ୍ଧ ଓ ଧଉଳି',
        href: '/history/kalinga-war/',
        description: 'ପରିବର୍ତ୍ତନର ଐତିହାସିକ ପୃଷ୍ଠଭୂମି ପଢନ୍ତୁ।',
      },
      {
        title: 'Peace pagoda history',
        href: '/history/shanti-stupa-1973/',
        description: 'ପରବର୍ତ୍ତୀ ସ୍ମାରକ କିପରି ancient memoryକୁ ପୁନଃଫ୍ରେମ୍ କରେ।',
      },
    ],
  },
  {
    slug: 'heritage/rock-cut-elephant',
    path: '/heritage/rock-cut-elephant/',
    category: 'ଐତିହ୍ୟ',
    categoryEnglish: 'Heritage',
    priority: 'P1',
    title: 'ଧଉଳିର ଶିଳାକଟା ହାତୀ | Dhauli Rock Cut Elephant',
    description:
      'Focused heritage page on the rock-cut elephant at Dhauli, explaining how to read it as part of the inscription area rather than as a separate decorative object.',
    h1: 'ଶିଳାକଟା ହାତୀ',
    h1Alt: 'Dhauli rock-cut elephant',
    intro:
      'ଧଉଳିର rock-cut elephant ଛୋଟ ଲାଗିପାରେ, କିନ୍ତୁ on-site interpretationରେ ଏହା ବହୁତ ସ୍ମରଣୀୟ element। ଏହାକୁ inscription zoneରୁ ଅଲଗା decorative feature ଭାବରେ ଦେଖିଲେ siteର ଅର୍ଥ କମିଯାଏ।',
    enIntro:
      'This is a deeper heritage page for visitors who want more than a generic mention of “the elephant carving”.',
    facts: [
      reviewedFact,
      { label: 'Type', value: 'Ancient carved feature' },
      { label: 'Best pairing', value: 'Ashokan rock edicts page' },
      mapsFact,
    ],
    sections: [
      {
        id: 'why-it-deserves-page',
        eyebrow: 'ଅଲଗା ପୃଷ୍ଠା କାହିଁକି · Why it deserves a page',
        title: 'ଶିଳାକଟା ହାତୀକୁ ଅଲଗା topic ଭାବେ କାହିଁକି ରଖିବେ',
        paragraphs: [
          'ସନ୍ଧାନ ଉଦ୍ଦେଶ୍ୟରେ elephant carving, sculpture detail, ଓ Dhauli heritage photography ଭଳି queryଗୁଡିକ rock-edicts ପୃଷ୍ଠାଠାରୁ କିଛି ଅଲଗା। ତେଣୁ dedicated ପୃଷ୍ଠା ରଖିଲେ topical clarity ବଢେ।',
          'Visitorଙ୍କ ପାଇଁ ମଧ୍ୟ ଏହା useful, କାରଣ on-site short stopରେ ଲୋକମାନେ ଏହାକୁ ଦେଖିବେ କିନ୍ତୁ ସେଥିର ଅର୍ଥ ବୁଝିପାରିବେ ନାହିଁ।',
        ],
      },
      {
        id: 'how-to-read',
        eyebrow: 'ଦେଖିବାର ଭାବ · How to read it',
        title: 'କିପରି ବୁଝି ଦେଖିବେ',
        bullets: [
          'Treat the elephant as part of the same heritage stop as the inscriptions.',
          'Look at scale, position, and relation to the rock surface.',
          'Avoid writing as if it were a separate later ornamental addition unless verified.',
        ],
        paragraphs: [
          'ଏହି ପୃଷ୍ଠାର primary job ହେଉଛି visual reading ସିଖାଇବା, not inventing symbolism beyond what you can responsibly state.',
        ],
      },
      {
        id: 'where-it-fits',
        eyebrow: 'ରୁଟ୍‌ରେ ଭୂମିକା · Visit role',
        title: '2 ଘଣ୍ଟା visitରେ ଏହାର ଭୂମିକା',
        cards: [
          {
            title: 'Quick stop',
            text: 'One of the easiest details to miss if the visit becomes photo-only.',
          },
          {
            title: 'History stop',
            text: 'Useful when paired with the edicts to turn the lower-area stop into a meaningful heritage segment.',
          },
          {
            title: 'Photography stop',
            text: 'Works best as detail photography, not as the sole visual memory of Dhauli.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'ଏହି elephant carving କି ଶାନ୍ତି ସ୍ତୂପର ଅଂଶ?',
        a: 'ନା। ଏହା ancient heritage zoneର ଅଂଶ ଭାବେ ବୁଝିବା ଭଲ, modern pagoda ସହ ମିଶାଇ ନୁହେଁ।',
      },
      {
        q: 'ଏହି ପୃଷ୍ଠା କୁଣ୍ଡେ ପୃଷ୍ଠା ସହ ସବୁଠାରୁ ଭଲ ଲିଙ୍କ୍ ହୁଏ?',
        a: 'Ashokan Rock Edicts page ଓ 2-hour heritage walk ସହ।',
      },
    ],
    sources: [dhauliSource, tourismSiteMapSource, { label: 'Google Maps - Dhauli heritage pin', url: entity.mapsUrl }],
    related: [
      {
        title: 'Ashokan rock edicts',
        href: '/heritage/ashokan-rock-edicts/',
        description: 'Elephant carvingକୁ main inscription contextରେ ଦେଖନ୍ତୁ।',
      },
      {
        title: '2 hour heritage walk',
        href: '/itineraries/2-hour-dhauli-heritage-walk/',
        description: 'ଏହି detail କେଉଁ ଅନୁକ୍ରମରେ ଆସେ ଦେଖନ୍ତୁ।',
      },
    ],
  },
  {
    slug: 'history/shanti-stupa-1973',
    path: '/history/shanti-stupa-1973/',
    category: 'ଇତିହାସ',
    categoryEnglish: 'History',
    priority: 'P1',
    title: '1973 ଶାନ୍ତି ସ୍ତୂପର ଇତିହାସ | Dhauli Shanti Stupa 1973 History',
    description:
      'History page on the modern peace pagoda at Dhauli, explaining why its twentieth-century construction should never be confused with the much older Ashokan heritage remains.',
    h1: '1973 ଶାନ୍ତି ସ୍ତୂପ',
    h1Alt: 'Dhauli peace pagoda history',
    intro:
      'ଧଉଳିର ଆଜିର white peace pagoda ଏକ modern memorial structure। ଏହାକୁ ancient edicts ସହ construction eraରେ ମିଶାଇ ଦେଲେ ସବୁଠାରୁ ମୂଳ historical confusion ଘଟେ।',
    enIntro:
      'This page exists to separate the twentieth-century memorial story from the ancient heritage story.',
    facts: [
      reviewedFact,
      { label: 'Type', value: 'Modern peace memorial' },
      { label: 'Core value', value: 'Clarifies chronology' },
      mapsFact,
    ],
    sections: [
      {
        id: 'modern-not-ancient',
        eyebrow: 'କ୍ରୋନୋଲଜି · Chronology',
        title: 'ସବୁଠାରୁ ଆବଶ୍ୟକ କଥା: ଏହା ପ୍ରାଚୀନ ନୁହେଁ',
        paragraphs: [
          'SEO ଓ editorial accuracy ପାଇଁ ଏହି ପୃଷ୍ଠା ବହୁତ ମୂଲ୍ୟବାନ। ଅନେକ search user “Dhauli history” ଖୋଜି modern pagoda ଓ Ashokan remainsକୁ ଏକାକାର କରିଦିଅନ୍ତି।',
          'ଏହି ପୃଷ୍ଠା ସେହି ଭୁଲ ସରାଏ: peace pagoda ଏକ modern structure, ଯାହା ଅଧିକ ପୁରୁଣା memory landscape ଉପରେ ପରେ ଯୋଡାଯାଇଛି।',
        ],
      },
      {
        id: 'why-it-was-built',
        eyebrow: 'ସ୍ମୃତି ନିର୍ମାଣ · Memorial purpose',
        title: 'ଶାନ୍ତିର ପ୍ରତୀକ ଭାବରେ କିପରି ପଢିବେ',
        bullets: [
          'Treat the pagoda as a later peace-oriented memorial layer.',
          'Connect it to the moral reading of Kalinga and Ashoka, not to ancient construction chronology.',
          'Use it to explain why visitors experience Dhauli today through peace symbolism.',
        ],
        paragraphs: [
          'ଏହି framingରେ pagoda ପୃଷ୍ଠା historical honesty ଓ ପଠକ-ଉପଯୋଗିତା ଉଭୟ ରଖିପାରେ।',
        ],
      },
      {
        id: 'best-use',
        eyebrow: 'କେବେ ପଢିବେ · Best use',
        title: 'ଏହି ପୃଷ୍ଠା କେଉଁ ପଠକ ଦଳ ପାଇଁ ଖାସ ଉପଯୁକ୍ତ',
        cards: [
          {
            title: 'First-time visitors',
            text: 'Helps them understand what is modern before they arrive.',
          },
          {
            title: 'History-oriented readers',
            text: 'Useful as a chronology correction after reading about the war or edicts.',
          },
          {
            title: 'Families and students',
            text: 'Provides a cleaner explanation of how old history and modern commemoration coexist.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'ଶାନ୍ତି ସ୍ତୂପ କି ଅଶୋକଙ୍କ ସମୟର?',
        a: 'ନା। ଏହା modern memorial structure; Ashokan remains are a separate ancient layer of the site.',
      },
      {
        q: 'ଏହି ପୃଷ୍ଠା କାହିଁକି ଜରୁରୀ?',
        a: 'କାରଣ Dhauliର ସବୁଠାରୁ common factual confusion ହେଉଛି modern pagoda ଓ ancient heritageକୁ ଏକ କାଳର ବିଷୟ ଭାବରେ ଦେଖିବା।',
      },
    ],
    sources: [dhauliSource, tourismHomeSource, { label: 'Odisha Tourism - 2019 historical context', url: 'https://apps.odishatourism.gov.in/blog-detail/mens-hockey-team-enjoys-visit-to-dhauli-shanti-stupa' }],
    related: [
      {
        title: 'Ashoka after Kalinga',
        href: '/history/ashoka-after-kalinga/',
        description: 'ପରେ କିପରି peace reading ଗଢିଲା ତାହା ପଢନ୍ତୁ।',
      },
      {
        title: 'Peace pagoda symbols',
        href: '/architecture/peace-pagoda-symbols/',
        description: 'Modern structureର visual meaningକୁ ଅଧିକ ଗଭୀରରେ ଦେଖନ୍ତୁ।',
      },
    ],
  },
  {
    slug: 'architecture/peace-pagoda-symbols',
    path: '/architecture/peace-pagoda-symbols/',
    category: 'ସ୍ଥାପତ୍ୟ',
    categoryEnglish: 'Architecture',
    priority: 'P1',
    title: 'ଶାନ୍ତି ସ୍ତୂପର ପ୍ରତୀକ ଓ ସ୍ଥାପତ୍ୟ | Peace Pagoda Symbols at Dhauli',
    description:
      'Architecture-focused page for the Dhauli peace pagoda, explaining how visitors can read the monument as a symbolic structure rather than just a white hilltop landmark.',
    h1: 'ଶାନ୍ତି ସ୍ତୂପର ପ୍ରତୀକ',
    h1Alt: 'Peace pagoda symbols and architecture',
    intro:
      'ଧଉଳିର hilltop pagodaକୁ ଅନେକ ଲୋକ କେବଳ white dome ଭାବେ ଫଟୋ ନେଇ ଯାନ୍ତି। କିନ୍ତୁ ଏହାର ମୂଲ୍ୟ ବଢେ ଯେତେବେଳେ ପଠକ ଏହାକୁ symbolic memorial architecture ଭାବେ ପଢନ୍ତି।',
    enIntro:
      'This page adds depth for visual travellers, students, and anyone who wants more than a skyline photo.',
    facts: [
      reviewedFact,
      { label: 'Type', value: 'Symbolic memorial architecture' },
      { label: 'Best for', value: 'Visual visitors and students' },
      mapsFact,
    ],
    sections: [
      {
        id: 'how-to-look',
        eyebrow: 'ଦେଖିବାର ଚାବି · How to look',
        title: 'ପ୍ରତୀକ ଭାବେ ପଢିବାର ସରଳ ଉପାୟ',
        paragraphs: [
          'ଏହି ପୃଷ୍ଠାର କାମ scholarly over-explaining କରିବା ନୁହେଁ। ଏହା ପଠକଙ୍କୁ ସରଳ reading frame ଦିଏ: form, elevation, whiteness, figurative elements, and the peace message of the site today.',
          'ଏହା ଏକ visual-interpretation ପୃଷ୍ଠା, ଯାହା architecture, history, ଓ itinerary sectionsକୁ ଯୋଡେ।',
        ],
      },
      {
        id: 'what-to-not-do',
        eyebrow: 'ଭୁଲ ଏଡାନ୍ତୁ · Avoid confusion',
        title: 'ସ୍ଥାପତ୍ୟ ପୃଷ୍ଠାରେ କେଉଁ ଭୁଲ ନକରିବେ',
        bullets: [
          'Do not present symbolic reading as ancient archaeological fact.',
          'Do not collapse modern memorial design into the Ashokan inscription story.',
          'Do not overload the page with abstract religious claims you cannot verify.',
        ],
        paragraphs: [
          'ଠିକ୍ ସମତୁଳନ ରଖିଲେ ଏହି ପୃଷ୍ଠା aesthetics ଓ accuracy ଦୁହେଁ ବଢାଏ।',
        ],
      },
      {
        id: 'best-user-intent',
        eyebrow: 'କାହା ପାଇଁ · Best intent',
        title: 'କେଉଁ ପଠକ ପାଇଁ ଏହି page ସବୁଠାରୁ ଉପଯୁକ୍ତ',
        cards: [
          {
            title: 'Photographers',
            text: 'Helps them move beyond “good angle” into “what am I actually photographing?”.',
          },
          {
            title: 'Students',
            text: 'Useful for quick visual interpretation when writing school or travel notes.',
          },
          {
            title: 'Slow travellers',
            text: 'Adds meaning to a peaceful hilltop stop that might otherwise feel brief.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'ଏହି page କି archaeology page?',
        a: 'ନା। ଏହା modern peace pagodaର symbolic reading ଉପରେ କେନ୍ଦ୍ରିତ architecture page।',
      },
      {
        q: 'ଏହା କାହା ସହ ଭଲ ଲିଙ୍କ୍ ହୁଏ?',
        a: 'Shanti Stupa history, photography page, ଓ 2-hour heritage walk ସହ।',
      },
    ],
    sources: [dhauliSource, tourismHomeSource, { label: 'Odisha Tourism - 2019 contextual article', url: 'https://apps.odishatourism.gov.in/blog-detail/mens-hockey-team-enjoys-visit-to-dhauli-shanti-stupa' }],
    related: [
      {
        title: '1973 ଶାନ୍ତି ସ୍ତୂପର ଇତିହାସ',
        href: '/history/shanti-stupa-1973/',
        description: 'ଏହି structureର chronology ପ୍ରଥମେ ସଫା କରନ୍ତୁ।',
      },
      {
        title: 'Photography and sunset',
        href: '/visit/photography-and-sunset/',
        description: 'Visual interestକୁ practical visit timing ସହ ଯୋଡନ୍ତୁ।',
      },
    ],
  },
  {
    slug: 'visit/best-season',
    path: '/visit/best-season/',
    category: 'ଭ୍ରମଣ',
    categoryEnglish: 'Visit',
    priority: 'P1',
    title: 'ଧଉଳି ଯିବା ପାଇଁ ସର୍ବଶ୍ରେଷ୍ଠ ଋତୁ | Best Season to Visit Dhauli',
    description:
      'Seasonal planning page for Dhauli Shanti Stupa, helping travellers choose between cooler months, hotter periods, and rainy conditions without relying on generic weather clichés.',
    h1: 'ସର୍ବଶ୍ରେଷ୍ଠ ଋତୁ',
    h1Alt: 'Best season to visit Dhauli',
    intro:
      '“Best time to visit” ଏକ ପରିଚିତ ସନ୍ଧାନ ଉଦ୍ଦେଶ୍ୟ, କିନ୍ତୁ ଭଲ ପୃଷ୍ଠା ତେବେ ହୁଏ ଯେତେବେଳେ ଏହା ସାଧାରଣ weather summary ନୁହେଁ, ବରଂ ପଠକଙ୍କ ସତ୍ୟ ସିଦ୍ଧାନ୍ତକୁ ସାହାଯ୍ୟ କରେ।',
    enIntro:
      'This page should answer comfort, visibility, pacing, and heat/rain trade-offs for real travellers.',
    facts: [
      reviewedFact,
      { label: 'Best for', value: 'Trip planners and weather-sensitive visitors' },
      { label: 'Key concern', value: 'Heat, rain, and walking comfort' },
      mapsFact,
    ],
    sections: [
      {
        id: 'cooler-months',
        eyebrow: 'ଥଣ୍ଡା ଋତୁ · Cooler months',
        title: 'କୁଳିଙ୍ଗ ଓ ସହଜ ଦର୍ଶନ କେବେ ମିଳେ',
        paragraphs: [
          'ଯେଉଁ ପଠକ comfort, slower walking, ଓ clearer half-day pacing ଚାହୁଁଛନ୍ତି, ସେମାନଙ୍କ ପାଇଁ ତୁଳନାମୂଳକ ଥଣ୍ଡା ମାସ ସାଧାରଣତଃ ଅଧିକ ଭଲ ମିଳିଥାଏ।',
          'ଏହି season ପୃଷ୍ଠାର ଭାଷା user-centered ହେଉଅ ଉଚିତ: “easier for midday movement”, “better for family pacing”, “less punishing than peak heat”.',
        ],
      },
      {
        id: 'heat-and-rain',
        eyebrow: 'ଗରମ ଓ ବର୍ଷା · Heat and rain',
        title: 'କେବେ ପ୍ଲାନ୍ adjust କରିବା ଜରୁରୀ',
        bullets: [
          'In hotter periods, early and later daylight windows matter more.',
          'In rainy periods, transfer friction and slippery movement can affect enjoyment.',
          'If weather is unstable, keep a museum or city alternative in reserve.',
        ],
        paragraphs: [
          'ଏହି ପୃଷ୍ଠାକୁ rainy-day itinerary ସହ ଲିଙ୍କ୍ କଲେ practical value ବଢେ, ଯଦିଓ ସେହି ପୃଷ୍ଠା ପରବର୍ତ୍ତୀ ଚରଣରେ ଆସେ।',
        ],
      },
      {
        id: 'best-fit-by-traveller',
        eyebrow: 'ଭିନ୍ନ ପଠକ · Different travellers',
        title: 'କେଉଁ season କାହା ପାଇଁ ଭଲ',
        cards: [
          {
            title: 'Families',
            text: 'Prefer milder conditions and shorter, less tiring movement windows.',
          },
          {
            title: 'Photographers',
            text: 'Need a season-light balance rather than simply “not rainy”.',
          },
          {
            title: 'Short-trip travellers',
            text: 'Can visit in many seasons, but need tighter time-of-day planning in heat or rain.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'ଧଉଳିକୁ କେବଳ winterରେ ଯିବା ଭଲ କି?',
        a: 'ନା। ଅନ୍ୟ seasonରେ ମଧ୍ୟ ଯିବା ସମ୍ଭବ, କିନ୍ତୁ heat, rain, ଓ timing strategy ଅଧିକ ଗୁରୁତ୍ୱ ପାଏ।',
      },
      {
        q: 'ଏହି page କୁଣ୍ଡେ page ସହ ଯୋଡିବା ଭଲ?',
        a: 'How long to spend, Photography and sunset, ଓ Timings and entry pages ସହ।',
      },
    ],
    sources: [dhauliSource, tourismHomeSource, { label: 'Google Maps - destination anchor', url: entity.mapsUrl }],
    related: [
      {
        title: 'How long to spend',
        href: '/visit/how-long-to-spend/',
        description: 'Season ଅନୁସାରେ visit duration କେମିତି ବଦଳିପାରେ।',
      },
      {
        title: 'Photography and sunset',
        href: '/visit/photography-and-sunset/',
        description: 'Seasonal light choices ପାଇଁ ପରବର୍ତ୍ତୀ page।',
      },
    ],
  },
  {
    slug: 'visit/photography-and-sunset',
    path: '/visit/photography-and-sunset/',
    category: 'ଭ୍ରମଣ',
    categoryEnglish: 'Visit',
    priority: 'P1',
    title: 'ଧଉଳି ଫଟୋଗ୍ରାଫି ଓ ସନ୍ଧ୍ୟା ଆଲୋକ | Dhauli Photography and Sunset',
    description:
      'Photography guide for Dhauli Shanti Stupa: how to think about light, viewpoints, and respectful image-making without turning the site into a pure photo checklist.',
    h1: 'ଫଟୋଗ୍ରାଫି ଓ ସନ୍ଧ୍ୟା ଆଲୋକ',
    h1Alt: 'Dhauli photography and sunset',
    intro:
      'ଧଉଳି ଏକ visual site, କିନ୍ତୁ ଭଲ photography ପୃଷ୍ଠା କେବଳ “best selfie spot” ତାଲିକା ହେବା ଉଚିତ ନୁହେଁ। ଏହା light, pacing, symbolism, ଓ respectful behaviourକୁ ଏକାସାଥି ଧରିବା ଉଚିତ।',
    enIntro:
      'This page supports photographers without sacrificing the site’s historical and respectful framing.',
    facts: [
      reviewedFact,
      { label: 'Best for', value: 'Photo-minded visitors' },
      { label: 'Key factors', value: 'Light, crowd, pacing' },
      mapsFact,
    ],
    sections: [
      {
        id: 'what-makes-good-photo-visit',
        eyebrow: 'ଭଲ photo visit · What matters',
        title: 'ଧଉଳିରେ ଭଲ photo visit କୁଣ୍ଡେ ଜିନିଷରେ ନିର୍ଭର କରେ',
        paragraphs: [
          'ପଠକକୁ ଏହି ପୃଷ୍ଠାରେ କହିବା ଦରକାର ଯେ light ମାତ୍ରେ ସବୁକିଛି ନୁହେଁ। Crowd level, visit pace, hilltop time, ଓ heritage detail shots ନେବା ଇଚ୍ଛା ମଧ୍ୟ matter କରେ।',
          'ସେଥିପାଇଁ photography ପୃଷ୍ଠାକୁ heritage ପୃଷ୍ଠାଠାରୁ କଟକଣା ଭାବରେ ଅଲଗା କରିବା ଠିକ୍ ନୁହେଁ; ଏହା contextual photo guide ହେବା ଉଚିତ।',
        ],
      },
      {
        id: 'sunset-thinking',
        eyebrow: 'ସନ୍ଧ୍ୟା ଯୋଜନା · Sunset thinking',
        title: 'ସନ୍ଧ୍ୟା ଆଲୋକକୁ କିପରି ଭାବିବେ',
        bullets: [
          'Late daylight can improve atmosphere, but do not cut arrival too close to closing uncertainty.',
          'A sunset-oriented visit is not the same as an evening light-show plan.',
          'Detail shots of heritage areas and wide hilltop views may work best at different moments.',
        ],
        paragraphs: [
          'ଏହି distinction user ପାଇଁ ବହୁତ ଉପକାରୀ, କାରଣ sunset intent ଓ event intent ପ୍ରାୟତଃ ମିଶିଯାଏ।',
        ],
      },
      {
        id: 'respectful-photography',
        eyebrow: 'ସମ୍ମାନପୂର୍ଣ୍ଣ ଭାବ · Respectful photography',
        title: 'ଫଟୋ ନେବାରେ କେଉଁ ସୀମାବଦ୍ଧତା ମନେ ରଖିବେ',
        cards: [
          {
            title: 'Do',
            text: 'Photograph the site as a heritage and memorial place, not only as a backdrop.',
          },
          {
            title: 'Avoid',
            text: 'Blocking movement, climbing where not appropriate, or treating sacred spaces casually for a shot.',
          },
          {
            title: 'Best pairing',
            text: 'Combine this page with Rules and Respect for better on-site judgement.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'ସନ୍ଧ୍ୟାରେ ଯିବା ସବୁବେଳେ ଭଲ କି?',
        a: 'ସବୁବେଳେ ନୁହେଁ। Light ଭଲ ଲାଗିପାରେ, କିନ୍ତୁ timing uncertainty, crowd, ଓ closing windowକୁ ମଧ୍ୟ ଭାବିବା ଦରକାର।',
      },
      {
        q: 'ଏହି page କି light show pageର ବିକଳ୍ପ?',
        a: 'ନା। Sunset photography ଓ light show ଦୁଇଟି ଅଲଗା ପଠକ ଉଦ୍ଦେଶ୍ୟ।',
      },
    ],
    sources: [dhauliSource, lightShowSource, { label: 'Google Maps - Dhauli photo anchor', url: entity.mapsUrl }],
    related: [
      {
        title: 'Best season to visit',
        href: '/visit/best-season/',
        description: 'Seasonal light ଓ comfort trade-offs ପଢନ୍ତୁ।',
      },
      {
        title: 'Rules and respect',
        href: '/visit/rules-and-respect/',
        description: 'Visual visitକୁ respectful on-site behaviour ସହ ଯୋଡନ୍ତୁ।',
      },
    ],
  },
  {
    slug: 'visit/step-free-access',
    path: '/visit/step-free-access/',
    category: 'ଭ୍ରମଣ',
    categoryEnglish: 'Visit',
    priority: 'P1',
    title: 'ଧଉଳି step free access ଗାଇଡ୍ | Step Free Access at Dhauli',
    description:
      'Accessibility planning page for Dhauli visitors who need to think about slopes, stairs, transfers, and step-free expectations without making unverifiable promises.',
    h1: 'Step-free access',
    h1Alt: 'Dhauli step free access',
    intro:
      'Accessibility ପୃଷ୍ଠାର ସବୁଠାରୁ ମୁଖ୍ୟ କାମ promise କରିବା ନୁହେଁ; expectation setting କରିବା। ଯାହା verified ନୁହେଁ, ସେଥିରେ certainty ଦେବା ଉଚିତ ନୁହେଁ।',
    enIntro:
      'This page helps mobility-sensitive travellers ask the right questions before they leave.',
    facts: [
      reviewedFact,
      { label: 'Best for', value: 'Mobility-sensitive planning' },
      { label: 'Key issue', value: 'Steps, slopes, transfer clarity' },
      mapsFact,
    ],
    sections: [
      {
        id: 'what-this-page-should-do',
        eyebrow: 'ଆଶା ସେଟ୍ କରନ୍ତୁ · Set expectations',
        title: 'Accessibility ପୃଷ୍ଠାର ଠିକ୍ କାମ କଣ',
        paragraphs: [
          'ପଠକ ସରଳ ଉତ୍ତର ଚାହିବେ: “Can I do this comfortably?” ଏହି ପୃଷ୍ଠାର ଉତ୍ତର absolute yes/no ନୁହେଁ; ଏହା route friction, step exposure, and transfer planning ବିଷୟରେ honest guidance ଦେବା ଉଚିତ।',
          'ଏହି language step-free certainty invent କରିବାଠାରୁ ବହୁତ ଅଧିକ useful।',
        ],
      },
      {
        id: 'what-to-confirm',
        eyebrow: 'ଯାଞ୍ଚ କରନ୍ତୁ · What to confirm',
        title: 'ଯିବା ପୂର୍ବରୁ କେଉଁ ପ୍ରଶ୍ନ ପଚାରିବେ',
        bullets: [
          'Where the cleanest drop-off is for your route',
          'How much walking remains after vehicle arrival',
          'Whether your group can comfortably handle slopes or uneven movement',
          'Whether you need a simpler “one main stop only” version of Dhauli',
        ],
        paragraphs: [
          'Accessibility UXର ଦୃଷ୍ଟିରୁ ଏହା families-and-seniors page ସହ ଭଲ ଜୋଡାଯାଏ।',
        ],
      },
      {
        id: 'best-alternatives',
        eyebrow: 'ସରଳ ବିକଳ୍ପ · Best simplifications',
        title: 'କିପରି visitକୁ ସହଜ କରିପାରିବେ',
        cards: [
          {
            title: 'Reduce scope',
            text: 'Choose the main hilltop stop or one focused heritage stop rather than trying to cover everything.',
          },
          {
            title: 'Improve arrival',
            text: 'Drop-off clarity often matters more than adding another stop to the route.',
          },
          {
            title: 'Avoid heat stress',
            text: 'Even manageable movement becomes harder in hotter conditions.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'ଧଉଳି କି ସମ୍ପୂର୍ଣ୍ଣ step-free ବୋଲି ଧରିନେବି?',
        a: 'ନା। Verified current layout ନ ଥିଲେ ସେପରି assumption ନେବା ଉଚିତ ନୁହେଁ। ପ୍ରଥମେ arrival ଓ movement questions ସ୍ପଷ୍ଟ କରନ୍ତୁ।',
      },
      {
        q: 'ଏହି page କାହା ପାଇଁ ସବୁଠାରୁ ଦରକାରୀ?',
        a: 'Wheelchair users, slow walkers, seniors, caregivers, ଓ cautious family planners ପାଇଁ।',
      },
    ],
    sources: [dhauliSource, { label: 'Google Maps - access planning', url: entity.mapsUrl }],
    related: [
      {
        title: 'Families and seniors',
        href: '/visit/families-and-seniors/',
        description: 'Energy, breaks, and comfort planningକୁ ଅଧିକ ସଫା କରନ୍ତୁ।',
      },
      {
        title: 'Parking and drop-off',
        href: '/visit/parking-and-dropoff/',
        description: 'Accessibility planningରେ arrival logicର ଭୂମିକା ଦେଖନ୍ତୁ।',
      },
    ],
  },
  {
    slug: 'visit/families-and-seniors',
    path: '/visit/families-and-seniors/',
    category: 'ଭ୍ରମଣ',
    categoryEnglish: 'Visit',
    priority: 'P1',
    title: 'ଧଉଳି ପରିବାର ଓ ବୃଦ୍ଧଙ୍କ ପାଇଁ | Dhauli for Families and Seniors',
    description:
      'Planning page for families and seniors visiting Dhauli, focused on pace, rest, movement comfort, and choosing the right scope for the outing.',
    h1: 'ପରିବାର ଓ ବୃଦ୍ଧଙ୍କ ପାଇଁ',
    h1Alt: 'Dhauli for families and seniors',
    intro:
      'Family ପୃଷ୍ଠାର ଭଲ version କେବଳ “child-friendly” କିମ୍ବା “senior-friendly” ଶବ୍ଦ ନୁହେଁ। ଏହା ପ୍ରକୃତ ପ୍ରଶ୍ନର ଉତ୍ତର ଦେଇଥାଏ: କେତେ ଧୀର pace ଦରକାର, କେଉଁ stop କଟିପାରିବ, କେଉଁ season ଭଲ।',
    enIntro:
      'This page helps mixed-age groups avoid overplanning and choose a gentler version of the Dhauli visit.',
    facts: [
      reviewedFact,
      { label: 'Best for', value: 'Mixed-age groups' },
      { label: 'Core need', value: 'Comfort and pacing' },
      mapsFact,
    ],
    sections: [
      {
        id: 'pace-not-coverage',
        eyebrow: 'କଭରେଜ୍ ନୁହେଁ pace · Pace over coverage',
        title: 'ସବୁକିଛି ଦେଖିବାରୁ ଅଧିକ ସମତୁଳନ ଜରୁରୀ',
        paragraphs: [
          'Families ଓ seniors ପାଇଁ best visit ପ୍ରାୟତଃ shorter-but-better visit ହୁଏ। Too many transitions, heat exposure, କିମ୍ବା repeat walking visit enjoyment କମାଇଦିଏ।',
          'ଏହି ପୃଷ୍ଠାର ମୂଳ recommendation ହେଉଛି: simplify the route rather than forcing full coverage.',
        ],
      },
      {
        id: 'best-adjustments',
        eyebrow: 'ଠିକ୍ ସଂଶୋଧନ · Best adjustments',
        title: 'Families ଓ seniors ପାଇଁ କେଉଁ ସଂଶୋଧନଗୁଡିକ ସବୁଠାରୁ useful',
        bullets: [
          'Use the cleanest possible arrival and drop-off plan',
          'Prefer milder time-of-day or season choices',
          'Allow breaks, water, and slower interpretation pauses',
          'Choose one strong itinerary instead of multiple weak add-ons',
        ],
        paragraphs: [
          'ଏହି guidance accessibility ପୃଷ୍ଠା ସହ naturally ଜୁଡିଯାଏ, କିନ୍ତୁ audience ଅଲ୍ପ ଅଧିକ ବିସ୍ତୃତ: families with children and ageing parents included.',
        ],
      },
      {
        id: 'who-should-shorten',
        eyebrow: 'କେବେ ଛୋଟ କରିବେ · When to shorten',
        title: 'କେଉଁ ପରିସ୍ଥିତିରେ visit କମାଇଦିଆଯାଉ',
        cards: [
          {
            title: 'Hot day',
            text: 'Reduce duration and prioritise only the highest-value stop sequence.',
          },
          {
            title: 'Small children',
            text: 'Keep the route story-based and manageable, not overloaded with transitions.',
          },
          {
            title: 'Senior fatigue',
            text: 'A calmer one-site visit may be more satisfying than a rushed multi-stop half-day plan.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'ପରିବାର ସହ ଧଉଳି ପାଇଁ 2 ଘଣ୍ଟା ଠିକ୍ କି?',
        a: 'ଅନେକ ପରିସ୍ଥିତିରେ ହଁ, କିନ୍ତୁ group pace ଅନୁଯାୟୀ ଏହାକୁ shorter focused visit କରିଦେବା ଭଲ ହୋଇପାରେ।',
      },
      {
        q: 'Seniors ପାଇଁ Dhauli avoid କରିବା ଉଚିତ କି?',
        a: 'ସବୁବେଳେ ନୁହେଁ। କିନ୍ତୁ arrival, weather, and scope simplification ଏଠାରେ ବହୁତ ଗୁରୁତ୍ୱର।',
      },
    ],
    sources: [dhauliSource, tourismHomeSource, { label: 'Google Maps - visitor planning', url: entity.mapsUrl }],
    related: [
      {
        title: 'Step free access',
        href: '/visit/step-free-access/',
        description: 'Mobility-focused planning ପାଇଁ ଅଧିକ ସ୍ପଷ୍ଟ ପୃଷ୍ଠା।',
      },
      {
        title: 'How long to spend',
        href: '/visit/how-long-to-spend/',
        description: 'Group pace ଅନୁଯାୟୀ duration ଚୟନ କରନ୍ତୁ।',
      },
    ],
  },
  {
    slug: 'visit/toilets-water-and-facilities',
    path: '/visit/toilets-water-and-facilities/',
    category: 'ଭ୍ରମଣ',
    categoryEnglish: 'Visit',
    priority: 'P1',
    title: 'ଧଉଳିର ସୁବିଧା: ଶୌଚାଳୟ, ପାଣି, ବିଶ୍ରାମ | Dhauli Facilities Guide',
    description:
      'Facilities planning page for Dhauli visitors, written to help travellers think about toilets, water, and rest needs without inventing current availability.',
    h1: 'ଶୌଚାଳୟ, ପାଣି, ସୁବିଧା',
    h1Alt: 'Dhauli toilets water and facilities',
    intro:
      'Facilities ପୃଷ୍ଠାର ସବୁଠାରୁ ବଡ ଦାୟିତ୍ୱ ହେଉଛି honesty। Verified current facility inventory ନ ଥିଲେ availability claim କରିବାଠାରୁ planning advice ଦେବା ଭଲ।',
    enIntro:
      'This page is especially valuable for families, seniors, and cautious travellers who need to manage comfort before arrival.',
    facts: [
      reviewedFact,
      { label: 'Best for', value: 'Comfort planning' },
      { label: 'Key rule', value: 'Verify current availability locally' },
      mapsFact,
    ],
    sections: [
      {
        id: 'what-user-needs',
        eyebrow: 'ପ୍ରକୃତ ପଠକ ଉଦ୍ଦେଶ୍ୟ · Real user need',
        title: 'ପଠକ ବାସ୍ତବରେ କଣ ଜାଣିବାକୁ ଚାହେ',
        paragraphs: [
          'ଏହି ପୃଷ୍ଠାର ସନ୍ଧାନ ଉଦ୍ଦେଶ୍ୟ transactional ଓ practical। ପଠକ ଜାଣିବାକୁ ଚାହନ୍ତି whether they need to prepare before coming, especially with children, seniors, or heat-sensitive groups.',
          'ତେଣୁ ପୃଷ୍ଠାର ଭାଷା checklist-style ହେବା ଭଲ: what to carry, what to confirm, and when to simplify the visit.',
        ],
      },
      {
        id: 'how-to-use-responsibly',
        eyebrow: 'ସାବଧାନ ଉପଦେଶ · Responsible advice',
        title: 'ଏହି facilities ପୃଷ୍ଠା କିପରି ଉପକାରୀ ହୋଇପାରେ',
        bullets: [
          'Encourage visitors to carry water and not rely on assumptions.',
          'Treat toilets and rest stops as items to confirm, not guaranteed fixtures unless freshly verified.',
          'Link this page to family, seniors, and access planning pages.',
        ],
        paragraphs: [
          'ଏହି approach thinner but truthful contentକୁ genuinely useful କରେ।',
        ],
      },
      {
        id: 'best-audience',
        eyebrow: 'କାହା ପାଇଁ · Best audience',
        title: 'କେଉଁ ପଠକ ପାଇଁ ଏହି ପୃଷ୍ଠା ସବୁଠାରୁ ଦରକାରୀ',
        cards: [
          {
            title: 'Families',
            text: 'Need predictability around breaks and hydration.',
          },
          {
            title: 'Senior visitors',
            text: 'Need shorter uncertainty windows and better comfort planning.',
          },
          {
            title: 'Short-stop travellers',
            text: 'Need to know whether to handle essentials before arrival.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'ଧଉଳିରେ ସୁବିଧା ଥିବା ଧରି ଯିବି କି?',
        a: 'ନା। Current local availability ନିଶ୍ଚିତ ନ ଥିଲେ assumptions କରିବା ଭଲ ନୁହେଁ। Prepared visit ଭଲ।',
      },
      {
        q: 'ଏହି page କାହା ପାଇଁ ଅଧିକ useful?',
        a: 'Families, seniors, comfort-sensitive travellers, ଏବଂ short-planning visitors ପାଇଁ।',
      },
    ],
    sources: [dhauliSource, { label: 'Google Maps - visitor anchor', url: entity.mapsUrl }],
    related: [
      {
        title: 'Families and seniors',
        href: '/visit/families-and-seniors/',
        description: 'Comfort planningକୁ group-based advice ସହ ଯୋଡନ୍ତୁ।',
      },
      {
        title: 'Step free access',
        href: '/visit/step-free-access/',
        description: 'Movement comfort ଓ facility expectationsକୁ ଏକାସାଥି ଭାବନ୍ତୁ।',
      },
    ],
  },
  {
    slug: 'visit/rules-and-respect',
    path: '/visit/rules-and-respect/',
    category: 'ଭ୍ରମଣ',
    categoryEnglish: 'Visit',
    priority: 'P1',
    title: 'ଧଉଳିରେ ନିୟମ ଓ ସମ୍ମାନପୂର୍ଣ୍ଣ ଆଚରଣ | Dhauli Rules and Respect',
    description:
      'Visitor etiquette page for Dhauli Shanti Stupa, covering respectful conduct, heritage sensitivity, and why sacred and memorial spaces should not be treated like generic photo backdrops.',
    h1: 'ନିୟମ ଓ ସମ୍ମାନ',
    h1Alt: 'Dhauli rules and respect',
    intro:
      'Rules ପୃଷ୍ଠା ଭଲ ହୁଏ ଯେତେବେଳେ ଏହା preachy ନୁହେଁ। ପଠକଙ୍କୁ simple practical judgement ଦେବା ଉଚିତ: sacred space, heritage space, memorial space - ଏଇ ତିନୋଟି ଭାବରେ Dhauliକୁ ଦେଖନ୍ତୁ।',
    enIntro:
      'This page supports on-site behaviour, photography judgement, and a more respectful visit overall.',
    facts: [
      reviewedFact,
      { label: 'Best for', value: 'First-time visitors and photographers' },
      { label: 'Core idea', value: 'Respect heritage and memorial context' },
      mapsFact,
    ],
    sections: [
      {
        id: 'why-it-matters',
        eyebrow: 'ଆଚରଣର ମୂଲ୍ୟ · Why it matters',
        title: 'ଧଉଳି ପାଇଁ etiquette ପୃଷ୍ଠା କାହିଁକି ଜରୁରୀ',
        paragraphs: [
          'Dhauli purely entertainment site ନୁହେଁ। ଏଠାରେ memorial, historical, ଓ sacred sensibilities overlap କରେ। ତେଣୁ behavioural guidance ପୃଷ୍ଠା practical value ରଖେ।',
          'ଏହି ପୃଷ୍ଠା photography, family, ଓ heritage pagesର trust signal ଭାବରେ ମଧ୍ୟ କାମ କରେ।',
        ],
      },
      {
        id: 'simple-guidelines',
        eyebrow: 'ସରଳ ନିର୍ଦ୍ଦେଶ · Simple guidelines',
        title: 'ଏହି ପୃଷ୍ଠାରେ ଥିବା ଉଚିତ ସରଳ ବିଚାରଗୁଡିକ',
        bullets: [
          'Respect prayerful or reflective use of the site.',
          'Do not climb, lean, or treat heritage areas casually for photos.',
          'Keep noise and group behaviour in proportion to the setting.',
          'Treat the site as more than a quick social-media backdrop.',
        ],
        paragraphs: [
          'ଏହା technically obvious ଲାଗିଥାଏ, କିନ୍ତୁ visitor intent ପୃଷ୍ଠା ଭାବରେ ବହୁତ useful ହୁଏ।',
        ],
      },
      {
        id: 'best-linking',
        eyebrow: 'ଭଲ ଯୋଗାଯୋଗ · Best linking',
        title: 'କେଉଁ ପୃଷ୍ଠା ସହ ଏହା ସବୁଠାରୁ ଭଲ କାମ କରେ',
        cards: [
          {
            title: 'Photography page',
            text: 'Helps visual visitors stay respectful while still getting value from the site.',
          },
          {
            title: 'Families page',
            text: 'Useful for setting expectations with children and mixed-age groups.',
          },
          {
            title: 'Heritage pages',
            text: 'Supports the message that these remains are not just visual props.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'ଧଉଳିକୁ କେବଳ photo stop ଭାବେ treat କରିବା ଠିକ୍ କି?',
        a: 'ସେଭଳି ଦେଖିଲେ siteର memorial ଓ heritage value ହରାଯାଏ। Respectful visit ଅଧିକ ଭଲ।',
      },
      {
        q: 'ଏହି ପୃଷ୍ଠା କି official rulebook?',
        a: 'ନା। ଏହା independent visitor etiquette guide, grounded in respectful behaviour and heritage common sense.',
      },
    ],
    sources: [dhauliSource, tourismHomeSource, { label: 'Google Maps - visitor anchor', url: entity.mapsUrl }],
    related: [
      {
        title: 'Photography and sunset',
        href: '/visit/photography-and-sunset/',
        description: 'Visual visitକୁ respectful practice ସହ ଯୋଡନ୍ତୁ।',
      },
      {
        title: 'Ashokan rock edicts',
        href: '/heritage/ashokan-rock-edicts/',
        description: 'Heritage zoneକୁ କେମିତି ସମ୍ମାନ ସହ ପଢିବେ।',
      },
    ],
  },
  {
    slug: 'transport/public-bus-and-auto',
    path: '/transport/public-bus-and-auto/',
    category: 'ଯାତାୟାତ',
    categoryEnglish: 'Transport',
    priority: 'P1',
    title: 'ଧଉଳି ପାଇଁ bus ଓ auto ଗାଇଡ୍ | Public Bus and Auto to Dhauli',
    description:
      'Budget transport planning page for Dhauli visitors using public bus, auto-rickshaw, or mixed local transport, with a focus on last-leg uncertainty and realistic expectations.',
    h1: 'Bus ଓ Auto ଯାତ୍ରା',
    h1Alt: 'Public bus and auto to Dhauli',
    intro:
      'Budget transport ପୃଷ୍ଠାର real value route list ଠାରୁ ଅଧିକ expectation settingରେ ଥାଏ। Public bus କିମ୍ବା auto plan କରୁଥିବା ପଠକଙ୍କ ପାଇଁ last leg clarity ହିଁ ସବୁଠାରୁ ବଡ଼ issue।',
    enIntro:
      'This page is for travellers who care about cost and flexibility, but need to understand the trade-off in convenience.',
    facts: [
      reviewedFact,
      { label: 'Best for', value: 'Budget travellers' },
      { label: 'Main trade-off', value: 'Lower cost vs more uncertainty' },
      mapsFact,
    ],
    sections: [
      {
        id: 'why-this-page',
        eyebrow: 'Budget intent · Why this matters',
        title: 'ଏହି transport intent କାହିଁକି ଅଲଗା ପୃଷ୍ଠା ଦରକାର କରେ',
        paragraphs: [
          'User “how to reach Dhauli by bus” କିମ୍ବା “auto to Dhauli” ଖୋଜିଲେ ସେମାନେ cheap route ମାତ୍ର ନୁହେଁ, complexity ଲେଭେଲ୍ ମଧ୍ୟ ଜାଣିବାକୁ ଚାହନ୍ତି।',
          'ସେଥିପାଇଁ ଏହି ପୃଷ୍ଠାରେ honesty ଜରୁରୀ: budget travel works, but it often needs better last-leg judgement and return planning.',
        ],
      },
      {
        id: 'how-to-think',
        eyebrow: 'ଭାବିବାର ଉପାୟ · How to think',
        title: 'ଲୋକାଲ୍ ଯାତାୟାତକୁ କିପରି ଭାବିବେ',
        bullets: [
          'Use public transport when time flexibility is high.',
          'Treat the final approach and return leg as separate decisions.',
          'Do not assume evening return will be as easy as daytime arrival.',
        ],
        paragraphs: [
          'ଏହା detailed live route map ନୁହେଁ; this is a decision-support page.',
        ],
      },
      {
        id: 'best-and-worst-fit',
        eyebrow: 'ଠିକ୍ fit · Best and worst fit',
        title: 'କାହା ପାଇଁ ଭଲ, କାହା ପାଇଁ ନୁହେଁ',
        cards: [
          {
            title: 'Good fit',
            text: 'Solo budget travellers with schedule flexibility and low luggage.',
          },
          {
            title: 'Mixed fit',
            text: 'Daytime visitors who can use an auto for the last leg if needed.',
          },
          {
            title: 'Poor fit',
            text: 'Families, seniors, tight train schedules, or evening-show-first plans.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Bus କିମ୍ବା autoରେ Dhauli ଯିବା ସମ୍ଭବ କି?',
        a: 'ହଁ, କିନ୍ତୁ convenience କମ ଏବଂ last-leg planning ଅଧିକ ଜରୁରୀ ହୁଏ।',
      },
      {
        q: 'ଏହି option କାହା ପାଇଁ ସବୁଠାରୁ କମ suitable?',
        a: 'Families, seniors, heavy luggage travellers, ଓ tight-schedule visitors ପାଇଁ।',
      },
    ],
    sources: [dhauliSource, tourismHomeSource, { label: 'Google Maps - Dhauli route anchor', url: entity.mapsUrl }],
    related: [
      {
        title: 'Taxi vs self drive',
        href: '/transport/taxi-vs-self-drive/',
        description: 'Budget vs convenience trade-offକୁ ଅନ୍ୟ ପକ୍ଷରୁ ଦେଖନ୍ତୁ।',
      },
      {
        title: 'Parking and drop-off',
        href: '/visit/parking-and-dropoff/',
        description: 'Last-leg logic କାହିଁକି ଏତେ ଜରୁରୀ ତାହା ପଢନ୍ତୁ।',
      },
    ],
  },
  {
    slug: 'transport/taxi-vs-self-drive',
    path: '/transport/taxi-vs-self-drive/',
    category: 'ଯାତାୟାତ',
    categoryEnglish: 'Transport',
    priority: 'P1',
    title: 'ଧଉଳି ପାଇଁ taxi କି self drive | Taxi vs Self Drive to Dhauli',
    description:
      'Comparison page for travellers deciding between taxi and self-drive for a Dhauli visit, focused on convenience, flexibility, and the final approach experience.',
    h1: 'Taxi କି Self Drive',
    h1Alt: 'Taxi vs self drive to Dhauli',
    intro:
      'ଏହି ପୃଷ୍ଠା cost table ଠାରୁ ଅଧିକ decision logic ଦେବା ପାଇଁ। ଅନେକ userଙ୍କ ପାଇଁ ପ୍ରଶ୍ନ “କେଉଁଟା ସସ୍ତା?” ନୁହେଁ; “କେଉଁଟା ଆଜିର plan ପାଇଁ କମ ଝଞ୍ଜଟ?”।',
    enIntro:
      'This page helps users choose transport based on group type, route complexity, and how much friction they can tolerate.',
    facts: [
      reviewedFact,
      { label: 'Best for', value: 'Decision-stage travellers' },
      { label: 'Main trade-off', value: 'Simplicity vs control' },
      mapsFact,
    ],
    sections: [
      {
        id: 'taxi-benefits',
        eyebrow: 'Taxi logic · Taxi benefits',
        title: 'Taxi କେବେ ଭଲ fit',
        paragraphs: [
          'Taxi କିମ୍ବା app cab ସାଧାରଣତଃ low-friction choice, especially for first-time visitors. It reduces route stress and lets the user focus on the site rather than city driving or parking choices.',
          'ଏହା short-trip, airport-side, station-side, କିମ୍ବା same-day visitors ପାଇଁ ବହୁତ strong option ହୋଇପାରେ।',
        ],
      },
      {
        id: 'self-drive-benefits',
        eyebrow: 'Self-drive logic · Self-drive benefits',
        title: 'Self-drive କେବେ ଭଲ fit',
        bullets: [
          'Works well when Dhauli is one stop inside a longer day route.',
          'Useful for travellers who value timing control and custom pacing.',
          'Better for some family groups if the whole day already depends on a private vehicle.',
        ],
        paragraphs: [
          'କିନ୍ତୁ self-driveର hidden cost ହେଉଛି approach attention: parking, backtracking, and decision load.',
        ],
      },
      {
        id: 'best-choice-by-user',
        eyebrow: 'କାହା ପାଇଁ କେଉଁଟା · Best fit by user',
        title: 'କେଉଁ ପଠକ ପାଇଁ କେଉଁଟା ଭଲ',
        cards: [
          {
            title: 'First-time solo or couple',
            text: 'Taxi is often the cleaner and calmer choice.',
          },
          {
            title: 'Longer day circuit',
            text: 'Self-drive can make more sense if multiple stops already depend on private transport.',
          },
          {
            title: 'Mixed-age group',
            text: 'Choose the option that simplifies the final approach, not only the highway segment.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'ଧଉଳି ପାଇଁ ସାଧାରଣତଃ taxi ଭଲ କି?',
        a: 'ଅନେକ first-time visitors ପାଇଁ ହଁ, କାରଣ simplicity ବଡ଼ ଲାଭ ଦେଇଥାଏ।',
      },
      {
        q: 'Self-drive କେବେ ଭଲ?',
        a: 'ଯେତେବେଳେ Dhauli ଦୀର୍ଘ ଦିନର multiple-stop routeର ଏକ ଅଂଶ ଏବଂ private vehicle already makes sense.',
      },
    ],
    sources: [dhauliSource, { label: 'Google Maps - driving anchor', url: entity.mapsUrl }],
    related: [
      {
        title: 'From Bhubaneswar',
        href: '/transport/from-bhubaneswar/',
        description: 'City departure contextରେ ଏହି choiceକୁ ଦେଖନ୍ତୁ।',
      },
      {
        title: 'Parking and drop-off',
        href: '/visit/parking-and-dropoff/',
        description: 'Final approach experience କାହିଁକି ନିର୍ଣ୍ଣୟକାରୀ ତାହା ପଢନ୍ତୁ।',
      },
    ],
  },
  {
    slug: 'nearby/dhabaleswar-temple',
    path: '/nearby/dhabaleswar-temple/',
    category: 'ନିକଟସ୍ଥ ସ୍ଥାନ',
    categoryEnglish: 'Nearby',
    priority: 'P1',
    title: 'ଧଉଳି ପାଖରେ Dhabaleswar Temple | Dhabaleswar Temple Near Dhauli',
    description:
      'Nearby-page guide for the Dhabaleswar Temple route near Dhauli, carefully distinguishing it from the separate well-known temple associated with another area.',
    h1: 'Dhabaleswar Temple',
    h1Alt: 'Dhabaleswar Temple near Dhauli',
    intro:
      'ଏହି ପୃଷ୍ଠାର ସବୁଠାରୁ ମହତ୍ତ୍ୱପୂର୍ଣ୍ଣ କାମ ହେଉଛି ତଫାତ ସ୍ପଷ୍ଟ କରିବା। “Dhabaleswar Temple” ନାମରେ ଅନ୍ୟ ସ୍ଥାନର ପ୍ରସିଦ୍ଧ ମନ୍ଦିର ସହ ମିଶିଯିବାର ଝୁକି ରହେ, ତେଣୁ route context ସ୍ପଷ୍ଟ ହେବା ଦରକାର।',
    enIntro:
      'This page is useful only if it clearly frames the temple in the Dhauli-area route and avoids identity confusion.',
    facts: [
      reviewedFact,
      { label: 'Best use', value: 'Religious-cultural route add-on' },
      { label: 'Key caution', value: 'Do not confuse with the other Dhabaleswar temple' },
      { label: 'Reference', value: 'Odisha Tourism site map context', href: tourismSiteMapSource.url },
    ],
    sections: [
      {
        id: 'why-this-page-needs-care',
        eyebrow: 'ପରିଚୟ ସ୍ପଷ୍ଟତା · Identity clarity',
        title: 'ଏହି ପୃଷ୍ଠାକୁ ସାବଧାନ ଭାବେ କାହିଁକି ଲେଖିବା ଦରକାର',
        paragraphs: [
          'Nearby ପୃଷ୍ଠାରେ naming confusion ବଡ଼ trust issue ସୃଷ୍ଟି କରେ। ଏହି ପୃଷ୍ଠାକୁ ସ୍ପଷ୍ଟ କହିବା ଦରକାର ଯେ ଏହା Dhauli-road route contextର ମନ୍ଦିର reference, not the separate major temple many users may already know by the same name.',
          'ଏହା travel-planning ପୃଷ୍ଠା, deep temple-history ପୃଷ୍ଠା ନୁହେଁ.',
        ],
      },
      {
        id: 'who-should-add-it',
        eyebrow: 'କେଉଁ ଯାତ୍ରୀ ପାଇଁ · Who should add it',
        title: 'କାହା ପାଇଁ ଏହି stop meaningful ହୋଇପାରେ',
        bullets: [
          'Visitors already interested in temple or devotional routes',
          'Travellers using Dhauli as one part of a broader Bhubaneswar cultural outing',
          'Users who want a nearby religious context, not just the peace-pagoda stop',
        ],
        paragraphs: [
          'ଏହାକୁ walkable or mandatory add-on ଭାବେ present କରିବେ ନାହିଁ।',
        ],
      },
      {
        id: 'how-to-position',
        eyebrow: 'ପେଜ୍ ପୋଜିସନିଂ · Positioning',
        title: 'Nearby page ଭାବେ ଏହାକୁ କିପରି ପୋଜିସନ୍ କରିବେ',
        cards: [
          {
            title: 'Good positioning',
            text: 'A culturally relevant nearby route option for visitors interested in religious context.',
          },
          {
            title: 'Bad positioning',
            text: 'A must-do walk-up extension from the peace pagoda.',
          },
          {
            title: 'Best internal link',
            text: 'Link from Bhubaneswar day-route pages and broader nearby-interest pages.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'ଏହା କି Cuttack ପାଖରେ ପ୍ରସିଦ୍ଧ Dhabaleswar Temple ସେଇଠି?',
        a: 'ନା। ଏହି ପୃଷ୍ଠାରେ Dhauli-area route contextର temple referenceକୁ ଅଲଗା ଭାବେ ବୁଝାଯାଏ।',
      },
      {
        q: 'ଏହାକୁ Dhauli visitରେ ସବୁବେଳେ ଯୋଡିବା ଉଚିତ କି?',
        a: 'ନା। ଏହା interest-based add-on, not a mandatory extension.',
      },
    ],
    sources: [tourismSiteMapSource, tourismHomeSource, dhauliSource],
    related: [
      {
        title: 'Dhauli and Old Town day',
        href: '/itineraries/dhauli-and-old-town-day/',
        description: 'Wider cultural routeରେ nearby temple logicକୁ ଦେଖନ୍ତୁ।',
      },
      {
        title: 'From Bhubaneswar',
        href: '/transport/from-bhubaneswar/',
        description: 'City-based departure contextରେ ଏହି add-onର ଅର୍ଥ।',
      },
    ],
  },
  {
    slug: 'nearby/lingaraj-temple',
    path: '/nearby/lingaraj-temple/',
    category: 'ନିକଟସ୍ଥ ସ୍ଥାନ',
    categoryEnglish: 'Nearby',
    priority: 'P1',
    title: 'ଧଉଳି ଓ Lingaraj Temple | Dhauli and Lingaraj Temple',
    description:
      'Nearby-route page connecting Dhauli with Lingaraj Temple, including the important visitor note that entry expectations are not the same for every traveller.',
    h1: 'ଧଉଳି + Lingaraj Temple',
    h1Alt: 'Dhauli and Lingaraj Temple',
    intro:
      'Lingaraj Temple pageର value ରୁଟ୍ logicରେ ଅଛି: Dhauliର peace-memory landscape ଠାରୁ Bhubaneswar old-town temple cultureକୁ ଯିବା। କିନ୍ତୁ ଏଠାରେ access expectation ସ୍ପଷ୍ଟ ଭାବେ କୁହିବା ବହୁତ ଆବଶ୍ୟକ।',
    enIntro:
      'This page should help travellers combine two meaningful sites without hiding visitor access differences.',
    facts: [
      reviewedFact,
      { label: 'Best use', value: 'Old Town cultural route' },
      { label: 'Key note', value: 'Entry expectations differ by visitor' },
      { label: 'Reference', value: 'Odisha Tourism route context', href: goldenTriangleSource.url },
    ],
    sections: [
      {
        id: 'why-the-pairing-works',
        eyebrow: 'ରୁଟ୍ ମେଳ · Why the pairing works',
        title: 'ଧଉଳି ଓ Lingaraj କାହିଁକି ଏକ ଶକ୍ତିଶାଳୀ day-route combination',
        paragraphs: [
          'Dhauli gives a reflective hilltop heritage stop; Lingaraj gives Old Town sacred-city context. Together they create a richer Bhubaneswar cultural day than a single-stop plan.',
          'Search usersକୁ ଏହି pageରେ route meaning ମିଳିବା ଉଚିତ, not merely a list of two landmarks.',
        ],
      },
      {
        id: 'access-note',
        eyebrow: 'ମୁଖ୍ୟ ସୂଚନା · Important access note',
        title: 'Visitor access expectation ସ୍ପଷ୍ଟ ଭାବେ କୁହନ୍ତୁ',
        bullets: [
          'Do not assume all travellers will have the same temple-entry experience.',
          'State clearly that route value remains even when inner access expectations differ.',
          'Frame this honestly so travellers can choose whether the pairing still suits them.',
        ],
        paragraphs: [
          'ଏହା trust-building detail; ଏହାକୁ ଲୁଚାଇଲେ nearby pageର utility କମିଯାଏ।',
        ],
      },
      {
        id: 'best-audience',
        eyebrow: 'କାହା ପାଇଁ · Best audience',
        title: 'କେଉଁ ପଠକ ପାଇଁ ଏହି page ସବୁଠାରୁ useful',
        cards: [
          {
            title: 'Culture-focused visitors',
            text: 'Want more than a scenic landmark and are interested in Bhubaneswar’s deeper religious context.',
          },
          {
            title: 'Return visitors',
            text: 'Useful when a simple Dhauli-only outing feels too light.',
          },
          {
            title: 'Cautious planners',
            text: 'Need clarity on whether the combined route really fits their access expectations.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Lingaraj Temple କୁ Dhauli ସହ ଏକଦିନରେ ଯୋଡିହେବ କି?',
        a: 'ହଁ, ଏହା Bhubaneswar cultural route ଭାବେ ଭଲ କାମ କରିପାରେ, provided expectations stay realistic.',
      },
      {
        q: 'ଏହି pageରେ access note ଥିବା କାହିଁକି ଦରକାର?',
        a: 'କାରଣ route planningରେ userଙ୍କୁ advance clarity ଦରକାର; ଏହା trust ଓ usefulness ଦୁହେଁ ବଢାଏ।',
      },
    ],
    sources: [goldenTriangleSource, tourismHomeSource, dhauliSource],
    related: [
      {
        title: 'Dhauli and Old Town day',
        href: '/itineraries/dhauli-and-old-town-day/',
        description: 'ଏହି pairingକୁ full day route ଭାବେ ଦେଖନ୍ତୁ।',
      },
      {
        title: 'From Bhubaneswar',
        href: '/transport/from-bhubaneswar/',
        description: 'City-based practical planning ପାଇଁ।',
      },
    ],
  },
  {
    slug: 'nearby/odisha-state-museum',
    path: '/nearby/odisha-state-museum/',
    category: 'ନିକଟସ୍ଥ ସ୍ଥାନ',
    categoryEnglish: 'Nearby',
    priority: 'P1',
    title: 'ଧଉଳି ଓ Odisha State Museum | Dhauli and Odisha State Museum',
    description:
      'Nearby-route page pairing Dhauli with Odisha State Museum, especially useful for travellers who want historical depth or a weather-resilient extension.',
    h1: 'ଧଉଳି + Odisha State Museum',
    h1Alt: 'Dhauli and Odisha State Museum',
    intro:
      'ଏହି pairing pageର strength ହେଉଛି complementary learning value। Dhauli gives place-based memory; Odisha State Museum can extend historical understanding, especially when weather or energy makes only-open-air routing less ideal.',
    enIntro:
      'This page is a strong bridge between heritage interest and practical rainy-day or educational planning.',
    facts: [
      reviewedFact,
      { label: 'Best use', value: 'History extension or weather backup' },
      { label: 'Audience', value: 'Students, careful planners, rainy-day travellers' },
      { label: 'Reference', value: 'Odisha Tourism route context', href: goldenTriangleSource.url },
    ],
    sections: [
      {
        id: 'why-this-combination',
        eyebrow: 'ଶିକ୍ଷାମୂଲ୍ୟ · Why this combination',
        title: 'ଏହି pairing ଏତେ useful କାହିଁକି',
        paragraphs: [
          'Dhauliରେ you feel the landscape; museum extensionରେ you deepen context. ଏହା especially strong for travellers who want more than a short viewpoint-style stop.',
          'ଏହି page museumକୁ “nearby entertainment” ଭାବେ ନୁହେଁ, but learning-oriented extension ଭାବେ position କରିବା ଉଚିତ।',
        ],
      },
      {
        id: 'best-use-cases',
        eyebrow: 'ଠିକ୍ use case · Best use cases',
        title: 'Odisha State Museum pairing କେବେ ସବୁଠାରୁ ଭଲ କାମ କରେ',
        bullets: [
          'Rain-threat days when open-air pacing feels uncertain',
          'Student and education-oriented outings',
          'Travellers who prefer historical depth over multiple temple stops',
        ],
        paragraphs: [
          'ଏହା rainy-day itinerary page ପାଇଁ ମଧ୍ୟ future internal-link target ଭାବେ ଭଲ କାମ କରିବ।',
        ],
      },
      {
        id: 'how-to-position',
        eyebrow: 'ପେଜ୍ ପୋଜିସନିଂ · Positioning',
        title: 'Nearby page ଭାବେ museumକୁ କିପରି frame କରିବେ',
        cards: [
          {
            title: 'Good framing',
            text: 'A practical historical extension from Dhauli, especially for learners or unstable weather days.',
          },
          {
            title: 'Less useful framing',
            text: 'A must-do quick add-on for everyone visiting the pagoda.',
          },
          {
            title: 'Best links',
            text: 'Connect to history pages, seasonal planning, and museum-alternative itinerary pages.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Odisha State Museum କି Dhauli ସହ ଭଲ pair ହୁଏ?',
        a: 'ହଁ, especially historical and educational visitors ପାଇଁ।',
      },
      {
        q: 'ଏହା କି rainy-day backup ଭାବେ useful?',
        a: 'ହଁ, weather-sensitive planningରେ ଏହାର practical value ଅଛି।',
      },
    ],
    sources: [goldenTriangleSource, tourismHomeSource, dhauliSource],
    related: [
      {
        title: 'Best season to visit',
        href: '/visit/best-season/',
        description: 'Weather-based planningକୁ wider route options ସହ ଯୋଡନ୍ତୁ।',
      },
      {
        title: 'Kalinga War context',
        href: '/history/kalinga-war/',
        description: 'Landscape memory ଓ historical learningକୁ ଏକାସାଥି ପଢନ୍ତୁ।',
      },
    ],
  },
  {
    slug: 'food/vegetarian-breakfast',
    path: '/food/vegetarian-breakfast/',
    category: 'ଖାଦ୍ୟ',
    categoryEnglish: 'Food',
    priority: 'P1',
    title: 'ଧଉଳି ପାଖରେ vegetarian breakfast | Vegetarian Breakfast Near Dhauli',
    description:
      'Supplementary food page for vegetarian breakfast planning near Dhauli, intended as a careful spin-off from the main restaurants overview rather than a thin standalone list.',
    h1: 'Vegetarian breakfast',
    h1Alt: 'Vegetarian breakfast near Dhauli',
    intro:
      'ଏହି ପୃଷ୍ଠାର existence ନିଜେ ସାବଧାନତା ଚାହେ। Breakfast spin-off useful ହେବାକୁ ହେଲେ ଏହା main restaurants ପୃଷ୍ଠାର thin duplicate ହେବା ଉଚିତ ନୁହେଁ; ଏହାର ପାଖରେ ଏକ ସ୍ପଷ୍ଟ use case ଥିବା ଦରକାର: ସକାଳେ ଯିବାକୁ ଚାହୁଁଥିବା ଏମିତି ପଠକ, ଯେମାନେ Dhauli ପୂର୍ବରୁ କିମ୍ବା ପରେ ସରଳ vegetarian ଖାଦ୍ୟ ଚାହନ୍ତି।',
    enIntro:
      'This page should stay narrow, practical, and clearly secondary to the main food overview.',
    facts: [
      reviewedFact,
      { label: 'Best for', value: 'Morning visitors' },
      { label: 'Best use', value: 'Simple vegetarian pre-visit planning' },
      mapsFact,
    ],
    sections: [
      {
        id: 'why-this-page-can-work',
        eyebrow: 'ଅଲଗା intent · Separate intent',
        title: 'ଏହି breakfast page କେବେ justified ହୁଏ',
        paragraphs: [
          'ଯଦି ପଠକ specifically vegetarian breakfast query ନେଇ ଆସୁଛନ୍ତି, ତେବେ main restaurants pageରୁ narrower intent ଏଠାରେ ମିଳେ: early departure, simple meal, and not overshooting the visit schedule.',
          'କିନ୍ତୁ ପୃଷ୍ଠାଟି thin ହେଲେ ଏହାକୁ main food ପୃଷ୍ଠାକୁ fold back କରିଦେବା ଭଲ।',
        ],
      },
      {
        id: 'what-user-needs',
        eyebrow: 'ପ୍ରକୃତ ପ୍ରୟୋଜନ · What the user needs',
        title: 'ପଠକ ବାସ୍ତବରେ କଣ ଜାଣିବାକୁ ଚାହେ',
        bullets: [
          'Where to get a simple vegetarian meal without a big detour',
          'Whether breakfast fits better before departure or after the visit',
          'How to keep the morning plan light and realistic',
        ],
        paragraphs: [
          'Page tone neutral ହେବା ଉଚିତ; “best cafe” style copy ନୁହେଁ।',
        ],
      },
      {
        id: 'how-to-link',
        eyebrow: 'ଲିଙ୍କିଂ · Internal linking',
        title: 'ଏହି ପୃଷ୍ଠା କୁଣ୍ଡେ ପୃଷ୍ଠା ସହ ଭଲ ଯୋଡାଯାଏ',
        cards: [
          {
            title: 'Main food page',
            text: 'Must remain the primary hub so the breakfast page does not float alone.',
          },
          {
            title: 'From Bhubaneswar',
            text: 'Useful for travellers leaving the city in the morning.',
          },
          {
            title: 'Best season',
            text: 'Morning meal choices matter more in hotter months when early starts help.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'ଏହି ପୃଷ୍ଠା କି main restaurants ପୃଷ୍ଠାକୁ replace କରେ?',
        a: 'ନା। ଏହା narrower breakfast intent ପାଇଁ ଏକ secondary page।',
      },
      {
        q: 'ଯଦି verified breakfast options କମ ଥାଏ?',
        a: 'ତେବେ ଏହି contentକୁ main restaurants ପୃଷ୍ଠାରେ merge କରିଦେବା ଭଲ।',
      },
    ],
    sources: [tourismHomeSource, { label: 'Google Maps - Dhauli area anchor', url: entity.mapsUrl }],
    related: [
      {
        title: 'Restaurants near Dhauli',
        href: '/food/restaurants-near-dhauli/',
        description: 'ମୁଖ୍ୟ food hub ପୃଷ୍ଠାକୁ ପ୍ରଥମେ ଦେଖନ୍ତୁ।',
      },
      {
        title: 'From Bhubaneswar',
        href: '/transport/from-bhubaneswar/',
        description: 'Morning departure planning ସହ breakfast logicକୁ ଯୋଡନ୍ତୁ।',
      },
    ],
  },
  {
    slug: 'itineraries/dhauli-and-old-town-day',
    path: '/itineraries/dhauli-and-old-town-day/',
    category: 'ରୁଟ୍',
    categoryEnglish: 'Itineraries',
    priority: 'P1',
    title: 'ଧଉଳି ଓ Bhubaneswar Old Town day route | Dhauli and Old Town Day',
    description:
      'Full-day cultural route linking Dhauli with Bhubaneswar Old Town, designed for travellers who want a coherent city heritage day rather than isolated landmark stops.',
    h1: 'ଧଉଳି + Old Town day',
    h1Alt: 'Dhauli and Old Town day itinerary',
    intro:
      'ଏହି itinerary Bhubaneswar-based travellers ପାଇଁ ବହୁତ strong second-round ପୃଷ୍ଠା। ଏହା isolated site visitଗୁଡିକୁ ଏକ coherent cultural dayରେ ପରିଣତ କରେ।',
    enIntro:
      'This route is best for travellers who want a meaningful heritage day, not just a list of disconnected attractions.',
    facts: [
      reviewedFact,
      { label: 'Duration', value: 'Full day' },
      { label: 'Best for', value: 'Culture-focused city visitors' },
      { label: 'Core theme', value: 'Peace memory plus temple-city context' },
    ],
    sections: [
      {
        id: 'why-this-day-works',
        eyebrow: 'ଦିନର ଗଢନ · Why this day works',
        title: 'ଏହି day-routeର narrative strength କେଉଁଠି',
        paragraphs: [
          'Dhauli gives moral-historical framing and open landscape. Old Town adds density, sacred architecture, and urban heritage depth. Together they create a more satisfying Bhubaneswar day than random stop-hopping.',
          'ଏହି itinerary ପୃଷ୍ଠା ତେଣୁ search utility ଓ editorial depth ଦୁହେଁ ରଖେ।',
        ],
      },
      {
        id: 'how-to-pace-it',
        eyebrow: 'ପେସିଂ · Pacing',
        title: 'ଦିନଟିକୁ କିପରି pace କରିବେ',
        bullets: [
          'Start with one calm heritage anchor rather than trying to do too much too early.',
          'Keep Old Town as a meaningful second segment, not an afterthought.',
          'Build in food and rest so the later part of the day does not collapse into rushed viewing.',
        ],
        paragraphs: [
          'ଏହି ପୃଷ୍ଠା minute-by-minute schedule ଠାରୁ route logicକୁ ଅଧିକ ମହତ୍ତ୍ୱ ଦିଏ।',
        ],
      },
      {
        id: 'who-should-not-force-it',
        eyebrow: 'କେବେ କମାନ୍ତୁ · When to reduce scope',
        title: 'କେଉଁ ପଠକ ଏହାକୁ simplify କରିଦେବା ଉଚିତ',
        cards: [
          {
            title: 'Short stays',
            text: 'If you only have a few free hours, Dhauli alone or Old Town alone may work better.',
          },
          {
            title: 'Heat-sensitive groups',
            text: 'A full-day heritage route can feel much heavier in hotter conditions.',
          },
          {
            title: 'Mixed-age families',
            text: 'May enjoy a half-day pairing more than a full cultural day.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'ଧଉଳି ଓ Old Town ଏକଦିନରେ କରିପାରିବି କି?',
        a: 'ହଁ, ଏହା full-day cultural route ଭାବେ ଭଲ କାମ କରିପାରେ।',
      },
      {
        q: 'ଏହା casual sightseeing day କି deep heritage day?',
        a: 'ଏହା heritage-led day ପାଇଁ ଅଧିକ suitable। Casual short-trip visitors ଏହାକୁ କମାଇଦେବା ଭଲ।',
      },
    ],
    sources: [goldenTriangleSource, tourismHomeSource, dhauliSource],
    related: [
      {
        title: 'Dhauli and Lingaraj Temple',
        href: '/nearby/lingaraj-temple/',
        description: 'Old Town routeର ମୁଖ୍ୟ nearby pairing logic ପଢନ୍ତୁ।',
      },
      {
        title: 'Restaurants near Dhauli',
        href: '/food/restaurants-near-dhauli/',
        description: 'Longer day routeରେ meal planningକୁ ଯୋଡନ୍ତୁ।',
      },
    ],
  },
  {
    slug: 'itineraries/bhubaneswar-puri-via-dhauli',
    path: '/itineraries/bhubaneswar-puri-via-dhauli/',
    category: 'ରୁଟ୍',
    categoryEnglish: 'Itineraries',
    priority: 'P1',
    title: 'Bhubaneswar ଠାରୁ Puri ଯାଉଥିବା ବେଳେ Dhauli | Bhubaneswar to Puri via Dhauli',
    description:
      'Itinerary page for travellers considering Dhauli as a stop on the Bhubaneswar-to-Puri direction, focused on whether the stop genuinely fits rather than forcing it into every route.',
    h1: 'Bhubaneswar ଠାରୁ Puri via Dhauli',
    h1Alt: 'Bhubaneswar to Puri via Dhauli',
    intro:
      'ଏହି route ପୃଷ୍ଠା transactional ଭାବେ ଭଲ କାମ କରେ, କାରଣ ପଠକ clear movement intent ସହ ଆସନ୍ତି. କିନ୍ତୁ ଭଲ ପୃଷ୍ଠା ତେବେ ହୁଏ ଯେତେବେଳେ ଏହା “always stop here” ବୋଲି ନୁହେଁ, ବରଂ who should stop and who should keep moving କୁହେ।',
    enIntro:
      'This is a directional route page, not a promise that every transfer between the two cities should include Dhauli.',
    facts: [
      reviewedFact,
      { label: 'Best for', value: 'Road travellers between Bhubaneswar and Puri' },
      { label: 'Best use', value: 'Intentional cultural stop, not automatic detour' },
      mapsFact,
    ],
    sections: [
      {
        id: 'when-it-makes-sense',
        eyebrow: 'ଠିକ୍ ପରିସ୍ଥିତି · When it makes sense',
        title: 'କେବେ ଏହି stop ଯୋଡିବା ସତରେ ଭଲ',
        paragraphs: [
          'ଯଦି road trip flexible, departure calm, and the user wants one meaningful historical stop, Dhauli can work well in the Bhubaneswar-to-Puri direction.',
          'କିନ୍ତୁ tight hotel check-in, beach-day timing, କିମ୍ବା family fatigue ଥିଲେ ଏହା forced detour ହୋଇପାରେ।',
        ],
      },
      {
        id: 'how-to-keep-it-useful',
        eyebrow: 'ରୁଟ୍ ଉପଯୋଗୀ କରନ୍ତୁ · Keep it useful',
        title: 'ଏହି routeକୁ useful stop କରିବାର ଭାବନା',
        bullets: [
          'Treat Dhauli as one focused cultural break, not a half-finished sightseeing checklist.',
          'Avoid overloading the transfer day with too many add-ons.',
          'Use a shorter version of the visit if Puri remains the main destination that day.',
        ],
        paragraphs: [
          'ଏହି ପୃଷ୍ଠା Puri-bound travellersଙ୍କୁ route realism ଦେଲେ ହିଁ useful ହୁଏ।',
        ],
      },
      {
        id: 'who-should-skip',
        eyebrow: 'କେବେ skip କରିବେ · When to skip',
        title: 'କାହା ପାଇଁ ଏହା skip କରିଦେବା ଭଲ',
        cards: [
          {
            title: 'Late departures',
            text: 'A delayed start can make the stop feel rushed and unrewarding.',
          },
          {
            title: 'Children or tired groups',
            text: 'A cleaner transfer day may work better than one more cultural stop.',
          },
          {
            title: 'Puri-first priority',
            text: 'If the beach or evening plans matter more, Dhauli may be better on another day.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Bhubaneswar ଠାରୁ Puri ଯାଇଥିବା ବେଳେ Dhauli stop କରିବା ଭଲ କି?',
        a: 'Flexible road day ଓ cultural interest ଥିଲେ ହଁ; tight transfer dayରେ ସବୁବେଳେ ନୁହେଁ।',
      },
      {
        q: 'ଏହି routeରେ Dhauli full visit କରିବା ଉଚିତ କି?',
        a: 'ସବୁବେଳେ ନୁହେଁ। Transfer-day version often works better as a shorter focused stop.',
      },
    ],
    sources: [dhauliSource, tourismHomeSource, { label: 'Google Maps - Dhauli destination', url: entity.mapsUrl }],
    related: [
      {
        title: 'How long to spend',
        href: '/visit/how-long-to-spend/',
        description: 'Transfer-day stopର duration କିପରି କମାଇବେ।',
      },
      {
        title: 'Parking and drop-off',
        href: '/visit/parking-and-dropoff/',
        description: 'Road-trip users ପାଇଁ final approach planning।',
      },
    ],
  },
  {
    slug: 'itineraries/late-afternoon-light-show',
    path: '/itineraries/late-afternoon-light-show/',
    category: 'ରୁଟ୍',
    categoryEnglish: 'Itineraries',
    priority: 'P1',
    title: 'late afternoon Dhauli + light show itinerary | Late Afternoon Light Show Plan',
    description:
      'Itinerary page for travellers combining a late-afternoon Dhauli visit with the evening light and sound show, with clear guidance on timing risk and return planning.',
    h1: 'Late afternoon + light show',
    h1Alt: 'Late afternoon Dhauli and light show itinerary',
    intro:
      'ଏହି itinerary ପୃଷ୍ଠା Light Show ପୃଷ୍ଠାର natural next step। ପଠକ ଏଠାରେ generic show info ନୁହେଁ, ଏକ combined visit plan ଚାହେ: daylight view + show + workable return.',
    enIntro:
      'This page should help travellers judge whether the combination is elegant or unnecessarily fragile for their schedule.',
    facts: [
      reviewedFact,
      { label: 'Best for', value: 'Evening visitors based in Bhubaneswar' },
      { label: 'Core risk', value: 'Timing and return friction' },
      { label: 'Official anchor', value: 'Light & Sound Show info', href: lightShowSource.url },
    ],
    sections: [
      {
        id: 'why-this-itinerary-works',
        eyebrow: 'ଦୁଇ ଅନୁଭବ ଏକାସାଥି · Why it works',
        title: 'late-afternoon + show combination କାହିଁକି ଆକର୍ଷଣୀୟ',
        paragraphs: [
          'ଏହି combination visitorsକୁ two-layer experience ଦିଏ: first the site in daylight, then the evening narrative presentation. That makes the outing feel fuller than arriving only for the show.',
          'Search intent ଦୃଷ୍ଟିରୁ ଏହା strong itinerary topic, because it solves a specific scheduling question.',
        ],
      },
      {
        id: 'what-can-go-wrong',
        eyebrow: 'ଯେଉଁଠି ଭାଙ୍ଗିପାରେ · What can go wrong',
        title: 'କେଉଁ ସ୍ଥାନରେ ଏହି plan ଦୁର୍ବଳ ହୋଇଯାଏ',
        bullets: [
          'Arriving too late to enjoy the site calmly before the show',
          'Unclear seating or entry timing for the evening event',
          'Weak return planning after dark',
          'Overestimating how much of Dhauli can be comfortably covered before the event',
        ],
        paragraphs: [
          'ଏହି ପୃଷ୍ଠାର honesty ଏଠିରେ ରହେ: it should help users avoid a brittle schedule, not push the combination for everyone.',
        ],
      },
      {
        id: 'best-user-fit',
        eyebrow: 'କାହା ପାଇଁ · Best fit',
        title: 'ଏହି itinerary କାହା ପାଇଁ ସର୍ବଶ୍ରେଷ୍ଠ',
        cards: [
          {
            title: 'Bhubaneswar-based travellers',
            text: 'Best fit if they have a relaxed evening and simple transport back.',
          },
          {
            title: 'History-minded visitors',
            text: 'Works well if they want to experience the site first and the projection second.',
          },
          {
            title: 'Tight-schedule travellers',
            text: 'Often better off choosing only the show or a separate daytime visit.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Light show ପୂର୍ବରୁ ଦିନବେଳା Dhauli visit ଯୋଡିପାରିବି କି?',
        a: 'ହଁ, କିନ୍ତୁ calm pacing ଓ clear return planning ଥିଲେ ଏହା ସବୁଠାରୁ ଭଲ କାମ କରେ।',
      },
      {
        q: 'ଏହା ସବୁଠାରୁ ଭଲ option କି?',
        a: 'ସବୁଙ୍କ ପାଇଁ ନୁହେଁ। Tight schedule କିମ୍ବା uncertain transport ଥିଲେ ଏହା fragile ହୋଇପାରେ।',
      },
    ],
    sources: [lightShowSource, dhauliSource, { label: 'Google Maps - Dhauli anchor', url: entity.mapsUrl }],
    related: [
      {
        title: 'Light & Sound Show',
        href: '/visit/light-and-sound-show/',
        description: 'Event-specific timing ଓ verification details ପୂର୍ବରୁ ପଢନ୍ତୁ।',
      },
      {
        title: 'Parking and drop-off',
        href: '/visit/parking-and-dropoff/',
        description: 'Evening arrival ଓ departure friction କମାଇବା ପାଇଁ।',
      },
    ],
  },
  {
    slug: 'history/daya-river-and-memory',
    path: '/history/daya-river-and-memory/',
    category: 'ଇତିହାସ',
    categoryEnglish: 'History',
    priority: 'P2',
    title: 'ଦୟା ନଦୀ ଓ ଯୁଦ୍ଧ ସ୍ମୃତି | Daya River and Memory at Dhauli',
    description:
      'Conditional history page about the Daya River and the memory of Kalinga, written to distinguish place memory, later storytelling, and what a visitor can responsibly say on site.',
    h1: 'ଦୟା ନଦୀ ଓ ସ୍ମୃତି',
    h1Alt: 'Daya River and memory',
    intro:
      'ଏହି ପୃଷ୍ଠା third-round topic ଭାବେ ଯୋଗ୍ୟ, କାରଣ Daya River narrative ଧଉଳିର ଲୋକପ୍ରିୟ imaginationର ଅଂଶ ହେଲେ ମଧ୍ୟ ଏଠାରେ ଭାଷା ବହୁତ ସାବଧାନ ହେବା ଦରକାର।',
    enIntro:
      'This page should stay interpretive and memory-focused, not overclaim exact battlefield geography.',
    facts: [
      reviewedFact,
      { label: 'Status', value: 'Conditional page: memory-heavy topic' },
      { label: 'Best use', value: 'Context after Kalinga War page' },
      mapsFact,
    ],
    sections: [
      {
        id: 'why-this-is-p2',
        eyebrow: 'ସାବଧାନ ଟପିକ୍ · Why this is P2',
        title: 'ଏହାକୁ ପରେ କାହିଁକି ରଖାଗଲା',
        paragraphs: [
          'Daya River ପୃଷ୍ଠା ଉପକାରୀ ହୋଇପାରେ, କିନ୍ତୁ ତେବେ ମାତ୍ର ଯେତେବେଳେ ଏହା ଅତି-ନିଶ୍ଚିତ storytellingରୁ ଦୂରେ ରହେ। ଏହି topic ସହଜରେ folklore, later memory, and battlefield certaintyକୁ ଏକାକାର କରିଦିଏ।',
          'ସେଥିପାଇଁ ଏହା P2: material ଅଛି, କିନ୍ତୁ ପୃଷ୍ଠାଟିକୁ memory, interpretation, ଓ caution ମାଧ୍ୟମରେ ଫ୍ରେମ୍ କରିବା ଦରକାର।',
        ],
      },
      {
        id: 'how-to-write-it',
        eyebrow: 'ସଠିକ୍ ଭାଷା · How to write it',
        title: 'ଠିକ୍ ପୃଷ୍ଠାଭାଷା କେମିତି ହେବା ଉଚିତ',
        bullets: [
          'Use “associated with”, “remembered through”, and “interpreted as” where appropriate.',
          'Avoid turning current viewpoints into precise battle observation claims.',
          'Keep river landscape meaning separate from verified archaeological statements.',
        ],
        paragraphs: [
          'ଏହି ପ୍ରକାର ପୃଷ୍ଠାର ମୂଲ୍ୟ ନାଟକୀୟତାରେ ନୁହେଁ, ସଠିକତାରେ ଅଛି।',
        ],
      },
      {
        id: 'best-linking',
        eyebrow: 'ଭଲ ଯୋଡଣା · Best linking',
        title: 'କେଉଁ ପୃଷ୍ଠା ସହ ଏହା ଭଲ ଜୁଡେ',
        cards: [
          {
            title: 'Kalinga War',
            text: 'Acts as a softer follow-up about landscape memory after the main war-context page.',
          },
          {
            title: '2 hour itinerary',
            text: 'Useful when a route includes a reflective river-facing pause.',
          },
          {
            title: 'Rainy-day alternative',
            text: 'Can contrast outdoor memory-reading with indoor history alternatives.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'ଏହି page କି battlefield location proof ଦେଏ?',
        a: 'ନା। ଏହା landscape memory ଓ interpretationକୁ responsible languageରେ ବୁଝାଏ।',
      },
      {
        q: 'ଏହାକୁ ପ୍ରଥମ ଇତିହାସ page ଭାବେ ପଢିବା ଉଚିତ କି?',
        a: 'ସାଧାରଣତଃ ନୁହେଁ। Kalinga War page ଓ Ashoka-after-Kalinga page ପରେ ଏହା ଅଧିକ ଭଲ କାମ କରେ।',
      },
    ],
    sources: [dhauliSource, tourismHomeSource, { label: 'Google Maps - Daya-side landscape anchor', url: entity.mapsUrl }],
    related: [
      {
        title: 'Kalinga War historical context',
        href: '/history/kalinga-war/',
        description: 'ପ୍ରଥମେ ମୂଳ ଇତିହାସିକ framing ପଢନ୍ତୁ।',
      },
      {
        title: 'Ashoka after Kalinga',
        href: '/history/ashoka-after-kalinga/',
        description: 'ସ୍ମୃତିକୁ moral interpretation ସହ ଯୋଡନ୍ତୁ।',
      },
    ],
  },
  {
    slug: 'transport/from-puri',
    path: '/transport/from-puri/',
    category: 'ଯାତାୟାତ',
    categoryEnglish: 'Transport',
    priority: 'P2',
    title: 'Puri ଠାରୁ ଧଉଳି କିପରି ଯିବେ | From Puri to Dhauli',
    description:
      'Conditional transport page for travellers coming from Puri to Dhauli, focused on whether the stop is worth making on the day rather than presenting it as a default transfer move.',
    h1: 'Puri ଠାରୁ ଧଉଳି',
    h1Alt: 'From Puri to Dhauli',
    intro:
      'ଏହି route page useful ହୋଇପାରେ, କିନ୍ତୁ ଏହା always-on demand topic ନୁହେଁ। Puri-based travellers ପାଇଁ Dhauli କେବେ meaningful stop ହୁଏ ଏବଂ କେବେ extra detour ହୋଇଯାଏ, ସେହି distinction ହିଁ ଏହାର ମୂଲ୍ୟ।',
    enIntro:
      'This page should help travellers decide whether Dhauli fits the day, not force the route into every Puri itinerary.',
    facts: [
      reviewedFact,
      { label: 'Status', value: 'Conditional route page' },
      { label: 'Best for', value: 'Road travellers with flexible timing' },
      mapsFact,
    ],
    sections: [
      {
        id: 'why-it-is-p2',
        eyebrow: 'ଚାହିଦା ଭିନ୍ନ · Why this is P2',
        title: 'ଏହି transport page ଦ୍ୱିତୀୟ ପର୍ଯ୍ୟାୟ ପରେ କାହିଁକି',
        paragraphs: [
          'Puri-to-Dhauli intent exists, but it is more conditional than Bhubaneswar-origin traffic. ଅନେକ users ପାଇଁ main day goal remains Puri, so Dhauli must justify itself as a real stop.',
          'ସେଥିପାଇଁ ଏହି page stop-worthiness ଉପରେ ଅଧିକ ଜୋର ଦିଏ, not only movement mechanics.',
        ],
      },
      {
        id: 'when-it-works',
        eyebrow: 'ଠିକ୍ ସମୟ · When it works',
        title: 'କେବେ ଏହି route practical ହୁଏ',
        bullets: [
          'When the day is already road-based and culturally focused',
          'When travellers want one meaningful stop rather than only a transfer',
          'When timing is relaxed enough to avoid a rushed arrival',
        ],
        paragraphs: [
          'ଏହା transfer-day realism page ଭାବେ useful ହେବା ଉଚିତ।',
        ],
      },
      {
        id: 'when-to-skip',
        eyebrow: 'କେବେ ଛାଡନ୍ତୁ · When to skip',
        title: 'କେଉଁ ପଠକ ଏହି stop ନ କରିଲେ ଭଲ',
        cards: [
          {
            title: 'Beach-priority day',
            text: 'If Puri itself is the focus, Dhauli may feel like a distraction rather than an enhancement.',
          },
          {
            title: 'Tired family groups',
            text: 'Transfer fatigue can make the stop feel thinner than expected.',
          },
          {
            title: 'Late departure',
            text: 'A late start makes the visit more fragile and less rewarding.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Puri ଠାରୁ Dhauli ଯିବା worth it କି?',
        a: 'Flexible cultural road day ଥିଲେ ହଁ; but it is not automatically the best use of every Puri day.',
      },
      {
        q: 'ଏହାକୁ କେଉଁ page ସହ ଯୋଡିବା ଭଲ?',
        a: 'Bhubaneswar-to-Puri via Dhauli itinerary ଓ How long to spend pages ସହ।',
      },
    ],
    sources: [dhauliSource, tourismHomeSource, { label: 'Google Maps - Dhauli route anchor', url: entity.mapsUrl }],
    related: [
      {
        title: 'Bhubaneswar to Puri via Dhauli',
        href: '/itineraries/bhubaneswar-puri-via-dhauli/',
        description: 'Direction-based route logic ପ୍ରଥମେ ଦେଖନ୍ତୁ।',
      },
      {
        title: 'How long to spend',
        href: '/visit/how-long-to-spend/',
        description: 'Puri-side stopର duration କେତେ ରଖିବେ।',
      },
    ],
  },
  {
    slug: 'nearby/mukteswar-rajarani-temples',
    path: '/nearby/mukteswar-rajarani-temples/',
    category: 'ନିକଟସ୍ଥ ସ୍ଥାନ',
    categoryEnglish: 'Nearby',
    priority: 'P2',
    title: 'ଧଉଳି ଓ Mukteswar-Rajarani temples | Dhauli with Mukteswar and Rajarani',
    description:
      'Conditional nearby-route page for travellers combining Dhauli with Mukteswar and Rajarani temples as part of a broader Bhubaneswar architecture-focused day.',
    h1: 'ଧଉଳି + Mukteswar + Rajarani',
    h1Alt: 'Dhauli with Mukteswar and Rajarani temples',
    intro:
      'ଏହି page nearby walk-up guide ନୁହେଁ। ଏହା architecture-minded travellers ପାଇଁ a wider Bhubaneswar route idea, ଯାହା Dhauliକୁ temple-city design history ସହ ଯୋଡିଥାଏ।',
    enIntro:
      'This page works only when positioned as a broader city architecture route, not as a casual “nearby” stop.',
    facts: [
      reviewedFact,
      { label: 'Status', value: 'Conditional wider-route page' },
      { label: 'Best for', value: 'Architecture-focused visitors' },
      { label: 'Reference', value: 'Golden Triangle route context', href: goldenTriangleSource.url },
    ],
    sections: [
      {
        id: 'why-it-is-conditional',
        eyebrow: 'ଅଧିକ ବ୍ୟାପକ ରୁଟ୍ · Why conditional',
        title: 'ଏହାକୁ nearby categoryରେ ରଖିଲେ ମଧ୍ୟ ସାବଧାନ କାହିଁକି',
        paragraphs: [
          'Mukteswar ଓ Rajarani temples genuine cultural value ରଖେ, but this is not a short “after Dhauli just walk over” kind of page. It belongs to the wider city-heritage layer.',
          'ତେଣୁ pageର wording clearly state କରିବା ଉଚିତ ଯେ ଏହା extended architecture route, not immediate adjacency.',
        ],
      },
      {
        id: 'who-should-use-it',
        eyebrow: 'କାହା ପାଇଁ · Who should use it',
        title: 'କେଉଁ ପଠକ ପାଇଁ ଏହା useful',
        bullets: [
          'Travellers interested in Bhubaneswar temple architecture',
          'Visitors already planning a full or nearly full heritage day',
          'Repeat visitors who want more depth than a simple Dhauli-only outing',
        ],
        paragraphs: [
          'ଏହି audience narrow ଥିବାରୁ page P2ରେ ରଖିବା ଠିକ୍।',
        ],
      },
      {
        id: 'best-links',
        eyebrow: 'ଭଲ ଯୋଡାଣା · Best linking',
        title: 'କେଉଁ pages ସହ ଏହା ଜୁଡିଲେ ସବୁଠାରୁ ଭଲ',
        cards: [
          {
            title: 'Old Town day',
            text: 'Makes the most sense as a richer extension of the full-day city heritage route.',
          },
          {
            title: 'Peace pagoda symbols',
            text: 'Useful for travellers comparing symbolic monument design with temple architecture.',
          },
          {
            title: 'Lingaraj Temple',
            text: 'Strengthens the Old Town architectural cluster.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'ଏହା କି Dhauli ପାଖରେ quick add-on page?',
        a: 'ନା। ଏହା wider Bhubaneswar architecture route ପାଇଁ ଅଧିକ suitable।',
      },
      {
        q: 'ଏହି page କେଉଁ users ପାଇଁ ସବୁଠାରୁ ଭଲ?',
        a: 'Temple-architecture interest ଥିବା full-day cultural visitors ପାଇଁ।',
      },
    ],
    sources: [goldenTriangleSource, tourismHomeSource, dhauliSource],
    related: [
      {
        title: 'Dhauli and Old Town day',
        href: '/itineraries/dhauli-and-old-town-day/',
        description: 'ଏହି wider city-heritage routeର ମୁଖ୍ୟ itinerary।',
      },
      {
        title: 'Dhauli and Lingaraj Temple',
        href: '/nearby/lingaraj-temple/',
        description: 'Old Town clusterର stronger nearby pair page।',
      },
    ],
  },
  {
    slug: 'nearby/pipili-applique-market',
    path: '/nearby/pipili-applique-market/',
    category: 'ନିକଟସ୍ଥ ସ୍ଥାନ',
    categoryEnglish: 'Nearby',
    priority: 'P2',
    title: 'ଧଉଳି ଓ Pipili applique market | Dhauli and Pipili Applique Market',
    description:
      'Conditional route page connecting Dhauli with Pipili applique shopping as a culture-and-craft direction rather than a guaranteed must-do extension.',
    h1: 'ଧଉଳି + Pipili applique market',
    h1Alt: 'Dhauli and Pipili applique market',
    intro:
      'ଏହି page route-interest topic, not core monument-planning topic. Dhauliକୁ Pipili craft direction ସହ ଯୋଡିହେବ, କିନ୍ତୁ only when the traveller actually wants a culture-and-shopping extension.',
    enIntro:
      'This is a selective route page, not a universal “nearby attraction” recommendation.',
    facts: [
      reviewedFact,
      { label: 'Status', value: 'Conditional culture-and-craft route' },
      { label: 'Best for', value: 'Road travellers interested in handicraft stops' },
      mapsFact,
    ],
    sections: [
      {
        id: 'why-this-is-p2',
        eyebrow: 'ଚୟନମୂଳକ ରୁଟ୍ · Why P2',
        title: 'ଏହି topic ପ୍ରଥମ priority କାହିଁକି ନୁହେଁ',
        paragraphs: [
          'Most Dhauli visitors are solving history, timing, or transport questions first. Pipili route intent is narrower and more preference-driven, which makes it a better P2 expansion topic.',
          'Page value ରହିଛି culture + shopping route logicରେ, not generic nearby marketing.',
        ],
      },
      {
        id: 'who-it-suits',
        eyebrow: 'କାହା ପାଇଁ · Who it suits',
        title: 'ଏହି add-on କେଉଁ ପଠକ ପାଇଁ ଭଲ',
        bullets: [
          'Travellers already doing a road-based day toward Puri-side directions',
          'Visitors interested in local craft rather than only monuments',
          'Groups happy to trade time for a more varied outing',
        ],
        paragraphs: [
          'ଏହି pageକୁ mandatory craft stop ଭାବେ position କରିବା ଭଲ ନୁହେଁ।',
        ],
      },
      {
        id: 'best-positioning',
        eyebrow: 'ପୋଜିସନିଂ · Positioning',
        title: 'ଏହି pageକୁ କିପରି useful ରଖିବେ',
        cards: [
          {
            title: 'Good framing',
            text: 'A possible route extension for travellers who want culture plus handicraft interest.',
          },
          {
            title: 'Bad framing',
            text: 'A default nearby stop for everyone visiting Dhauli.',
          },
          {
            title: 'Best pair',
            text: 'Works best with Puri-direction itinerary pages, not core on-site planning pages.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Pipili কি Dhauli visit ପରେ ସବୁଠାରୁ obvious next stop କି?',
        a: 'ନା। ଏହା interest-based extension, not a default follow-up for every traveller.',
      },
      {
        q: 'ଏହି page କୁଣ୍ଡେ route ସହ ଅଧିକ ଭଲ କାମ କରେ?',
        a: 'Bhubaneswar-to-Puri direction pages ଓ craft-interested road trips ସହ।',
      },
    ],
    sources: [tourismHomeSource, goldenTriangleSource, { label: 'Google Maps - Dhauli anchor', url: entity.mapsUrl }],
    related: [
      {
        title: 'Bhubaneswar to Puri via Dhauli',
        href: '/itineraries/bhubaneswar-puri-via-dhauli/',
        description: 'Puri-direction road logic ପ୍ରଥମେ ପଢନ୍ତୁ।',
      },
      {
        title: 'From Puri',
        href: '/transport/from-puri/',
        description: 'Puri-side movement intent ପାଇଁ transport framing।',
      },
    ],
  },
  {
    slug: 'nearby/udayagiri-khandagiri-caves',
    path: '/nearby/udayagiri-khandagiri-caves/',
    category: 'ନିକଟସ୍ଥ ସ୍ଥାନ',
    categoryEnglish: 'Nearby',
    priority: 'P2',
    title: 'ଧଉଳି ଓ Udayagiri-Khandagiri caves | Dhauli and Udayagiri Khandagiri',
    description:
      'Conditional caves-and-heritage route page for travellers who want to pair Dhauli with other major ancient remains around Bhubaneswar.',
    h1: 'ଧଉଳି + Udayagiri-Khandagiri',
    h1Alt: 'Dhauli and Udayagiri-Khandagiri caves',
    intro:
      'ଏହି page deep-history audience ପାଇଁ interesting ହୋଇପାରେ, କିନ୍ତୁ it is a broader ancient-sites route, not an immediate nearby convenience page. ସେଥିପାଇଁ ଏହା P2ରେ ଫିଟ୍ କରେ।',
    enIntro:
      'This page is best for serious heritage visitors who want a larger archaeological day around Bhubaneswar.',
    facts: [
      reviewedFact,
      { label: 'Status', value: 'Conditional ancient-sites route' },
      { label: 'Best for', value: 'Deep heritage visitors' },
      { label: 'Reference', value: 'Golden Triangle route context', href: goldenTriangleSource.url },
    ],
    sections: [
      {
        id: 'why-it-is-not-core',
        eyebrow: 'ବିସ୍ତୃତ ଐତିହ୍ୟ ରୁଟ୍ · Why not core',
        title: 'ଏହି route strong ହେଲେ ମଧ୍ୟ core page କାହିଁକି ନୁହେଁ',
        paragraphs: [
          'Udayagiri-Khandagiri caves are meaningful, but this route asks for more time, more energy, and a more archaeology-oriented day than most first-wave Dhauli visitors need.',
          'ତେଣୁ this page should target heritage depth, not mainstream convenience.',
        ],
      },
      {
        id: 'who-should-do-it',
        eyebrow: 'ଠିକ୍ ପଠକ · Right audience',
        title: 'କାହା ପାଇଁ ଏହି pairing ବାସ୍ତବରେ ଭଲ',
        bullets: [
          'Repeat visitors who already know Bhubaneswar basics',
          'Travellers building a full archaeology-focused day',
          'Visitors who prefer ancient remains over shopping or softer cultural add-ons',
        ],
        paragraphs: [
          'ଏହା family-friendly casual route ନୁହେଁ; wording ଏହାକୁ ସ୍ପଷ୍ଟ କରିବା ଉଚିତ।',
        ],
      },
      {
        id: 'best-internal-use',
        eyebrow: 'ଭିତରିଣ ଯୋଜନା · Internal use',
        title: 'କେଉଁ internal links ସହ ଏହା ଭଲ ହୁଏ',
        cards: [
          {
            title: 'Kalinga War',
            text: 'Use as part of a deeper ancient-history cluster rather than standalone discovery.',
          },
          {
            title: 'Ashokan rock edicts',
            text: 'Connects one ancient heritage stop to another archaeology-oriented day plan.',
          },
          {
            title: 'Old Town day',
            text: 'Acts as an alternative to temple-heavy city heritage routes.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'ଏହା କି easy nearby add-on ନା ପୂର୍ଣ୍ଣ heritage route?',
        a: 'ଏହା broader heritage route ଭାବେ ଅଧିକ suitable, easy nearby add-on ଭାବେ ନୁହେଁ।',
      },
      {
        q: 'କେଉଁ users ଏହି pageକୁ ignore କରିପାରନ୍ତି?',
        a: 'Short-stay travellers, tired family groups, ଓ low-energy sightseeing days ପାଇଁ ଏହା ଅତିରିକ୍ତ ହୋଇପାରେ।',
      },
    ],
    sources: [goldenTriangleSource, tourismHomeSource, dhauliSource],
    related: [
      {
        title: 'Ashokan rock edicts',
        href: '/heritage/ashokan-rock-edicts/',
        description: 'Ancient evidence-first clusterର ମୁଖ୍ୟ Dhauli page।',
      },
      {
        title: 'Dhauli and Old Town day',
        href: '/itineraries/dhauli-and-old-town-day/',
        description: 'Temple-heavy alternativeରେ ପରିବର୍ତ୍ତୀ option।',
      },
    ],
  },
  {
    slug: 'food/odia-lunch-after-visit',
    path: '/food/odia-lunch-after-visit/',
    category: 'ଖାଦ୍ୟ',
    categoryEnglish: 'Food',
    priority: 'P2',
    title: 'ଧଉଳି ପରେ Odia lunch | Odia Lunch After Visiting Dhauli',
    description:
      'Conditional food page about arranging an Odia lunch after visiting Dhauli, designed to be useful only when route context and verifiable meal options are strong enough.',
    h1: 'ଧଉଳି ପରେ Odia lunch',
    h1Alt: 'Odia lunch after visiting Dhauli',
    intro:
      'ଏହି page appealing ଲାଗିପାରେ, କିନ୍ତୁ useful ହେବାକୁ ହେଲେ it needs genuine route and cuisine value. ନହେଲେ ଏହା main restaurants pageର thin variant ହୋଇଯିବ।',
    enIntro:
      'This is a P2 food page because it depends heavily on real route fit and sufficiently verified options.',
    facts: [
      reviewedFact,
      { label: 'Status', value: 'Conditional food spin-off' },
      { label: 'Best for', value: 'Travellers seeking local lunch after Dhauli' },
      mapsFact,
    ],
    sections: [
      {
        id: 'why-it-needs-proof',
        eyebrow: 'ତଥ୍ୟ ଦରକାର · Why it needs proof',
        title: 'ଏହି lunch page ଭଲ ହେବା ପାଇଁ କଣ ଦରକାର',
        paragraphs: [
          'Cuisine-specific page ତେବେ useful ହୁଏ ଯେତେବେଳେ it can say more than “eat lunch somewhere nearby”. It needs route logic, meal timing, and enough confidence in the type of food users can actually expect.',
          'ସେଥିପାଇଁ Odia lunch page should stay conditional until the supporting food data is solid enough.',
        ],
      },
      {
        id: 'who-should-use-it',
        eyebrow: 'ଠିକ୍ ପଠକ · Best audience',
        title: 'କାହା ପାଇଁ ଏହା meaningful',
        bullets: [
          'Culture-seeking travellers who want food to continue the regional experience',
          'Longer city or half-day routes where lunch is already part of the plan',
          'Visitors returning toward Bhubaneswar rather than rushing onward immediately',
        ],
        paragraphs: [
          'ଏହା universal lunch page ନୁହେଁ; it is a themed route-food page.',
        ],
      },
      {
        id: 'when-to-merge',
        eyebrow: 'ମିଶାଇଦିଅନ୍ତୁ · When to merge back',
        title: 'କେବେ ଏହି pageକୁ main food hubରେ merge କରିଦେବା ଭଲ',
        cards: [
          {
            title: 'Too little data',
            text: 'If there are not enough verifiable and distinct options, this should not stand alone.',
          },
          {
            title: 'Weak route logic',
            text: 'If the page cannot say where in the journey this lunch actually fits, it becomes thin content.',
          },
          {
            title: 'Best fallback',
            text: 'Keep the lunch guidance inside the main restaurants page until the topic can support itself.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'ଏହି page କି main restaurants pageକୁ replace କରିବା ଉଚିତ?',
        a: 'ନା। ଏହା only when supported by strong local-lunch content should stand as its own page.',
      },
      {
        q: 'ଏହା କେଉଁ itinerary ସହ ଅଧିକ ଭଲ କାମ କରେ?',
        a: 'Old Town day, Hirapur half-day, ଓ city-return routes ସହ।',
      },
    ],
    sources: [tourismHomeSource, { label: 'Google Maps - Dhauli area anchor', url: entity.mapsUrl }],
    related: [
      {
        title: 'Restaurants near Dhauli',
        href: '/food/restaurants-near-dhauli/',
        description: 'Main food hub page ପ୍ରଥମେ ଦେଖନ୍ତୁ।',
      },
      {
        title: 'Dhauli and Old Town day',
        href: '/itineraries/dhauli-and-old-town-day/',
        description: 'Longer day routeରେ lunch placement କେଉଁଠି ହୋଇପାରେ।',
      },
    ],
  },
  {
    slug: 'food/tea-and-cafes',
    path: '/food/tea-and-cafes/',
    category: 'ଖାଦ୍ୟ',
    categoryEnglish: 'Food',
    priority: 'P2',
    title: 'ଧଉଳି ପାଖରେ tea ଓ cafes | Tea and Cafes Near Dhauli',
    description:
      'Conditional food page for travellers looking for tea, coffee, or a short rest after Dhauli, written to stay useful only when it can offer more than a generic cafe list.',
    h1: 'Tea ଓ cafes',
    h1Alt: 'Tea and cafes near Dhauli',
    intro:
      'Tea-and-cafes ପୃଷ୍ଠା ଯଦି ଯାତ୍ରାର ସତ୍ୟ ପ୍ରୟୋଜନ ସହ ଯୋଡା ନଥାଏ, ସହଜରେ filler ହୋଇଯାଏ। ସେଥିପାଇଁ ଏହି topic P2ରେ ଠିକ୍ ଫିଟ୍ କରେ: ଏହା ଉପକାରୀ ହୋଇପାରେ, କିନ୍ତୁ practical rest-stop need ସ୍ପଷ୍ଟ ହେଲେ ମାତ୍ର।',
    enIntro:
      'This page should solve a short-break need, not merely add another weak food subcategory.',
    facts: [
      reviewedFact,
      { label: 'Status', value: 'Conditional rest-stop page' },
      { label: 'Best for', value: 'Short-break travellers' },
      mapsFact,
    ],
    sections: [
      {
        id: 'why-this-can-be-thin',
        eyebrow: 'thin ହେବାର ଝୁକି · Risk of thin content',
        title: 'ଏହି ପୃଷ୍ଠା କେମିତି ପତଳା ବିଷୟବସ୍ତୁ ହୋଇଯାଇପାରେ',
        paragraphs: [
          'ଯଦି ପୃଷ୍ଠାଟି କେବଳ “ପାଖରେ tea କିମ୍ବା coffee ମିଳିବ” କୁହେ, ତେବେ main restaurants hubଠାରୁ ବେଶି କିଛି ଯୋଡେ ନାହିଁ। ଏହା ଉପକାରୀ ହୁଏ ଯେତେବେଳେ quick refreshment intent ଓ proper meal intentକୁ ସ୍ପଷ୍ଟ ଭାବେ ଅଲଗା କରେ।',
          'ସେହି ତଫାତ ହିଁ ଏହି ପୃଷ୍ଠା ବଞ୍ଚି ରହିବାର ପରୀକ୍ଷା।',
        ],
      },
      {
        id: 'good-use-case',
        eyebrow: 'ଠିକ୍ use case · Good use case',
        title: 'ଏହି ପୃଷ୍ଠା କେବେ ଭଲ କାମ କରେ',
        bullets: [
          'ଛୋଟ Dhauli stop ପରେ, ଯେତେବେଳେ ପଠକ ପୁରା ଭୋଜନ ନୁହେଁ, କେବଳ ପାନୀୟ ଓ ଅଲ୍ପ ବିଶ୍ରାମ ଚାହେ',
          'ନିଜେ ଗୋଟିଏ destination ଭାବରେ ନୁହେଁ, ସହରକୁ ଫେରିବା ବେଳେ ଛୋଟ ବିରାମ ଭାବେ',
          'ଯେଉଁ mixed scheduleରେ ପୁରା ମଧ୍ୟାହ୍ନ ଭୋଜନ ବହୁତ heavy କିମ୍ବା slow ହୋଇଯାଏ',
        ],
        paragraphs: [
          'ଏହା ଯଦି ଯାତ୍ରାକୁ ଥୋଡା ହଳକା କରାଇବା ପାଇଁ ଏକ practical reset ପୃଷ୍ଠା ଭାବେ ଫ୍ରେମ୍ ହୁଏ, ତେବେ ଭଲ କାମ କରେ।',
        ],
      },
      {
        id: 'best-fallback',
        eyebrow: 'fallback · Best fallback',
        title: 'ଦୁର୍ବଳ ତଥ୍ୟ ଥିଲେ କଣ କରିବେ',
        cards: [
          {
            title: 'Merge strategy',
            text: 'Fold tea-and-cafe guidance back into the main restaurants page until the subtopic grows stronger.',
          },
          {
            title: 'Keep neutral',
            text: 'Avoid “best cafe” language when the site is meant to stay independent and non-commercial.',
          },
          {
            title: 'Stay route-based',
            text: 'The page should explain when a short refreshment stop actually helps the journey.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'ଏହି ପୃଷ୍ଠା କି main food pageଠାରୁ ଅଲଗା ରଖିବା ଉଚିତ?',
        a: 'ସେତେବେଳେ ମାତ୍ର ଯେତେବେଳେ ଏହା ଅଲଗା short-break intentକୁ ପର୍ଯ୍ୟାପ୍ତ supporting information ସହ ସତ୍ୟରେ ସେବା କରିପାରେ।',
      },
      {
        q: 'Tea-and-cafes ପୃଷ୍ଠାର best use case କଣ?',
        a: 'ରୁଟ୍‌ର ଗୋଟିଏ ଅଂଶ ପରେ କିମ୍ବା ମଧ୍ୟରେ ଛୋଟ rest-stop ଆବଶ୍ୟକ ଥିଲେ, ପୁରା dining plan ପାଇଁ ନୁହେଁ।',
      },
    ],
    sources: [tourismHomeSource, { label: 'Google Maps - Dhauli area anchor', url: entity.mapsUrl }],
    related: [
      {
        title: 'Restaurants near Dhauli',
        href: '/food/restaurants-near-dhauli/',
        description: 'Main food hub pageର broader meal options ପ୍ରଥମେ ଦେଖନ୍ତୁ।',
      },
      {
        title: 'Photography and sunset',
        href: '/visit/photography-and-sunset/',
        description: 'Late-light visit ପରେ short refreshment logic କେଉଁଠି ଫିଟ୍ କରେ।',
      },
    ],
  },
  {
    slug: 'itineraries/rainy-day-museum-alternative',
    path: '/itineraries/rainy-day-museum-alternative/',
    category: 'ରୁଟ୍',
    categoryEnglish: 'Itineraries',
    priority: 'P2',
    title: 'ବର୍ଷା ଦିନରେ Dhauliର ବିକଳ୍ପ route | Rainy Day Museum Alternative',
    description:
      'Conditional itinerary page for travellers whose Dhauli plans are affected by rain, guiding them toward a museum-oriented alternative rather than a compromised outdoor visit.',
    h1: 'ବର୍ଷା ଦିନର ବିକଳ୍ପ route',
    h1Alt: 'Rainy day museum alternative',
    intro:
      'ଏହି itinerary ବହୁତ practical ହୋଇପାରେ, କିନ୍ତୁ ସେତେବେଳେ ମାତ୍ର ଯେତେବେଳେ siteରେ weather ଓ museum pairingsକୁ ସମର୍ଥନ କରୁଥିବା ପର୍ଯ୍ୟାପ୍ତ ପୃଷ୍ଠା ଥାଏ। ସେହିକାରଣରୁ ଏହା earlier waves ଠାରୁ P2ରେ ଭଲ ଫିଟ୍ କରେ।',
    enIntro:
      'This page helps users preserve the value of the day when outdoor conditions make Dhauli less comfortable or less rewarding.',
    facts: [
      reviewedFact,
      { label: 'Status', value: 'Conditional weather itinerary' },
      { label: 'Best for', value: 'Rain-threat or unstable-weather planning' },
      { label: 'Core pairing', value: 'Museum-led fallback route' },
    ],
    sections: [
      {
        id: 'why-this-matters',
        eyebrow: 'weather logic · Why this matters',
        title: 'ଏହି itinerary ପୃଷ୍ଠା କାହିଁକି useful ହୋଇପାରେ',
        paragraphs: [
          'Weather-sensitive users ଅନେକ ସମୟ “umbrella ନେଇଯାଆନ୍ତୁ” ପରି ସାଧାରଣ ପରାମର୍ଶ ଚାହୁଁନ୍ତି ନାହିଁ। ସେମାନଙ୍କୁ ଏକ ସତ୍ୟ ବିକଳ୍ପ ଯୋଜନା ଦରକାର। ଏହି ପୃଷ୍ଠା ସେହିକାମ କରେ: outdoor experience କମଜୋର ହେଲେ ଦିନଟିକୁ କିପରି ଗଢିବେ?',
          'ସେଥିପାଇଁ rainy-day ପୃଷ୍ଠାର ଉପଯୋଗିତା ମାନବିକ ଓ ସରାସରି କାର୍ଯ୍ୟଭିତ୍ତିକ; ଏହା ଯାତ୍ରା ଦିନଟିକୁ ରକ୍ଷା କରେ।',
        ],
      },
      {
        id: 'how-to-frame-the-alternative',
        eyebrow: 'ବିକଳ୍ପ ଫ୍ରେମ୍ · Frame the alternative',
        title: 'ବିକଳ୍ପ routeକୁ କିପରି present କରିବେ',
        bullets: [
          'Rainy-day versionକୁ original Dhauli experience ସହ ସମାନ ବୋଲି ଦେଖାନ୍ତୁ ନାହିଁ।',
          'Museum routeକୁ ବିଫଳତା ଭାବେ ନୁହେଁ, ଭଲଭାବେ ଭାବିନିଆଯାଇଥିବା fallback ଭାବେ ଦେଖାନ୍ତୁ।',
          'Season ଓ museum pairing ପୃଷ୍ଠା ସହ ସ୍ପଷ୍ଟ ଭାବେ ଯୋଡନ୍ତୁ, ଯାହାଦ୍ୱାରା ପଠକ continuity ଦେଖନ୍ତି, randomness ନୁହେଁ।',
        ],
        paragraphs: [
          'ଏହି ପୃଷ୍ଠା practical empathy ଉପରେ ଭରସା କରେ: କେବଳ କଣ ଭୁଲ ହୋଇପାରେ ନୁହେଁ, ପଠକକୁ କଣ କରିବା ଉଚିତ ସେଥି ମଧ୍ୟ ସିଧା କୁହିବା ଦରକାର।',
        ],
      },
      {
        id: 'best-companions',
        eyebrow: 'ଭଲ ସାଥୀ pages · Best companion pages',
        title: 'କେଉଁ ପୃଷ୍ଠା ସହ ଏହା ସବୁଠାରୁ ଭଲ ଜୁଡେ',
        cards: [
          {
            title: 'Best season to visit',
            text: 'Creates the weather-planning foundation for the fallback route.',
          },
          {
            title: 'Dhauli and Odisha State Museum',
            text: 'Provides the strongest nearby educational alternative for this itinerary.',
          },
          {
            title: 'Toilets, water, and facilities',
            text: 'Helps weather-sensitive groups think practically about comfort and pacing.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'ବର୍ଷା ହେଲେ Dhauliକୁ ଯିବା ଛାଡି ଦେବି କି?',
        a: 'Not always, but if the outdoor experience becomes much weaker, a museum-oriented fallback can preserve the day better.',
      },
      {
        q: 'ଏହି page କାହିଁକି P2?',
        a: 'କାରଣ it depends on enough surrounding weather and museum content to feel complete rather than thin.',
      },
    ],
    sources: [goldenTriangleSource, tourismHomeSource, dhauliSource],
    related: [
      {
        title: 'Best season to visit',
        href: '/visit/best-season/',
        description: 'Weather trade-offsର main planning page।',
      },
      {
        title: 'Dhauli and Odisha State Museum',
        href: '/nearby/odisha-state-museum/',
        description: 'ରେନି-ଡେ fallbackର ସବୁଠାରୁ natural nearby pairing।',
      },
    ],
  },
];

export const featuredGuides = guides.filter((guide) => guide.priority === 'P0');
export const secondRoundGuides = guides.filter((guide) => guide.priority === 'P1');
export const thirdRoundGuides = guides.filter((guide) => guide.priority === 'P2');

export const getGuideBySlug = (slug: string) =>
  guides.find((guide) => guide.slug === slug);
