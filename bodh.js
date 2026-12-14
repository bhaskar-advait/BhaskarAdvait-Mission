/* Bodh: simple helper for the Voice of Bhaskar website.
   It answers only from the list below. To change an answer, edit the text here.
   Each topic: label (button), keys (words it listens for), answer, optional link. */

var ADMIN = "918959342071";

var TOPICS = [
  { label: "Who is Bhaskar?", keys: ["bhaskar", "who", "about", "portfolio", "voice"],
    answer: "This is Voice of Bhaskar with Truth. Bhaskar is part of Acharya Prashant's Gita community since 1 January 2024. He works on Vedanta, social awareness, veganism, climate change and women empowerment, as much as he can.",
    link: ["See Bhaskar's portfolio", "https://bhaskar-advait.github.io/My-Portfolio/"] },
  { label: "Vedanta", keys: ["vedanta"],
    answer: "Vedanta is one of the topics Bhaskar works on. In the section 'What humanity needs today' there is an Instagram reel called 'What is Vedanta?'.",
    link: ["Watch the reel", "https://www.instagram.com/reel/DTptfDiDXAC/?igsh=OThjZHVjYXlkc2l1"] },
  { label: "Operation 2030", keys: ["2030", "operation", "countdown", "1.5"],
    answer: "Operation2030 is a countdown to 1 January 2030, Indian time. The website says scientists warn that if global warming is not limited to 1.5°C by 2030, the damage becomes irreversible. You can share the countdown on WhatsApp.",
    link: ["Know more about Operation 2030", "https://acharyaprashant.org/operation-2030"] },
  { label: "Climate change", keys: ["climate", "global warming", "warming", "environment", "wef", "world economic"],
    answer: "The website says climate change is the result of our inner emptiness. It also shares the World Economic Forum 2025 report, which says climate change is the biggest threat for the world.",
    link: ["Read the report", "https://www.weforum.org/press/2025/01/global-risks-report-2025-conflict-environment-and-disinformation-top-threats/"] },
  { label: "Know Your Impact", keys: ["impact", "carbon", "co2", "footprint", "calculator", "emissions", "electricity", "transport", "cooking fuel"],
    answer: "Know Your Impact is a monthly CO₂ footprint calculator for electricity, travel, cooking fuel, diet and shopping. It shows monthly and annual estimates, a category breakdown, and approximate tree and Arctic sea-ice comparisons. Use the Share, WhatsApp or Copy result buttons to share your total. Login is required before opening the calculator. These figures are awareness estimates; some factors are broad averages, and some are CO₂e.",
    link: ["Open Know Your Impact calculator", "impact.html"] },
  { label: "Earth Overshoot Day", keys: ["overshoot", "earths", "resources", "regenerate", "1.73"],
    answer: "Earth Overshoot Day is the day when humanity has used all the natural resources that Earth can renew in one year. In 2026 it was 30 July. We use nature 73% faster than Earth can renew it. That is like living on 1.73 Earths.",
    link: ["Read the source", "https://overshoot.footprintnetwork.org/newsroom/press-release-june-2026-english/"] },
  { label: "Veganism", keys: ["vegan", "meat"],
    answer: "Veganism is one of Bhaskar's topics. In 'What humanity needs today' there is a YouTube video about it.",
    link: ["Watch the video", "https://youtu.be/3_nSnSL2U1w?si=_I--b2G7435W22h0"] },
  { label: "Women empowerment", keys: ["women", "woman", "empowerment", "girl"],
    answer: "Women empowerment is one of Bhaskar's topics. In 'What humanity needs today' there is an Instagram story about it. The consciousness test also has one question on it.",
    link: ["See the story", "https://www.instagram.com/s/aGlnaGxpZ2h0OjE4MDg0Mzg5MDIwNTQwMjk4?story_media_id=3445127756242150814_43324451254&igsh=andsa3V4eXRvMmw5"] },
  { label: "Social awareness", keys: ["social", "awareness"],
    answer: "Social awareness is one of Bhaskar's topics. In 'What humanity needs today' there is an Instagram reel about it.",
    link: ["Watch the reel", "https://www.instagram.com/reel/DKEfA-rtfBa/?igsh=dzBjYWJtNG44eXhk"] },
  { label: "Stupid issues", keys: ["distract", "stupid", "cricket", "bollywood", "politics", "hindu", "muslim", "gender"],
    answer: "The section 'How are we distracted in stupid issues' has five videos: Hindu-Muslim conflict, gender inequality, politics, cricket and Bollywood." },
  { label: "Join Gita community", keys: ["gita", "community", "join", "referral", "prashant"],
    answer: "You can join Acharya Prashant's Gita community with the 'Join the community' button on this website.",
    link: ["Join the community", "https://acharyaprashant.org/en/gita/referral?referrerId=2131173a-44bc-4023-a22d-05d8aeb45638"] },
  { label: "Consciousness test", keys: ["test", "quiz", "consciousness", "score", "exam", "attempt"],
    answer: "The consciousness test has 10 questions. You can take it in English or Hindi, with a voice option. You must login first, and you can take it one time in each visit. At the end you see your score and can share it on WhatsApp or copy the link. You can also choose to send your details and score to the admin.",
    link: ["Start the test", "quiz.html"] },
  { label: "Events", keys: ["event", "iot", "expo", "mandapam", "delhi", "iit", "bombay", "summit", "crossword", "mumbai", "meet"],
    answer: "Bhaskar went to the IoT Expo at Bharat Mandapam, Delhi in 2026, and to E-Summit at IIT Bombay on 11-12 December 2025. Photos and a video are in the section 'Events I attended'. He also met Acharya Prashant at Crossword Mumbai on 11 December 2025." },
  { label: "Contact Bhaskar", keys: ["contact", "instagram", "facebook", "linkedin", "youtube", "twitter", "social media", "reach", "channel"],
    answer: "You can find Bhaskar on Instagram (@bhaskar_emperor), Facebook, LinkedIn, YouTube, X and the Acharya Prashant app. There is also a WhatsApp channel. See the section 'Contact me at'.",
    link: ["Open Instagram", "https://www.instagram.com/bhaskar_emperor?igsh=N3pyczE5bGlnYzI3"] },
  { label: "How to login?", keys: ["login", "log in", "sign in", "password", "account", "register"],
    answer: "Tap 'Login' at the top right. Enter your name, mobile number or email, profession, city and country. No password is needed. Your details stay on your phone, and nothing is sent to anyone when you login." },
  { label: "Feedback", keys: ["feedback", "suggestion", "complain", "problem", "admin"],
    answer: "Tap 'Feedback / Any question?' at the top left. After you login, choose Suggestion, Question, Feedback or Problem, write your message and send it to the admin on WhatsApp." }
];

