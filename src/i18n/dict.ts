/**
 * Home page, header and footer copy in every language the site ships.
 * English lives at "/", the others at "/ur/", "/hi/" and "/ar/".
 * Legal pages stay in English (linked from every language).
 *
 * Translations were written for launch and should be read once by a native speaker.
 */

export const locales = ["en", "ur", "hi", "ar"] as const;
export type Locale = (typeof locales)[number];
export const otherLocales = ["ur", "hi", "ar"] as const;
export type OtherLocale = (typeof otherLocales)[number];

export const isOtherLocale = (x: string): x is OtherLocale => (otherLocales as readonly string[]).includes(x);

export const localeMeta: Record<Locale, { name: string; dir: "ltr" | "rtl"; og: string; path: string }> = {
  en: { name: "English", dir: "ltr", og: "en_IN", path: "/" },
  ur: { name: "اردو", dir: "rtl", og: "ur_PK", path: "/ur/" },
  hi: { name: "हिन्दी", dir: "ltr", og: "hi_IN", path: "/hi/" },
  ar: { name: "العربية", dir: "rtl", og: "ar_SA", path: "/ar/" },
};

type Fact = [big: string, small: string, body: string];
type QA = { q: string; a: string };

export type Dict = {
  meta: { title: string; description: string };
  nav: { rooms: string; hosts: string; coins: string; safety: string; contact: string; getApp: string; menu: string; language: string };
  play: { small: string };
  hero: { h1a: string; h1b: string; sub: string; hostLink: string; small: string };
  countries: string[];
  room: {
    title: string;
    sub: string;
    facts: Fact[];
    hint: string;
    you: string;
    sent: string;
    sendLabel: string;
    caption: string;
    seatLabel: string;
  };
  gifts: {
    pre: string;
    gold: string;
    post: string;
    line2: string;
    sub: string;
    names: Record<GiftKey, string>;
    menuTitle: string;
    menuNote: string;
    seePacks: string;
  };
  levels: { pre: string; gold: string; post: string; sub: string; vipTitle: string; vipSub: string };
  cp: { title: string; sub: string };
  hosts: { title: string; sub: string; cta: string; track: string; min: string; note: string };
  faq: { title: string; safety: string; safetyLink: string; guidelinesLink: string; items: QA[] };
  closing: { kicker: string; kickerScript: "ur" | "ar"; title: string };
  footer: {
    tagline: string;
    app: string;
    company: string;
    legal: string;
    room: string;
    gifts: string;
    hosts: string;
    coins: string;
    about: string;
    contact: string;
    safety: string;
    faq: string;
    legalLinks: [string, string, string, string, string, string];
    legalNote: string;
  };
  sticky: { text: string; button: string };
  arrow: string;
};

export type GiftKey = "rose-bouquet" | "heart" | "lion" | "ufo" | "dragon" | "treasure-chest";
export const giftKeys: GiftKey[] = ["rose-bouquet", "heart", "lion", "ufo", "dragon", "treasure-chest"];

