document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".toggle-mob-menu").forEach((toggle) => {
    toggle.addEventListener("click", () => {
      console.log("1");
      const menu = document.querySelector(".menu");
      menu.classList.toggle("active");
    });
  });

  document.querySelectorAll(".submenu-toggle").forEach((toggle) => {
    toggle.addEventListener("click", (e) => {
      const itemWrapp = e.target.closest(".item-wrapp");
      const submenu = itemWrapp.querySelector(".submenu");
      const arrow = itemWrapp.querySelector(".arrow");
      const allItemWraps = document.querySelectorAll(".item-wrapp");

      allItemWraps.forEach((wrap) => {
        if (wrap !== itemWrapp) {
          const otherSubmenu = wrap.querySelector(".submenu");
          const otherArrow = wrap.querySelector(".arrow");
          otherSubmenu.classList.add("hidden");
          otherArrow.classList.remove("rotate-180");
          wrap.classList.remove("active");
        }
      });
      submenu.classList.toggle("hidden");
      arrow.classList.toggle("rotate-180");
      itemWrapp.classList.toggle("active");
    });
  });

  // Close all submenus when clicking outside
  document.addEventListener("click", (e) => {
    const isClickInsideSubmenu =
      e.target.closest(".submenu-toggle") || e.target.closest(".submenu");
    if (!isClickInsideSubmenu) {
      document.querySelectorAll(".item-wrapp").forEach((wrap) => {
        const submenu = wrap.querySelector(".submenu");
        const arrow = wrap.querySelector(".arrow");
        submenu.classList.add("hidden");
        arrow.classList.remove("rotate-180");
        wrap.classList.remove("active");
      });
    }
  });
});
