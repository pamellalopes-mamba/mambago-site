// toggle logic with smooth animation
document.querySelectorAll(".toggle-item").forEach((item) => {
  const header = item.querySelector(".toggle-header");
  const content = item.querySelector(".toggle-content");

  header.addEventListener("click", () => {
    const isOpen = item.classList.contains("is-open");

    document.querySelectorAll(".toggle-item").forEach((otherItem) => {
      const otherHeader = otherItem.querySelector(".toggle-header");
      const otherContent = otherItem.querySelector(".toggle-content");

      otherItem.classList.remove("is-open");
      otherHeader.setAttribute("aria-expanded", "false");
      otherContent.style.maxHeight = null;
    });

    if (!isOpen) {
      item.classList.add("is-open");
      header.setAttribute("aria-expanded", "true");
      content.style.maxHeight = content.scrollHeight + "px";
    }
  });
});
// slider logic
const slider = document.querySelector("#slider");

  const range = document.createElement("input");
  range.type = "range";
  range.min = "0";
  range.max = "100";
  range.value = "50";
  range.className = "slider-range";
  range.setAttribute("aria-label", "Comparar antes e depois");

  slider.appendChild(range);

  function updateSlider(value) {
    slider.style.setProperty("--position", `${value}%`);
  }

  range.addEventListener("input", (event) => {
    updateSlider(event.target.value);
  });

  updateSlider(range.value);