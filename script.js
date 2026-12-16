// Sustituye por tu número con código de país y sin signos "+" ni espacios (ej: "34600000000")
const WHATSAPP_NUMBER = "34610503181";

const translations = {
  es: {
    brand_sub: "Estudio Web & Conversión",
    nav_diff: "Antes vs. Después",
    nav_demos: "Proyectos Demo",
    nav_prices: "Paquetes",
    nav_process: "Cómo Trabajamos",
    pack_selected_tag: "✓ Seleccionado",
    selected_label: "Paquete seleccionado:",
    selected_cta: "Enviar selección por WhatsApp →",
    nav_cta: "WhatsApp",
    hero_badge: "Diseño a medida • Rápidas • Adaptadas a la normativa española",
    hero_title: "Transformamos visitas en clientes con páginas web modernas, seguras y rápidas.",
    hero_desc: "Cada negocio tiene su propia personalidad. Creamos webs con diseño único para cada sector, optimizadas para móvil, con botón directo a WhatsApp y revisadas con pruebas de calidad (QA).",
    hero_btn_demos: "Ver proyectos demostrativos",
    hero_btn_prices: "Ver paquetes y precios",
    demos_kicker: "CATÁLOGO DE EJEMPLOS",
    demos_title: "Proyectos Demostrativos",
    demos_subtitle: "Modelos demostrativos con estilos visuales totalmente distintos. Haz clic en cualquiera para abrir y navegar por la web completa.",
    demo_badge: "Proyecto Demostrativo",
    demo_cta: "Abrir demostración completa →",
    g1_title: "01. Clínica y salud",
    g1_desc: "Fisioterapia, dentistas, psicólogos y clínicas médicas.",
    g2_title: "02. Restaurantes",
    g2_desc: "Cartas digitales, reservas de mesa, ubicación y contacto.",
    g3_title: "03. Servicios y reformas",
    g3_desc: "Electricistas, fontaneros, reformas y servicios técnicos.",
    g4_title: "04. Profesionales autónomos",
    g4_desc: "Entrenadores personales, consultores y prestadores de servicios.",
    comp_kicker: "SEGURIDAD Y CONVERSIÓN",
    comp_title: "La diferencia en el móvil: Antes vs. Después",
    comp_subtitle: "Así transformamos una presencia web anticuada o insegura en una página pensada para generar confianza y recibir consultas reales.",
    comp_bad_badge: "✕ Web antigua o sin optimizar",
    comp_bad_h: "BIENVENIDOS A NUESTRA PÁGINA WEB OFICIAL",
    comp_bad_p: "Texto muy pequeño difícil de leer en el móvil, sin botón directo de WhatsApp y con menú desordenado que obliga a hacer zoom...",
    comp_bad_form: "Formulario largo que falla en móviles",
    comp_bad_1: "El cliente tiene que hacer zoom para leer",
    comp_bad_2: "Tarda en cargar y muestra aviso de 'No seguro'",
    comp_bad_3: "Sin botón rápido de WhatsApp o llamada",
    comp_good_badge: "✓ Optimizada por Oliver Digital Web",
    comp_good_tag: "Atención Rápida • Seguro HTTPS",
    comp_good_h: "Reformas y Servicios en 24h",
    comp_good_p: "Presupuesto claro, reseñas reales y contacto en un clic desde cualquier teléfono.",
    comp_good_btn: "Pedir presupuesto por WhatsApp",
    comp_good_1: "Lectura perfecta y carga instantánea en móviles",
    comp_good_2: "Certificado SSL (HTTPS) y aviso de cookies legal",
    comp_good_3: "Revisada con pruebas de calidad (QA) antes de publicar",
    prices_kicker: "INVERSIÓN CLARA",
    prices_title: "Paquetes de Desarrollo Web",
    prices_subtitle: "Rangos de precios transparentes según alcance. Cada web se entrega revisada, adaptada al móvil y con aviso legal de cookies.",
    pack_btn: "Consultar por WhatsApp",
    p1_badge: "Inicio rápido",
    p1_title: "Landing Page",
    p1_desc: "Para quien necesita presentar un servicio y recibir contactos.",
    p1_f1: "Una página.",
    p1_f2: "Diseño responsivo.",
    p1_f3: "Formulario o WhatsApp.",
    p1_f4: "SEO básico.",
    p2_badge: "Principal oferta",
    p2_title: "Sitio Profesional",
    p2_desc: "Para empresas que quieren una presencia digital completa.",
    p2_f1: "Hasta 5 páginas.",
    p2_f2: "Diseño personalizado.",
    p2_f3: "Servicios y presentación de la empresa.",
    p2_f4: "Formulario de contacto.",
    p2_f5: "SEO básico.",
    p3_badge: "Proyecto avanzado",
    p3_title: "Sitio Premium",
    p3_desc: "Para negocios que precisan de más funcionalidades.",
    p3_f1: "Hasta 8–10 páginas.",
    p3_f2: "Diseño más elaborado.",
    p3_f3: "Integraciones adicionales.",
    p3_f4: "Optimización de desempeño.",
    p3_f5: "Funcionalidades específicas según presupuesto.",
    proc_kicker: "SIN COMPLICACIONES",
    proc_title: "¿Cómo encargar tu página web?",
    s1_title: "Elige un estilo y escríbenos",
    s1_desc: "Cuéntanos por WhatsApp o email qué hace tu negocio y qué modelo demostrativo te gustó más.",
    s2_title: "Envías tus textos y fotos",
    s2_desc: "Si no tienes textos listos, te ayudamos a redactarlos para que sean claros y atractivos para tus clientes.",
    s3_title: "Revisas y publicamos",
    s3_desc: "Te enviamos un enlace privado para que veas el resultado, hacemos los últimos ajustes y la ponemos online.",
    cta_title: "¿Hablamos sobre la web de tu negocio?",
    cta_desc: "Respuesta rápida sin compromiso por WhatsApp o correo electrónico.",
    cta_ws: "Escribir por WhatsApp",
    cta_email: "Enviar Email",
    footer_copy: "Oliver Digital Web — Todos los derechos reservados.",
    footer_cookies: "Configurar Cookies",
    cookie_text: "Utilizamos cookies técnicas propias para recordar tu preferencia de idioma y mejorar la experiencia de navegación. Puedes aceptar o rechazar las cookies no esenciales.",
    cookie_reject: "Rechazar",
    cookie_accept: "Aceptar cookies",
    ws_prefix: "¡Hola! Vi el catálogo de Oliver Digital Web y me gustaría consultar sobre:"
  },
  pt: {
    brand_sub: "Estúdio Web & Conversão",
    nav_diff: "Antes vs. Depois",
    nav_demos: "Projetos Demo",
    nav_prices: "Pacotes",
    nav_process: "Como Trabalhamos",
    nav_cta: "WhatsApp",
    pack_selected_tag: "✓ Selecionado",
    selected_label: "Pacote selecionado:",
    selected_cta: "Enviar seleção no WhatsApp →",
    hero_badge: "Design sob medida • Rápidos • Adequados à legislação",
    hero_title: "Transformamos visitas em clientes com sites modernos, seguros e rápidos.",
    hero_desc: "Cada negócio tem sua própria personalidade. Criamos sites com identidade única para cada segmento, rápidos no celular, com botão direto para WhatsApp e revisados com testes de qualidade (QA).",
    hero_btn_demos: "Ver projetos demonstrativos",
    hero_btn_prices: "Ver pacotes e preços",
    demos_kicker: "CATÁLOGO DE EXEMPLOS",
    demos_title: "Projetos Demonstrativos",
    demos_subtitle: "Modelos demonstrativos com estilos visuais bem diferentes. Clique em qualquer um para abrir e navegar na página completa.",
    demo_badge: "Projeto Demonstrativo",
    demo_cta: "Abrir demonstração completa →",
    g1_title: "01. Clínica e saúde",
    g1_desc: "Fisioterapia, dentistas, psicólogos e clínicas médicas.",
    g2_title: "02. Restaurantes",
    g2_desc: "Cardápios digitais, reservas de mesa, localização e contato.",
    g3_title: "03. Serviços e reformas",
    g3_desc: "Eletricistas, encanadores, reformas e serviços técnicos.",
    g4_title: "04. Profissionais autônomos",
    g4_desc: "Personal trainers, consultores e prestadores de serviços.",
    comp_kicker: "SEGURANÇA E CONVERSÃO",
    comp_title: "A diferença no celular: Antes vs. Depois",
    comp_subtitle: "Veja como transformamos um site antigo ou inseguro em uma página pensada para gerar confiança e receber contatos reais.",
    comp_bad_badge: "✕ Site antigo ou sem otimização",
    comp_bad_h: "BEM-VINDO AO NOSSO SITE OFICIAL",
    comp_bad_p: "Texto muito pequeno difícil de ler no celular, sem botão direto de WhatsApp e com menu confuso que obriga a dar zoom...",
    comp_bad_form: "Formulário longo que falha no celular",
    comp_bad_1: "O cliente precisa dar zoom para conseguir ler",
    comp_bad_2: "Demora a carregar e mostra aviso de 'Não seguro'",
    comp_bad_3: "Sem botão rápido de WhatsApp ou chamada",
    comp_good_badge: "✓ Otimizado pela Oliver Digital Web",
    comp_good_tag: "Atendimento Rápido • Seguro HTTPS",
    comp_good_h: "Reformas e Serviços em 24h",
    comp_good_p: "Orçamento claro, avaliações reais e contato em um clique direto do celular.",
    comp_good_btn: "Pedir orçamento no WhatsApp",
    comp_good_1: "Leitura perfeita e carregamento instantâneo no celular",
    comp_good_2: "Certificado SSL (HTTPS) e aviso de cookies incluído",
    comp_good_3: "Revisado com testes de qualidade (QA) antes de publicar",
    prices_kicker: "INVESTIMENTO CLARO",
    prices_title: "Pacotes de Desenvolvimento Web",
    prices_subtitle: "Faixas de preço transparentes conforme o escopo. Cada site é entregue revisado, rápido no celular e com aviso de cookies.",
    pack_btn: "Consultar no WhatsApp",
    p1_badge: "Início rápido",
    p1_title: "Landing Page",
    p1_desc: "Para quem precisa apresentar um serviço e receber contatos.",
    p1_f1: "Uma página.",
    p1_f2: "Design responsivo.",
    p1_f3: "Formulário ou WhatsApp.",
    p1_f4: "SEO básico.",
    p2_badge: "Principal oferta",
    p2_title: "Site Profissional",
    p2_desc: "Para empresas que querem uma presença digital completa.",
    p2_f1: "Até 5 páginas.",
    p2_f2: "Design personalizado.",
    p2_f3: "Serviços e apresentação da empresa.",
    p2_f4: "Formulário de contato.",
    p2_f5: "SEO básico.",
    p3_badge: "Projeto avançado",
    p3_title: "Site Premium",
    p3_desc: "Para negócios que precisam de mais funcionalidades.",
    p3_f1: "Até 8–10 páginas.",
    p3_f2: "Design mais elaborado.",
    p3_f3: "Integrações adicionais.",
    p3_f4: "Otimização de desempenho.",
    p3_f5: "Funcionalidades específicas conforme orçamento.",
    proc_kicker: "SEM COMPLICAÇÃO",
    proc_title: "Como encomendar o seu site?",
    s1_title: "Escolha um estilo e fale conosco",
    s1_desc: "Conte por WhatsApp ou e-mail o que o seu negócio faz e qual modelo demonstrativo você mais gostou.",
    s2_title: "Envie seus textos e fotos",
    s2_desc: "Se ainda não tiver os textos prontos, ajudamos a escrevê-los de forma clara e atrativa.",
    s3_title: "Revise e publicamos",
    s3_desc: "Enviamos um link privado para você aprovar, fazemos os ajustes finais e colocamos no ar.",
    cta_title: "Vamos conversar sobre o site do seu negócio?",
    cta_desc: "Resposta rápida sem compromisso pelo WhatsApp ou e-mail.",
    cta_ws: "Chamar no WhatsApp",
    cta_email: "Enviar E-mail",
    footer_copy: "Oliver Digital Web — Todos os direitos reservados.",
    footer_cookies: "Configurar Cookies",
    cookie_text: "Utilizamos cookies técnicos próprios para lembrar seu idioma preferido e melhorar a navegação. Você pode aceitar ou recusar cookies não essenciais.",
    cookie_reject: "Recusar",
    cookie_accept: "Aceitar cookies",
    ws_prefix: "Olá! Vi o catálogo da Oliver Digital Web e gostaria de falar sobre:"
  },
  en: {
    brand_sub: "Web Studio & Conversion",
    nav_diff: "Before vs. After",
    nav_demos: "Demo Projects",
    nav_prices: "Packages",
    nav_process: "How It Works",
    nav_cta: "WhatsApp",
    pack_selected_tag: "✓ Selected",
    selected_label: "Selected package:",
    selected_cta: "Send selection on WhatsApp →",
    hero_badge: "Tailored design • Fast loading • EU/Spain cookie ready",
    hero_title: "We turn visitors into customers with modern, secure, fast websites.",
    hero_desc: "Every business has its own identity. We build distinct designs per industry, mobile-ready, with direct WhatsApp contact and quality-checked (QA) before launch.",
    hero_btn_demos: "View demo projects",
    hero_btn_prices: "View packages & pricing",
    demos_kicker: "EXAMPLE CATALOG",
    demos_title: "Demo Projects",
    demos_subtitle: "Demo models with distinct visual styles. Click any card to open and explore the full website.",
    demo_badge: "Demo Project",
    demo_cta: "Open full demo →",
    g1_title: "01. Clinics & Health",
    g1_desc: "Physiotherapy, dentists, psychologists, and health clinics.",
    g2_title: "02. Restaurants",
    g2_desc: "Digital menus, table bookings, location, and contact.",
    g3_title: "03. Services & Renovations",
    g3_desc: "Electricians, plumbers, renovations, and technical services.",
    g4_title: "04. Independent Professionals",
    g4_desc: "Personal trainers, consultants, and service providers.",
    comp_kicker: "SECURITY & CONVERSION",
    comp_title: "The mobile difference: Before vs. After",
    comp_subtitle: "How we turn an outdated or insecure website into a clear page built to inspire trust and generate real inquiries.",
    comp_bad_badge: "✕ Outdated or unoptimized site",
    comp_bad_h: "WELCOME TO OUR OFFICIAL WEBSITE",
    comp_bad_p: "Tiny text hard to read on mobile, no direct WhatsApp button, and a messy menu forcing visitors to pinch and zoom...",
    comp_bad_form: "Long form that breaks on mobile",
    comp_bad_1: "Visitors have to zoom in just to read",
    comp_bad_2: "Slow loading and 'Not secure' browser warning",
    comp_bad_3: "No quick WhatsApp or call button",
    comp_good_badge: "✓ Optimized by Oliver Digital Web",
    comp_good_tag: "Fast Response • Secure HTTPS",
    comp_good_h: "Renovations & Services in 24h",
    comp_good_p: "Clear quotes, real reviews, and one-tap contact from any phone.",
    comp_good_btn: "Request quote on WhatsApp",
    comp_good_1: "Crisp reading and instant load times on mobile",
    comp_good_2: "SSL certificate (HTTPS) and cookie consent banner",
    comp_good_3: "Quality-checked (QA) across devices before going live",
    prices_kicker: "TRANSPARENT PRICING",
    prices_title: "Web Development Packages",
    prices_subtitle: "Transparent price ranges by scope. Every site is tested, mobile-ready, and includes a cookie notice.",
    pack_btn: "Ask on WhatsApp",
    p1_badge: "Quick start",
    p1_title: "Landing Page",
    p1_desc: "For businesses that need to present a service and capture leads.",
    p1_f1: "Single page.",
    p1_f2: "Responsive design.",
    p1_f3: "Contact form or WhatsApp.",
    p1_f4: "Basic SEO.",
    p2_badge: "Main offer",
    p2_title: "Professional Website",
    p2_desc: "For companies wanting a complete digital presence.",
    p2_f1: "Up to 5 pages.",
    p2_f2: "Custom design.",
    p2_f3: "Services and company overview.",
    p2_f4: "Contact form.",
    p2_f5: "Basic SEO.",
    p3_badge: "Advanced project",
    p3_title: "Premium Website",
    p3_desc: "For businesses needing extra features.",
    p3_f1: "Up to 8–10 pages.",
    p3_f2: "More elaborate design.",
    p3_f3: "Additional integrations.",
    p3_f4: "Performance optimization.",
    p3_f5: "Custom features per quote.",
    proc_kicker: "SIMPLE PROCESS",
    proc_title: "How to order your website?",
    s1_title: "Pick a style and message us",
    s1_desc: "Tell us via WhatsApp or email what your business does and which demo model you liked best.",
    s2_title: "Send your copy and photos",
    s2_desc: "If your copy isn't ready yet, we help write clear, engaging text for your visitors.",
    s3_title: "Review and go live",
    s3_desc: "We share a private preview link for your approval, apply final tweaks, and publish your site.",
    cta_title: "Ready to talk about your business website?",
    cta_desc: "Quick, no-obligation reply via WhatsApp or email.",
    cta_ws: "Message on WhatsApp",
    cta_email: "Send Email",
    footer_copy: "Oliver Digital Web — All rights reserved.",
    footer_cookies: "Cookie Settings",
    cookie_text: "We use first-party technical cookies to remember your language choice and improve browsing. You can accept or reject non-essential cookies.",
    cookie_reject: "Reject",
    cookie_accept: "Accept cookies",
    ws_prefix: "Hi! I saw the Oliver Digital Web catalog and would like to ask about:"
  }
};

