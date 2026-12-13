const galleries = {
  graphic: {
    kicker: "Graphic design · 5 works",
    title: "Visual identities & posters",
    items: [
      {
        src: "assets/graphic-boy-who-lived.webp",
        alt: "The Boy Who Lived poster showing a dark castle through a broken brick wall.",
        medium: "Composite poster · Visual storytelling",
        title: "The Boy Who Lived",
        description: "A cinematic poster study using framing, atmosphere and scale to pull a familiar fantasy world through a fractured architectural opening."
      },
      {
        src: "assets/graphic-crimson-red.webp",
        alt: "Crimson Red editorial poster explaining the menstrual cycle with pink and red illustration.",
        medium: "Editorial design · Awareness",
        title: "Crimson Red",
        description: "An approachable menstrual-awareness poster that uses warm illustration and a clear calendar metaphor to make health information feel less clinical."
      },
      {
        src: "assets/graphic-creatiwise-one.webp",
        alt: "Creatiwise logo route one with a rounded black and white C symbol and mockups.",
        medium: "Brand identity · Logo exploration",
        title: "Creatiwise · Route 01",
        description: "A bold, looping C mark designed around continuity, creative movement and a memorable app-scale silhouette."
      },
      {
        src: "assets/graphic-creatiwise-two.webp",
        alt: "Creatiwise logo route two with two interlocking grey forms and mockups.",
        medium: "Brand identity · Logo exploration",
        title: "Creatiwise · Route 02",
        description: "An alternative identity route where two connected forms represent the exchange between creative thinking and strategy."
      },
      {
        src: "assets/graphic-cricket-news.webp",
        alt: "Cricket CN News identity presentation with orange, red, black and white applications.",
        medium: "Brand system · Sports media",
        title: "Cricket CN News",
        description: "A high-energy sports-news identity built for immediate recognition, compact avatars and consistent use across editorial and stationery touchpoints."
      }
    ]
  },
  photo: {
    kicker: "Photography · Light studies",
    title: "Small observations",
    items: [
      {
        src: "assets/photo-amber.webp",
        alt: "Macro photograph of water droplets glowing in amber light.",
        medium: "Macro · Warm light",
        title: "Amber After Rain",
        description: "A close study of droplets, shallow focus and warm reflected light—turning an ordinary edge into a suspended landscape."
      },
      {
        src: "assets/photo-refraction.webp",
        alt: "Close photograph of a water glass refracting warm orange light.",
        medium: "Still life · Refraction",
        title: "Glass & Light",
        description: "Hard darkness and a narrow orange source reveal the geometry of water through reflection, refraction and shadow."
      },
      {
        src: "assets/photo-dragonfly.webp",
        alt: "A small orange dragonfly resting on a twig against green foliage.",
        medium: "Nature · Selective focus",
        title: "Small Wonder",
        description: "A fragile subject held at the centre of a dense green world, using negative space and focus to reward a slower look."
      },
      {
        src: "assets/photo-lines.webp",
        alt: "Black and white photograph of intersecting structural beams, mesh and sky.",
        medium: "Monochrome · Composition",
        title: "Lines Against the Sky",
        description: "A study of rhythm and obstruction where beams, mesh and branches divide a pale sky into shifting geometric layers."
      }
    ]
  }
};

const dialogs = {
  ux: document.querySelector("#ux-dialog"),
  gallery: document.querySelector("#gallery-dialog"),
  resume: document.querySelector("#resume-dialog"),
  case: document.querySelector("#case-dialog")
};

