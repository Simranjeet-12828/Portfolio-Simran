document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("mouseenter", () => {
    document.body.style.background = "var(--bg-dark)";
    document.body.style.color = "var(--text-dark)";
  });

  btn.addEventListener("mouseleave", () => {
    document.body.style.background = "var(--bg-light)";
    document.body.style.color = "var(--text-light)";
  });
});