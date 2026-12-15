/* BhaskarAdvait Mission: consciousness test engine */

const AGREE = {
    en: ["Strongly Agree","Agree","Neutral","Disagree","Strongly Disagree"],
    hi: ["पूरी तरह सहमत","सहमत","तटस्थ","असहमत","पूरी तरह असहमत"]
};
const UP = [4,2,-4,-2,-4], DOWN = [-4,-2,-4,2,4];
const AP = "Acharya Prashant", SITE = "https://acharyaprashant.org/";
const make = (id, en, hi, scores, bestOption, quote, options = AGREE, own) =>
    ({ id, question: { en, hi }, scores, bestOption, quote, options, personalExplanationByOption: own });
const say = (en, hi, url, person = AP) => ({ en, hi, url, person });

const FREE = say("Freedom is to be free of both—firstly others and secondly, and more importantly, yourself.", "स्वतंत्रता का अर्थ दूसरों से और उससे भी अधिक महत्वपूर्ण रूप से स्वयं से मुक्त होना है।", SITE + "en/articles/how-to-move-to-freedom-from-slavery-1_6fd7036");
const ENQUIRE = say("How do I know? Just by enquiring; just by seeing.", "मैं कैसे जानूँ? बस प्रश्न करके; बस देखकर।", SITE + "en/articles/in-the-middle-of-conditioning-how-do-i-get-real-freedom-with-youth-1_ab39fae");