const galleryImage = document.querySelector("#gallery-image");
const galleryKicker = document.querySelector("#gallery-kicker");
const galleryTitle = document.querySelector("#gallery-title");
const galleryMedium = document.querySelector("#gallery-medium");
const galleryItemTitle = document.querySelector("#gallery-item-title");
const galleryDescription = document.querySelector("#gallery-description");
const galleryCount = document.querySelector(".gallery-count");
const galleryThumbs = document.querySelector("#gallery-thumbs");
const galleryFigure = document.querySelector(".gallery-figure");
const caseScroll = document.querySelector("#case-scroll");
const caseTitle = document.querySelector("#case-dialog-title");
const progressBar = document.querySelector(".reading-progress i");
const exploreHint = document.querySelector(".explore-hint");
const dogButton = document.querySelector("[data-dog]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let galleryMode = "graphic";
let galleryIndex = 0;
let pointerStart = null;
let dogWakeTimer = null;

function openDialog(dialog) {

  if (!dialog) return;

  /* Close every other dialog first */
  Object.values(dialogs).forEach((otherDialog) => {

    if (
      otherDialog &&
      otherDialog !== dialog &&
      otherDialog.open
    ) {
      otherDialog.close();
    }

  });

  /* Open the requested dialog */
  if (!dialog.open) {
    dialog.showModal();
    if (dialog === dialogs.resume) {
      requestAnimationFrame(updateResumeSticky);
      setTimeout(updateResumeSticky, 80);
    }
  }

  /* Pause background animations for performance */
  document.body.classList.add("has-modal");
}

function updateResumeSticky() {
  const resumeBody = document.querySelector(".resume-body");
  const profilePanel = document.querySelector(".profile-panel");
  if (!resumeBody || !profilePanel) return;
  if (window.innerWidth <= 840) {
    profilePanel.style.top = "";
    return;
  }
  const diff = resumeBody.clientHeight - profilePanel.offsetHeight;
  profilePanel.style.top = `${Math.min(0, diff)}px`;
}

window.addEventListener("resize", updateResumeSticky);

function closeDialog(dialog) {
  if (dialog?.open) dialog.close();
}

/* Resume background animations when ALL dialogs are closed */
Object.values(dialogs).forEach((dialog) => {
  dialog.addEventListener("close", () => {
    const anyOpen = Object.values(dialogs).some((d) => d.open);
    if (!anyOpen) document.body.classList.remove("has-modal");
  });
});

function quietInvitation() {
  exploreHint.classList.add("is-quiet");
}

function buildThumbnails() {
  const items = galleries[galleryMode].items;
  galleryThumbs.replaceChildren(...items.map((item, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "gallery-thumb";
    button.setAttribute("aria-label", `View ${item.title}`);
    button.dataset.galleryIndex = String(index);
    const image = document.createElement("img");
    image.src = item.src;
    image.alt = "";
    button.append(image);
    return button;
  }));
}

function renderGallery(direction = 0) {
  const gallery = galleries[galleryMode];
  const item = gallery.items[galleryIndex];
  galleryKicker.textContent = gallery.kicker;
  galleryTitle.textContent = gallery.title;
  galleryMedium.textContent = item.medium;
  galleryItemTitle.textContent = item.title;
  galleryDescription.textContent = item.description;
  galleryCount.textContent = `${String(galleryIndex + 1).padStart(2, "0")} / ${String(gallery.items.length).padStart(2, "0")}`;
  galleryImage.src = item.src;
  galleryImage.alt = item.alt;

  galleryThumbs.querySelectorAll(".gallery-thumb").forEach((thumb, index) => {
    const active = index === galleryIndex;
    thumb.classList.toggle("is-active", active);
    thumb.setAttribute("aria-current", active ? "true" : "false");
    if (active) thumb.scrollIntoView({ block: "nearest", inline: "center", behavior: reducedMotion.matches ? "auto" : "smooth" });
  });

  if (direction && !reducedMotion.matches && galleryImage.animate) {
    galleryImage.animate([
      { opacity: 0, transform: `translateX(${direction > 0 ? 22 : -22}px) scale(.985)` },
      { opacity: 1, transform: "translateX(0) scale(1)" }
    ], { duration: 320, easing: "cubic-bezier(.2,.8,.2,1)" });
  }
}

function openGallery(mode, index = 0) {
  galleryMode = mode;
  dialogs.gallery.dataset.mode = mode;
  const length = galleries[mode].items.length;
  galleryIndex = Math.max(0, Math.min(Number(index) || 0, length - 1));
  buildThumbnails();
  renderGallery();
  openDialog(dialogs.gallery);
}

function moveGallery(step) {
  const length = galleries[galleryMode].items.length;
  galleryIndex = (galleryIndex + step + length) % length;
  renderGallery(step);
}

function openCaseStudy(name) {

  const template =
    document.querySelector(`#${name}-template`);

  if (!template) {
    console.error("Case study template not found:", name);
    return;
  }

  const fragment =
    template.content.cloneNode(true);

  const article =
    fragment.querySelector(".case-study");

  if (!article) {
    console.error("Case study article not found:", name);
    return;
  }

  caseTitle.textContent =
    article.dataset.caseTitle || "Case study";

  const words = article.textContent.trim().split(/\s+/).length;
  article.querySelector("[data-reading-time]").textContent =
    Math.ceil(words / 200) + " min read";
  const inventory = article.querySelector(".inventory");
  if (inventory) setupInventory(inventory);
  const process = article.querySelector(".process");
  const steps = process.querySelectorAll(".process-steps button");
  steps.forEach(step => {
    step.addEventListener("click", () => {
      steps.forEach(button => {
        const selected = button === step;
        button.setAttribute("aria-pressed", String(selected));
        process.querySelector("#" + button.getAttribute("aria-controls")).hidden = !selected;
      });
    });
  });
  caseScroll.replaceChildren(fragment);

  caseScroll.scrollTop = 0;

  progressBar.style.setProperty(
    "--progress",
    "0%"
  );

  /* Close EVERYTHING else */
  closeDialog(dialogs.gallery);
  closeDialog(dialogs.ux);
  closeDialog(dialogs.resume);

  /* Open ONLY case study */
  openDialog(dialogs.case);

  requestAnimationFrame(() => {

    caseScroll.focus({
      preventScroll: true
    });

  });
}

document.addEventListener("click", (event) => {

  /* ================================
     CLOSE CURRENT MODAL
     ================================ */

  const closeButton = event.target.closest("[data-close]");

  if (closeButton) {
    event.preventDefault();
    event.stopImmediatePropagation();

    const dialog = closeButton.closest("dialog");

    if (dialog) {
      dialog.close();
    }

    return;
  }


  /* ================================
     BACK TO UX PROJECTS
     ================================ */

  const backButton =
    event.target.closest("[data-back-projects]");

  if (backButton) {
    event.preventDefault();
    event.stopImmediatePropagation();

    closeDialog(dialogs.case);

    openDialog(dialogs.ux);

    return;
  }


  /* ================================
     OPEN CASE STUDY
     ================================ */

  const caseButton =
    event.target.closest("[data-case]");

  if (caseButton) {
    event.preventDefault();
    event.stopImmediatePropagation();

    openCaseStudy(caseButton.dataset.case);

    return;
  }


  /* ================================
     JUMP TO CASE SECTION
     ================================ */

  const jumpButton =
    event.target.closest("[data-jump]");

  if (jumpButton) {
    event.preventDefault();
    event.stopImmediatePropagation();

    const targetId = jumpButton.dataset.jump;
    const targetEl = caseScroll.querySelector(`#${targetId}`);

    if (targetEl) {
      targetEl.tabIndex = -1;
      targetEl.focus({ preventScroll: true });
      targetEl.scrollIntoView({
        behavior: reducedMotion.matches ? "auto" : "smooth",
        block: "start"
      });
    }

    return;
  }


  /* ================================
     GALLERY PREVIOUS
     ================================ */

  if (event.target.closest("[data-gallery-prev]")) {

    event.preventDefault();
    event.stopImmediatePropagation();

    moveGallery(-1);

    return;
  }


  /* ================================
     GALLERY NEXT
     ================================ */

  if (event.target.closest("[data-gallery-next]")) {

    event.preventDefault();
    event.stopImmediatePropagation();

    moveGallery(1);

    return;
  }


  /* ================================
     GALLERY THUMBNAILS
     ================================ */

  const thumb =
    event.target.closest("[data-gallery-index]");

  if (thumb) {

    event.preventDefault();
    event.stopImmediatePropagation();

    const next =
      Number(thumb.dataset.galleryIndex);

    const direction =
      next >= galleryIndex ? 1 : -1;

    galleryIndex = next;

    renderGallery(direction);

    return;
  }


  /* ================================
     MAIN PORTFOLIO ACTIONS
     ================================ */

  const action =
    event.target.closest("[data-action]");

  if (action) {

    event.preventDefault();
    event.stopImmediatePropagation();

    quietInvitation();

    const type = action.dataset.action;

    if (type === "ux") {
      openDialog(dialogs.ux);
      return;
    }

    if (type === "profile") {
      openDialog(dialogs.resume);
      return;
    }

    if (type === "graphic") {
      openGallery(
        "graphic",
        action.dataset.index
      );
      return;
    }

    if (type === "photo") {
      openGallery(
        "photo",
        action.dataset.index
      );
      return;
    }
  }
});
Object.values(dialogs).forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});

