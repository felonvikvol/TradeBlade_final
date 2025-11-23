document.querySelectorAll(".for_tariffs_lists").forEach((container) => {
  const pass = container.querySelector(".tarif_list");
  const active = container.querySelector(".tarif_list_active");

  pass.addEventListener("click", () => {
    const passVisible = pass.style.display !== "none";
    if (passVisible) {
      pass.style.display = "none";
      active.style.display = "flex";
    } else {
      pass.style.display = "block";
      active.style.display = "none";
    }
  });
  active.addEventListener("click", () => {
    const passVisible = pass.style.display !== "none";
    if (passVisible) {
      pass.style.display = "none";
      active.style.display = "flex";
    } else {
      pass.style.display = "block";
      active.style.display = "none";
    }
  });
});