const questions = [
make(1, "Do you often compare yourself with others?", "क्या आप अक्सर दूसरों से अपनी तुलना करते हैं?", DOWN, 4,
    say("Comparison often leads only to superficial changes.", "तुलना अक्सर केवल सतही बदलावों तक ले जाती है।", SITE + "on-youtube/ecf4b3c")),

make(2, "\"My Life, My Choice\" — but until when?", "\"मेरी ज़िंदगी, मेरी पसंद\" — लेकिन कब तक?", [-4,4,-4,2,-2], 1, FREE, {
    en: ["It is my life and my decisions. I should have complete freedom to live according to my choices.",
        "I should have freedom to live according to my choices as long as it does not harm others — such as the environment, animals, human health, human rights, etc.",
        "Why should we care? I should live my way and others can do whatever they want.",
        "I do not want to answer because questioning my beliefs may hurt my ego.",
        "Everyone should have freedom to live according to their own choices."],
    hi: ["मेरी ज़िंदगी है और मेरे फैसले हैं। मुझे अपनी पसंद के अनुसार जीने की पूरी स्वतंत्रता होनी चाहिए।",
        "मुझे अपनी पसंद के अनुसार जीने की स्वतंत्रता होनी चाहिए, जब तक उससे दूसरों—जैसे पर्यावरण, पशुओं, मानव स्वास्थ्य, मानव अधिकार आदि—को नुकसान न पहुँचे।",
        "हम क्या बोलें? अपना देखो बस, दूसरे कुछ भी करें।",
        "मैं इसका उत्तर नहीं देना चाहता क्योंकि अपने विश्वासों पर सवाल करना मेरे अहंकार को चोट पहुँचा सकता है।",
        "सबको अपने हिसाब से जीने की स्वतंत्रता होनी चाहिए।"]
}, {
    en: { 0: "By this logic, a terrorist is also right, a thief is also right, and a rapist is also right because it is their life and their choice. A terrorist is also committing violence, and a person who eats meat is also committing violence." },
    hi: { 0: "ऐसे तो आतंकवादी भी सही है, चोर भी सही है, बलात्कारी भी सही है क्योंकि उनकी ज़िंदगी उनकी पसंद है। आतंकवादी भी हिंसा ही कर रहा है, मांस खाने वाला भी हिंसा ही कर रहा है।" }
}),

make(3, "Are you willing to change your opinion when you discover that you were wrong?", "जब आपको पता चलता है कि आप गलत थे, क्या आप अपनी सोच बदलने के लिए तैयार रहते हैं?", UP, 0, ENQUIRE),

make(4, "Do you usually question what you hear instead of blindly believing it?", "क्या आप सुनी हुई बातों पर आँख बंद करके विश्वास करने के बजाय उन पर प्रश्न करते हैं?", UP, 0, ENQUIRE),

make(5, "What would you say about people who eat meat and people who, even knowing that something wrong is happening, still remain silent?",
    "जो लोग मांस खाते हैं और जो लोग यह जानते हुए भी कि यह गलत हो रहा है, फिर भी चुप रहते हैं—आप उनके बारे में क्या कहना चाहेंगे?", [-4,-4,4,-2,2], 2,
    say("Be attentive so that one knows that one is acting out of conditioning.", "सजग रहो ताकि पता रहे कि तुम conditioning के कारण कार्य कर रहे हो।", FREE.url), {
    en: ["They eat meat because of conditioning received from childhood, so they should not be blamed for eating meat.",
        "People who have families and children have to live according to their circumstances; how will they support their families?",
        "As human beings, they should try to understand their actions and their effects. If they understand the harm and still deliberately refuse to examine or change it, their behaviour goes against their capacity for human discernment.",
        "Why should we say anything about them? It is their life and they can do whatever they want.",
        "I am myself like that, so what can I say?"],
    hi: ["वे बचपन से मिली conditioning के कारण मांस खाते हैं, इसलिए उनके मांस खाने के लिए उन्हें दोष नहीं देना चाहिए।",
        "जिन लोगों के परिवार और बच्चे हैं, उन्हें अपनी परिस्थितियों के अनुसार जीना पड़ता है; वे अपने परिवार का पालन-पोषण कैसे करेंगे?",
        "एक मनुष्य होने के नाते उन्हें अपने कर्मों और उनके प्रभाव को समझने का प्रयास करना चाहिए। यदि नुकसान को समझने के बाद भी वे जानबूझकर उस पर विचार करने या बदलने से इनकार करते हैं, तो उनका व्यवहार उनकी मानवीय विवेक-क्षमता के विरुद्ध जाता है।",
        "हम उनके बारे में क्यों कुछ कहें? उनकी ज़िंदगी है और वे जो चाहें करें।",
        "मैं स्वयं वैसा हूँ, तो मैं क्या ही बोलूँ?"]
}, {
    en: { 0: "Childhood conditioning can explain why a person eats meat, but conditioning alone does not make the behaviour right. A terrorist may also be taught from childhood to kill people, but does that make killing people right simply because it was taught to him? No. Similarly, merely saying that “he was taught to eat meat from childhood” is not enough to justify his behaviour." },
    hi: { 0: "बचपन की conditioning यह explain कर सकती है कि कोई व्यक्ति मांस क्यों खाता है, लेकिन केवल conditioning के कारण उसका व्यवहार सही नहीं हो जाता। ऐसे तो एक terrorist को भी बचपन से लोगों को मारना सिखाया जाता है, तो क्या सिर्फ इसलिए उसका लोगों को मारना सही हो जाएगा? नहीं। इसी तरह, केवल यह कहना कि “उसे बचपन से मांस खाना सिखाया गया है” उसके व्यवहार को सही ठहराने के लिए पर्याप्त नहीं है।" }
}),

make(6, "Do you find it difficult to accept that someone you love has their own freedom?", "क्या आपके लिए यह स्वीकार करना कठिन होता है कि जिससे आप प्रेम करते हैं, उसे अपनी स्वतंत्रता है?", DOWN, 4, FREE),

make(7, "Do you regularly observe your own thoughts and emotions?", "क्या आप नियमित रूप से अपने विचारों और भावनाओं को देखते और समझते हैं?", UP, 0,
    say("By keeping a close watch on our thoughts and emotions, we can discern underlying tendencies.", "अपने विचारों और भावनाओं पर ध्यानपूर्वक नज़र रखने से हम अपनी भीतर की प्रवृत्तियों को समझ सकते हैं।", SITE + "on-youtube/9913604")),

make(8, "Do you avoid telling the truth when it may damage your image?", "क्या आप तब सच बोलने से बचते हैं जब उससे आपकी छवि को नुकसान पहुँच सकता है?", DOWN, 4,
    say("Satyam — truthfulness.", "सत्यम् — सत्य।", "https://www.gitasupersite.iitk.ac.in/srimad?etgb=1&field_chapter_value=16&field_nsutra_value=2&language=dv&setgb=1", "Sri Krishna — Bhagavad Gita 16.2")),

make(9, "Do you think about the impact of your lifestyle on animals and nature?", "क्या आप अपने जीवन जीने के तरीके के प्रभाव के बारे में पशुओं और प्रकृति के संदर्भ में सोचते हैं?", UP, 0,
    say("He who hates no creature, who is friendly and compassionate to all.", "जो किसी भी प्राणी से द्वेष नहीं करता और सबके प्रति मैत्रीपूर्ण तथा करुणामय है।", "https://www.gitasupersite.iitk.ac.in/srimad?choose=1&field_chapter_value=12&field_nsutra_value=13&language=dv&setgb=1", "Sri Krishna — Bhagavad Gita 12.13")),

make(10, "\"Girls are equal to boys.\" Does this sentence show women's empowerment?", "“लड़कियाँ लड़कों के बराबर हैं।” क्या यह वाक्य महिला सशक्तिकरण को दर्शाता है?", [-4,-4,-4,2,4], 4,
    say("The only plane where true equality exists is that of consciousness.", "सच्ची समानता का स्तर चेतना का है।", SITE + "on-youtube/b1f1507"), AGREE, {
    en: { 0: "\"Girls are equal to boys\" — this sentence itself shows that you are assuming that boys are bigger or stronger. Suppose a boy has failed the tenth grade and is a delinquent or a thug, while a girl of the same age is an MBBS doctor. Can there be any comparison between that boy and girl? No. So if comparison has to be made, make it at the level of consciousness. Anyone can be weak — a boy or a girl. The one who is unconscious is weak." },
    hi: { 0: "“लड़कियाँ लड़कों के बराबर हैं” — इस वाक्य से ही यह पता चलता है कि आप यह मान रहे हैं कि हाँ, लड़के बड़े होते हैं, मजबूत होते हैं। कोई लड़का दसवीं में असफल है, आवारा है, गुंडा है, वहीं एक लड़की एमबीबीएस डॉक्टर है, उसी उम्र की, तो अब उस लड़के और लड़की में कोई तुलना हो सकती है क्या? नहीं न? तो तुलना करनी भी है तो चेतना के स्तर पर करो। कमजोर तो कोई भी हो सकता है, लड़का भी, लड़की भी। जो अचेतन है, वह कमजोर है।" }
})
];


