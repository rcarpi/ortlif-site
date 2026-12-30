(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#main-nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      });
    });
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  // Efeito 2: revelação discreta ao entrar na viewport.
  // Sem bibliotecas; elementos já visíveis na abertura nunca ficam ocultos.
  const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduzido && "IntersectionObserver" in window) {
    const alvos = document.querySelectorAll(".solution-card, .dores li, .section-heading, .cartao");
    if (alvos.length) {
      alvos.forEach((el) => {
        el.classList.add("reveal-item");
        if (el.getBoundingClientRect().top <= window.innerHeight) el.classList.add("in-view");
      });
      document.documentElement.classList.add("reveal-ready");
      const observer = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("in-view");
            observer.unobserve(entrada.target);
          }
        });
      }, { rootMargin: "0px 0px -40px 0px", threshold: 0.05 });
      alvos.forEach((el) => observer.observe(el));
    }
  }
})();
