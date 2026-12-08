(() => {
  // 1. Before / After Interactive Slider + 50/50 Hood Switcher
  const stage = document.getElementById("ba-stage");
  const range = document.getElementById("ba-range");
  const beforeImg = document.getElementById("ba-before-img");
  const afterImg = document.getElementById("ba-after-img");
  const caption = document.getElementById("ba-caption");
  const badge = document.getElementById("ba-tag");
  const labelLeft = document.getElementById("ba-label-left");
  const labelRight = document.getElementById("ba-label-right");
  const presets = document.getElementById("ba-presets");

  const cases = {
    headlight: {
      mode: "slider",
      before: "assets/img/ba-headlight-before.jpg",
      after: "assets/img/ba-headlight-after.jpg",
      beforeAlt: "Помутневшая матовая фара до полировки",
      afterAlt: "Фара автомобиля после глубокой восстановительной полировки в студии Сияние",
      caption: "Восстановление выгоревшего поликарбоната фары: убрали мутный жёлтый налёт и микрориску, вернули заводской световой пучок.",
      tag: "Кристальная оптика",
      leftLabel: "До",
      rightLabel: "После"
    },
    hood5050: {
      mode: "split",
      after: "assets/img/polish-5050-hood.jpg",
      afterAlt: "Наглядное сравнение капота 50 на 50: слева глубокий зеркальный глянец после полировки, справа матовый окисленный лак до работы",
      caption: "Живое сравнение 50/50 на одном капоте без фильтров: слева — трёхэтапная полировка, справа — исходный заматованный лак.",
      tag: "Зеркальный глянец 50 / 50",
      leftLabel: "После (слева)",
      rightLabel: "До (справа)"
    }
  };

  function setSliderPos(val) {
    const clamped = Math.max(0, Math.min(100, Number(val)));
    if (stage) stage.style.setProperty("--pos", `${clamped}%`);
    if (range) range.value = String(clamped);
  }

  if (range) {
    range.addEventListener("input", (e) => setSliderPos(e.target.value));
  }

  document.querySelectorAll("[data-ba-set]").forEach((btn) => {
    btn.addEventListener("click", () => setSliderPos(btn.dataset.baSet));
  });

  const tabs = Array.from(document.querySelectorAll("[data-ba-case]"));
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.dataset.baCase;
      const data = cases[key];
      if (!data) return;

      tabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
      if (stage) stage.dataset.mode = data.mode;
      if (presets) presets.hidden = data.mode === "split";

      if (data.before && beforeImg) {
        beforeImg.src = data.before;
        beforeImg.alt = data.beforeAlt || "";
      }
      if (afterImg) {
        afterImg.src = data.after;
        afterImg.alt = data.afterAlt || "";
      }
      if (caption) caption.textContent = data.caption;
      if (badge) badge.textContent = data.tag;
      if (labelLeft) {
        labelLeft.textContent = data.leftLabel;
        labelLeft.classList.toggle("ba-label--after", data.mode === "split");
        if (data.mode === "split") {
          labelLeft.style.insetInlineStart = "12px";
          labelLeft.style.insetInlineEnd = "auto";
        } else {
          labelLeft.style.insetInlineStart = "";
          labelLeft.style.insetInlineEnd = "";
        }
      }
      if (labelRight) {
        labelRight.textContent = data.rightLabel;
        labelRight.classList.toggle("ba-label--after", data.mode !== "split");
        if (data.mode === "split") {
          labelRight.style.insetInlineEnd = "12px";
          labelRight.style.insetInlineStart = "auto";
        } else {
          labelRight.style.insetInlineEnd = "";
          labelRight.style.insetInlineStart = "";
        }
      }
      if (data.mode === "slider") setSliderPos(50);
    });
  });

  // 2. Accessible Native <dialog> Modals (Estimate, Mobile Menu, Case Lightbox)
  let lastTrigger = null;

  function openDialog(dialog, trigger) {
    if (!dialog || typeof dialog.showModal !== "function") return;
    lastTrigger = trigger || document.activeElement;
    dialog.showModal();
  }

  function closeDialog(dialog) {
    if (!dialog) return;
    dialog.close();
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  const estimateModal = document.getElementById("estimate-modal");
  const menuModal = document.getElementById("menu-modal");
  const lightboxModal = document.getElementById("lightbox-modal");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");

  document.querySelectorAll("[data-open-estimate]").forEach((btn) => {
    btn.addEventListener("click", () => openDialog(estimateModal, btn));
  });

  document.querySelectorAll("[data-open-menu]").forEach((btn) => {
    btn.addEventListener("click", () => openDialog(menuModal, btn));
  });

  document.querySelectorAll("[data-lightbox-src]").forEach((card) => {
    card.addEventListener("click", () => {
      if (lightboxImg) {
        lightboxImg.src = card.dataset.lightboxSrc;
        const innerImg = card.querySelector("img");
        lightboxImg.alt = innerImg ? innerImg.alt : "";
      }
      if (lightboxTitle) {
        lightboxTitle.textContent = card.dataset.lightboxTitle || "Пример работы";
      }
      openDialog(lightboxModal, card);
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeDialog(btn.closest("dialog")));
  });

  document.querySelectorAll("[data-nav-close]").forEach((link) => {
    link.addEventListener("click", () => closeDialog(link.closest("dialog")));
  });

  document.querySelectorAll("dialog.modal").forEach((dialog) => {
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) closeDialog(dialog);
    });
  });
})();