let currentLanguage = "en";
let voiceMode = false;
let currentQuestion = 0;
let answers = [];

const L = (en, hi) => currentLanguage === "hi" ? hi : en;
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const show = html => { document.body.innerHTML = html; };
const onResult = () => !!document.querySelector(".result-container");
const link = (url, text, cls = "") =>
    `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(text)}</a>`;

/* ---------- language ---------- */
function languageCard(title, text, buttons) {
    show(`<div class="language-screen"><div class="language-card">
        <h1>${title}</h1><p>${text}</p>${buttons}</div></div>`);
}

function showLanguageSelection() {
    languageCard("BhaskarAdvait Mission🎙️", "Choose your language",
        `<button onclick="selectLanguage('en')">English</button>
         <button onclick="selectLanguage('hi')">हिन्दी</button>
         <button onclick="showVoiceLanguageSelection()">🎙️ Voice Assistant</button>`);
}

function showVoiceLanguageSelection() {
    languageCard("🎙️ Voice Assistant", "Choose the voice language",
        `<button onclick="selectLanguage('en', true)">English Voice</button>
         <button onclick="selectLanguage('hi', true)">हिन्दी Voice</button>`);
}

function selectLanguage(language, useVoice = false) {
    currentLanguage = language;
    voiceMode = useVoice;
    restartAssessment();
}

