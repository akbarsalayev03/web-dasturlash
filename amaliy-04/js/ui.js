// Header va footer ni includes/ dan yuklash
async function ulashKomponentlar() {
  const headerEl = document.getElementById("header-include");
  const footerEl = document.getElementById("footer-include");

  if (headerEl) {
    const resp = await fetch("includes/header.html");
    headerEl.innerHTML = await resp.text();
  }

  if (footerEl) {
    const resp = await fetch("includes/footer.html");
    footerEl.innerHTML = await resp.text();
  }
}

ulashKomponentlar();

const modal = document.getElementById("modal");
const modalClose = document.querySelector(".modal-close");
const modalContent = document.getElementById("modal-content");

document.addEventListener("click", (e) => {
  if (e.target && e.target.classList.contains("btn-batafsil")) {
    const karta = e.target.closest(".karta");
    const id = Number(karta.dataset.id);
    const element = klubElementlari.find((el) => el.id === id);
    if (element) {
      modalContent.innerHTML = "";
      const sarlavha = document.createElement("h2");
      sarlavha.textContent = element.nomi;
      modalContent.appendChild(sarlavha);
      const rasm = document.createElement("img");
      rasm.src = element.rasm;
      rasm.alt = element.nomi;
      rasm.className = "modal-rasm";
      modalContent.appendChild(rasm);
      const qatorlar = [
        ["Kategoriya", element.kategoriya],
        ["Narx", element.narx > 0 ? element.narx.toLocaleString("uz-UZ") + " so'm" : "Bepul"],
        ["Mavjudlik", element.mavjud ? "Mavjud" : "Mavjud emas"],
        ["Teglar", element.teglar.join(", ")]
      ];
      qatorlar.forEach(([sarlavhaMatn, qiymat]) => {
        const p = document.createElement("p");
        const b = document.createElement("strong");
        b.textContent = sarlavhaMatn + ": ";
        p.appendChild(b);
        p.appendChild(document.createTextNode(qiymat));
        modalContent.appendChild(p);
      });
      modal.style.display = "flex";
    }
  }
});

if (modalClose) {
  modalClose.addEventListener("click", () => {
    modal.style.display = "none";
  });
}

if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal && modal.style.display === "flex") {
    modal.style.display = "none";
  }
});

const aloqaForm = document.getElementById("aloqa-form");

if (aloqaForm) {
  aloqaForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;
    const fields = aloqaForm.querySelectorAll(".field input, .field select, .field textarea");

    fields.forEach((field) => {
      const eskiXato = field.parentElement.querySelector(".error-msg");
      if (eskiXato) eskiXato.remove();
      field.style.borderColor = "";
      let xato = "";
      const qiymat = field.value.trim();

      if (qiymat === "") {
        xato = "Maydon bo'sh bo'lmasa kerak";
      } else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(qiymat)) {
        xato = "Email noto'g'ri formatda";
      } else if (field.id === "telefon" && !/^\+998\d{9}$/.test(qiymat)) {
        xato = "Telefon +998XXXXXXXXX formatida bo'lishi kerak";
      } else if (field.id === "xabar" && qiymat.length < 10) {
        xato = "Xabar kamida 10 ta belgidan iborat bo'lishi kerak";
      } else if (field.type === "text" && field.getAttribute("name") && field.value.trim().length < 2) {
        xato = "Ism kamida 2 ta belgidan iborat bo'lishi kerak";
      }

      if (xato) {
        valid = false;
        field.style.borderColor = "#dc2626";
        const err = document.createElement("small");
        err.className = "error-msg";
        err.style.color = "#dc2626";
        err.textContent = xato;
        field.parentElement.appendChild(err);
      }
    });

    if (valid) {
      alert("Forma muvaffaqiyatli yuborildi!");
      aloqaForm.reset();
    }
  });
}

const jamiSoniEl = document.getElementById("jami-soni");
const ortachaNarxEl = document.getElementById("ortacha-narx");
const engQimmatEl = document.getElementById("eng-qimmat-nomi");

if (jamiSoniEl) {
  jamiSoniEl.textContent = window.jamiElementlar || 0;
}
if (ortachaNarxEl) {
  const ortacha = window.ortachaNarx || 0;
  ortachaNarxEl.textContent = ortacha.toLocaleString("uz-UZ");
}
if (engQimmatEl && window.engQimmat) {
  engQimmatEl.textContent = window.engQimmat.nomi;
}