const en: Dict = {
  meta: {
    title: "Mehfil: Live Voice Chat Rooms, Gifts & Friends",
    description:
      "Mehfil is a live voice chat app. Join voice rooms, talk on the mic, send animated gifts, climb the rankings, find your CP and build friendships in your language.",
  },
  nav: { rooms: "Rooms", hosts: "Hosts", coins: "Coins", safety: "Safety", contact: "Contact", getApp: "Get the app", menu: "Menu", language: "Language" },
  play: { small: "Get it on" },
  hero: {
    h1a: "Tonight's mehfil",
    h1b: "is already on.",
    sub: "Take one of the mic seats, talk with people from India, Pakistan, Bangladesh and the Gulf, and send gifts that play for the whole room.",
    hostLink: "Want to host? Earn for your mic time",
    small: "Free on Android · 18+ only",
  },
  countries: ["India", "Pakistan", "Bangladesh", "Afghanistan", "Saudi Arabia", "UAE", "Qatar", "Kuwait", "Egypt", "Iraq", "Jordan", "Lebanon", "Türkiye", "Algeria"],
  room: {
    title: "A room is a stage with seats.",
    sub: "Sit on a mic and you're part of the conversation. Stay in the audience and you can still chat, cheer and gift.",
    facts: [
      ["8 – 15", "mic seats", "Owners pick the layout: 8, 9, 12 or 15 seats, with VIP seats up front."],
      ["Chat", "beside the voice", "Listeners who aren't on a mic still join in through room chat."],
      ["Music", "from your list", "Add your own tracks and play them into the room for everyone."],
      ["Control", "mute · remove", "Owners and admins can mute a seat or remove someone in a tap."],
    ],
    hint: "Tap a seat to sit, then send a gift.",
    you: "You",
    sent: "You sent {gift}",
    sendLabel: "Send a gift",
    caption: "Try it: a demo of the room screen. Rooms come in 8, 9, 12 and 15 seats.",
    seatLabel: "Seat {n}",
  },
  gifts: {
    pre: "From ",
    gold: "10 coins",
    post: "",
    line2: "to 1,888,888.",
    sub: "Every gift plays in the room for everyone to see. The big ones take over the whole screen, and some only unlock at higher VIP tiers.",
    names: { "rose-bouquet": "Rose Bouquet", heart: "Heart", lion: "Lion", ufo: "Spaceship", dragon: "Dragon", "treasure-chest": "Treasure" },
    menuTitle: "A few from the gift panel",
    menuNote: "Prices in coins. Coin packs start at ₹99.",
    seePacks: "See packs",
  },
  levels: {
    pre: "Lv.1 to ",
    gold: "Lv.120",
    post: "",
    sub: "Your Wealth level rises with every coin you send and your Charm level with every gift you receive. The badge sits next to your name in every room, so people know who's been around.",
    vipTitle: "Eight VIP crests.",
    vipSub: "Each tier brings its own avatar frame, entry banner, chat bubble and name tag, plus gifts nobody below that tier can send.",
  },
  cp: {
    title: "Found your person? Make it official.",
    sub: "Pair up as a CP and both profiles wear the couple frame. The closest pairs climb the weekly CP ranking together.",
  },
  hosts: {
    title: "Good on the mic? Get paid for it.",
    sub: "Hosts in an agency earn daily rewards for time spent seated on a mic, plus credit for the gifts their audience sends.",
    cta: "How hosting works",
    track: "Daily active-time milestones",
    min: "min",
    note: "Time counts only while you're seated on a mic. Claim each milestone the same day; the count restarts at 00:00 GMT+3.",
  },
  faq: {
    title: "Good to know",
    safety:
      "Block or report anyone from their profile. Our moderators act on reports, and anything that puts a child at risk means a permanent ban and a report to the authorities.",
    safetyLink: "Safety center",
    guidelinesLink: "Community guidelines",
    items: [
      { q: "Is Mehfil free?", a: "Yes. Joining rooms, talking on a mic, chatting and making friends costs nothing. Coins are optional and are only for gifts and cosmetic items." },
      { q: "Who can join?", a: "Adults aged 18 and over. Accounts that belong to anyone younger are closed." },
      { q: "How do I sign in?", a: "With your phone number (we send a one-time code) or your Google account." },
      {
        q: "What are coins and diamonds?",
        a: "Coins are bought in the app and spent on gifts. When someone gifts you, you receive diamonds, which you can exchange for coins. Both stay inside Mehfil, as our Terms explain.",
      },
      { q: "How do I report someone?", a: "Open their profile (or the moment or comment), tap the menu and choose Report. You can also block them so they can't reach you." },
      { q: "How do I delete my account?", a: "Me › Setting › Account and Safety › Delete account. You can also ask from our Delete Account page without the app." },
    ],
  },
  closing: { kicker: "آؤ، بیٹھو", kickerScript: "ur", title: "Come in, take a seat." },
  footer: {
    tagline: "Live voice rooms for friends, hosts and late-night talkers.",
    app: "App",
    company: "Company",
    legal: "Legal",
    room: "Inside a room",
    gifts: "Gifts",
    hosts: "Hosts & agencies",
    coins: "Coins & pricing",
    about: "About us",
    contact: "Contact us",
    safety: "Safety center",
    faq: "FAQ",
    legalLinks: ["Privacy Policy", "Terms of Service", "Refund & Cancellation", "Community Guidelines", "Child Safety Standards", "Delete Account"],
    legalNote: "",
  },
  sticky: { text: "Mehfil · Free on Android", button: "Install" },
  arrow: "→",
};

