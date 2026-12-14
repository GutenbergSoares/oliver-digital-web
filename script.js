document.addEventListener("DOMContentLoaded", () => {
  const WHATSAPP_NUMBER = "34610503181"; // Substitua pelo seu número real (ex: 34612345678)

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const yearEl = document.getElementById("year");
  const leadForm = document.getElementById("leadForm");
  const serviceSelect = document.getElementById("serviceType");
  const planButtons = document.querySelectorAll("[data-plan]");

  // Atualiza o ano no rodapé
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Menu mobile
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("active");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      });
    });
  }

  // Seleciona automaticamente o plano no formulário ao clicar em um botão de plano
  if (planButtons.length && serviceSelect) {
    planButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosenPlan = btn.getAttribute("data-plan");
        const matchingOption = Array.from(serviceSelect.options).find(
          (opt) => opt.value === chosenPlan
        );
        if (matchingOption) {
          serviceSelect.value = chosenPlan;
        }
      });
    });
  }

  // Envia os dados do formulário formatados para o WhatsApp
  if (leadForm) {
    leadForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const businessName = document.getElementById("businessName")?.value.trim() || "";
      const clientName = document.getElementById("clientName")?.value.trim() || "";
      const serviceType = document.getElementById("serviceType")?.value || "";
      const notes = document.getElementById("notes")?.value.trim() || "";

      const lines = [
        "Hola, me gustaría solicitar información:",
        `• Nombre: ${clientName}`,
        `• Negocio: ${businessName}`,
        `• Interés: ${serviceType}`
      ];

      if (notes) {
        lines.push(`• Detalles: ${notes}`);
      }

      const message = encodeURIComponent(lines.join("\n"));
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

      window.open(url, "_blank", "noopener,noreferrer");
    });
  }
});