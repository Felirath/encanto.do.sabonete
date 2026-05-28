if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

window.addEventListener(
  "load",
  () => {
    if (window.location.hash) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }

    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  },
  { once: true }
);

const accordions = document.querySelectorAll(".accordion");

accordions.forEach((accordion) => {
  const trigger = accordion.querySelector(".accordion-trigger");

  trigger.addEventListener("click", () => {
    const isOpen = accordion.classList.toggle("is-open");
    trigger.setAttribute("aria-expanded", String(isOpen));
  });
});

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const timer = document.querySelector("#offer-timer");

if (timer) {
  let remainingSeconds = 15 * 60;

  const updateTimer = () => {
    const minutes = String(Math.floor(remainingSeconds / 60)).padStart(2, "0");
    const seconds = String(remainingSeconds % 60).padStart(2, "0");
    timer.textContent = `${minutes}:${seconds}`;

    if (remainingSeconds > 0) {
      remainingSeconds -= 1;
    }
  };

  updateTimer();
  setInterval(updateTimer, 1000);
}

document.querySelectorAll(".bonus-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".bonus-card");
    const isOpen = card.classList.toggle("is-open");
    button.setAttribute("aria-expanded", String(isOpen));
  });
});

const feedbackImages = document.querySelectorAll(".feedback-image");
const feedbackPrev = document.querySelector(".feedback-prev");
const feedbackNext = document.querySelector(".feedback-next");
let feedbackIndex = 0;

const showFeedback = (index) => {
  if (!feedbackImages.length) return;

  feedbackIndex = (index + feedbackImages.length) % feedbackImages.length;
  feedbackImages.forEach((image, imageIndex) => {
    image.classList.toggle("is-active", imageIndex === feedbackIndex);
  });
};

if (feedbackPrev && feedbackNext && feedbackImages.length) {
  feedbackPrev.addEventListener("click", () => showFeedback(feedbackIndex - 1));
  feedbackNext.addEventListener("click", () => showFeedback(feedbackIndex + 1));
}