function restartAssessment() {
    currentQuestion = 0;
    answers = Array(questions.length).fill(null);
    renderQuestion();
    speakQuestion();
}

/* ---------- questions ---------- */
function renderQuestion() {
    const q = questions[currentQuestion];
    const picked = answers[currentQuestion];
    const last = currentQuestion === questions.length - 1;

    const options = q.options[currentLanguage].map((text, i) => `
        <button class="option-button ${picked === i ? "selected" : ""}" onclick="selectAnswer(${i})">
            <span class="option-letter">${"ABCDE"[i]}</span><span>${esc(text)}</span>
        </button>`).join("");

    show(`<div class="assessment-container">
        <h1>BhaskarAdvait Mission🎙️</h1>
        <div class="progress">${currentQuestion + 1} / ${questions.length}</div>
        <div class="question-card"><h2>${esc(q.question[currentLanguage])}</h2>${options}</div>
        <div class="navigation">
            <button onclick="previousQuestion()" ${currentQuestion ? "" : "disabled"}>${L("← Previous", "← पिछला")}</button>
            <button onclick="nextQuestion()" ${picked === null ? "disabled" : ""}>${last ? L("See Result", "परिणाम देखें") : L("Next →", "अगला →")}</button>
        </div>
        ${voiceMode ? `<div class="voice-controls">
            <p>A-E = ${L("Answer", "उत्तर")} • N = ${L("Next", "अगला")} • P = ${L("Previous", "पिछला")} • R = Review • Space = ${L("Repeat", "दोहराएँ")}</p>
            <button onclick="speakQuestion()">🔊 ${L("Repeat Question", "प्रश्न दोहराएँ")}</button>
        </div>` : ""}
    </div>`);
}

function selectAnswer(i) {
    answers[currentQuestion] = i;
    renderQuestion();
}

function nextQuestion() {
    if (answers[currentQuestion] === null) return;
    if (currentQuestion === questions.length - 1) return finishAssessment();
    currentQuestion++;
    renderQuestion();
    speakQuestion();
}

function previousQuestion() {
    if (!currentQuestion) return;
    currentQuestion--;
    renderQuestion();
    speakQuestion();
}

/* ---------- result (scoring same as before) ---------- */
function getClassification(p) {
    const [, en, hi] = [
        [90, "High Awareness", "उच्च जागरूकता"],
        [70, "Good Awareness", "अच्छी जागरूकता"],
        [50, "Some Improvement Needed", "थोड़ा सुधार चाहिए"],
        [33, "Low Awareness", "कम जागरूकता"],
        [0, "Very Low Awareness", "बहुत कम जागरूकता"],
        [-Infinity, "Unconscious", "अचेतन"]
    ].find(([min]) => p >= min);
    return { en, hi };
}

function finishAssessment() {
    const score = answers.reduce((sum, a, i) => sum + questions[i].scores[a], 0);
    const percentage = Math.round(score / 40 * 100);
    const result = getClassification(percentage);
    renderResult(score, percentage, result);
    speak(L(`Your Consciousness Score is ${percentage} percent. ${result.en}.`,
            `आपका Consciousness Score ${percentage} प्रतिशत है। ${result.hi}।`));
}

function reviewCard(q, i) {
    const a = answers[i];
    const best = a === q.bestOption;
    const options = q.options[currentLanguage];
    const own = q.personalExplanationByOption?.[currentLanguage]?.[a];
    return `<div class="review-card ${best ? "review-correct" : "review-wrong"}">
        <div>${L("Question", "प्रश्न")} ${q.id}</div>
        <h3>${esc(q.question[currentLanguage])}</h3>
        <p><strong>${L("Your Answer:", "आपका उत्तर:")}</strong> ${esc(options[a])}</p>
        <p>${best ? "✓ " + L("More Conscious Option", "अधिक सचेत विकल्प")
                  : "✕ " + L("Not the More Conscious Option", "अधिक सचेत विकल्प नहीं")}</p>
        
        ${best ? "" : `<div class="more-conscious-answer"><strong>${L("More Conscious Option:", "अधिक सचेत विकल्प:")}</strong> ${esc(options[q.bestOption])}</div>`}
        ${own ? `<div class="personal-explanation"><h4>${L("Bhaskar's Explanation", "भास्कर की व्याख्या")}</h4><p>${esc(own)}</p></div>` : ""}
        <div class="quote-box">“${esc(q.quote[currentLanguage])}”<br>— ${esc(q.quote.person)}<br>
            🔗 ${L("Source:", "स्रोत:")} ${link(q.quote.url, q.quote.person + " ↗")}</div>
    </div>`;
}