document.addEventListener("keydown", (event) => {
  if (!dialogs.gallery.open) return;
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    moveGallery(-1);
  }
  if (event.key === "ArrowRight") {
    event.preventDefault();
    moveGallery(1);
  }
});

galleryFigure.addEventListener("pointerdown", (event) => {
  pointerStart = { x: event.clientX, y: event.clientY };
});

galleryFigure.addEventListener("pointerup", (event) => {
  if (!pointerStart) return;
  const dx = event.clientX - pointerStart.x;
  const dy = event.clientY - pointerStart.y;
  pointerStart = null;
  if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy)) moveGallery(dx < 0 ? 1 : -1);
});

galleryFigure.addEventListener("pointercancel", () => { pointerStart = null; });

/* Dog wake — click toggles is-awake which triggers the eye-open CSS animation */
dogButton.addEventListener("click", () => {
  const waking = !dogButton.classList.contains("is-awake");
  window.clearTimeout(dogWakeTimer);
  dogButton.classList.toggle("is-awake", waking);
  dogButton.setAttribute("aria-pressed", String(waking));
  if (waking) {
    dogWakeTimer = window.setTimeout(() => {
      dogButton.classList.remove("is-awake");
      dogButton.setAttribute("aria-pressed", "false");
    }, 3000);
  }
});

