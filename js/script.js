(() => {
  "use strict";

  // Menu mobile
  const toggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".site-nav");

  if (toggle && navigation) {
    const closeMenu = () => {
      navigation.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menu");
    };

    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";

      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
      navigation.classList.toggle("is-open", open);
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    document.addEventListener("click", (event) => {
      if (
        !navigation.contains(event.target) &&
        !toggle.contains(event.target)
      ) {
        closeMenu();
      }
    });
  }

  // Ano automático no rodapé
  document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  // Animações acionadas quando as seções entram na tela
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const sections = document.querySelectorAll("main > section");

  if (
    sections.length &&
    "IntersectionObserver" in window &&
    !reducedMotion.matches
  ) {
    const revealTargets = new Set();

    const revealSelectors = [
      ".hero-copy",
      ".feature-photo",
      ".feature-copy",
      ".studio-details-heading",
      ".studio-gallery-photo",
      ".studio-note-grid article",
      ".section-heading",
      ".massage-item",
      ".massage-cta",
      ".voucher-heading",
      ".voucher-form-heading",
      ".voucher-notice",
      ".voucher-submit",
      ".detail-copy",
      ".detail-photo",
      ".grasi-story-heading",
      ".grasi-story-column",
      ".detail-gallery .photo-slot",
      ".testimonials-heading",
      ".testimonial-card",
      ".procedures-heading",
      ".procedure-card",
      ".select-cta > *"
    ].join(",");

    sections.forEach((section) => {
      section.classList.add("scroll-story-section");

      section.querySelectorAll(revealSelectors).forEach((element) => {
        // Não anima individualmente os campos do formulário.
        if (element.closest(".voucher-fields")) return;
        if (element.closest(".grasi-hero")) return;

        element.classList.add("scroll-reveal");
        revealTargets.add(element);
      });

      const storyImage = section.querySelector(
        ".feature-photo img, " +
        ".detail-photo img, " +
        ".procedures-hero-photo img, " +
        ".procedure-photo img"
      );

      if (storyImage) {
        storyImage.classList.add("scroll-story-image");
      }
    });

    document.documentElement.classList.add("has-scroll-reveal");

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -6% 0px"
      }
    );

    revealTargets.forEach((element) => {
      revealObserver.observe(element);
    });

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle(
            "is-in-view",
            entry.isIntersecting
          );
        });
      },
      {
        threshold: 0.25,
        rootMargin: "-12% 0px -12% 0px"
      }
    );

    sections.forEach((section) => {
      sectionObserver.observe(section);
    });
  }

  // Formulário de voucher
  const voucherForm = document.querySelector("#voucher-form");

  if (voucherForm) {
    voucherForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!voucherForm.reportValidity()) return;

      const formData = new FormData(voucherForm);

      const getValue = (name) => {
        const value = formData.get(name);
        return typeof value === "string" ? value.trim() : "";
      };

      const message = [
        "Olá! Gostaria de solicitar um voucher-presente no Lake Spa.",
        "",
        "DADOS DO COMPRADOR",
        `Nome completo: ${getValue("comprador")}`,
        `Data de nascimento: ${
          getValue("nascimento_comprador") || "Não informada"
        }`,
        `CPF: ${getValue("cpf")}`,
        `WhatsApp: ${getValue("whatsapp_comprador")}`,
        `E-mail: ${getValue("email") || "Não informado"}`,
        "",
        "DADOS DO PRESENTEADO",
        `Nome: ${getValue("presenteado")}`,
        `WhatsApp: ${
          getValue("whatsapp_presenteado") || "Não informado"
        }`,
        `Data de nascimento: ${
          getValue("nascimento_presenteado") || "Não informada"
        }`,
        "",
        "DETALHES DO VOUCHER",
        `Pagamento: ${getValue("pagamento")}`,
        `Massagem/procedimento: ${getValue("massagem")}`,
        `Forma de entrega: ${getValue("entrega")}`,
        `Ocasião: ${getValue("ocasiao") || "Não informada"}`,
        "",
        "Dedicatória:",
        getValue("dedicatoria") || "Sem dedicatória.",
        "",
        "Gostaria de receber as orientações para confirmar o voucher, o valor e o pagamento.",
        "Estou ciente de que o agendamento deve ser solicitado em até 60 dias e está sujeito à disponibilidade do Spa."
      ].join("\n");

      const whatsappNumber = "553187996633";
      const whatsappUrl =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
  }

  // Parallax da fotografia principal da página da Grasi
  const image = document.querySelector(".grasi-parallax-image");

  if (!image) return;

  const parallaxMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  let frameRequested = false;

  function updateGrasiParallax() {
    frameRequested = false;

    if (parallaxMotion.matches) {
      image.style.transform = "none";
      return;
    }

    const container = image.closest(".grasi-parallax");

    if (!container) return;

    const rect = container.getBoundingClientRect();

    if (rect.bottom < 0 || rect.top > window.innerHeight) return;

    const distanceFromCenter =
      rect.top + rect.height / 2 - window.innerHeight / 2;

    const movement = Math.max(
      -32,
      Math.min(32, distanceFromCenter * -0.075)
    );

    image.style.transform =
      `translate3d(0, ${movement}px, 0) scale(1.04)`;
  }

  function requestParallaxUpdate() {
    if (frameRequested) return;

    frameRequested = true;
    window.requestAnimationFrame(updateGrasiParallax);
  }

  window.addEventListener("scroll", requestParallaxUpdate, {
    passive: true
  });

  window.addEventListener("resize", requestParallaxUpdate, {
    passive: true
  });

  parallaxMotion.addEventListener?.(
    "change",
    requestParallaxUpdate
  );

  requestParallaxUpdate();
  
})();


const detailHero = document.querySelector('.detail-hero');

if (detailHero) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        detailHero.classList.add('lines-visible');
      } else {
        detailHero.classList.remove('lines-visible');
      }
    });
  }, {
    threshold: 0.3
  });

  observer.observe(detailHero);
}

/* Carrossel da Grasiela - somente desktop */

(() => {
    const hero = document.querySelector(".grasi-hero");

    if (!hero) return;

    const cards = Array.from(
        hero.querySelectorAll(":scope > .detail-photo")
    );

    const anterior = hero.querySelector(".grasi-carousel-prev");
    const proximo = hero.querySelector(".grasi-carousel-next");

    if (cards.length !== 3 || !anterior || !proximo) return;

    const desktop = window.matchMedia("(min-width: 821px)");

    const classes = [
        "grasi-carousel-left",
        "grasi-carousel-center",
        "grasi-carousel-right"
    ];

    const originais = cards.map((card, index) => {
        const posicao = classes.findIndex(
            classe => card.classList.contains(classe)
        );

        return posicao === -1 ? index : posicao;
    });

    let posicoes = [...originais];
    let animando = false;
    let temporizador;

    function atualizarCards() {
        cards.forEach((card, index) => {
            card.classList.remove(...classes);
            card.classList.add(classes[posicoes[index]]);
        });
    }

    function girar(direcao) {
        if (!desktop.matches || animando) return;

        animando = true;

        posicoes = posicoes.map(
            posicao => (posicao + direcao + 3) % 3
        );

        atualizarCards();

        temporizador = setTimeout(() => {
            animando = false;
        }, 650);
    }

    anterior.addEventListener("click", () => girar(1));

    proximo.addEventListener("click", () => girar(-1));

    desktop.addEventListener("change", () => {
        clearTimeout(temporizador);

        posicoes = [...originais];
        animando = false;

        atualizarCards();
    });

    atualizarCards();
})();