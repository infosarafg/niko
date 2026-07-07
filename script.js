const quotes = [
  "كل خطوة صغيرة اليوم، هي أساس نجاح كبير غدًا.",
  "لا تقارني بدايتك بنهاية أحد آخر.",
  "الاستمرارية أهم من الكمال.",
  "أنتِ تبنين شيئًا حقيقيًا، خطوة بخطوة.",
  "الانضباط اليوم هو حرية الغد.",
  "ثقي بالعملية، النتائج تأتي لاحقًا."
];
const quoteEl = document.getElementById('quote');
const refreshBtn = document.getElementById('refreshBtn');
let qIdx = 0;
refreshBtn.addEventListener('click', () => {
  quoteEl.classList.add('fade');
  setTimeout(() => {
    qIdx = (qIdx + 1) % quotes.length;
    quoteEl.textContent = quotes[qIdx];
    quoteEl.classList.remove('fade');
  }, 350);
});

const toast = document.getElementById('toast');
let toastTimer;
function showToast(msg){
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
}

const taskList = document.getElementById('taskList');
const doneCountEl = document.getElementById('doneCount');
const taskBoxes = taskList.querySelectorAll('input[type="checkbox"]');
function updateTaskCount(){
  const total = taskBoxes.length;
  const done = [...taskBoxes].filter(c => c.checked).length;
  doneCountEl.textContent = done + '/' + total;
}
taskBoxes.forEach(cb => {
  cb.addEventListener('change', () => {
    updateTaskCount();
    if(cb.checked) showToast('أحسنتِ! خطوة أقرب لهدفك ✨');
  });
});

document.querySelectorAll('.meal-check').forEach(cb => {
  cb.addEventListener('change', () => {
    if(cb.checked) showToast('وجبة صحية موثّقة 🍽️');
  });
});

const tips = [
  "اشربي كوب ماء قبل كل وجبة، يساعدك على الهضم ويعطيك إحساس شبع أفضل.",
  "قسمي طبقك: نصف خضار، ربع بروتين، ربع نشويات — طريقة بسيطة لتوازن غذائي.",
  "الفطور الغني بالبروتين يقلل رغبتك في الوجبات الخفيفة بعد الظهر.",
  "بدّلي المشروبات الغازية بماء منكّه بالليمون والنعناع.",
  "امضغي ببطء — الجسم يحتاج 15-20 دقيقة ليشعر بالشبع.",
  "احتفظي بمكسرات أو تمر في حقيبتك كبديل صحي للسناكس الجاهزة."
];
let tIdx = 0;
const tipText = document.getElementById('tipText');
document.getElementById('tipBtn').addEventListener('click', () => {
  tIdx = (tIdx + 1) % tips.length;
  tipText.style.opacity = 0;
  setTimeout(() => {
    tipText.textContent = tips[tIdx];
    tipText.style.opacity = 1;
  }, 250);
});

const waterRow = document.getElementById('waterRow');
const waterCount = document.getElementById('waterCount');
const totalCups = 8;
let filled = 3;
function renderCups(){
  waterRow.innerHTML = '';
  for(let i = 0; i < totalCups; i++){
    const cup = document.createElement('div');
    cup.className = 'cup' + (i < filled ? ' filled' : '');
    cup.title = 'كوب ' + (i+1);
    cup.addEventListener('click', () => {
      filled = (i + 1 === filled) ? i : i + 1;
      renderCups();
      if(filled === totalCups) showToast('ممتاز! أكملتِ ترطيبك اليوم 💧');
    });
    waterRow.appendChild(cup);
  }
  waterCount.textContent = filled;
}
renderCups();

const drawer = document.getElementById('drawer');
const overlay = document.getElementById('overlay');
const settingsBtn = document.getElementById('settingsBtn');
const closeDrawer = document.getElementById('closeDrawer');
const body = document.getElementById('body');

function openDrawer(){ drawer.classList.add('open'); overlay.classList.add('open'); }
function closeDrawerFn(){ drawer.classList.remove('open'); overlay.classList.remove('open'); }
settingsBtn.addEventListener('click', openDrawer);
closeDrawer.addEventListener('click', closeDrawerFn);
overlay.addEventListener('click', closeDrawerFn);