caseScroll.addEventListener("scroll", () => {
  const available = caseScroll.scrollHeight - caseScroll.clientHeight;
  const progress = available > 0 ? (caseScroll.scrollTop / available) * 100 : 0;
  progressBar.style.setProperty("--progress", `${Math.min(100, progress).toFixed(2)}%`);
});

window.addEventListener("pointermove", (event) => {
  if (reducedMotion.matches || event.pointerType === "touch") return;
  /* Skip when a modal is open — scene-glow is hidden anyway */
  if (document.body.classList.contains("has-modal")) return;
  document.documentElement.style.setProperty("--mouse-x", `${(event.clientX / window.innerWidth) * 100}%`);
  document.documentElement.style.setProperty("--mouse-y", `${(event.clientY / window.innerHeight) * 100}%`);
}, { passive: true });

Object.values(galleries).flatMap((gallery) => gallery.items).forEach((item) => {
  const image = new Image();
  image.src = item.src;
});

/* ── Whiteboard drawing engine ── */
(function () {
  const wb = document.getElementById("whiteboard");
  const canvas = document.getElementById("wb-canvas");
  const hint = document.getElementById("wb-hint");
  if (!wb || !canvas) return;

  const ctx = canvas.getContext("2d");
  let drawing = false;
  let lastX = 0;
  let lastY = 0;
  let currentColor = "#1a1a1a";
  let hasDrawn = false;
  let dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const previous = document.createElement("canvas");
    previous.width = canvas.width;
    previous.height = canvas.height;
    if (previous.width && previous.height) {
      previous.getContext("2d").drawImage(canvas, 0, 0);
    }

    dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (previous.width && previous.height) {
      ctx.drawImage(previous, 0, 0, previous.width / (previous.width / rect.width), previous.height / (previous.height / rect.height));
    }
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas, { passive: true });
  function getPos(event) {

    const rect = canvas.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    /*
     * Actual writable whiteboard surface.
     *
     * Points are:
     * top-left
     * top-right
     * bottom-right
     * bottom-left
     *
     * These values follow the perspective
     * of your illustrated board.
     */

    const board = [
      { x: rect.width * 0.10, y: rect.height * 0.16 },
      { x: rect.width * 0.84, y: rect.height * 0.07 },
      { x: rect.width * 0.87, y: rect.height * 0.63 },
      { x: rect.width * 0.20, y: rect.height * 0.84 }
    ];

    /*
     * Check whether the pointer is inside
     * the actual white writing surface.
     */

    function insidePolygon(px, py, points) {

      let inside = false;

      for (
        let i = 0, j = points.length - 1;
        i < points.length;
        j = i++
      ) {

        const xi = points[i].x;
        const yi = points[i].y;

        const xj = points[j].x;
        const yj = points[j].y;

        const intersect =
          ((yi > py) !== (yj > py)) &&
          (px <
            (xj - xi) *
            (py - yi) /
            (yj - yi) +
            xi);

        if (intersect) {
          inside = !inside;
        }
      }

      return inside;
    }

    return {
      x,
      y,
      inside: insidePolygon(x, y, board)
    };
  }

  function startDraw(event) {
    if (event.button !== undefined && event.button !== 0) return;
    event.preventDefault();
    canvas.setPointerCapture?.(event.pointerId);
    drawing = true;
    wb.classList.add("is-drawing");

    const { x, y, inside } = getPos(event);

    if (!inside) return;

    lastX = x;
    lastY = y;

    const frame = wb.querySelector(".whiteboard__frame");
    const rect = canvas.getBoundingClientRect();
    frame.style.setProperty("--gx", `${((x / rect.width) * 100).toFixed(1)}%`);
    frame.style.setProperty("--gy", `${((y / rect.height) * 100).toFixed(1)}%`);

    ctx.beginPath();
    ctx.arc(x, y, 1.4, 0, Math.PI * 2);
    ctx.fillStyle = currentColor;
    ctx.globalAlpha = 0.9;
    ctx.fill();
    ctx.globalAlpha = 1;
    hasDrawn = true;
    wb.classList.add("has-drawn");
  }

  function draw(event) {
    if (!drawing) return;
    event.preventDefault();
    const { x, y, inside } = getPos(event);

    if (!inside) {
      return;
    }

    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(x, y);
    ctx.strokeStyle = currentColor;
    ctx.lineWidth = 2.4;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.globalAlpha = 0.88;
    ctx.stroke();
    ctx.globalAlpha = 1;

    lastX = x;
    lastY = y;

    if (!hasDrawn) {
      hasDrawn = true;
      wb.classList.add("has-drawn");
    }
  }

  function stopDraw(event) {
    if (!drawing) return;
    drawing = false;
    wb.classList.remove("is-drawing");
    if (event?.pointerId !== undefined) {
      canvas.releasePointerCapture?.(event.pointerId);
    }
  }

  canvas.addEventListener("pointerdown", startDraw, { passive: false });
  canvas.addEventListener("pointermove", draw, { passive: false });
  canvas.addEventListener("pointerup", stopDraw);
  canvas.addEventListener("pointercancel", stopDraw);
  canvas.addEventListener("pointerleave", stopDraw);

  wb.querySelectorAll(".wb-color").forEach((btn) => {
    btn.addEventListener("click", () => {
      wb.querySelectorAll(".wb-color").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      currentColor = btn.dataset.color;
    });
  });

  wb.querySelector(".wb-erase")?.addEventListener("click", () => {
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
    hasDrawn = false;
    wb.classList.remove("has-drawn");
  });
})();
/* ── Deep linking via URL hash ── */
function checkHashRoute() {
  const rawHash = window.location.hash.toLowerCase().replace("#", "").trim();
  if (!rawHash) return;
  const [target, subSection] = rawHash.split(":");
  if (target === "resume") {
    openDialog(dialogs.resume);
  } else if (target === "gatha" || target === "fridgemate") {
    openCaseStudy(target);
    if (subSection) {
      const el = caseScroll.querySelector(`#${subSection}`);
      if (el) {
        el.scrollIntoView({ behavior: "auto", block: "start" });
      }
    }
  } else if (target === "projects" || target === "ux") {
    openDialog(dialogs.ux);
  } else if (target === "graphic" || target === "photography") {
    openGallery(target);
  }
}

