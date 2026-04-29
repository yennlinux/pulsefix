const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector("#site-nav");
const year = document.querySelector("#year");
const model = document.querySelector("#model");
const repair = document.querySelector("#repair");
const estimate = document.querySelector("#estimate");
const whatsapp = document.querySelector("#whatsapp");
const whatsappNumber = "27647651644";

const basePrices = {
  screen: 850,
  battery: 550,
  port: 500,
  camera: 650,
  diagnostic: 150
};

const modelAdd = {
  standard: 0,
  newer: 420,
  premium: 900
};

function formatRand(value) {
  return `R${value.toLocaleString("en-ZA")}`;
}

function updateEstimate() {
  const price = basePrices[repair.value] + modelAdd[model.value];
  const text = repair.value === "diagnostic" ? `Diagnostic from ${formatRand(price)}` : `Estimated from ${formatRand(price)}`;
  estimate.textContent = text;
  const message = encodeURIComponent(`Hi PulseFix, I need help with my ${model.options[model.selectedIndex].text}. Problem: ${repair.options[repair.selectedIndex].text}. ${text}.`);
  whatsapp.href = `https://wa.me/${whatsappNumber}?text=${message}`;
}

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

nav.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    nav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

model.addEventListener("change", updateEstimate);
repair.addEventListener("change", updateEstimate);

year.textContent = new Date().getFullYear();
updateEstimate();
