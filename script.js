const RESUME_PDFS = {
  english: "ouma_brolin_cv_english.pdf",
  kiswahili: "ouma_brolin_cv_kiswahili.pdf",
  dholuo: "ouma_brolin_cv_dholuo.pdf"
};

function openFullScreen(key, title) {
  const modal = document.getElementById("fs-modal");
  const iframe = document.getElementById("fs-iframe");
  document.getElementById("fs-title").textContent = title;
  iframe.src = RESUME_PDFS[key];
  modal.classList.add("open");
}

function closeFullScreen() {
  const modal = document.getElementById("fs-modal");
  const iframe = document.getElementById("fs-iframe");
  modal.classList.remove("open");
  iframe.src = "";
}

const abstracts = {
  1: {
    en: "This 20-minute seminar examines the Smart Matatu Fare Collection and Revenue Verification System developed at DeKUT. It evaluates how automated digital fare logging, Role-Based Access Control (RBAC), and intuitive UI/UX control design eliminate cash leakages and strengthen financial accountability in public transit.",
    sw: "Wasilisho hili la dakika 20 linachambua Mfumo Mahiri wa Ukusanyaji Nauli na Uhakiki wa Mapato ya Matatu uliobuniwa DeKUT. Linafafanua jinsi udhibiti wa ufikiaji (RBAC) na muundo bora wa UI/UX vinavyozuia upotevu wa mapato katika usafiri wa umma.",
    luo: "Twakni mar dakika 20 nono chenro mar Smart Matatu Fare Collection and Revenue Verification System ma ne olos e DeKUT. Onyiso kaka rito thuolo mar jomatiyo gi mifumo (RBAC) gi loso UI/UX maber geng'o lal mar pesa e ohala mar matatu."
  },
  2: {
    en: "Explores the Luo cultural principle of Riwruok (communal solidarity and shared stewardship) alongside gender awareness in modern African society, demonstrating how inclusive leadership and equitable STEM participation strengthen software engineering teams.",
    sw: "Inaangazia thamani ya kitamaduni ya Riwruok (ushirikiano wa kijamii) pamoja na uelewa wa kijinsia katika jamii ya Kiafrika, ikionyesha jinsi ushiriki sawa unavyoboresha ubunifu katika miradi ya TEHAMA.",
    luo: "Wuoyo kuom puonj mar oganda mar Riwruok gi ber mar ng'eyo ratiro mar chwo gi mon (gender awareness) e piny Afrika, ka nyiso kaka miyo nyiri gi yawuowi thuolo maromre kelo dongruok e tije mag IT."
  },
  3: {
    en: "Addresses urban waste management inefficiencies and youth digital literacy gaps in contemporary Kenya, drawing practical lessons from our 4-member Waste Management System project to propose community ICT incubation hubs.",
    sw: "Inashughulikia changamoto za usimamizi wa taka mijini na ujuzi wa kidijitali kwa vijana nchini Kenya, ikitumia uzoefu wa mradi wetu wa Waste Management System kupendekeza vituo vya mafunzo ya TEHAMA.",
    luo: "Nono chandruok mar choko yugi e taonde gi rem mar lony mar kompyuta kuom rowere e piny Kenya, ka tiyo gi puonj mar loso Waste Management System e chiwo paro mar gero kuonde puonjruok mar IT."
  }
};

function setAbstract(id, lang, btn) {
  const container = btn.parentElement;
  container.querySelectorAll(".lang-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  document.getElementById(`abstract-text-${id}`).textContent = abstracts[id][lang];
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("iframe-english").src = RESUME_PDFS.english;
  document.getElementById("iframe-kiswahili").src = RESUME_PDFS.kiswahili;
  document.getElementById("iframe-dholuo").src = RESUME_PDFS.dholuo;

  [1, 2, 3].forEach(id => {
    document.getElementById(`abstract-text-${id}`).textContent = abstracts[id].en;
  });

  document.getElementById("fs-modal").addEventListener("click", e => {
    if (e.target.id === "fs-modal") closeFullScreen();
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeFullScreen();
  });
});