const bgPresets = {
  default: "radial-gradient(ellipse 900px 500px at 80% -10%, rgba(198,116,139,0.15), transparent), radial-gradient(ellipse 700px 500px at 0% 100%, rgba(139,123,168,0.12), transparent), #FBF3EF",
  rose:    "linear-gradient(160deg, #FBEDF1, #F3C9D6)",
  lavender:"linear-gradient(160deg, #F3EFFA, #D8CBEB)",
  mint:    "linear-gradient(160deg, #EEF7F1, #C3E3D2)",
  sunset:  "linear-gradient(160deg, #FDEEDD, #F6C7A8)",
  gold:    "linear-gradient(160deg, #FDF6E6, #EFD6A0)",
  night:   "linear-gradient(160deg, #241A28, #3B1F2B)",
  sky:     "linear-gradient(160deg, #EAF5FB, #C3E0EE)"
};

document.querySelectorAll('.swatch').forEach(sw => {
  sw.addEventListener('click', () => {
    document.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
    sw.classList.add('active');
    const key = sw.dataset.bg;
    body.style.backgroundImage = 'none';
    body.style.background = bgPresets[key];
    body.style.backgroundSize = 'cover';
  });
});

document.getElementById('bgUpload').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    body.style.background = 'none';
    body.style.backgroundImage = `linear-gradient(rgba(251,243,239,0.55), rgba(251,243,239,0.55)), url(${ev.target.result})`;
    body.style.backgroundSize = 'cover';
    body.style.backgroundPosition = 'center';
    document.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
    showToast('تم تطبيق الخلفية الجديدة 🖼️');
  };
  reader.readAsDataURL(file);
});

/* ---------- Search bar ---------- */
document.getElementById('searchInput').addEventListener('keydown', (e) => {
  if(e.key === 'Enter' && e.target.value.trim()){
    window.open('https://www.google.com/search?q=' + encodeURIComponent(e.target.value.trim()), '_blank');
  }
});

/* ---------- Language learning ---------- */
const wordBanks = {
  en: [
    { word: "Consistency", meaning: "الاستمرارية — مثال: Consistency beats motivation." },
    { word: "Achieve", meaning: "تحقق / تنجز — مثال: She achieved her goal." },
    { word: "Discipline", meaning: "الانضباط — مثال: Discipline builds freedom." },
    { word: "Growth", meaning: "النمو — مثال: Focus on growth, not perfection." }
  ],
  fr: [
    { word: "Persévérance", meaning: "المثابرة — مثال: La persévérance mène au succès." },
    { word: "Réussir", meaning: "ينجح — مثال: Tu vas réussir." },
    { word: "Objectif", meaning: "الهدف — مثال: Mon objectif est clair." },
    { word: "Courage", meaning: "الشجاعة — مثال: Un peu de courage chaque jour." }
  ],
  tr: [
    { word: "Azim", meaning: "الإصرار — مثال: Azimle her şey mümkün." },
    { word: "Başarı", meaning: "النجاح — مثال: Başarı sabır ister." },
    { word: "Hedef", meaning: "الهدف — مثال: Hedefine odaklan." },
    { word: "Cesaret", meaning: "الشجاعة — مثال: Cesaretini kaybetme." }
  ]
};
let currentLang = 'en';
let wordIdx = 0;
const flashcard = document.getElementById('flashcard');
const flashWord = document.getElementById('flashWord');
const flashMeaning = document.getElementById('flashMeaning');

function loadWord(){
  const w = wordBanks[currentLang][wordIdx];
  flashWord.textContent = w.word;
  flashMeaning.textContent = w.meaning;
  flashcard.classList.remove('flipped');
}
document.getElementById('langSelect').addEventListener('change', (e) => {
  currentLang = e.target.value;
  wordIdx = 0;
  loadWord();
});
flashcard.addEventListener('click', () => flashcard.classList.toggle('flipped'));
document.getElementById('nextWordBtn').addEventListener('click', () => {
  wordIdx = (wordIdx + 1) % wordBanks[currentLang].length;
  loadWord();
});
loadWord();

/* ---------- Entertainment / watchlist ---------- */
const watchItems = [
  { icon: "🎬", title: "وثائقي: عقول مبدعة", tag: "إلهام · 42 دقيقة" },
  { icon: "🎧", title: "بودكاست: نظّمي وقتك", tag: "إنتاجية · حلقة 12" },
  { icon: "📺", title: "مسلسل قصير: بداية جديدة", tag: "دراما · 6 حلقات" },
  { icon: "🎵", title: "قائمة تركيز هادئة", tag: "موسيقى · دراسة" }
];
const watchList = document.getElementById('watchList');
const watchCount = document.getElementById('watchCount');
let savedCount = 0;