function renderResult(score, percentage, result) {
    show(`<div class="result-container">
        <h1>BhaskarAdvait Mission🎙️</h1>
        <h2>${L("Your Consciousness Assessment Result", "आपका Consciousness Assessment Result")}</h2>
        <div class="score-card">
            <div class="score-number">${percentage}%</div>
            <div>${result[currentLanguage]}</div>
            <div class="raw-score">Raw Score: ${score} / 40</div>
        </div>
        <p class="result-note">${L("This assessment is for self-reflection. It is not a scientific or clinical diagnosis.",
            "यह assessment आत्म-चिंतन के लिए है। यह कोई वैज्ञानिक या clinical diagnosis नहीं है।")}</p>
        <h2>${L("Question-wise Reflection", "प्रश्नवार Reflection")}</h2>
        ${questions.map(reviewCard).join("")}
        <div class="final-message"><h2>${L("Question yourself. Observe yourself. Live consciously.",
            "स्वयं से प्रश्न करें। स्वयं को देखें। सचेत होकर जिएँ।")}</h2></div>
        <div class="gita-community">
            <h2>${L("Want to explore the Gita deeper?", "गीता को और गहराई से समझना चाहते हैं?")}</h2>
            <p>${L("Join Acharya Prashant's Gita community to know yourself.", "स्वयं को जानने के लिए आचार्य प्रशांत की गीता community से जुड़ें।")}</p>
            ${link("https://acharyaprashant.org/en/gita/referral?referrerId=2131173a-44bc-4023-a22d-05d8aeb45638",
                   L("Join Gita Community ↗", "गीता Community से जुड़ें ↗"))}
        </div>
    </div>`);
}

/* ---------- voice ---------- */
function speak(text) {
    if (!voiceMode || !window.speechSynthesis) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = L("en-US", "hi-IN");
    u.rate = 0.9;
    const voice = speechSynthesis.getVoices().find(v => v.lang.toLowerCase().startsWith(currentLanguage));
    if (voice) u.voice = voice;
    speechSynthesis.speak(u);
}

function speakQuestion() {
    const q = questions[currentQuestion];
    const options = q.options[currentLanguage].map((o, i) => `${"ABCDE"[i]}. ${o}`).join(". ");
    speak(`${q.question[currentLanguage]}. ${options}. ${L("Choose your answer.", "अपना उत्तर चुनें।")}`);
}

function speakReview() {
    const q = questions[currentQuestion];
    const a = answers[currentQuestion];
    if (a === null) return speak(L("You have not selected an answer yet.", "आपने अभी उत्तर नहीं चुना है।"));
    const verdict = a === q.bestOption
        ? L("This is the more conscious option.", "यह अधिक सचेत विकल्प है।")
        : L("This is not the more conscious option.", "यह अधिक सचेत विकल्प नहीं है।");
    speak(`${L("Your answer is", "आपका उत्तर है")} ${q.options[currentLanguage][a]}. ${verdict}`);
}

document.addEventListener("keydown", e => {
    if (!voiceMode || onResult() || e.ctrlKey || e.metaKey || e.altKey) return;
    const key = e.key.toLowerCase();
    const i = "abcde".indexOf(key);
    if (key.length === 1 && i >= 0) selectAnswer(i);
    else if (key === "n") nextQuestion();
    else if (key === "p") previousQuestion();
    else if (key === "r") speakReview();
    else if (e.code === "Space") { e.preventDefault(); speakQuestion(); }
});
