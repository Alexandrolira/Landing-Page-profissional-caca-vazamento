(() => {
  "use strict";

  const WHATSAPP_NUMBER = "5571987055787";
  const LANDING_PAGE_LINK = "https://wa.me/5571987055787?text=Ol%C3%A1%21%20Encontrei%20seu%20contato%20pela%20Landing%20Page%20de%20ca%C3%A7a-vazamentos%20e%20gostaria%20de%20solicitar%20um%20atendimento.";
  const GOOGLE_BUSINESS_LINK = "https://wa.me/5571987055787?text=Ol%C3%A1%21%20Encontrei%20seu%20contato%20pelo%20Google%20e%20gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20ca%C3%A7a-vazamentos.";

  // Mantém os links de origem separados. O link do Google deve ser usado
  // exclusivamente no botão de contato do Perfil da Empresa no Google.
  const form = document.getElementById("contactForm");
  const error = document.getElementById("formError");
  const year = document.getElementById("year");

  if (year) year.textContent = String(new Date().getFullYear());

  // Lê parâmetros UTM para acrescentar rastreio sem substituir a origem-base.
  function getCampaignDetails() {
    const params = new URLSearchParams(window.location.search);
    const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
    return keys
      .map((key) => [key, params.get(key)])
      .filter(([, value]) => value && value.trim())
      .map(([key, value]) => `${key}: ${value.trim()}`);
  }

  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    error.textContent = "";

    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const location = String(data.get("location") || "").trim();
    const problem = String(data.get("problem") || "").trim();
    const details = String(data.get("details") || "").trim();

    if (!name || !phone || !location || !problem) {
      error.textContent = "Confira os campos obrigatórios antes de continuar.";
      return;
    }

    const campaign = getCampaignDetails();
    const lines = [
      "Olá! Gostaria de solicitar um atendimento de caça-vazamentos.",
      "",
      "Origem do contato: Landing Page",
      `Nome: ${name}`,
      `Telefone: ${phone}`,
      `Bairro/cidade: ${location}`,
      `Problema: ${problem}`,
      `Detalhes: ${details || "Não informado"}`
    ];

    if (campaign.length) {
      lines.push("", "Dados da campanha:", ...campaign);
    }

    const message = encodeURIComponent(lines.join("\n"));
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

    // Abre o WhatsApp; o visitante revisa e confirma o envio no próprio app.
    window.location.href = whatsappUrl;
  });

  // Evita que as constantes de origem sejam removidas durante futuras edições.
  window.AlexandroWhatsAppLinks = Object.freeze({
    landingPage: LANDING_PAGE_LINK,
    googleBusiness: GOOGLE_BUSINESS_LINK
  });
})();
