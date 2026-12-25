// The questions on the home page's "Sound familiar?" wall: the everyday
// problems a small business owner recognises before they know what to call
// the fix, each said in Bengali, English and Hindi. The wall has a switch
// for the three; `quote` lines are the things people say about their last
// website, and are shown in quotation marks.

export type WallLang = "bn" | "en" | "hi";
export type WallLine = { bn: string; en: string; hi: string; quote?: boolean };

export const WALL_LANGS: { id: WallLang; label: string }[] = [
  { id: "en", label: "English" },
  { id: "bn", label: "বাংলা" },
  { id: "hi", label: "हिंदी" },
];

export const BUSINESS_QUESTIONS: WallLine[] = [
  { bn: "আপনার দোকানের সমস্ত পণ্যের তালিকা কি এখনও খাতায় রাখেন?", en: "Do you still keep the list of everything in your shop in a notebook?", hi: "क्या आप अब भी अपनी दुकान के सारे सामान की लिस्ट कॉपी में रखते हैं?" },
  { bn: "আপনার ব্যবসার Google Maps-এ সঠিক তথ্য আছে তো?", en: "Is your business shown correctly on Google Maps?", hi: "क्या Google Maps पर आपके बिज़नेस की सही जानकारी है?" },
  { bn: "আপনার স্কুল বা কোচিং সেন্টারের ভর্তি ও ফি ম্যানেজমেন্ট কি এখনও হাতে করতে হয়?", en: "Are admissions and fees at your school or coaching centre still done by hand?", hi: "क्या आपके स्कूल या कोचिंग सेंटर का एडमिशन और फ़ीस का काम अब भी हाथ से होता है?" },
  { bn: "আপনার ব্যবসার নিজস্ব ওয়েবসাইট নেই?", en: "Does your business still not have its own website?", hi: "क्या आपके बिज़नेस की अपनी वेबसाइट नहीं है?" },
  { bn: "আপনার ব্যবসার কাজ কি এখনও Excel এবং WhatsApp-এর উপর নির্ভরশীল?", en: "Does your business still run on Excel and WhatsApp?", hi: "क्या आपका बिज़नेस अब भी Excel और WhatsApp के भरोसे चलता है?" },
  { bn: "গ্রাহক কি ফোন করে বারবার দাম জিজ্ঞেস করেন?", en: "Do customers keep calling just to ask the price?", hi: "क्या ग्राहक बार-बार फ़ोन करके दाम पूछते हैं?" },
  { bn: "আপনার দোকান কখন খোলা থাকে, গ্রাহক কি অনলাইনে জানতে পারেন?", en: "Can customers find your opening hours online?", hi: "क्या ग्राहक ऑनलाइन जान सकते हैं कि आपकी दुकान कब खुली रहती है?" },
  { bn: "Google-এ আপনার ব্যবসার নাম খুঁজলে কি আপনার দোকান আসে?", en: "When someone searches your business name on Google, does your shop come up?", hi: "Google पर आपके बिज़नेस का नाम खोजने पर क्या आपकी दुकान दिखती है?" },
  { bn: "আপনার নতুন অফারের খবর কি সব গ্রাহকের কাছে পৌঁছায়?", en: "Does news of your new offers reach all your customers?", hi: "क्या आपके नए ऑफ़र की ख़बर सभी ग्राहकों तक पहुँचती है?" },
  { bn: "বাকির হিসাব কি এখনও খাতায় লেখেন?", en: "Do you still write credit (udhaar) in a notebook?", hi: "क्या उधार का हिसाब अब भी कॉपी में लिखते हैं?" },
  { bn: "মাসের শেষে লাভ-ক্ষতির হিসাব মেলাতে কি অনেক সময় লাগে?", en: "Does working out profit and loss at month end take you hours?", hi: "क्या महीने के आख़िर में नफ़ा-नुक़सान का हिसाब मिलाने में बहुत समय लगता है?" },
  { bn: "গ্রাহকরা কি অনলাইনে অ্যাপয়েন্টমেন্ট বুক করতে পারেন?", en: "Can customers book an appointment online?", hi: "क्या ग्राहक ऑनलाइन अपॉइंटमेंट बुक कर सकते हैं?" },
  { bn: "আপনার ক্লিনিকে রোগীরা কি এখনও লাইনে দাঁড়িয়ে নাম লেখান?", en: "Do patients at your clinic still queue up to write their names?", hi: "क्या आपके क्लिनिक में मरीज़ अब भी लाइन में खड़े होकर नाम लिखवाते हैं?" },
  { bn: "ছাত্রছাত্রীদের হাজিরা কি এখনও রেজিস্টার খাতায় তোলেন?", en: "Is student attendance still marked in a register?", hi: "क्या छात्रों की हाज़िरी अब भी रजिस्टर में लगाते हैं?" },
  { bn: "ফি বাকি থাকলে অভিভাবককে মনে করাতে কি প্রতিবার ফোন করতে হয়?", en: "Do you have to phone parents every time a fee is due?", hi: "फ़ीस बाक़ी होने पर क्या हर बार अभिभावकों को फ़ोन करके याद दिलाना पड़ता है?" },
  { bn: "আপনার ব্যবসার Facebook পেজে শেষ পোস্ট কবে হয়েছিল?", en: "When was the last post on your business's Facebook page?", hi: "आपके बिज़नेस के Facebook पेज पर आख़िरी पोस्ट कब हुई थी?" },
  { bn: "গ্রাহকরা কি আপনার কাজের ছবি কোথাও একসাথে দেখতে পান?", en: "Is there one place where customers can see photos of your work?", hi: "क्या ग्राहक आपके काम की तस्वीरें कहीं एक साथ देख पाते हैं?" },
  { bn: "আপনার রেস্টুরেন্টের মেনু কি অনলাইনে দেখা যায়?", en: "Can people see your restaurant's menu online?", hi: "क्या आपके रेस्टोरेंट का मेन्यू ऑनलाइन दिखता है?" },
  { bn: "WhatsApp-এ অর্ডার আসে, কিন্তু কোনটা কবে ডেলিভারি দিতে হবে মনে রাখা কঠিন?", en: "Orders come in on WhatsApp, but it's hard to remember which is due when?", hi: "WhatsApp पर ऑर्डर आते हैं, पर कौन-सा कब डिलीवर करना है, याद रखना मुश्किल है?" },
  { bn: "আপনার দোকানে কোন জিনিস ফুরিয়ে আসছে, আগে থেকে জানতে পারেন?", en: "Do you know in advance when stock is running low?", hi: "क्या आपको पहले से पता चलता है कि दुकान में कौन-सा सामान ख़त्म होने वाला है?" },
  { bn: "বিল কি এখনও হাতে লিখে দেন?", en: "Do you still write bills by hand?", hi: "क्या बिल अब भी हाथ से लिखकर देते हैं?" },
  { bn: "GST বিল বানাতে কি প্রতিবার অন্য কারও সাহায্য লাগে?", en: "Do you need someone's help every time you make a GST bill?", hi: "क्या GST बिल बनाने के लिए हर बार किसी और की मदद लगती है?" },
  { bn: "গ্রাহকরা কি UPI বা অনলাইনে আগাম টাকা দিতে পারেন?", en: "Can customers pay an advance by UPI or online?", hi: "क्या ग्राहक UPI या ऑनलाइन एडवांस दे सकते हैं?" },
  { bn: "আপনার দোকান খুঁজে পেতে গ্রাহকরা কি ফোন করে রাস্তা জিজ্ঞেস করেন?", en: "Do customers have to phone you to ask the way to your shop?", hi: "क्या ग्राहक आपकी दुकान ढूँढने के लिए फ़ोन करके रास्ता पूछते हैं?" },
  { bn: "Google-এ আপনার ব্যবসার রিভিউ কত, জানেন?", en: "Do you know what your Google reviews say?", hi: "क्या आप जानते हैं कि Google पर आपके बिज़नेस की रिव्यू कितनी है?" },
  { bn: "খারাপ রিভিউয়ের উত্তর কি কেউ দেয়?", en: "Does anyone reply to your bad reviews?", hi: "क्या ख़राब रिव्यू का कोई जवाब देता है?" },
  { bn: "আপনার ভিজিটিং কার্ডে কি ওয়েবসাইটের ঠিকানা আছে?", en: "Is there a website address on your visiting card?", hi: "क्या आपके विज़िटिंग कार्ड पर वेबसाइट का पता है?" },
  { bn: "নিজের ব্যবসার নামে ইমেল, যেমন info@আপনারব্যবসা.in, আছে কি?", en: "Do you have an email in your business's name, like info@yourbusiness.in?", hi: "क्या आपके बिज़नेस के नाम से ईमेल है, जैसे info@aapkabusiness.in?" },
  { bn: "বড় কোম্পানির কাজ পেতে গিয়ে কি ওয়েবসাইট চাওয়া হয়েছে?", en: "Has a big client ever asked for your website before giving you work?", hi: "क्या बड़ी कंपनी का काम लेते समय आपसे वेबसाइट माँगी गई है?" },
  { bn: "আগে কেউ ওয়েবসাইট বানিয়ে দিয়েছিল, কিন্তু এখন আর খোলে না?", en: "Someone made you a website once, but now it doesn't open?", hi: "पहले किसी ने वेबसाइट बनाई थी, पर अब वो खुलती नहीं?" },
  { bn: "ওয়েবসাইটে ফোন নম্বর বা দাম বদলাতে কি অন্য কাউকে বলতে হয়?", en: "Do you have to ask someone else to change a phone number or price on your site?", hi: "वेबसाइट पर फ़ोन नंबर या दाम बदलने के लिए क्या किसी और से कहना पड़ता है?" },
  { bn: "আপনার ডোমেন কি আপনার নিজের নামে আছে, জানেন?", en: "Do you know whether your domain is in your own name?", hi: "क्या आप जानते हैं कि आपका डोमेन आपके अपने नाम पर है?" },
  { bn: "ফোনে আপনার ওয়েবসাইট খুললে কি সব ঠিকঠাক দেখা যায়?", en: "Does your website look right when opened on a phone?", hi: "फ़ोन पर आपकी वेबसाइट खोलने पर क्या सब ठीक दिखता है?" },
  { bn: "পুজো বা উৎসবের অফারের পোস্টার বানাতে কি প্রতিবার ছুটতে হয়?", en: "Do you run around for a poster every time there's a festival offer?", hi: "त्योहार के ऑफ़र का पोस्टर बनवाने के लिए क्या हर बार भागदौड़ करनी पड़ती है?" },
  { bn: "একই প্রশ্নের উত্তর কি প্রতিদিন WhatsApp-এ বারবার টাইপ করেন?", en: "Do you type the same answers on WhatsApp again and again every day?", hi: "क्या एक ही सवाल का जवाब रोज़ WhatsApp पर बार-बार टाइप करते हैं?" },
  { bn: "পুরনো গ্রাহকদের জন্মদিনে বা উৎসবে কি শুভেচ্ছা পাঠান?", en: "Do you send your regular customers wishes on birthdays and festivals?", hi: "क्या पुराने ग्राहकों को जन्मदिन या त्योहार पर शुभकामनाएँ भेजते हैं?" },
  { bn: "কোন গ্রাহক কতদিন আসেননি, জানার উপায় আছে কি?", en: "Is there a way to know which customers haven't come back in a while?", hi: "कौन-सा ग्राहक कितने दिनों से नहीं आया, यह जानने का कोई तरीक़ा है?" },
  { bn: "কর্মীদের বেতন ও ছুটির হিসাব কি এখনও খাতায়?", en: "Are staff salaries and leave still tracked in a notebook?", hi: "क्या कर्मचारियों की तनख़्वाह और छुट्टी का हिसाब अब भी कॉपी में है?" },
  { bn: "দুটো দোকান বা শাখার হিসাব কি আলাদা আলাদা খাতায় রাখেন?", en: "Do you keep separate notebooks for each shop or branch?", hi: "क्या दो दुकानों या ब्रांच का हिसाब अलग-अलग कॉपी में रखते हैं?" },
  { bn: "ব্যাচের সময় বদলালে কি প্রতিটি ছাত্রকে আলাদা করে জানাতে হয়?", en: "When a batch time changes, do you have to tell every student one by one?", hi: "बैच का समय बदलने पर क्या हर छात्र को अलग से बताना पड़ता है?" },
  { bn: "অনলাইনে ক্লাস নেওয়ার বা নোট পাঠানোর কোনো ব্যবস্থা আছে কি?", en: "Do you have a way to take classes or share notes online?", hi: "क्या ऑनलाइन क्लास लेने या नोट्स भेजने की कोई व्यवस्था है?" },
  { bn: "পরীক্ষার রেজাল্ট কি এখনও হাতে লিখে তৈরি করেন?", en: "Are exam results still written up by hand?", hi: "क्या परीक्षा का रिज़ल्ट अब भी हाथ से लिखकर बनाते हैं?" },
  { bn: "আপনার জিমের কোন সদস্যের মেয়াদ শেষ হচ্ছে, আগে থেকে জানতে পারেন?", en: "Do you know in advance which gym members' plans are about to run out?", hi: "क्या पहले से पता चलता है कि जिम के किस सदस्य की मेंबरशिप ख़त्म होने वाली है?" },
  { bn: "সেলুন বা পার্লারে গ্রাহককে কি অপেক্ষা করিয়ে রাখতে হয়?", en: "Do customers at your salon or parlour have to sit and wait?", hi: "क्या सैलून या पार्लर में ग्राहकों को इंतज़ार करवाना पड़ता है?" },
  { bn: "আপনার ফটো স্টুডিওর সেরা কাজগুলো কি এক জায়গায় দেখানো যায়?", en: "Can you show your photo studio's best work all in one place?", hi: "क्या आपके फ़ोटो स्टूडियो का सबसे अच्छा काम एक जगह दिखाया जा सकता है?" },
  { bn: "বাড়ি বা ফ্ল্যাটের ছবি কি প্রতিটি ক্রেতাকে আলাদা করে পাঠান?", en: "Do you send photos of each house or flat to every buyer separately?", hi: "क्या मकान या फ़्लैट की तस्वीरें हर ख़रीदार को अलग से भेजते हैं?" },
  { bn: "ক্যাটারিং বা ডেকোরেশনের বুকিং কি ডায়েরিতে লিখে রাখেন?", en: "Are your catering or decoration bookings written in a diary?", hi: "क्या कैटरिंग या डेकोरेशन की बुकिंग डायरी में लिखकर रखते हैं?" },
  { bn: "দূরের গ্রাহকরা কি আপনার কাছ থেকে অনলাইনে কিনতে পারেন?", en: "Can customers who live far away buy from you online?", hi: "क्या दूर रहने वाले ग्राहक आपसे ऑनलाइन ख़रीद सकते हैं?" },
  { bn: "Instagram-এ আপনার ব্যবসা আছে, কিন্তু নিয়মিত পোস্ট হয় না?", en: "Your business is on Instagram, but nothing gets posted regularly?", hi: "Instagram पर आपका बिज़नेस है, पर नियमित पोस्ट नहीं होती?" },
  { bn: "এলাকায় নতুন আসা মানুষ কীভাবে আপনার দোকানের কথা জানবেন?", en: "How will people new to the area find out about your shop?", hi: "इलाक़े में नए आए लोग आपकी दुकान के बारे में कैसे जानेंगे?" },
  { bn: "আপনার প্রতিযোগীর ওয়েবসাইট আছে, আপনার নেই?", en: "Your competitor has a website, and you don't?", hi: "आपके कॉम्पिटिटर की वेबसाइट है, आपकी नहीं?" },
  { bn: "কোন বিজ্ঞাপন থেকে গ্রাহক আসছেন, জানেন কি?", en: "Do you know which advert actually brings you customers?", hi: "क्या आप जानते हैं कि कौन-से विज्ञापन से ग्राहक आ रहे हैं?" },
  { bn: "নিজের ব্যবসার জন্য একটা অ্যাপ চান, কিন্তু খরচ নিয়ে ভাবছেন?", en: "You want an app for your business but worry about the cost?", hi: "अपने बिज़नेस के लिए ऐप चाहते हैं, पर ख़र्च को लेकर सोच रहे हैं?" },
  { bn: "কম্পিউটারে কাজ করতে ভয় লাগে, তাই সব খাতাতেই রেখে দিয়েছেন?", en: "Computers feel daunting, so everything has stayed in notebooks?", hi: "कंप्यूटर पर काम करने से डर लगता है, इसलिए सब कॉपी में ही रखा है?" },
  { bn: "ব্যবসার সব হিসাব কি শুধু আপনার মাথায় থাকে?", en: "Is your whole business's accounting only in your head?", hi: "क्या बिज़नेस का सारा हिसाब सिर्फ़ आपके दिमाग़ में रहता है?" },
];

