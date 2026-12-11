const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const modal = document.querySelector("#destination-modal");
document.querySelectorAll(".destination-card").forEach((card) => {
  card.querySelector(".card-button").addEventListener("click", () => {
    document.querySelector("#modal-title").textContent = card.dataset.title;
    document.querySelector("#modal-place").textContent = card.dataset.place;
    modal.showModal();
  });
});

document.querySelector(".modal-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});

const itineraryMap = document.querySelector(".itinerary-map");
document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active").classList.remove("active");
    button.classList.add("active");
    const isExtended = Number(button.dataset.days) > 7;
    itineraryMap.classList.toggle("extended", isExtended);
  });
});
