import type { Guide } from './guides';

type GuideEnhancement = {
  useTitle: string;
  useLead: string;
  useBullets: string[];
  verifyTitle: string;
  verifyBullets: string[];
  publishTitle: string;
  publishParagraphs: string[];
};

const byCategory: Record<string, Omit<GuideEnhancement, 'publishTitle' | 'publishParagraphs'>> = {
  History: {
    useTitle: 'ଏହି ଇତିହାସ ପୃଷ୍ଠାକୁ କିପରି ପଢିବେ',
    useLead:
      'ଇତିହାସ ପ୍ରକାରର ପୃଷ୍ଠାଗୁଡିକ ସ୍ଥାନର ପରିପ୍ରେକ୍ଷ୍ୟ ବୁଝେଇବା ପାଇଁ। ଏମାନଙ୍କ କାମ କାହାଣୀକୁ ଅତିରଞ୍ଜିତ କରିବା ନୁହେଁ; ପଠକଙ୍କୁ ସ୍ପଷ୍ଟ ଐତିହାସିକ ଧାରା ଦେବା।',
    useBullets: [
      'ପ୍ରଥମେ କାଳକ୍ରମ ବୁଝନ୍ତୁ, ପରେ on-site interpretation ସହ ଯୋଡନ୍ତୁ।',
      'ପ୍ରାଚୀନ ସ୍ମାରକ, ପରବର୍ତ୍ତୀ ସ୍ମୃତି, ଓ ଆଧୁନିକ ସ୍ମାରକକୁ ଅଲଗା ଭାବେ ଦେଖନ୍ତୁ।',
      'ଏହି ପୃଷ୍ଠାକୁ heritage କିମ୍ବା itinerary ପୃଷ୍ଠା ସହ ପଢିଲେ ଅଧିକ ମୂଲ୍ୟ ମିଳେ।',
    ],
    verifyTitle: 'ଏହି ପ୍ରକାର ଇତିହାସ ପୃଷ୍ଠାରେ କଣ ସାବଧାନୀ ଦରକାର',
    verifyBullets: [
      'ସୂତ୍ର ଦୃଢ ନ ଥିଲେ exact battle-spot claims କିମ୍ବା eyewitness-style wording ଏଡାନ୍ତୁ।',
      'ଆଧୁନିକ peace pagoda chronologyକୁ ପ୍ରାଚୀନ ସ୍ମାରକ ସହ ମିଶାନ୍ତୁ ନାହିଁ।',
      'ଲୋକପ୍ରିୟ ସ୍ମୃତି ଓ documented historyକୁ ଭାଷାରେ ସ୍ପଷ୍ଟ ଭାବେ ଅଲଗା କରନ୍ତୁ।',
    ],
  },
  Heritage: {
    useTitle: 'ଏହି heritage ପୃଷ୍ଠାର ସବୁଠାରୁ ଭଲ ବ୍ୟବହାର',
    useLead:
      'Heritage ପୃଷ୍ଠାର ମୂଲ୍ୟ on-site noticingରେ ଥାଏ। ଭଲ ପୃଷ୍ଠା ପଠକଙ୍କୁ କହେ କଣ ଦେଖିବେ, କିପରି ଦେଖିବେ, ଓ କେଉଁ interpretation ଏଡାଇବେ।',
    useBullets: [
      'On-site stopକୁ meaningful କରିବା ପାଇଁ ଏହି ପୃଷ୍ଠା ପୂର୍ବରୁ ପଢନ୍ତୁ।',
      'Visual detailsକୁ context ବିନା କେବଳ decorative object ଭାବେ ନେବେ ନାହିଁ।',
      'Heritage stopକୁ main visit sequenceର ଅଂଶ ଭାବେ ଭାବନ୍ତୁ।',
    ],
    verifyTitle: 'Heritage ପୃଷ୍ଠାରେ ଯାହା ଯାଞ୍ଚ କରି ଲେଖିବା ଭଲ',
    verifyBullets: [
      'Access pattern, visibility, ଓ viewing condition ବଦଳିଥିଲେ wording update କରନ୍ତୁ.',
      'ପ୍ରାଚୀନ featureର interpretationକୁ later memorial structure ସହ ଗୋଲମାଲ କରିବେ ନାହିଁ.',
      'Evidence ଦୁର୍ବଳ ଥିଲେ material detailକୁ over-symbolize କରିବେ ନାହିଁ.',
    ],
  },
  Visit: {
    useTitle: 'ଏହି visit ପୃଷ୍ଠା କେଉଁ ସିଦ୍ଧାନ୍ତ ନେବାରେ ସାହାଯ୍ୟ କରେ',
    useLead:
      'Visit ପୃଷ୍ଠାଗୁଡିକ practical decision pages। ଏମାନେ timing, comfort, pacing, etiquette, ଓ suitability ପ୍ରଶ୍ନର ସରଳ ଉତ୍ତର ଦେବା ଉଚିତ।',
    useBullets: [
      'Day plan ପୂର୍ବରୁ timing, scope, comfort, ଓ behaviour ପ୍ରଶ୍ନ clear କରନ୍ତୁ.',
      'ବାସ୍ତବ ପଠକ ଅସୁବିଧା କମାଇବା ପାଇଁ ପୃଷ୍ଠା-ନିର୍ଦ୍ଦିଷ୍ଟ ନିର୍ଦ୍ଦେଶ ବ୍ୟବହାର କରନ୍ତୁ.',
      'Family, accessibility, weather, ଓ photography intentଗୁଡିକୁ ଅଲଗା ଭାବେ ପଢନ୍ତୁ.',
    ],
    verifyTitle: 'Visit ପୃଷ୍ଠାରେ କଣକୁ ସବୁବେଳେ current ଧରି ନେବା ଉଚିତ ନୁହେଁ',
    verifyBullets: [
      'Opening hours, facilities, parking, access layout, ଓ event rules change ହୋଇପାରେ.',
      'User-friendly copy ରଖନ୍ତୁ, but unverifiable certainty ଦିଅନ୍ତୁ ନାହିଁ.',
      'Exact availability claims ପୂର୍ବରୁ local recheck reminder ରଖିବା ଭଲ.',
    ],
  },
  Transport: {
    useTitle: 'ଏହି transport ପୃଷ୍ଠାର ଠିକ୍ ଉଦ୍ଦେଶ୍ୟ',
    useLead:
      'Transport ପୃଷ୍ଠାଗୁଡିକ କେବଳ route list ନୁହେଁ। ଏଗୁଡିକ ପଠକଙ୍କୁ କହେ ଯେ ଯାତ୍ରା ସତରେ fit କରୁଛି କି, କେଉଁ mode cleaner choice, ଓ last-leg friction କେଉଁଠି।',
    useBullets: [
      'Origin, mode, ଓ day-shape ଅନୁଯାୟୀ route decision ନିଅନ୍ତୁ.',
      'Arrival ଓ returnକୁ ଦୁଇଟି ଅଲଗା decision ଭାବେ ଭାବନ୍ତୁ.',
      'Last-leg clarity ଅନେକ ସମୟ route headlineଠାରୁ ଅଧିକ ଦରକାରୀ।',
    ],
    verifyTitle: 'Transport ପୃଷ୍ଠାରେ କଣସବୁ current check ଦରକାର',
    verifyBullets: [
      'Traffic, local service pattern, ଓ pickup-return convenience change ହୋଇପାରେ.',
      'Budget optionକୁ low-friction option ଭାବେ sell କରନ୍ତୁ ନାହିଁ if it is not.',
      'Transfer dayରେ stop-worthinessକୁ honest ଭାବେ present କରନ୍ତୁ.',
    ],
  },
  Nearby: {
    useTitle: 'Nearby ପୃଷ୍ଠାକୁ useful ରଖିବାର ସରଳ ନିୟମ',
    useLead:
      'Nearby ପୃଷ୍ଠାର ସବୁଠାରୁ ବଡ଼ କାମ ହେଉଛି scale clarity। ପାଖପାଖି interest, wider city route, ଓ full-day extensionକୁ ସମାନ ଭାବେ ଦେଖାଲେ user trust କମିଯାଏ.',
    useBullets: [
      'Walkable, short-detour, ଓ wider-route pairingକୁ ଅଲଗା levelରେ ବୁଝନ୍ତୁ.',
      'Nearby ପୃଷ୍ଠାର use case ନ ଥିଲେ Dhauli-only plan ଅନେକ ପଠକ ପାଇଁ ଭଲ ହୋଇପାରେ.',
      'Page value କେବଳ distance name-dropରେ ନୁହେଁ, route meaningରେ ଅଛି.',
    ],
    verifyTitle: 'Nearby ପୃଷ୍ଠା ଲେଖିବା ବେଳେ କିପରି overpromise ଏଡାଇବେ',
    verifyBullets: [
      '"Nearby" ବୋଲି ଲେଖିଲେବି immediate or walkable ଧାରଣା ସୃଷ୍ଟି କରନ୍ତୁ ନାହିଁ.',
      'Different similarly named placesକୁ mix କରିବା ଭୁଲ୍ ଏଡାଇବା ଦରକାର.',
      'Audience narrow ଥିଲେ ପୃଷ୍ଠାକୁ interest-based route option ଭାବେ position କରନ୍ତୁ.',
    ],
  },
  Food: {
    useTitle: 'Food ପୃଷ୍ଠା ସତରେ କେବେ useful ହୁଏ',
    useLead:
      'Food ପୃଷ୍ଠାର value independent planning utilityରେ ଅଛି, recommendation hypeରେ ନୁହେଁ। ପଠକ କେବେ ଖାଇବେ, କେମିତି ଭୋଜନ ଚାହିଁଛନ୍ତି, ଓ route ସହ କିପରି ମେଳ ହେବ ସେଥିରେ ସାହାଯ୍ୟ ମିଳିବା ଉଚିତ.',
    useBullets: [
      'Meal, snack, tea stop, breakfast, ଓ lunch intentକୁ ଅଲଗା ଭାବେ ଦେଖନ୍ତୁ.',
      'Neutral non-commercial tone ରଖନ୍ତୁ.',
      'Food stopର route fit ଅନେକ ସମୟ shop listଠାରୁ ବେଶି ଦରକାରୀ ହୋଇପାରେ.',
    ],
    verifyTitle: 'Food ପୃଷ୍ଠାରେ କଣସବୁ ଶକ୍ତିଶାଳୀ ପ୍ରମାଣ ଛଡା ଲେଖିବା ଉଚିତ ନୁହେଁ',
    verifyBullets: [
      'Operating status, cuisine type, vegetarian suitability, ଓ hours change ହୋଇପାରେ.',
      'ଅତ୍ୟଧିକ ପତଳା ଶାଖା ପୃଷ୍ଠାଗୁଡିକୁ ମୁଖ୍ୟ କେନ୍ଦ୍ର ପୃଷ୍ଠା ସହ merge କରିଦେବା ଅନେକ ସମୟ ଭଲ.',
      'Place listକୁ official endorsement ପରି present କରିବେ ନାହିଁ.',
    ],
  },
  Itineraries: {
    useTitle: 'Itinerary ପୃଷ୍ଠା ପଠକଙ୍କୁ କେମିତି ସାହାଯ୍ୟ କରେ',
    useLead:
      'Itinerary ପୃଷ୍ଠାର କାମ minute-by-minute fantasy ଦେବା ନୁହେଁ; it should help a traveller choose a realistic day shape. Good itineraries make trade-offs visible.',
    useBullets: [
      'ଦିନଟି quick stop କି, half-day route କି, full cultural day କି - ପ୍ରଥମେ ଏହା ଧରନ୍ତୁ.',
      'Energy, weather, family pace, ଓ return logisticsକୁ route decisionର ଅଂଶ କରନ୍ତୁ.',
      'A shorter coherent route often beats an overpacked list of stops.',
    ],
    verifyTitle: 'Itinerary ପୃଷ୍ଠାରେ କେଉଁ assumptions ସାବଧାନତା ସହ ଲେଖିବେ',
    verifyBullets: [
      'Travel time windows and on-site pacing are planning guides, not guaranteed minute promises.',
      'Evening plans need stronger transport certainty than daytime-only plans.',
      'If the route cannot clearly help a traveller choose, it should be simplified.',
    ],
  },
  Architecture: {
    useTitle: 'Architecture ପୃଷ୍ଠାର ସଠିକ୍ ବ୍ୟବହାର',
    useLead:
      'Architecture ପୃଷ୍ଠା visual understanding ଦିଏ। ଏହାର କାମ ପଠକଙ୍କୁ monumentକୁ କିପରି ଦେଖିବେ ତାହା ସିଖାଇବା, not turning every design element into hard historical evidence.',
    useBullets: [
      'Form, symbolism, ଓ visual readingକୁ slow-looking guide ଭାବେ ବ୍ୟବହାର କରନ୍ତୁ.',
      'Architecture readingକୁ history chronology ସହ ବିରୋଧ କରନ୍ତୁ ନାହିଁ.',
      'ଏହି ପ୍ରକାର ପୃଷ୍ଠା visual visitors, photographers, ଓ students ପାଇଁ ବିଶେଷ useful ହୁଏ.',
    ],
    verifyTitle: 'Architecture ପୃଷ୍ଠାରେ ସଠିକ୍ ମାପ କେମିତି ରଖିବେ',
    verifyBullets: [
      'Symbolic readingକୁ archaeological fact ଭାବେ present କରନ୍ତୁ ନାହିଁ.',
      'Modern memorial design ଓ ancient remainsକୁ clearly separate କରନ୍ତୁ.',
      'If a claim is interpretive, say it in interpretive language.',
    ],
  },
};