const ur: Dict = {
  meta: {
    title: "محفل: لائیو وائس چیٹ روم، تحفے اور دوست",
    description: "محفل ایک لائیو وائس چیٹ ایپ ہے۔ وائس روم میں شامل ہوں، مائیک پر بات کریں، اینیمیٹڈ تحفے بھیجیں، رینکنگ میں آگے بڑھیں اور نئے دوست بنائیں۔",
  },
  nav: { rooms: "روم", hosts: "ہوسٹ", coins: "کوائنز", safety: "حفاظت", contact: "رابطہ", getApp: "ایپ حاصل کریں", menu: "مینو", language: "زبان" },
  play: { small: "ڈاؤن لوڈ کریں" },
  hero: {
    h1a: "آج رات کی محفل",
    h1b: "سج چکی ہے۔",
    sub: "مائیک کی کوئی سیٹ سنبھالیں، انڈیا، پاکستان، بنگلہ دیش اور خلیج کے لوگوں سے بات کریں، اور ایسے تحفے بھیجیں جو پورا روم دیکھے۔",
    hostLink: "ہوسٹ بننا ہے؟ مائیک پر گزارے وقت کا انعام پائیں",
    small: "اینڈرائیڈ پر مفت · صرف ⁦18+⁩",
  },
  countries: ["انڈیا", "پاکستان", "بنگلہ دیش", "افغانستان", "سعودی عرب", "متحدہ عرب امارات", "قطر", "کویت", "مصر", "عراق", "اردن", "لبنان", "ترکیہ", "الجزائر"],
  room: {
    title: "روم ایک اسٹیج ہے، سیٹوں کے ساتھ۔",
    sub: "مائیک پر بیٹھیں تو آپ گفتگو کا حصہ ہیں۔ سامع رہیں تب بھی چیٹ کر سکتے ہیں، داد دے سکتے ہیں اور تحفے بھیج سکتے ہیں۔",
    facts: [
      ["8 – 15", "مائیک سیٹیں", "روم کے مالک ترتیب چنتے ہیں: 8، 9، 12 یا 15 سیٹیں، اور آگے VIP سیٹیں۔"],
      ["چیٹ", "آواز کے ساتھ ساتھ", "جو مائیک پر نہیں، وہ بھی روم چیٹ میں شامل رہتے ہیں۔"],
      ["موسیقی", "آپ کی فہرست سے", "اپنے گانے شامل کریں اور سب کے لیے روم میں چلائیں۔"],
      ["کنٹرول", "میوٹ · باہر کریں", "مالک اور ایڈمن ایک ٹیپ میں سیٹ میوٹ یا کسی کو باہر کر سکتے ہیں۔"],
    ],
    hint: "کسی سیٹ پر ٹیپ کر کے بیٹھیں، پھر تحفہ بھیجیں۔",
    you: "آپ",
    sent: "آپ نے {gift} بھیجا",
    sendLabel: "تحفہ بھیجیں",
    caption: "آزما کر دیکھیں: یہ روم اسکرین کا ڈیمو ہے۔ روم 8، 9، 12 اور 15 سیٹوں کے ہوتے ہیں۔",
    seatLabel: "سیٹ {n}",
  },
  gifts: {
    pre: "",
    gold: "10 کوائنز",
    post: " سے",
    line2: "1,888,888 تک۔",
    sub: "ہر تحفہ پورے روم کے سامنے چلتا ہے۔ بڑے تحفے پوری اسکرین پر چھا جاتے ہیں، اور کچھ صرف اونچے VIP درجوں پر کھلتے ہیں۔",
    names: { "rose-bouquet": "گلدستہ", heart: "دل", lion: "شیر", ufo: "خلائی جہاز", dragon: "ڈریگن", "treasure-chest": "خزانہ" },
    menuTitle: "گفٹ پینل سے چند تحفے",
    menuNote: "قیمتیں کوائنز میں۔ کوائن پیک ₹99 سے شروع۔",
    seePacks: "پیک دیکھیں",
  },
  levels: {
    pre: "Lv.1 سے ",
    gold: "Lv.120",
    post: " تک",
    sub: "ہر بھیجے گئے کوائن سے آپ کا ویلتھ لیول اور ہر ملنے والے تحفے سے چارم لیول بڑھتا ہے۔ بیج ہر روم میں آپ کے نام کے ساتھ دکھتا ہے، تاکہ سب جانیں کون پرانا ہے۔",
    vipTitle: "آٹھ VIP نشان۔",
    vipSub: "ہر درجے کے ساتھ اپنا اوتار فریم، انٹری بینر، چیٹ ببل اور نیم ٹیگ، اور ایسے تحفے جو اس سے نیچے والے نہیں بھیج سکتے۔",
  },
  cp: {
    title: "اپنا ساتھی مل گیا؟ اسے پکا کر لیں۔",
    sub: "CP بنیں اور دونوں پروفائلز پر کپل فریم سجے۔ سب سے قریبی جوڑے ہفتہ وار CP رینکنگ میں ساتھ اوپر جاتے ہیں۔",
  },
  hosts: {
    title: "مائیک پر اچھے ہیں؟ اس کا معاوضہ پائیں۔",
    sub: "ایجنسی سے وابستہ ہوسٹ مائیک پر بیٹھنے کے وقت پر روزانہ انعام پاتے ہیں، اور اپنے سامعین کے بھیجے تحفوں کا کریڈٹ بھی۔",
    cta: "ہوسٹنگ کیسے کام کرتی ہے",
    track: "روزانہ ایکٹو ٹائم کے سنگِ میل",
    min: "منٹ",
    note: "وقت صرف مائیک پر بیٹھے رہنے کے دوران گنا جاتا ہے۔ ہر سنگِ میل اسی دن کلیم کریں؛ گنتی 00:00 GMT+3 پر دوبارہ شروع ہوتی ہے۔",
  },
  faq: {
    title: "جاننے کی باتیں",
    safety: "کسی کو بھی اس کی پروفائل سے بلاک یا رپورٹ کریں۔ ہمارے ماڈریٹر رپورٹس پر کارروائی کرتے ہیں، اور بچوں کو خطرے میں ڈالنے والی کسی بھی چیز پر مستقل پابندی لگتی ہے اور حکام کو رپورٹ کیا جاتا ہے۔",
    safetyLink: "سیفٹی سینٹر",
    guidelinesLink: "کمیونٹی گائیڈ لائنز",
    items: [
      { q: "کیا محفل مفت ہے؟", a: "جی ہاں۔ روم میں شامل ہونا، مائیک پر بات کرنا، چیٹ کرنا اور دوست بنانا بالکل مفت ہے۔ کوائنز اختیاری ہیں اور صرف تحفوں اور سجاوٹی چیزوں کے لیے ہیں۔" },
      { q: "کون شامل ہو سکتا ہے؟", a: "18 سال یا اس سے زیادہ عمر کے بالغ۔ کم عمر افراد کے اکاؤنٹس بند کر دیے جاتے ہیں۔" },
      { q: "سائن اِن کیسے کریں؟", a: "اپنے فون نمبر سے (ہم ایک بار استعمال ہونے والا کوڈ بھیجتے ہیں) یا اپنے Google اکاؤنٹ سے۔" },
      {
        q: "کوائنز اور ڈائمنڈز کیا ہیں؟",
        a: "کوائنز ایپ میں خریدے جاتے ہیں اور تحفوں پر خرچ ہوتے ہیں۔ جب کوئی آپ کو تحفہ دیتا ہے تو آپ کو ڈائمنڈز ملتے ہیں، جنہیں آپ کوائنز میں بدل سکتے ہیں۔ دونوں محفل کے اندر ہی رہتے ہیں، جیسا کہ ہماری شرائط میں درج ہے۔",
      },
      { q: "کسی کو رپورٹ کیسے کریں؟", a: "اس کی پروفائل (یا مومنٹ یا کمنٹ) کھولیں، مینو پر ٹیپ کریں اور Report چنیں۔ آپ اسے بلاک بھی کر سکتے ہیں تاکہ وہ آپ سے رابطہ نہ کر سکے۔" },
      { q: "اکاؤنٹ کیسے ڈیلیٹ کریں؟", a: "ایپ میں Me › Setting › Account and Safety › Delete account پر جائیں۔ ایپ کے بغیر ہمارے Delete Account صفحے سے بھی درخواست دے سکتے ہیں۔" },
    ],
  },
  closing: { kicker: "آؤ، بیٹھو", kickerScript: "ur", title: "آئیے، تشریف رکھیے۔" },
  footer: {
    tagline: "دوستوں، ہوسٹس اور رات گئے گپ شپ کرنے والوں کے لیے لائیو وائس روم۔",
    app: "ایپ",
    company: "کمپنی",
    legal: "قانونی",
    room: "روم کے اندر",
    gifts: "تحفے",
    hosts: "ہوسٹ اور ایجنسیاں",
    coins: "کوائنز اور قیمتیں",
    about: "ہمارے بارے میں",
    contact: "رابطہ کریں",
    safety: "سیفٹی سینٹر",
    faq: "سوالات",
    legalLinks: ["پرائیویسی پالیسی", "سروس کی شرائط", "ریفنڈ اور منسوخی", "کمیونٹی گائیڈ لائنز", "بچوں کے تحفظ کے معیارات", "اکاؤنٹ ڈیلیٹ کریں"],
    legalNote: "یہ صفحات انگریزی میں ہیں۔",
  },
  sticky: { text: "محفل · اینڈرائیڈ پر مفت", button: "انسٹال" },
  arrow: "←",
};