function bodhFind(text) {
  var t = String(text || "").toLowerCase();
  var best = null, bestScore = 0;
  TOPICS.forEach(function (topic) {
    var score = 0;
    topic.keys.forEach(function (k) {
      var re = new RegExp("(^|[^a-z0-9])" + k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
      if (re.test(t)) score++;
    });
    if (score > bestScore) { best = topic; bestScore = score; }
  });
  return best;
}

if (typeof module !== "undefined") module.exports = { TOPICS: TOPICS, bodhFind: bodhFind };

if (typeof document !== "undefined" && document.body) (function () {
  var css = document.createElement("style");
  css.textContent =
    "#bodh-btn{position:fixed;right:8px;bottom:12px;z-index:96;width:64px;height:88px;padding:0;border:0;background:none;cursor:pointer;filter:drop-shadow(0 8px 10px rgba(21,19,43,.35))}" +
    "#bodh-btn svg{display:block;width:100%;height:100%}.bodh-av svg{width:76%;height:auto;display:block}" +
    ".rb-eye{transform-box:fill-box;transform-origin:center}.rb-wave{transform-box:fill-box;transform-origin:50% 8%}" +
    "#bodh-tip{position:fixed;right:80px;bottom:44px;z-index:96;max-width:min(190px,calc(100vw - 100px));background:#fff;color:var(--night,#15132b);font-weight:700;font-size:.85rem;line-height:1.35;padding:10px 14px;border-radius:16px;box-shadow:0 8px 22px rgba(21,19,43,.28);cursor:pointer;display:none}" +
    "#bodh-tip::after{content:'';position:absolute;right:-7px;top:50%;margin-top:-7px;border:7px solid transparent;border-left-color:#fff;border-right:0}" +
    "#bodh-tip.show{display:block}" +
    "#bodh-box{position:fixed;right:10px;bottom:10px;z-index:150;width:min(92vw,370px);height:min(80vh,560px);display:none;flex-direction:column;background:#fff;border-radius:24px;overflow:hidden;box-shadow:0 24px 60px rgba(21,19,43,.45)}" +
    "#bodh-box.open{display:flex}" +
    ".bodh-head{display:flex;align-items:center;gap:10px;padding:12px 14px;background:linear-gradient(135deg,var(--night,#15132b),var(--indigo,#26245a));color:#fff}" +
    ".bodh-av{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:var(--marigold,#f5b335);font-size:1.05rem}" +
    ".bodh-title{flex:1;line-height:1.25}.bodh-title b{display:block;font-size:1rem}" +
    ".bodh-title small{font-size:.75rem;color:#cfcdea}.bodh-title small::before{content:'';display:inline-block;width:8px;height:8px;border-radius:50%;background:#25d366;margin-right:5px}" +
    ".bodh-head button{border:0;background:rgba(255,255,255,.12);color:#fff;width:32px;height:32px;border-radius:50%;font-size:1.1rem;cursor:pointer;line-height:1}" +
    "#bodh-log{flex:1;overflow-y:auto;padding:14px 12px;display:flex;flex-direction:column;gap:10px;background:var(--mist,#eef0f6)}" +
    ".bodh-row{display:flex;gap:8px;align-items:flex-end;max-width:100%}.bodh-row.me{justify-content:flex-end}" +
    ".bodh-row .bodh-av{width:28px;height:28px;font-size:.85rem}" +
    ".bodh-bub{max-width:80%;padding:9px 12px;font-size:.92rem;line-height:1.45;overflow-wrap:anywhere}" +
    ".bot .bodh-bub{background:#fff;border:1px solid var(--line,#d9dce8);border-radius:16px 16px 16px 4px}" +
    ".me .bodh-bub{background:var(--marigold,#f5b335);color:var(--night,#15132b);border-radius:16px 16px 4px 16px}" +
    ".bodh-time{display:block;margin-top:3px;font-size:.68rem;opacity:.55}" +
    ".bodh-link{display:inline-block;margin-top:8px;padding:7px 14px;border-radius:999px;background:var(--night,#15132b);color:#fff;font-weight:700;font-size:.85rem;text-decoration:none}" +
    ".bodh-link.wa{background:#25d366;color:#06210f}" +
    ".bodh-dots{display:flex;gap:4px;padding:4px 2px}.bodh-dots i{width:7px;height:7px;border-radius:50%;background:#9aa0b8;display:block}" +
    ".bodh-quick{display:flex;flex-wrap:wrap;gap:6px;padding-left:36px}" +
    ".bodh-quick button,.bodh-chips button{border:1px solid var(--indigo,#26245a);background:#fff;color:var(--indigo,#26245a);border-radius:999px;padding:6px 12px;font:inherit;font-size:.82rem;font-weight:600;cursor:pointer}" +
    ".bodh-chips{display:flex;gap:6px;overflow-x:auto;padding:8px 10px;border-top:1px solid var(--line,#d9dce8);scrollbar-width:none}.bodh-chips::-webkit-scrollbar{display:none}.bodh-chips button{flex:none}" +
    ".bodh-form{display:flex;gap:8px;padding:8px 10px 12px}" +
    ".bodh-form input{flex:1;min-width:0;font:inherit;padding:11px 14px;border:1px solid var(--line,#d9dce8);border-radius:999px;background:var(--mist,#eef0f6)}" +
    ".bodh-form button{flex:none;width:44px;height:44px;border:0;border-radius:50%;background:var(--marigold,#f5b335);color:var(--night,#15132b);font-size:1.1rem;cursor:pointer}" +
    "@media (prefers-reduced-motion:no-preference){" +
    "#bodh-box.open{animation:bodhIn .22s ease-out}@keyframes bodhIn{from{opacity:0;transform:translateY(16px) scale(.95)}}" +
    "#bodh-btn{animation:bodhFloat 3s ease-in-out infinite}@keyframes bodhFloat{50%{transform:translateY(-6px)}}" +
    ".rb-eye{animation:bodhBlink 4s infinite}@keyframes bodhBlink{0%,92%,100%{transform:scaleY(1)}96%{transform:scaleY(.1)}}" +
    ".rb-wave{animation:bodhWave 1.6s ease-in-out infinite}@keyframes bodhWave{50%{transform:rotate(-35deg)}}" +
    ".bodh-dots i{animation:bodhDot 1s infinite}.bodh-dots i:nth-child(2){animation-delay:.15s}.bodh-dots i:nth-child(3){animation-delay:.3s}@keyframes bodhDot{50%{transform:translateY(-4px);background:var(--night,#15132b)}}}";
  document.head.appendChild(css);

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  var ROBOT = '<svg viewBox="0 0 64 88" aria-hidden="true"><line x1="32" y1="5" x2="32" y2="14" stroke="#c98a0b" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="5" r="4" fill="#f5b335"/><rect x="9" y="13" width="46" height="34" rx="14" fill="#26245a"/><rect x="4" y="25" width="6" height="11" rx="3" fill="#f5b335"/><rect x="54" y="25" width="6" height="11" rx="3" fill="#f5b335"/><rect x="15" y="19" width="34" height="22" rx="10" fill="#eef0f6"/><g class="rb-eye"><circle cx="25" cy="29" r="4.2" fill="#15132b"/><circle cx="39" cy="29" r="4.2" fill="#15132b"/><circle cx="26.2" cy="27.8" r="1.3" fill="#fff"/><circle cx="40.2" cy="27.8" r="1.3" fill="#fff"/></g><path d="M26 35 Q32 40 38 35" stroke="#15132b" stroke-width="2.2" fill="none" stroke-linecap="round"/><rect x="17" y="49" width="30" height="24" rx="9" fill="#15132b"/><circle cx="32" cy="61" r="5" fill="#f5b335"/><rect x="7" y="50" width="8" height="18" rx="4" fill="#26245a"/><g class="rb-wave"><rect x="49" y="50" width="8" height="18" rx="4" fill="#26245a"/></g><rect x="21" y="73" width="8" height="10" rx="4" fill="#26245a"/><rect x="35" y="73" width="8" height="10" rx="4" fill="#26245a"/></svg>';
  var FACE = '<svg viewBox="2 1 60 48" aria-hidden="true"><line x1="32" y1="5" x2="32" y2="14" stroke="#c98a0b" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="5" r="4" fill="#c98a0b"/><rect x="9" y="13" width="46" height="34" rx="14" fill="#26245a"/><rect x="15" y="19" width="34" height="22" rx="10" fill="#eef0f6"/><g class="rb-eye"><circle cx="25" cy="29" r="4.2" fill="#15132b"/><circle cx="39" cy="29" r="4.2" fill="#15132b"/></g><path d="M26 35 Q32 40 38 35" stroke="#15132b" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>';
  function avatar() { var a = el("span", "bodh-av"); a.innerHTML = FACE; return a; }

  var btn = el("button"); btn.innerHTML = ROBOT; btn.id = "bodh-btn"; btn.type = "button"; btn.setAttribute("aria-label", "Open Bodh chatbot");
  var tip = el("div", "", "Hii! I'm Bodh. How can I help you?"); tip.id = "bodh-tip";
  var box = el("div"); box.id = "bodh-box"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Bodh chatbot");
  box.innerHTML = '<div class="bodh-head"><span class="bodh-av">' + FACE + '</span><div class="bodh-title"><b>Bodh</b><small>Website assistant · Online</small></div>' +
    '<button type="button" class="bodh-reset" aria-label="Restart chat" title="Restart chat">↻</button><button type="button" class="bodh-close" aria-label="Close">×</button></div>' +
    '<div id="bodh-log" aria-live="polite"></div><div class="bodh-chips"></div>' +
    '<form class="bodh-form"><input type="text" maxlength="200" placeholder="Type your question..." aria-label="Your question"><button type="submit" aria-label="Send">➤</button></form>';
  document.body.appendChild(btn); document.body.appendChild(tip); document.body.appendChild(box);

  var log = box.querySelector("#bodh-log"), input = box.querySelector("input"), queue = Promise.resolve();

  function now() { return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }); }
  function scroll() { log.scrollTop = log.scrollHeight; }

  function say(text, who, link) {
    var row = el("div", "bodh-row " + who);
    if (who === "bot") row.appendChild(avatar());
    var bub = el("div", "bodh-bub", text);
    if (link) {
      var a = el("a", "bodh-link" + (/wa\.me/.test(link[1]) ? " wa" : ""), link[0]);
      a.href = link[1];
      if (/^https?:/.test(link[1])) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
      bub.appendChild(document.createElement("br")); bub.appendChild(a);
    }
    bub.appendChild(el("span", "bodh-time", now()));
    row.appendChild(bub); log.appendChild(row); scroll();
  }

  function botSays(text, link, after) {
    queue = queue.then(function () {
      return new Promise(function (done) {
        var row = el("div", "bodh-row bot"), dots = el("div", "bodh-bub"), d = el("div", "bodh-dots");
        d.innerHTML = "<i></i><i></i><i></i>"; dots.appendChild(d);
        row.appendChild(avatar()); row.appendChild(dots); log.appendChild(row); scroll();
        setTimeout(function () { log.removeChild(row); say(text, "bot", link); if (after) after(); done(); }, 500 + Math.min(text.length * 6, 600));
      });
    });
  }

  function ask(q) {
    q = q.trim(); if (!q) return;
    say(q, "me");
    var topic = bodhFind(q);
    if (topic) return botSays(topic.answer, topic.link);
    if (/^(hi|hello|hey|namaste|namaskar)\b/i.test(q)) return botSays("Hello! I am Bodh. Ask me about this website, or tap a topic below.");
    var msg = "Hello, I have a question from the Voice of Bhaskar with Truth website:\n" + q;
    botSays("Sorry, I don't know this. Please contact the admin.", ["Contact admin on WhatsApp", "https://wa.me/" + ADMIN + "?text=" + encodeURIComponent(msg)]);
  }

  var chips = box.querySelector(".bodh-chips");
  TOPICS.forEach(function (t) {
    var c = el("button", "", t.label); c.type = "button";
    c.onclick = function () { ask(t.label); };
    chips.appendChild(c);
  });

  function welcome() {
    botSays("Hii! I'm Bodh. How can I help you?", null, function () {
      var q = el("div", "bodh-quick");
      ["Who is Bhaskar?", "Consciousness test", "Operation 2030", "Earth Overshoot Day", "Join Gita community", "Contact Bhaskar"].forEach(function (l) {
        var c = el("button", "", l); c.type = "button"; c.onclick = function () { ask(l); }; q.appendChild(c);
      });
      log.appendChild(q); scroll();
    });
  }

  function toggle(open) {
    box.classList.toggle("open", open); btn.style.display = open ? "none" : "";
    tip.classList.remove("show");
    if (open && !log.children.length) welcome();
  }
  btn.onclick = tip.onclick = function () { toggle(true); };
  box.querySelector(".bodh-close").onclick = function () { toggle(false); };
  box.querySelector(".bodh-reset").onclick = function () { queue = Promise.resolve(); log.innerHTML = ""; welcome(); };
  box.querySelector("form").onsubmit = function (e) { e.preventDefault(); ask(input.value); input.value = ""; };
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") toggle(false); });

  setTimeout(function () { if (!box.classList.contains("open")) { tip.classList.add("show"); setTimeout(function () { tip.classList.remove("show"); }, 9000); } }, 1200);
})();
