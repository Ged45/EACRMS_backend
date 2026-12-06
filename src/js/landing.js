document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const competitionCards = document.querySelectorAll(".competition-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.dataset.category;

      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      competitionCards.forEach((card) => {
        const matches =
          selectedCategory === "all" ||
          card.dataset.category === selectedCategory;
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });
});