const byPriority = {
  P0: {
    publishTitle: 'ଏହି ମୁଖ୍ୟ ପୃଷ୍ଠାକୁ କିପରି ପ୍ରାଥମିକତା ଦିଆଯିବ',
    publishParagraphs: [
      'ଏହା ପ୍ରଥମ ଚରଣର ସନ୍ଧାନ ଉଦ୍ଦେଶ୍ୟ ପୃଷ୍ଠା। ମୂଳ ପୃଷ୍ଠା, navigation, ଓ internal linksରେ ଏହାକୁ ସବୁଠାରୁ ଶକ୍ତିଶାଳୀ support ମିଳିବା ଉଚିତ.',
      'Title, description, map intent, ଓ ମୁଖ୍ୟ user question ଏଠି ସବୁଠାରୁ ସଫା ହେବା ଦରକାର, କାରଣ ଏହି ପୃଷ୍ଠାଗୁଡିକିଏ siteର organic growthକୁ ପ୍ରଥମେ ଟାଣିବ.',
    ],
  },
  P1: {
    publishTitle: 'ଏହି ଗଭୀର ପୃଷ୍ଠାକୁ କିପରି ରଖିବେ',
    publishParagraphs: [
      'ଏହା second-wave depth ପୃଷ୍ଠା। ଏହାର କାମ ମୁଖ୍ୟ ପୃଷ୍ଠାକୁ repeat କରିବା ନୁହେଁ; rather it should answer a more specific question or help a narrower decision.',
      'Internal linkingରେ ଏହି ପୃଷ୍ଠାଗୁଡିକ context-building role ନେବା ଉଚିତ: user already knows the site, and now wants better nuance, planning, or thematic depth.',
    ],
  },
  P2: {
    publishTitle: 'ଏହି ଶର୍ତ୍ତାଧିନ ପୃଷ୍ଠା କେବେ standalone ରଖିବେ',
    publishParagraphs: [
      'ଏହା ତୃତୀୟ ଚରଣର ଶର୍ତ୍ତାଧିନ ପୃଷ୍ଠା। ଯଦି route logic, local verification, କିମ୍ବା distinct search utility ଶକ୍ତିଶାଳୀ ନୁହେଁ, ତେବେ ଏହାକୁ core hub ପୃଷ୍ଠାରେ merge କରିଦେବା ଭଲ.',
      'P2 ପୃଷ୍ଠାର ସବୁଠାରୁ ବଡ଼ ମାପଦଣ୍ଡ ହେଉଛି ସ୍ୱତନ୍ତ୍ର ମୂଲ୍ୟ। ଅନ୍ୟ ପୃଷ୍ଠାକୁ ପୁଣି କହିବା ବିନା ଯଦି ଏହା ସ୍ୱତନ୍ତ୍ର ଭାବେ ଦାଁଡିପାରେ ନାହିଁ, ତେବେ ଏହାକୁ ଅଲଗା ରଖିବା ଉଚିତ ନୁହେଁ.',
    ],
  },
} as const;

export function getGuideEnhancement(guide: Guide): GuideEnhancement {
  const category = byCategory[guide.categoryEnglish] ?? byCategory.Visit;
  const priority = byPriority[guide.priority];

  return {
    ...category,
    publishTitle: priority.publishTitle,
    publishParagraphs: [...priority.publishParagraphs],
  };
}
