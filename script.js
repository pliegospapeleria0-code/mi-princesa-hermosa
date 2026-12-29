const sky = document.getElementById("sky");
const book = document.getElementById("book");
const cover = document.getElementById("cover");
const pages = [...document.querySelectorAll(".paper")];
const controls = document.getElementById("controls");
const indicator = document.getElementById("page-indicator");
const instruction = document.getElementById("instruction");
const intro = document.getElementById("intro");
const previous = document.getElementById("prev");
const next = document.getElementById("next");

let currentPage = 0;
let isOpen = false;

// Crea estrellas y corazones animados en el fondo.
for (let i = 0; i < 100; i++) {
  const star = document.createElement("span");
  star.className = "star";
  const size = Math.random() * 2 + 0.5;
  star.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;width:${size}px;height:${size}px;--duration:${2+Math.random()*4}s;animation-delay:${Math.random()*4}s`;
  sky.appendChild(star);
}
for (let i = 0; i < 13; i++) {
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.textContent = Math.random() > 0.5 ? "♡" : "♥";
  heart.style.cssText = `left:${Math.random()*100}%;font-size:${10+Math.random()*13}px;--duration:${15+Math.random()*15}s;animation-delay:${Math.random()*20}s`;
  sky.appendChild(heart);
}

function showPage(index) {
  currentPage = Math.max(0, Math.min(pages.length - 1, index));

  pages.forEach((page, i) => {
    // Las páginas anteriores quedan volteadas; las siguientes permanecen apiladas.
    page.classList.toggle("flipped", i < currentPage);
    page.classList.toggle("active", i === currentPage);
    page.style.zIndex = i < currentPage
      ? i + 1
      : pages.length - i + 1;
    page.style.pointerEvents = i === currentPage ? "auto" : "none";
  });

  indicator.textContent = `${currentPage + 1} / ${pages.length}`;
  // La flecha izquierda permanece activa en la primera página para cerrar el libro.
  previous.disabled = false;
  next.disabled = currentPage === pages.length - 1;
  instruction.textContent = currentPage === pages.length - 1
    ? "Has llegado al final. Puedes volver a leerlo cuando quieras ♡"
    : "Usa las flechas o desliza para pasar las páginas";
}

function openBook() {
  if (isOpen) return;
  isOpen = true;
  book.classList.add("open");
  controls.hidden = false;
  intro.textContent = "Unas palabras que preparé para ti";
  showPage(0);
}

cover.addEventListener("click", openBook);
function closeBook() {
  if (!isOpen) return;
  isOpen = false;
  showPage(0);
  book.classList.remove("open");
  controls.hidden = true;
  intro.textContent = "Preparé algo especial para ti...";
  instruction.textContent = "Toca la portada para descubrir tu sorpresa";
  currentPage = 0;
}

previous.addEventListener("click", () => {
  if (currentPage === 0) closeBook();
  else showPage(currentPage - 1);
});
next.addEventListener("click", () => showPage(currentPage + 1));

// Permite pasar páginas deslizando el dedo en el teléfono.
let touchStartX = 0;
let touchStartY = 0;
book.addEventListener("touchstart", event => {
  touchStartX = event.changedTouches[0].screenX;
  touchStartY = event.changedTouches[0].screenY;
}, { passive: true });

book.addEventListener("touchend", event => {
  if (!isOpen) return;
  const differenceX = event.changedTouches[0].screenX - touchStartX;
  const differenceY = event.changedTouches[0].screenY - touchStartY;
  // Solo cambia de página con un gesto claramente horizontal; permite desplazar el texto verticalmente.
  if (Math.abs(differenceX) > 45 && Math.abs(differenceX) > Math.abs(differenceY) * 1.2) {
    if (differenceX > 0 && currentPage === 0) closeBook();
    else showPage(currentPage + (differenceX < 0 ? 1 : -1));
  }
}, { passive: true });

document.addEventListener("keydown", event => {
  if (!isOpen) return;
  if (event.key === "ArrowRight") showPage(currentPage + 1);
  if (event.key === "ArrowLeft") {
    if (currentPage === 0) closeBook();
    else showPage(currentPage - 1);
  }
});