window.addEventListener("DOMContentLoaded", checkHashRoute);
window.addEventListener("hashchange", checkHashRoute);
checkHashRoute();

// State belongs to the cloned case study and is discarded when it closes.
function setupInventory(panel) {
  const sample = ["Soup", "Spinach", "Apples"];
  const ages = [5, 3, 1];
  let names = sample.slice();
  let selected = 0;

  function show(view, focus = true) {
    panel.replaceChildren();
    const heading = document.createElement("h3");
    heading.tabIndex = -1;
    panel.append(heading);

    function button(label, action) {
      const control = document.createElement("button");
      control.type = "button";
      control.textContent = label;
      control.onclick = action;
      panel.append(control);
    }
    const home = () => show("list");
    if (view === "list") {
      heading.textContent = "Your fridge";
      if (names[0]) button("Reminder · Review oldest item →", () => {
        selected = 0;
        show("detail");
      });
      names.forEach((name, index) => {
        if (name) button(name + " · " + ages[index] + (ages[index] === 1 ? " day" : " days"), () => {
          selected = index;
          show("detail");
        });
      });
      if (!names.some(Boolean)) heading.textContent = "Your fridge is empty";
      button("Reset sample", () => { names = sample.slice(); home(); });
    } else if (view === "detail") {
      heading.textContent = names[selected] + " · stored " + ages[selected] + (ages[selected] === 1 ? " day ago" : " days ago");
      button("Correct name", () => show("edit"));
      button("Remove item", () => show("confirm"));
      button("Back to inventory", home);
    } else if (view === "edit") {
      heading.textContent = "Correct name";
      const form = document.createElement("form");
      const input = document.createElement("input");
      input.setAttribute("aria-label", "Item name");
      input.value = names[selected];
      input.required = true;
      input.maxLength = 24;
      input.pattern = ".*\\S.*";
      const save = document.createElement("button");
      save.textContent = "Save name";
      form.append(input, save);
      panel.append(form);
      form.onsubmit = event => {
        event.preventDefault();
        names[selected] = input.value.trim();
        show("detail");
      };
      button("Cancel", () => show("detail"));
      input.select();
      return;
    } else if (view === "confirm") {
      heading.textContent = "Remove " + names[selected] + "?";
      button("Confirm removal", () => show("removed"));
      button("Cancel", () => show("detail"));
    } else {
      const previous = names[selected];
      names[selected] = null;
      heading.textContent = previous + " removed";
      button("Undo", () => { names[selected] = previous; home(); });
      button("Back to inventory", home);
    }
    if (focus) heading.focus({ preventScroll: true });
  }
  show("list", false);
}