const hi: Dict = {
  meta: {
    title: "महफ़िल: लाइव वॉइस चैट रूम, गिफ़्ट और दोस्त",
    description: "महफ़िल एक लाइव वॉइस चैट ऐप है। वॉइस रूम में जुड़िए, माइक पर बात कीजिए, एनिमेटेड गिफ़्ट भेजिए, रैंकिंग में आगे बढ़िए और नए दोस्त बनाइए।",
  },
  nav: { rooms: "रूम", hosts: "होस्ट", coins: "कॉइन", safety: "सुरक्षा", contact: "संपर्क", getApp: "ऐप पाएँ", menu: "मेन्यू", language: "भाषा" },
  play: { small: "डाउनलोड करें" },
  hero: {
    h1a: "आज रात की महफ़िल",
    h1b: "सज चुकी है।",
    sub: "माइक की कोई सीट लीजिए, भारत, पाकिस्तान, बांग्लादेश और खाड़ी देशों के लोगों से बात कीजिए, और ऐसे गिफ़्ट भेजिए जो पूरा रूम देखे।",
    hostLink: "होस्ट बनना है? माइक पर बिताए समय का इनाम पाइए",
    small: "Android पर मुफ़्त · केवल 18+",
  },
  countries: ["भारत", "पाकिस्तान", "बांग्लादेश", "अफ़ग़ानिस्तान", "सऊदी अरब", "यूएई", "क़तर", "कुवैत", "मिस्र", "इराक़", "जॉर्डन", "लेबनान", "तुर्किये", "अल्जीरिया"],
  room: {
    title: "रूम एक मंच है, सीटों के साथ।",
    sub: "माइक पर बैठिए और बातचीत का हिस्सा बनिए। सुनने वालों में रहें तब भी चैट कर सकते हैं, तालियाँ बजा सकते हैं और गिफ़्ट भेज सकते हैं।",
    facts: [
      ["8 – 15", "माइक सीटें", "रूम का मालिक लेआउट चुनता है: 8, 9, 12 या 15 सीटें, आगे VIP सीटों के साथ।"],
      ["चैट", "आवाज़ के साथ-साथ", "जो माइक पर नहीं हैं, वे भी रूम चैट से जुड़े रहते हैं।"],
      ["संगीत", "आपकी सूची से", "अपने गाने जोड़िए और सबके लिए रूम में बजाइए।"],
      ["नियंत्रण", "म्यूट · हटाएँ", "मालिक और एडमिन एक टैप में सीट म्यूट कर सकते हैं या किसी को हटा सकते हैं।"],
    ],
    hint: "किसी सीट पर टैप करके बैठिए, फिर गिफ़्ट भेजिए।",
    you: "आप",
    sent: "आपने {gift} भेजा",
    sendLabel: "गिफ़्ट भेजें",
    caption: "आज़माकर देखिए: यह रूम स्क्रीन का डेमो है। रूम 8, 9, 12 और 15 सीटों के होते हैं।",
    seatLabel: "सीट {n}",
  },
  gifts: {
    pre: "",
    gold: "10 कॉइन",
    post: " से",
    line2: "1,888,888 तक।",
    sub: "हर गिफ़्ट पूरे रूम के सामने चलता है। बड़े गिफ़्ट पूरी स्क्रीन पर छा जाते हैं, और कुछ सिर्फ़ ऊँचे VIP स्तर पर खुलते हैं।",
    names: { "rose-bouquet": "गुलदस्ता", heart: "दिल", lion: "शेर", ufo: "स्पेसशिप", dragon: "ड्रैगन", "treasure-chest": "ख़ज़ाना" },
    menuTitle: "गिफ़्ट पैनल से कुछ गिफ़्ट",
    menuNote: "कीमतें कॉइन में। कॉइन पैक ₹99 से शुरू।",
    seePacks: "पैक देखें",
  },
  levels: {
    pre: "Lv.1 से ",
    gold: "Lv.120",
    post: " तक",
    sub: "हर भेजे गए कॉइन से आपका वेल्थ लेवल और हर मिले गिफ़्ट से चार्म लेवल बढ़ता है। बैज हर रूम में आपके नाम के साथ दिखता है, ताकि सब जानें कौन पुराना है।",
    vipTitle: "आठ VIP क्रेस्ट।",
    vipSub: "हर स्तर के साथ अपना अवतार फ़्रेम, एंट्री बैनर, चैट बबल और नेम टैग मिलता है, और ऐसे गिफ़्ट जो उससे नीचे वाले नहीं भेज सकते।",
  },
  cp: {
    title: "अपना साथी मिल गया? उसे पक्का कर लीजिए।",
    sub: "CP बनिए और दोनों प्रोफ़ाइल पर कपल फ़्रेम सजेगा। सबसे क़रीबी जोड़े साप्ताहिक CP रैंकिंग में साथ ऊपर चढ़ते हैं।",
  },
  hosts: {
    title: "माइक पर अच्छे हैं? इसका इनाम पाइए।",
    sub: "एजेंसी से जुड़े होस्ट माइक पर बैठने के समय के लिए रोज़ इनाम पाते हैं, साथ ही अपने दर्शकों के भेजे गिफ़्ट का क्रेडिट भी।",
    cta: "होस्टिंग कैसे काम करती है",
    track: "रोज़ के एक्टिव-टाइम पड़ाव",
    min: "मिनट",
    note: "समय सिर्फ़ माइक पर बैठे रहने तक गिना जाता है। हर पड़ाव उसी दिन क्लेम करें; गिनती 00:00 GMT+3 पर फिर शुरू होती है।",
  },
  faq: {
    title: "जानने लायक बातें",
    safety: "किसी को भी उसकी प्रोफ़ाइल से ब्लॉक या रिपोर्ट करें। हमारे मॉडरेटर रिपोर्ट पर कार्रवाई करते हैं, और बच्चों को ख़तरे में डालने वाली किसी भी चीज़ पर स्थायी प्रतिबंध लगता है और अधिकारियों को रिपोर्ट किया जाता है।",
    safetyLink: "सेफ़्टी सेंटर",
    guidelinesLink: "कम्युनिटी गाइडलाइंस",
    items: [
      { q: "क्या महफ़िल मुफ़्त है?", a: "हाँ। रूम में जुड़ना, माइक पर बात करना, चैट करना और दोस्त बनाना बिल्कुल मुफ़्त है। कॉइन वैकल्पिक हैं और सिर्फ़ गिफ़्ट और सजावटी आइटम के लिए हैं।" },
      { q: "कौन जुड़ सकता है?", a: "18 साल या उससे ज़्यादा उम्र के वयस्क। कम उम्र के लोगों के अकाउंट बंद कर दिए जाते हैं।" },
      { q: "साइन इन कैसे करें?", a: "अपने फ़ोन नंबर से (हम एक बार इस्तेमाल होने वाला कोड भेजते हैं) या अपने Google अकाउंट से।" },
      {
        q: "कॉइन और डायमंड क्या हैं?",
        a: "कॉइन ऐप में ख़रीदे जाते हैं और गिफ़्ट पर ख़र्च होते हैं। जब कोई आपको गिफ़्ट देता है तो आपको डायमंड मिलते हैं, जिन्हें आप कॉइन में बदल सकते हैं। दोनों महफ़िल के अंदर ही रहते हैं, जैसा हमारी शर्तों में लिखा है।",
      },
      { q: "किसी को रिपोर्ट कैसे करें?", a: "उसकी प्रोफ़ाइल (या मोमेंट या कमेंट) खोलें, मेन्यू पर टैप करें और Report चुनें। आप उसे ब्लॉक भी कर सकते हैं ताकि वह आपसे संपर्क न कर सके।" },
      { q: "अकाउंट कैसे डिलीट करें?", a: "ऐप में Me › Setting › Account and Safety › Delete account पर जाएँ। ऐप के बिना हमारे Delete Account पेज से भी अनुरोध कर सकते हैं।" },
    ],
  },
  closing: { kicker: "آؤ، بیٹھو", kickerScript: "ur", title: "आइए, बैठिए।" },
  footer: {
    tagline: "दोस्तों, होस्ट और देर रात तक बातें करने वालों के लिए लाइव वॉइस रूम।",
    app: "ऐप",
    company: "कंपनी",
    legal: "क़ानूनी",
    room: "रूम के अंदर",
    gifts: "गिफ़्ट",
    hosts: "होस्ट और एजेंसियाँ",
    coins: "कॉइन और कीमतें",
    about: "हमारे बारे में",
    contact: "संपर्क करें",
    safety: "सेफ़्टी सेंटर",
    faq: "सवाल-जवाब",
    legalLinks: ["प्राइवेसी पॉलिसी", "सेवा की शर्तें", "रिफ़ंड और रद्दीकरण", "कम्युनिटी गाइडलाइंस", "बाल सुरक्षा मानक", "अकाउंट डिलीट करें"],
    legalNote: "ये पेज अंग्रेज़ी में हैं।",
  },
  sticky: { text: "महफ़िल · Android पर मुफ़्त", button: "इंस्टॉल" },
  arrow: "→",
};

