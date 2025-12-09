document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("scrollIntro");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const target = document.getElementById("intro");
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