/** What people say about their last website, mixed in among the questions. */
export const WALL_QUOTES: WallLine[] = [
  { quote: true, en: "Website will cost ₹30,000.", bn: "ওয়েবসাইট বানাতে ₹৩০,০০০ লাগবে।", hi: "वेबसाइट में ₹30,000 लगेंगे।" },
  { quote: true, en: "The price went up after the work started.", bn: "কাজ শুরুর পরে দাম বেড়ে গেল।", hi: "काम शुरू होने के बाद दाम बढ़ गया।" },
  { quote: true, en: "Nobody told me what I was actually paying for.", bn: "আসলে কীসের জন্য টাকা দিচ্ছি, কেউ বলেনি।", hi: "किसी ने नहीं बताया कि असल में पैसे किस चीज़ के दे रहा हूँ।" },
  { quote: true, en: "They stopped replying once the payment was made.", bn: "টাকা দেওয়ার পরে আর উত্তর দেয় না।", hi: "पेमेंट होते ही उन्होंने जवाब देना बंद कर दिया।" },
  { quote: true, en: "The domain is in their company's name, not mine.", bn: "ডোমেন ওদের কোম্পানির নামে, আমার নামে নয়।", hi: "डोमेन उनकी कंपनी के नाम पर है, मेरे नाम पर नहीं।" },
  { quote: true, en: "I still cannot change my own phone number on it.", bn: "এখনও নিজের ফোন নম্বরটাও বদলাতে পারি না।", hi: "अब भी उस पर अपना फ़ोन नंबर तक नहीं बदल सकता।" },
  { quote: true, en: "It has been 4 months and it is still not live.", bn: "৪ মাস হয়ে গেল, এখনও চালু হয়নি।", hi: "4 महीने हो गए, अब भी लाइव नहीं हुई।" },
];
