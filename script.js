const WHATSAPP_NUMBER = "34610503181";

const translations = {
  pt: {
    brand_sub: "por Gutenberg",
    nav_qa: "QA & Automação",
    nav_web: "Criação de Sites",
    nav_about: "Diferencial Técnico",
    nav_cta: "Falar Agora",
    hero_badge: "Consultoria Independente • Remoto & Sob Demanda",
    hero_title: "Engenharia de Qualidade (QA) e Desenvolvimento Web de Alta Performance.",
    hero_desc: "Ajudamos empresas de tecnologia a escalar sem bugs através de testes automatizados sob demanda, e criamos sites profissionais rápidos e validados para pequenos negócios.",
    path1_tag: "Para Empresas de Tecnologia & Startups",
    path1_title: "QA Pontual & Automação de Testes",
    path1_desc: "Reduza falhas em produção com suítes E2E (Selenium/ Playwright), testes regressivos e QA sob demanda sem custos de contratação fixa.",
    path1_cta: "Ver modelos de contratação →",
    path2_tag: "Para Pequenos Negócios & Profissionais",
    path2_title: "Criação de Sites & Landing Pages",
    path2_desc: "Sites modernos, ultrarrápidos, responsivos e testados com rigor de engenharia para atrair clientes e passar credibilidade.",
    path2_cta: "Ver pacotes de sites →",
    qa_kicker: "// ENGENHARIA DE QUALIDADE B2B",
    qa_title: "QA & Automação Sob Demanda para Times Ágeis",
    qa_subtitle: "Ideal para startups, software houses e empresas que precisam acelerar entregas sem comprometer a estabilidade do produto.",
    qa_c1_badge: "Porta de Entrada",
    qa_c1_title: "Pacote Sprint / QA Pontual",
    qa_c1_desc: "Banco de horas fechado (20h ou 40h) para validar uma entrega crítica, homologar releases ou executar testes exploratórios antes do lançamento.",
    qa_c1_f1: "Relatório detalhado de bugs com evidências",
    qa_c1_f2: "Testes funcionais, usabilidade e responsividade",
    qa_c1_f3: "Sem compromisso mensal de longo prazo",
    qa_c1_btn: "Agendar Call de 15 min",
    qa_c2_badge: "Mais Procurado",
    qa_c2_title: "Projeto de Automação E2E",
    qa_c2_desc: "Estruturação completa da arquitetura de testes automatizados cobrindo os fluxos críticos do seu negócio (login, checkout, cadastros e APIs).",
    qa_c2_f1: "Escopo fechado por fluxos mapeados",
    qa_c2_f2: "Integração na esteira CI/CD (GitHub/GitLab)",
    qa_c2_f3: "Documentação e treinamento para o time",
    qa_c2_btn: "Solicitar Proposta Técnica",
    qa_c3_badge: "Recorrência Mensal",
    qa_c3_title: "QA Dedicado (Retainer)",
    qa_c3_desc: "Acompanhamento contínuo nas suas sprints semanais para manutenção dos scripts automatizados, testes de novas features e prevenção de regressões.",
    qa_c3_f1: "Horas mensais reservadas para sua equipe",
    qa_c3_f2: "Participação em dailies e refinamentos",
    qa_c3_f3: "Manutenção contínua da suíte de testes",
    qa_c3_btn: "Consultar Disponibilidade",
    qa_v1_title: "Deploys sem medo de regressão",
    qa_v1_desc: "Suítes automatizadas validam os fluxos principais antes que qualquer alteração chegue ao cliente final.",
    qa_v2_title: "Mais tempo para seus devs codarem",
    qa_v2_desc: "Elimine testes manuais repetitivos a cada sprint com automação de interface (E2E) e validação de APIs.",
    qa_v3_title: "Visibilidade clara de falhas",
    qa_v3_desc: "Relatórios objetivos com logs, capturas de tela e passos exatos para reproduzir e corrigir bugs rapidamente.",
    qa_stack_title: "Stack & Ferramentas de Engenharia",
    st_g1: "Automação E2E & Web",
    st_g2: "APIs & Backend",
    st_g3: "CI/CD & Relatórios",
    st_g4: "Processo & Gestão",
    pr_1_t: "Diagnóstico (24h–48h)",
    pr_1_d: "Mapeamento dos fluxos críticos e arquitetura atual.",
    pr_2_t: "Execução & Scripts",
    pr_2_d: "Criação de testes limpos ou ciclos exploratórios.",
    pr_3_t: "Entrega no Repositório",
    pr_3_d: "Código integrado ao seu CI/CD com documentação.",
    footer_copy: "Oliver Tech & QA — Gutenberg. Todos os direitos reservados.",
    web_kicker: "// DESENVOLVIMENTO WEB PARA NEGÓCIOS",
    web_title: "Sites Profissionais Construídos com Rigor de Engenharia",
    web_subtitle: "Diferente de sites genéricos que travam ou quebram no celular, cada página é desenvolvida limpa, rápida e testada em múltiplos dispositivos.",
    web_c1_badge: "Rápido & Direto",
    web_c1_title: "Landing Page de Conversão",
    web_c1_desc: "Página única focada em transformar visitantes em contatos diretos no seu WhatsApp. Ideal para autônomos, clínicas, advogados e serviços locais.",
    web_c1_f1: "Botão direto para WhatsApp e formulários",
    web_c1_f2: "100% adaptada para celulares e tablets",
    web_c1_f3: "Carregamento ultrarrápido",
    web_c1_btn: "Orçar no WhatsApp",
    web_c2_badge: "Completo",
    web_c2_title: "Site Institucional Profissional",
    web_c2_desc: "Estrutura completa com múltiplas seções, portfólio de serviços, prova social, mapa de localização e suporte multilíngue opcional.",
    web_c2_f1: "Design sob medida com a identidade da marca",
    web_c2_f2: "SEO técnico básico para aparecer no Google",
    web_c2_f3: "Certificado SSL (HTTPS) e alta segurança",
    web_c2_btn: "Orçar no WhatsApp",
    web_c3_badge: "Otimização",
    web_c3_title: "Redesign & Auditoria QA Web",
    web_c3_desc: "Já tem um site lento, desatualizado ou com falhas no celular? Modernizamos o visual e corrigimos erros técnicos que afastam clientes.",
    web_c3_f1: "Correção de links quebrados e layout mobile",
    web_c3_f2: "Otimização de velocidade e imagens",
    web_c3_f3: "Validação completa cross-browser",
    web_c3_btn: "Avaliar Meu Site Atual",
    about_kicker: "// POR QUE CONTRATAR",
    about_title: "O Olhar de um Engenheiro de Testes em Cada Entrega",
    about_desc: "Sou <strong>Gutenberg</strong>, fundador da <strong>Oliver Tech & QA</strong>. Minha atuação une a mentalidade analítica da Engenharia de Qualidade de Software com o desenvolvimento web prático. Seja automatizando fluxos complexos para empresas de tecnologia ou colocando o site de um pequeno negócio no ar, o compromisso é o mesmo: código limpo, comunicação direta e zero surpresas em produção.",
    stat_1: "Foco em Qualidade & Performance",
    stat_2: "Atendimento Bilíngue",
    stat_3: "Flexibilidade Sob Demanda",
    footer_copy: "© 2026 Oliver Tech & QA — Gutenberg. Todos os direitos reservados.",
    modal_kicker: "// CONTATO DIRETO",
    modal_title: "Agendar Conversa Rápida",
    modal_desc: "Preencha os dados abaixo para iniciarmos a conversa diretamente pelo WhatsApp com o contexto do seu projeto.",
    form_name: "Seu Nome / Empresa",
    form_service: "Interesse",
    form_msg: "Breve resumo da necessidade",
    form_submit: "Continuar no WhatsApp →",
    default_service: "Consultoria Geral (QA / Web)"
  },
  es: {
    brand_sub: "por Gutenberg",
    nav_qa: "QA & Automatización",
    nav_web: "Creación de Webs",
    nav_about: "Diferencial Técnico",
    nav_cta: "Hablar Ahora",
    hero_badge: "Consultoría Independiente • Remoto & Bajo Demanda",
    hero_title: "Ingeniería de Calidad (QA) y Desarrollo Web de Alto Rendimiento.",
    hero_desc: "Ayudamos a empresas tecnológicas a escalar sin bugs mediante pruebas automatizadas bajo demanda, y creamos webs profesionales rápidas y validadas para pequeños negocios.",
    path1_tag: "Para Empresas Tech & Startups",
    path1_title: "QA Puntual & Automatización de Pruebas",
    path1_desc: "Reduce fallos en producción con suites E2E (Selenium / Playwright), pruebas de regresión y QA bajo demanda sin costes de contratación fija.",
    path1_cta: "Ver modelos de contratación →",
    path2_tag: "Para Pequeños Negocios & Profesionales",
    path2_title: "Creación de Webs & Landing Pages",
    path2_desc: "Webs modernas, ultrarrápidas, adaptables al móvil y probadas con rigor de ingeniería para captar clientes y generar confianza.",
    path2_cta: "Ver paquetes de webs →",
    qa_kicker: "// INGENIERÍA DE CALIDAD B2B",
    qa_title: "QA & Automatización Bajo Demanda para Equipos Ágiles",
    qa_subtitle: "Ideal para startups, software houses y empresas que necesitan acelerar entregas sin comprometer la estabilidad del producto.",
    qa_c1_badge: "Puerta de Entrada",
    qa_c1_title: "Pack Sprint / QA Puntual",
    qa_c1_desc: "Bolsa de horas cerrada (20h o 40h) para validar una entrega crítica, homologar releases o ejecutar pruebas exploratorias antes del lanzamiento.",
    qa_c1_f1: "Informe detallado de bugs con evidencias",
    qa_c1_f2: "Pruebas funcionales, usabilidad y responsive",
    qa_c1_f3: "Sin compromiso mensual a largo plazo",
    qa_c1_btn: "Agendar Call de 15 min",
    qa_c2_badge: "Más Solicitado",
    qa_c2_title: "Proyecto de Automatización E2E",
    qa_c2_desc: "Diseño completo de la arquitectura de pruebas automatizadas cubriendo los flujos críticos de tu negocio (login, checkout, registros y APIs).",
    qa_c2_f1: "Alcance cerrado por flujos mapeados",
    qa_c2_f2: "Integración en CI/CD (GitHub/GitLab)",
    qa_c2_f3: "Documentación y formación para el equipo",
    qa_c2_btn: "Solicitar Propuesta Técnica",
    qa_c3_badge: "Recurrencia Mensual",
    qa_c3_title: "QA Dedicado (Retainer)",
    qa_c3_desc: "Seguimiento continuo en tus sprints semanales para mantenimiento de scripts automatizados, pruebas de nuevas funciones y prevención de regresiones.",
    qa_c3_f1: "Horas mensuales reservadas para tu equipo",
    qa_c3_f2: "Participación en dailies y refinamientos",
    qa_c3_f3: "Mantenimiento continuo de la suite de pruebas",
    qa_c3_btn: "Consultar Disponibilidad",
    qa_v1_title: "Deploys sin miedo a regresiones",
    qa_v1_desc: "Suites automatizadas validan los flujos principales antes de que cualquier cambio llegue al cliente final.",
    qa_v2_title: "Más tiempo para que tus devs programen",
    qa_v2_desc: "Elimina pruebas manuales repetitivas en cada sprint con automatización E2E y validación de APIs.",
    qa_v3_title: "Visibilidad clara de fallos",
    qa_v3_desc: "Informes objetivos con logs, capturas y pasos exactos para reproducir y corregir bugs rápidamente.",
    qa_stack_title: "Stack & Herramientas de Ingeniería",
    st_g1: "Automatización E2E & Web",
    st_g2: "APIs & Backend",
    st_g3: "CI/CD & Reportes",
    st_g4: "Proceso & Gestión",
    pr_1_t: "Diagnóstico (24h–48h)",
    pr_1_d: "Mapeo de flujos críticos y arquitectura actual.",
    pr_2_t: "Ejecución & Scripts",
    pr_2_d: "Creación de pruebas limpias o ciclos exploratorios.",
    pr_3_t: "Entrega en Repositorio",
    pr_3_d: "Código integrado en tu CI/CD con documentación.",
    web_kicker: "// DESARROLLO WEB PARA NEGOCIOS",
    web_title: "Webs Profesionales Construidas con Rigor de Ingeniería",
    web_subtitle: "A diferencia de webs genéricas que van lentas o fallan en el móvil, cada página se desarrolla limpia, rápida y probada en distintos dispositivos.",
    web_c1_badge: "Rápido & Directo",
    web_c1_title: "Landing Page de Conversión",
    web_c1_desc: "Página única enfocada en convertir visitas en contactos directos por WhatsApp. Ideal para autónomos, clínicas, despachos y servicios locales.",
    web_c1_f1: "Botón directo a WhatsApp y formularios",
    web_c1_f2: "100% adaptada a móviles y tablets",
    web_c1_f3: "Carga ultrarrápida",
    web_c1_btn: "Pedir Presupuesto WhatsApp",
    web_c2_badge: "Completo",
    web_c2_title: "Web Corporativa Profesional",
    web_c2_desc: "Estructura completa con varias secciones, catálogo de servicios, prueba social, mapa de ubicación y soporte multiidioma opcional.",
    web_c2_f1: "Diseño a medida con la identidad de marca",
    web_c2_f2: "SEO técnico básico para aparecer en Google",
    web_c2_f3: "Certificado SSL (HTTPS) y alta seguridad",
    web_c2_btn: "Pedir Presupuesto WhatsApp",
    web_c3_badge: "Optimización",
    web_c3_title: "Rediseño & Auditoría QA Web",
    web_c3_desc: "¿Ya tienes una web lenta, anticuada o con fallos en el móvil? Modernizamos el diseño y corregimos errores técnicos que frenan clientes.",
    web_c3_f1: "Corrección de enlaces rotos y diseño móvil",
    web_c3_f2: "Optimización de velocidad e imágenes",
    web_c3_f3: "Validación completa cross-browser",
    web_c3_btn: "Revisar Mi Web Actual",
    about_kicker: "// POR QUÉ CONTRATAR",
    about_title: "La Visión de un Ingeniero de Pruebas en Cada Entrega",
    about_desc: "Soy <strong>Gutenberg</strong>, fundador de <strong>Oliver Tech & QA</strong>. Combino la mentalidad analítica de la Ingeniería de Calidad de Software con el desarrollo web práctico. Ya sea automatizando flujos críticos para empresas tecnológicas o lanzando la web de un pequeño negocio, el compromiso es el mismo: código limpio, comunicación directa y cero sorpresas en producción.",
    stat_1: "Enfoque en Calidad & Rendimiento",
    stat_2: "Atención Bilingüe",
    stat_3: "Flexibilidad Bajo Demanda",
    footer_copy: "© 2026 Oliver Tech & QA — Gutenberg. Todos los derechos reservados.",
    modal_kicker: "// CONTACTO DIRECTO",
    modal_title: "Agendar Conversación Rápida",
    modal_desc: "Completa los datos para iniciar la conversación directamente por WhatsApp con el contexto de tu proyecto.",
    form_name: "Tu Nombre / Empresa",
    form_service: "Interés",
    form_msg: "Breve resumen de la necesidad",
    form_submit: "Continuar en WhatsApp →",
    default_service: "Consultoría General (QA / Web)"
  }
};

