/**
 * Portfolio interactive behaviors:
 * - Mobile navigation toggle
 * - Contact form mailto / feedback handler
 * - CV download trigger
 */

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const iconOpen = document.getElementById("icon-open");
  const iconClose = document.getElementById("icon-close");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  if (menuToggle && mobileMenu && iconOpen && iconClose) {
    const toggleMenu = (forceClose = false) => {
      const isOpen = forceClose ? true : !mobileMenu.classList.contains("hidden");
      mobileMenu.classList.toggle("hidden", isOpen);
      iconOpen.classList.toggle("hidden", !isOpen);
      iconClose.classList.toggle("hidden", isOpen);
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
    };

    menuToggle.addEventListener("click", () => toggleMenu());
    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => toggleMenu(true));
    });
  }

  // Contact form submission handler
  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("contact-name")?.value.trim() || "";
      const email = document.getElementById("contact-email")?.value.trim() || "";
      const message = document.getElementById("contact-message")?.value.trim() || "";

      const subject = encodeURIComponent(`Kolaborasi / Peluang Kerja dari ${name}`);
      const body = encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`);
      window.location.href = `mailto:abidsyauqirabbani@gmail.com?subject=${subject}&body=${body}`;

      formFeedback.textContent = "Membuka aplikasi email Anda untuk mengirim pesan...";
      formFeedback.classList.remove("hidden");
      contactForm.reset();
    });
  }

  // CV button handler
  const downloadCvBtn = document.getElementById("download-cv-btn");
  if (downloadCvBtn) {
    downloadCvBtn.addEventListener("click", () => {
      const kontakSection = document.getElementById("kontak");
      if (kontakSection) {
        kontakSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }
});