const ar: Dict = {
  meta: {
    title: "محفل: غرف دردشة صوتية مباشرة وهدايا وأصدقاء",
    description: "محفل تطبيق دردشة صوتية مباشرة. انضم إلى الغرف الصوتية، وتحدث على المايك، وأرسل هدايا متحركة، وتقدّم في الترتيب، وكوّن صداقات جديدة.",
  },
  nav: { rooms: "الغرف", hosts: "المضيفون", coins: "العملات", safety: "الأمان", contact: "اتصل بنا", getApp: "حمّل التطبيق", menu: "القائمة", language: "اللغة" },
  play: { small: "احصل عليه من" },
  hero: {
    h1a: "سهرة الليلة",
    h1b: "بدأت بالفعل.",
    sub: "اجلس على أحد المايكات، وتحدّث مع أشخاص من الهند وباكستان وبنغلاديش والخليج، وأرسل هدايا يشاهدها كل من في الغرفة.",
    hostLink: "تريد أن تصبح مضيفًا؟ اربح مقابل وقتك على المايك",
    small: "مجاني على أندرويد · لمن هم ⁦18+⁩ فقط",
  },
  countries: ["الهند", "باكستان", "بنغلاديش", "أفغانستان", "السعودية", "الإمارات", "قطر", "الكويت", "مصر", "العراق", "الأردن", "لبنان", "تركيا", "الجزائر"],
  room: {
    title: "الغرفة مسرح بمقاعد.",
    sub: "اجلس على المايك لتكون جزءًا من الحديث. وإن بقيت مستمعًا يمكنك أيضًا الدردشة والتشجيع وإرسال الهدايا.",
    facts: [
      ["8 – 15", "مقاعد مايك", "يختار المالك الترتيب: 8 أو 9 أو 12 أو 15 مقعدًا، مع مقاعد VIP في المقدمة."],
      ["دردشة", "بجانب الصوت", "من ليس على المايك يشارك أيضًا عبر دردشة الغرفة."],
      ["موسيقى", "من قائمتك", "أضف مقاطعك الخاصة وشغّلها في الغرفة للجميع."],
      ["تحكّم", "كتم · إخراج", "يستطيع المالك والمشرفون كتم مقعد أو إخراج أي شخص بلمسة."],
    ],
    hint: "اضغط على مقعد لتجلس، ثم أرسل هدية.",
    you: "أنت",
    sent: "أرسلتَ {gift}",
    sendLabel: "أرسل هدية",
    caption: "جرّبها: عرض تجريبي لشاشة الغرفة. تتوفر الغرف بـ 8 و9 و12 و15 مقعدًا.",
    seatLabel: "مقعد {n}",
  },
  gifts: {
    pre: "من ",
    gold: "10 عملات",
    post: "",
    line2: "إلى 1,888,888.",
    sub: "كل هدية تُعرض في الغرفة ليراها الجميع. الهدايا الكبيرة تملأ الشاشة بالكامل، وبعضها لا يُفتح إلا في مستويات VIP الأعلى.",
    names: { "rose-bouquet": "باقة ورد", heart: "قلب", lion: "أسد", ufo: "مركبة فضائية", dragon: "تنين", "treasure-chest": "كنز" },
    menuTitle: "بعض ما في لوحة الهدايا",
    menuNote: "الأسعار بالعملات. تبدأ باقات العملات في الهند من ₹99.",
    seePacks: "عرض الباقات",
  },
  levels: {
    pre: "من Lv.1 إلى ",
    gold: "Lv.120",
    post: "",
    sub: "يرتفع مستوى الثراء مع كل عملة ترسلها، ومستوى الجاذبية مع كل هدية تتلقاها. تظهر الشارة بجانب اسمك في كل غرفة ليعرف الجميع من أنت.",
    vipTitle: "ثمانية شعارات VIP.",
    vipSub: "لكل مستوى إطار صورة ولافتة دخول وفقاعة دردشة ووسم اسم خاص به، إضافة إلى هدايا لا يستطيع إرسالها من هم دونه.",
  },
  cp: {
    title: "وجدت شريكك؟ اجعلها رسمية.",
    sub: "كوّنا ثنائي CP وسيظهر إطار الثنائي على ملفيكما. أقرب الثنائيات يتصدرون ترتيب CP الأسبوعي معًا.",
  },
  hosts: {
    title: "متميز على المايك؟ احصل على مقابل لذلك.",
    sub: "يحصل المضيفون المنتسبون إلى وكالة على مكافآت يومية مقابل وقت جلوسهم على المايك، إضافة إلى رصيد عن الهدايا التي يرسلها جمهورهم.",
    cta: "كيف تعمل الاستضافة",
    track: "مراحل وقت النشاط اليومية",
    min: "دقيقة",
    note: "يُحتسب الوقت فقط أثناء جلوسك على المايك. اطلب كل مرحلة في اليوم نفسه؛ يبدأ العدّ من جديد عند 00:00 بتوقيت GMT+3.",
  },
  faq: {
    title: "معلومات مفيدة",
    safety: "يمكنك حظر أي شخص أو الإبلاغ عنه من ملفه الشخصي. يتعامل مشرفونا مع البلاغات، وأي شيء يعرّض طفلًا للخطر يعني حظرًا دائمًا وإبلاغ السلطات.",
    safetyLink: "مركز الأمان",
    guidelinesLink: "إرشادات المجتمع",
    items: [
      { q: "هل محفل مجاني؟", a: "نعم. الانضمام إلى الغرف والتحدث على المايك والدردشة وتكوين الصداقات مجاني تمامًا. العملات اختيارية وتُستخدم فقط للهدايا والعناصر التجميلية." },
      { q: "من يمكنه الانضمام؟", a: "البالغون من عمر 18 عامًا فأكثر. تُغلق الحسابات التي تعود لمن هم أصغر سنًا." },
      { q: "كيف أسجّل الدخول؟", a: "برقم هاتفك (نرسل لك رمزًا لمرة واحدة) أو بحساب Google." },
      {
        q: "ما العملات والألماس؟",
        a: "تُشترى العملات داخل التطبيق وتُنفق على الهدايا. وعندما يهديك أحد تحصل على ألماس يمكنك استبداله بعملات. وكلاهما يبقى داخل محفل كما توضح شروطنا.",
      },
      { q: "كيف أبلغ عن شخص؟", a: "افتح ملفه الشخصي (أو اللحظة أو التعليق)، واضغط على القائمة واختر Report. يمكنك أيضًا حظره حتى لا يتمكن من التواصل معك." },
      { q: "كيف أحذف حسابي؟", a: "من التطبيق: Me › Setting › Account and Safety › Delete account. ويمكنك أيضًا الطلب من صفحة Delete Account دون التطبيق." },
    ],
  },
  closing: { kicker: "تفضّل", kickerScript: "ar", title: "تفضّل، واجلس معنا." },
  footer: {
    tagline: "غرف صوتية مباشرة للأصدقاء والمضيفين وعشّاق السهر.",
    app: "التطبيق",
    company: "الشركة",
    legal: "قانوني",
    room: "داخل الغرفة",
    gifts: "الهدايا",
    hosts: "المضيفون والوكالات",
    coins: "العملات والأسعار",
    about: "من نحن",
    contact: "اتصل بنا",
    safety: "مركز الأمان",
    faq: "الأسئلة الشائعة",
    legalLinks: ["سياسة الخصوصية", "شروط الخدمة", "الاسترداد والإلغاء", "إرشادات المجتمع", "معايير حماية الأطفال", "حذف الحساب"],
    legalNote: "هذه الصفحات باللغة الإنجليزية.",
  },
  sticky: { text: "محفل · مجاني على أندرويد", button: "تثبيت" },
  arrow: "←",
};

export const dicts: Record<Locale, Dict> = { en, ur, hi, ar };

/** Path of a home-page anchor in a given language, e.g. ("ur", "#room") -> "/ur/#room". */
export const home = (lang: Locale, hash = "") => `${localeMeta[lang].path}${hash}`;