let currentLang = "es";

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "es";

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

function openWhatsApp(serviceName) {
  const text =
    currentLang === "pt"
      ? `Olá Gutenberg! Vi o site da Oliver Tech & QA e gostaria de falar sobre: ${serviceName}.`
      : `¡Hola Gutenberg! Vi la web de Oliver Tech & QA y me gustaría consultar sobre: ${serviceName}.`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener");
}

const modal = document.getElementById("contactModal");
const serviceInput = document.getElementById("leadService");

function openModal(serviceLabel) {
  const dict = translations[currentLang];
  serviceInput.value = serviceLabel === "general" ? dict.default_service : serviceLabel;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) {
    closeModal();
  }
});

function submitLead(event) {
  event.preventDefault();
  const name = document.getElementById("leadName").value.trim();
  const service = serviceInput.value.trim();
  const msg = document.getElementById("leadMsg").value.trim();

  const text =
    currentLang === "pt"
      ? `Olá Gutenberg! Sou *${name}*.\n*Interesse:* ${service}\n*Resumo:* ${msg || "Gostaria de alinhar detalhes."}`
      : `¡Hola Gutenberg! Soy *${name}*.\n*Interés:* ${service}\n*Resumen:* ${msg || "Me gustaría comentar los detalles."}`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener");
  closeModal();
  event.target.reset();
}
document.getElementById("currentYear").textContent = new Date().getFullYear();
applyLanguage(currentLang);
document.getElementById("currentYear").textContent = new Date().getFullYear();