watchItems.forEach((item) => {
  const row = document.createElement('div');
  row.className = 'watch-item';
  row.innerHTML = `
    <div class="watch-thumb">${item.icon}</div>
    <div class="watch-info">
      <div class="watch-title">${item.title}</div>
      <div class="watch-tag">${item.tag}</div>
    </div>
    <button class="heart-btn">♡</button>`;
  const heartBtn = row.querySelector('.heart-btn');
  heartBtn.addEventListener('click', () => {
    const active = heartBtn.classList.toggle('active');
    heartBtn.textContent = active ? '♥' : '♡';
    savedCount += active ? 1 : -1;
    watchCount.textContent = savedCount;
    if(active) showToast('أُضيفت لقائمتك 🎬');
  });
  watchList.appendChild(row);
});

/* ---------- Mood tracker ---------- */
const moodHistoryData = [3, 4, 2, 5, 3, 4, 3]; // last 7 days, mock data
const moodEmojis = { 1:"😔", 2:"😐", 3:"🙂", 4:"😄", 5:"🤩" };
const moodHistory = document.getElementById('moodHistory');
function renderMoodHistory(){
  moodHistory.innerHTML = '';
  moodHistoryData.forEach(v => {
    const bar = document.createElement('div');
    bar.className = 'mood-bar';
    bar.style.height = (v * 8) + 'px';
    bar.textContent = moodEmojis[v];
    moodHistory.appendChild(bar);
  });
}
renderMoodHistory();
document.querySelectorAll('.mood-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    moodHistoryData[moodHistoryData.length - 1] = parseInt(btn.dataset.mood, 10);
    renderMoodHistory();
    showToast('تم تسجيل مزاجك اليوم 🎭');
  });
});

/* ---------- Focus timer (Pomodoro) ---------- */
let timerSeconds = 25 * 60;
let timerRunning = false;
let timerInterval = null;
const timerDisplay = document.getElementById('timerDisplay');
const timerStart = document.getElementById('timerStart');

function formatTime(s){
  const m = Math.floor(s / 60).toString().padStart(2, '0');
  const sec = (s % 60).toString().padStart(2, '0');
  return m + ':' + sec;
}
function tickTimer(){
  if(timerSeconds > 0){
    timerSeconds--;
    timerDisplay.textContent = formatTime(timerSeconds);
  } else {
    clearInterval(timerInterval);
    timerRunning = false;
    timerStart.textContent = 'ابدئي';
    showToast('أحسنتِ! انتهت جلسة التركيز 🌟');
  }
}
timerStart.addEventListener('click', () => {
  if(!timerRunning){
    timerRunning = true;
    timerStart.textContent = 'إيقاف مؤقت';
    timerInterval = setInterval(tickTimer, 1000);
  } else {
    timerRunning = false;
    timerStart.textContent = 'استكملي';
    clearInterval(timerInterval);
  }
});
document.getElementById('timerReset').addEventListener('click', () => {
  clearInterval(timerInterval);
  timerRunning = false;
  timerSeconds = 25 * 60;
  timerDisplay.textContent = formatTime(timerSeconds);
  timerStart.textContent = 'ابدئي';
});

/* ---------- Gratitude journal ---------- */
document.getElementById('gratSave').addEventListener('click', () => {
  const g1 = document.getElementById('grat1').value.trim();
  const g2 = document.getElementById('grat2').value.trim();
  const g3 = document.getElementById('grat3').value.trim();
  if(!g1 && !g2 && !g3){
    showToast('اكتبي شيئًا واحدًا على الأقل ✍️');
    return;
  }
  const parts = [g1, g2, g3].filter(Boolean);
  const entry = document.createElement('div');
  entry.className = 'grat-entry';
  entry.textContent = 'اليوم: ' + parts.join(' · ');
  document.getElementById('gratEntries').prepend(entry);
  document.getElementById('grat1').value = '';
  document.getElementById('grat2').value = '';
  document.getElementById('grat3').value = '';
  showToast('تم حفظ يوميات الامتنان 🌷');
});

document.getElementById('resetBg').addEventListener('click', () => {
  body.style.backgroundImage = 'none';
  body.style.background = bgPresets.default;
  body.style.backgroundSize = 'cover';
  document.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
  document.querySelector('.swatch[data-bg="default"]').classList.add('active');
  document.getElementById('bgUpload').value = '';
  showToast('تمت إعادة الخلفية الافتراضية');
});