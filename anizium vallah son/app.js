const slides = [
  {
    title: "WIND BREAKER",
    image: "assets/28c35.jpg",
    description: "Zayıflarla işi olmayıp yalnızca güçlülerle ilgilenen Haruka Sakura, şehirlerini kötü niyetli herkesten korumak için kullandıkları kavgacı güçleriyle bilinen bir aykırılar okulu olan Furin Lisesi'ne yazılır ama Haruka, kahraman olmakla ya da herhangi bir takımın parçası olmakla ilgilenmemektedir. Onun tek isteği, zirve yarışında herkesi geçmektir.",
  },
  {
    title: "NORAGAMI",
    image: "assets/07809.png",
    description: "Yato adlı tanrının Yuki (Yukine) isimli bir ruhu ilahi silaha dönüştürmesini ve bu süreçte Hiyori isimli liseli bir kızın Yato’ya yardım etmesini anlatan kısa ve çerezlik bir anime",
  },
  {
    title: "TOKYO GHOUL",
    image: "assets/3169c.jpg",
    description: "Tokyo'da insanları yiyen gizemli hortlakların neden olduğu gerilim dolu bir korku hikayesi başlar. Bu gizemli hortlakların verdiği korku tüm insanları etkisi altına almıştır. Sıradan bir üniversite öğrencisi olan Kaneki, tıpkı kendisi gibi bir kitap kurdu olan Rize'yle Café Anteiku'da karşılaşır. Kaneki, kaderinin bir gecede değişeceğinin farkında değildir.",
  },
  {
    title: "CODE GEASS",
    image: "assets/3efd8.jpg",
    description: "Britanya İmparatorluğu'nun sömürgesi haline gelen Japonya'da yaşayan Lelouch, gizemli bir güçle tanışır ve bu güç sayesinde insanları kontrol edebilme yeteneği kazanır. Artık maskeli bir devrimci olan Zero kimliğiyle, kardeşi Nunnally için daha iyi bir dünya yaratmak amacıyla imparatorluğa karşı isyan başlatır.",
  },
];

const anime = [
  ["Attack on Titan", "assets/7eb23.png"],
  ["One Piece", "assets/e440b.png"],
  ["Solo Leveling", "assets/33136.png"],
  ["Jujutsu Kaisen", "assets/ca0e0.png"],
  ["Demon Slayer", "assets/bea33.png"],
  ["Bleach: Thousand-Year Blood War", "assets/3515a.png"],
  ["Mushoku Tensei", "assets/2e17d.png"],
  ["Naruto Shippuden", "assets/af025.png"],
  ["Hunter × Hunter", "assets/c1eda.png"],
  ["Bleach", "assets/732f7.png"],
];

const hero = document.querySelector(".hero");
const backdrop = document.querySelector(".hero-backdrop");
const title = document.querySelector(".hero-title");
const description = document.querySelector(".hero-description");
let slideIndex = 3;

function showSlide(index) {
  slideIndex = (index + slides.length) % slides.length;
  const slide = slides[slideIndex];
  backdrop.style.backgroundImage = `url("${slide.image}")`;
  title.textContent = slide.title;
  description.textContent = slide.description;
  hero.dataset.slide = String(slideIndex);
}

document.querySelector(".carousel-arrow--left").addEventListener("click", () => showSlide(slideIndex - 1));
document.querySelector(".carousel-arrow--right").addEventListener("click", () => showSlide(slideIndex + 1));
hero.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showSlide(slideIndex - 1);
  if (event.key === "ArrowRight") showSlide(slideIndex + 1);
});

const animeGrid = document.querySelector("#anime-grid");
anime.forEach(([name, image], index) => {
  const card = document.createElement("article");
  card.className = "anime-card";
  card.tabIndex = 0;
  card.setAttribute("aria-label", `${index + 1}. ${name}, 4K`);
  card.innerHTML = `<img src="${image}" alt="${name} anime posteri" loading="lazy"><img class="anime-quality" src="assets/acab0.png" alt="4K"><span class="anime-rank" aria-hidden="true">${index + 1}</span>`;
  animeGrid.append(card);
});

const authDialog = document.querySelector("#auth-dialog");
const premiumDialog = document.querySelector("#premium-dialog");
const toast = document.querySelector("#toast");
let toastTimeout;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("is-visible"), 3200);
}

function openAuth(mode = "login") {
  setAuthMode(mode);
  if (!authDialog.open) authDialog.showModal();
}
function setAuthMode(mode) {
  const isRegister = mode === "register";
  document.querySelector("#login-form").hidden = isRegister;
  document.querySelector("#register-form").hidden = !isRegister;
  document.querySelectorAll("[data-auth-tab]").forEach((tab) => {
    const active = tab.dataset.authTab === mode;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  document.querySelector("#auth-feedback").textContent = "";
  document.querySelector("#auth-feedback").classList.remove("is-success");
}

document.querySelectorAll("[data-open='auth']").forEach((button) => button.addEventListener("click", () => openAuth(button.dataset.authMode || "login")));
document.querySelectorAll("[data-auth-tab], [data-auth-mode]").forEach((button) => button.addEventListener("click", () => setAuthMode(button.dataset.authTab || button.dataset.authMode)));
document.querySelectorAll("[data-open='premium']").forEach((button) => button.addEventListener("click", () => {
  if (!premiumDialog.open) premiumDialog.showModal();
}));
document.querySelectorAll("[data-close]").forEach((button) => button.addEventListener("click", () => {
  button.closest("dialog")?.close();
}));
[authDialog, premiumDialog].forEach((dialog) => dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
}));

function validateDemoForm(form) {
  const feedback = document.querySelector("#auth-feedback");
  feedback.classList.remove("is-success");
  if (!form.reportValidity()) return false;
  const data = new FormData(form);
  if (form.id === "register-form") {
    const name = String(data.get("name")).trim();
    feedback.textContent = `Demo hesabı hazır, ${name}. Bu arayüz gerçek kullanıcı kaydı yapmıyor.`;
  } else {
    feedback.textContent = "Demo girişi tamamlandı. Bu arayüz bir kullanıcı servisine bağlı değil.";
  }
  feedback.classList.add("is-success");
  return true;
}
document.querySelectorAll(".auth-form").forEach((form) => form.addEventListener("submit", (event) => {
  event.preventDefault();
  validateDemoForm(form);
}));

let selectedPlan = "Standart";
const planCards = [...document.querySelectorAll(".plan-card")];
function selectPlan(card) {
  selectedPlan = card.dataset.plan;
  planCards.forEach((item) => {
    const selected = item === card;
    item.classList.toggle("is-selected", selected);
    item.setAttribute("aria-checked", String(selected));
  });
  document.querySelector("#plan-feedback").textContent = "";
}
planCards.forEach((card) => {
  card.addEventListener("click", (event) => {
    if (event.target.closest(".plan-continue")) {
      document.querySelector("#plan-feedback").textContent = `${selectedPlan} paketi demo olarak seçildi. Ödeme alınmadı.`;
      return;
    }
    selectPlan(card);
  });
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectPlan(card);
    }
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      const delta = event.key === "ArrowRight" ? 1 : -1;
      const next = planCards[(planCards.indexOf(card) + delta + planCards.length) % planCards.length];
      next.focus();
      selectPlan(next);
    }
  });
});

// Figma's initial prototype state is the Code Geass hero.
showSlide(slideIndex);