const darkToggle = document.getElementById("dark-toggle");
const body = document.body;

if (darkToggle) {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    body.classList.add("dark-mode");
    darkToggle.textContent = "🌙 Tungi rejimni yopish";
  } else {
    body.classList.remove("dark-mode");
    darkToggle.textContent = "🌙 Tungi rejim";
  }

  darkToggle.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
    const isDark = body.classList.contains("dark-mode");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    darkToggle.textContent = isDark ? "🌙 Tungi rejimni yopish" : "🌙 Tungi rejim";
  });
}

const qidiruvInput = document.getElementById("qidiruv");
const kategoriyaSelect = document.getElementById("kategoriya");
const saralashSelect = document.getElementById("saralash");
const natijaSoni = document.getElementById("natija-soni");
const xabarBlok = document.getElementById("xabar");

function ko_rsatXabar(matn) {
  xabarBlok.textContent = matn;
}

function chiqar(royxat) {
  const katalogContainer = document.getElementById("katalog");
  katalogContainer.innerHTML = "";

  royxat.forEach((element) => {
    const karta = document.createElement("article");
    karta.className = "karta";
    karta.dataset.id = element.id;

    const img = document.createElement("img");
    img.src = element.rasm;
    img.alt = element.nomi;
    img.className = "karta-rasm";
    karta.appendChild(img);

    const kat = document.createElement("span");
    kat.className = "karta-kategoriya";
    kat.textContent = element.kategoriya;
    karta.appendChild(kat);

    const h3 = document.createElement("h3");
    h3.className = "karta-nomi";
    h3.textContent = element.nomi;
    karta.appendChild(h3);

    const pNarx = document.createElement("p");
    pNarx.className = "karta-narx";
    pNarx.textContent = element.narx > 0
      ? element.narx.toLocaleString("uz-UZ") + " so'm"
      : "Bepul";
    karta.appendChild(pNarx);

    const pMavjud = document.createElement("p");
    pMavjud.className = "karta-mavjud";
    pMavjud.textContent = element.mavjud ? "Mavjud" : "Mavjud emas";
    pMavjud.style.color = element.mavjud ? "#16a34a" : "#dc2626";
    karta.appendChild(pMavjud);

    const btn = document.createElement("button");
    btn.className = "btn-batafsil";
    btn.type = "button";
    btn.textContent = "Batafsil";
    karta.appendChild(btn);

    katalogContainer.appendChild(karta);
  });

  natijaSoni.textContent = royxat.length;
  xabarBlok.textContent = royxat.length > 0 ? "" : "Hech narsa topilmadi";
}

function yangila() {
  const qidiruvMatni = qidiruvInput.value.toLowerCase().trim();
  const kategoriyaQiymati = kategoriyaSelect.value;
  const saralashQiymati = saralashSelect.value;

  let natija = klubElementlari.filter((element) => {
    const nomi = element.nomi.toLowerCase();
    const teglar = element.teglar.join(" ").toLowerCase();
    const kategoriya = element.kategoriya.toLowerCase();

    const qidiruvMos =
      qidiruvMatni === "" ||
      nomi.includes(qidiruvMatni) ||
      teglar.includes(qidiruvMatni) ||
      kategoriya.includes(qidiruvMatni);

    const kategoriyaMos =
      kategoriyaQiymati === "barchasi" ||
      element.kategoriya === kategoriyaQiymati;

    return qidiruvMos && kategoriyaMos;
  });

  if (saralashQiymati === "narx-osish") {
    natija = [...natija].sort((a, b) => a.narx - b.narx);
  } else if (saralashQiymati === "narx-kamayish") {
    natija = [...natija].sort((a, b) => b.narx - a.narx);
  } else if (saralashQiymati === "nom-alifbo") {
    natija = [...natija].sort((a, b) => a.nomi.localeCompare(b.nomi, "uz"));
  }

  chiqar(natija);
}

if (document.getElementById("katalog")) {
  qidiruvInput.addEventListener("input", yangila);
  kategoriyaSelect.addEventListener("change", yangila);
  saralashSelect.addEventListener("change", yangila);
  chiqar(klubElementlari);
}
