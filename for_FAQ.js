document.querySelectorAll(".questquest").forEach((container) => {
  const pass = container.querySelector(".quest_itt");
  const active = container.querySelector(".quest_itt_active");
  pass.addEventListener("click", () => {
    const passVisible = pass.style.display !== "none";
    if (passVisible) {
      pass.style.display = "none";
      active.style.display = "block";
    } else {
      pass.style.display = "block";
      active.style.display = "none";
    }
  });
  active.addEventListener("click", () => {
    const passVisible = pass.style.display !== "none";
    if (passVisible) {
      pass.style.display = "none";
      active.style.display = "block";
    } else {
      pass.style.display = "block";
      active.style.display = "none";
    }
  });
});