let currentLang = "es";

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  const dict = translations[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

let selectedPackageLabel = "Sitio Profesional (€449–599)";

function selectPackage(cardElement) {
  if (!cardElement) return;

  document.querySelectorAll(".selectable-pack").forEach((card) => {
    card.classList.remove("is-selected");
  });

  cardElement.classList.add("is-selected");
  selectedPackageLabel = cardElement.getAttribute("data-pack-label") || selectedPackageLabel;

  const summaryEl = document.getElementById("selectedPackName");
  if (summaryEl) {
    summaryEl.textContent = selectedPackageLabel;
  }
}

function selectAndWhatsApp(cardElement) {
  selectPackage(cardElement);
  openWhatsApp(selectedPackageLabel);
}

function openWhatsApp(topic) {
  const dict = translations[currentLang];
  const chosenTopic = topic && topic !== "Consulta General" && topic !== "Presupuesto Web"
    ? topic
    : selectedPackageLabel;
  const text = `${dict.ws_prefix} ${chosenTopic}.`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener");
}

/* COOKIE BANNER LOGIC */
const COOKIE_STORAGE_KEY = "oliver_cookie_consent";
const cookieBanner = document.getElementById("cookieBanner");

function initCookieBanner() {
  const savedChoice = localStorage.getItem(COOKIE_STORAGE_KEY);
  if (!savedChoice && cookieBanner) {
    cookieBanner.classList.add("visible");
  }
}

function handleCookieChoice(choice) {
  localStorage.setItem(COOKIE_STORAGE_KEY, choice);
  if (cookieBanner) {
    cookieBanner.classList.remove("visible");
  }
}

function resetCookies() {
  localStorage.removeItem(COOKIE_STORAGE_KEY);
  if (cookieBanner) {
    cookieBanner.classList.add("visible");
  }
}

applyLanguage(currentLang);
initCookieBanner();
document.getElementById("currentYear").textContent = new Date().getFullYear();