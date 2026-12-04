(() => {
  const slides = [...document.querySelectorAll(".slide")];
  const navLinks = [...document.querySelectorAll("[data-go]")];
  const previousButton = document.querySelector("#previous");
  const nextButton = document.querySelector("#next");
  const currentPage = document.querySelector(".current-page");
  const progress = document.querySelector(".progress-value");
  let activeIndex = 0;

  function showSlide(index) {
    activeIndex = Math.max(0, Math.min(index, slides.length - 1));

    slides.forEach((slide, i) => {
      const active = i === activeIndex;
      slide.hidden = !active;
      slide.classList.toggle("is-active", active);
    });

    navLinks.forEach((link, i) => {
      const active = i === activeIndex;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    currentPage.textContent = String(activeIndex + 1).padStart(2, "0");
    progress.style.width = `${((activeIndex + 1) / slides.length) * 100}%`;
    previousButton.disabled = activeIndex === 0;
    nextButton.disabled = activeIndex === slides.length - 1;
    history.replaceState(null, "", `#slide-${activeIndex + 1}`);
  }

  previousButton.addEventListener("click", () => showSlide(activeIndex - 1));
  nextButton.addEventListener("click", () => showSlide(activeIndex + 1));
  navLinks.forEach(link => link.addEventListener("click", () => showSlide(Number(link.dataset.go))));

  document.addEventListener("keydown", event => {
    if (["ArrowRight", "PageDown", " "].includes(event.key)) {
      event.preventDefault();
      showSlide(activeIndex + 1);
    } else if (["ArrowLeft", "PageUp"].includes(event.key)) {
      event.preventDefault();
      showSlide(activeIndex - 1);
    } else if (event.key === "Home") {
      showSlide(0);
    } else if (event.key === "End") {
      showSlide(slides.length - 1);
    }
  });

  const requestedSlide = Number(location.hash.match(/slide-(\d+)/)?.[1]);
  showSlide(Number.isInteger(requestedSlide) && requestedSlide > 0 ? requestedSlide - 1 : 0);
})();