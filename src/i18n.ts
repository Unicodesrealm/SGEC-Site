import type { Language, LocalizedText, ProjectStatus } from './types';

export function t(text: LocalizedText, lang: Language): string {
  return text[lang];
}

export function formatMzn(value: number | null, lang: Language, fallback?: LocalizedText): string {
  if (value === null) {
    if (fallback) return fallback[lang];
    return lang === 'en' ? 'Upon request' : 'Sob consulta';
  }
  const hasDecimals = Math.abs(value % 1) > 0.001;
  const formatted = new Intl.NumberFormat(lang === 'en' ? 'en-US' : 'pt-PT', {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: hasDecimals ? 2 : 0,
  }).format(value);
  return `${formatted} MT`;
}

export function formatMznCompact(value: number, lang: Language): string {
  return formatMzn(value, lang);
}

export function statusLabel(status: ProjectStatus, lang: Language): string {
  const map: Record<ProjectStatus, LocalizedText> = {
    completed: { en: 'Completed', pt: 'Concluído' },
    'in-progress': { en: 'In Progress', pt: 'Em Curso' },
  };
  return map[status][lang];
}

export const UI = {
  nav: {
    projects: { en: 'Projects', pt: 'Projectos' },
    capabilities: { en: 'Capabilities', pt: 'Áreas' },
    community: { en: 'Community', pt: 'Comunidade' },
    gallery: { en: 'Field Gallery', pt: 'Galeria' },
    environmental: { en: 'Environment', pt: 'Ambiente' },
    cta: { en: 'Request Proposal', pt: 'Pedir Proposta' },
    menuOpen: { en: 'Open menu', pt: 'Abrir menu' },
    menuClose: { en: 'Close menu', pt: 'Fechar menu' },
    langTipTitle: { en: 'Switch language', pt: 'Alterar idioma' },
    langTipBody: {
      en: 'Select EN or PT anytime to read the entire portfolio in English or Portuguese.',
      pt: 'Seleccione PT ou EN a qualquer momento para consultar todo o portfólio em Português ou Inglês.',
    },
    langTipClose: { en: 'Dismiss tip', pt: 'Fechar aviso' },
  },
  hero: {
    kicker: {
      en: 'Mozambique · Est. 2006 · 7th Class License',
      pt: 'Moçambique · Desde 2006 · Alvará de 7ª Classe',
    },
    headline: {
      en: 'Civil engineering and public infrastructure built for Mozambique',
      pt: 'Engenharia civil e infraestruturas públicas para Moçambique',
    },
    lead: {
      en: 'SGEC, Lda (Sociedade de Gestão de Empreendimentos e Consultoria, Lda) delivers hydraulic systems, sanitation, healthcare, electrical, and civil construction works for public institutions, private partners, and international NGOs.',
      pt: 'A SGEC, Lda (Sociedade de Gestão de Empreendimentos e Consultoria, Lda) executa obras hidráulicas, saneamento, infraestruturas de saúde, eletricidade e construção civil para o sector público, privado e ONGs.',
    },
    primaryCta: { en: 'Explore Projects', pt: 'Explorar Projectos' },
    prevSlide: { en: 'Previous featured work', pt: 'Obra anterior' },
    nextSlide: { en: 'Next featured work', pt: 'Próxima obra' },
    viewProject: { en: 'Inspect record', pt: 'Ver ficha' },
    kpiYears: { en: '20 Years', pt: '20 Anos' },
    kpiYearsSub: { en: 'Continuous delivery since 2006', pt: 'Experiência contínua desde 2006' },
    kpiValueSub: { en: 'Documented contracts (2010–2026)', pt: 'Contratos documentados (2010–2026)' },
    kpiTeam: { en: '30 Specialists', pt: '30 Técnicos' },
    kpiTeamSub: { en: 'Engineers, architects & staff', pt: 'Engenheiros, arquitectos e técnicos' },
    kpiLicense: { en: 'Class 7', pt: '7ª Classe' },
    kpiLicenseSub: { en: 'Alvará 154/OP1/030Z/2024 · Cat. I, III, V, VI', pt: 'Alvará 154/OP1/030Z/2024 · Cat. I, III, V, VI' },
  },
  portfolio: {
    heading: { en: 'Project Portfolio', pt: 'Portfólio de Obras' },
    subtitle: {
      en: 'Official contract register categorized by industry sector and construction technology stack — spanning water supply, WASH, healthcare, education, irrigation, electrical, and civil building works.',
      pt: 'Registo oficial de obras categorizado por sector e tecnologia construtiva — abrangendo abastecimento de água, WASH, saúde, educação, rega, eletricidade e construção civil.',
    },
    viewGrid: { en: 'Grid', pt: 'Grelha' },
    viewMatrix: { en: 'Matrix', pt: 'Matriz' },
    viewTable: { en: 'Register', pt: 'Registo' },
    exportPdf: { en: 'Summary Sheet (PDF)', pt: 'Resumo (PDF)' },
    exportingPdf: { en: 'Generating PDF...', pt: 'A gerar PDF...' },
    downloadPortfolio: { en: 'Full Portfolio (PDF)', pt: 'Portfólio Completo (PDF)' },
    industryLabel: { en: 'Industry sector', pt: 'Sector de indústria' },
    allIndustries: { en: 'All Industries', pt: 'Todos os Sectores' },
    techLabel: { en: 'Construction technology stack', pt: 'Tecnologia construtiva' },
    showAllTech: { en: 'Show all technologies', pt: 'Mostrar todas' },
    showLessTech: { en: 'Show fewer', pt: 'Mostrar menos' },
    searchPlaceholder: {
      en: 'Search project, client, district, or technology...',
      pt: 'Pesquisar obra, cliente, distrito ou tecnologia...',
    },
    statusAll: { en: 'All statuses', pt: 'Todos os estados' },
    sortLabel: { en: 'Sort by', pt: 'Ordenar por' },
    sortFeatured: { en: 'Featured', pt: 'Destaque' },
    sortValue: { en: 'Value: High to Low', pt: 'Valor: Maior primeiro' },
    sortNewest: { en: 'Newest', pt: 'Mais recente' },
    sortIndustry: { en: 'Industry', pt: 'Indústria' },
    provinceFilter: { en: 'Province', pt: 'Província' },
    allProvinces: { en: 'All provinces', pt: 'Todas as províncias' },
    clearFilters: { en: 'Reset filters', pt: 'Limpar filtros' },
    filterGuideTitle: { en: 'Quick tip:', pt: 'Sugestão:' },
    filterGuideIdle: {
      en: 'Combine a sector, province dropdown, or technology to narrow the project register.',
      pt: 'Combine um sector, o selector de província ou uma tecnologia para focar o registo de obras.',
    },
    filterGuideOne: {
      en: 'active filter — optionally add another facet (province, technology, or status) to narrow further.',
      pt: 'filtro activo — opcionalmente adicione outro critério (província, tecnologia ou estado) para afinar os resultados.',
    },
    filterGuideReady: {
      en: 'filters active — showing matching contracts.',
      pt: 'filtros activos — a mostrar contratos correspondentes.',
    },
    gridHint: {
      en: 'Select any project card to open its full technical dossier, deliverables, and site photos.',
      pt: 'Seleccione qualquer cartão de obra para abrir o dossiê técnico completo, entregáveis e fotografias.',
    },
    tableHint: {
      en: 'Click column headers (Industry, Contract Value, Status) to sort, or select any row to inspect the full record.',
      pt: 'Clique nos cabeçalhos (Sector, Valor do Contrato, Estado) para ordenar, ou seleccione uma linha para ver o registo.',
    },
    showing: { en: 'Showing', pt: 'A mostrar' },
    of: { en: 'of', pt: 'de' },
    records: { en: 'records', pt: 'registos' },
    combinedValue: { en: 'Documented total', pt: 'Total documentado' },
    emptyTitle: { en: 'No matching projects found', pt: 'Nenhuma obra encontrada' },
    emptyBody: {
      en: 'Try clearing one of the industry, province, or technology stack filters to see more documented contracts.',
      pt: 'Tente remover um dos filtros de sector, província ou tecnologia construtiva para ver mais obras documentadas.',
    },
    openDetails: { en: 'View dossier', pt: 'Ver dossiê' },
    photos: { en: 'photos', pt: 'fotos' },
    photo: { en: 'photo', pt: 'foto' },
    matrixIntro: {
      en: 'Cross-reference of SGEC projects across industry sectors and applied construction technologies. Select any count to open those matching projects.',
      pt: 'Cruzamento das obras da SGEC entre sectores de indústria e tecnologias construtivas aplicadas. Seleccione qualquer valor para filtrar essas obras.',
    },
    tableColProject: { en: 'Project', pt: 'Descrição do Projecto' },
    tableColClient: { en: 'Client / Funder', pt: 'Cliente / Financiador' },
    tableColIndustry: { en: 'Industry', pt: 'Sector' },
    tableColLocation: { en: 'Location', pt: 'Local' },
    tableColStack: { en: 'Key Technologies', pt: 'Tecnologias Principais' },
    tableColValue: { en: 'Contract Value', pt: 'Valor do Contrato' },
    tableColStatus: { en: 'Status & Period', pt: 'Estado e Período' },
    more: { en: 'more', pt: 'mais' },
  },
  modal: {
    close: { en: 'Close', pt: 'Fechar' },
    specsHeading: { en: 'Contract & Technical Record', pt: 'Ficha Técnica e Contratual' },
    client: { en: 'Client / Owner', pt: 'Dono da Obra / Cliente' },
    funder: { en: 'Funder', pt: 'Financiador' },
    supervision: { en: 'Supervision', pt: 'Supervisão' },
    leadEngineer: { en: 'Lead Technician', pt: 'Técnico Responsável' },
    workType: { en: 'Work Classification', pt: 'Tipo de Obra' },
    location: { en: 'Location', pt: 'Localização' },
    province: { en: 'Province', pt: 'Província' },
    value: { en: 'Contract Value', pt: 'Valor da Obra' },
    period: { en: 'Execution Period', pt: 'Período de Execução' },
    duration: { en: 'Duration', pt: 'Prazo' },
    status: { en: 'Status', pt: 'Estado' },
    license: { en: 'License (Alvará)', pt: 'Alvará Nº' },
    source: { en: 'Source Record', pt: 'Fonte Documental' },
    scopeHeading: { en: 'Scope & Overview', pt: 'Âmbito e Descrição' },
    deliverablesHeading: { en: 'Documented Deliverables', pt: 'Entregáveis Documentados' },
    techHeading: { en: 'Construction Technology Stack', pt: 'Tecnologia Construtiva Aplicada' },
    techHint: { en: 'Select a technology to filter the portfolio', pt: 'Seleccione uma tecnologia para filtrar o portfólio' },
    officialTitle: { en: 'Official Portuguese title', pt: 'Designação oficial em português' },
    expandPhoto: { en: 'Open fullscreen', pt: 'Abrir ecrã inteiro' },
    noPhotosNote: {
      en: 'Representative technical schematic. Site photography is available upon request.',
      pt: 'Esquema técnico representativo. Fotografias de obra disponíveis sob consulta.',
    },
  },
  trust: {
    heading: {
      en: 'Institutional Pre-Qualification & Documented Partners',
      pt: 'Pré-Qualificação Institucional e Parceiros Documentados',
    },
    filterHint: {
      en: 'Select a partner to filter matching contracts',
      pt: 'Seleccione um parceiro para filtrar obras correspondentes',
    },
  },
  map: {
    heading: { en: 'Mozambique Project Footprint', pt: 'Presença de Obras em Moçambique' },
    subtitle: {
      en: 'An interactive regional guide to SGEC’s delivered and active contracts across six provinces. Exploring the map never changes your catalog filters below.',
      pt: 'Guia regional interactivo das obras concluídas e em curso da SGEC em seis províncias. Explorar o mapa não altera os filtros do catálogo abaixo.',
    },
    selectedProvince: { en: 'Regional guide', pt: 'Guia regional' },
    projectsCount: { en: 'records', pt: 'registos' },
    documentedValue: { en: 'Documented value', pt: 'Valor documentado' },
    guideListLabel: {
      en: 'Official contracts in this province',
      pt: 'Contratos oficiais nesta província',
    },
    independentNote: {
      en: 'Standalone guide — portfolio filters below stay untouched.',
      pt: 'Guia independente — os filtros do portfólio abaixo permanecem inalterados.',
    },
    jumpToCatalog: {
      en: 'Browse full filterable catalog ↓',
      pt: 'Explorar catálogo filtrável ↓',
    },
    tapHint: {
      en: 'Select any marker or province to browse its project dossiers.',
      pt: 'Seleccione um marcador ou província para consultar as fichas.',
    },
  },
  office: {
    heading: { en: 'Official Office & Contact', pt: 'Sede Oficial e Contactos' },
    openMaps: { en: 'Open in Google Maps', pt: 'Abrir no Google Maps' },
    directions: { en: 'Get Directions', pt: 'Obter Direcções' },
    recenterMap: { en: 'Center on HQ', pt: 'Centrar na Sede' },
    hoursLabel: { en: 'Working hours', pt: 'Horário de expediente' },
    addressLabel: { en: 'Office address', pt: 'Endereço' },
    emailBrief: { en: 'Email brief to SGEC', pt: 'Enviar por email à SGEC' },
  },
  capabilities: {
    heading: { en: 'Core Capabilities', pt: 'Áreas de Actuação' },
    subtitle: {
      en: 'An integrated, multidisciplinary practice covering design, execution, project management, and independent supervision across seven specialized areas.',
      pt: 'Uma abordagem integrada e multidisciplinar que abrange elaboração, execução, gestão e fiscalização de projectos em sete áreas especializadas.',
    },
    licenseNote: {
      en: 'Licensed under 7th Class Contractor Alvará 154/OP1/030Z/2024 covering Categories I, III, V, and VI, with engineering qualifications spanning civil construction, roads and bridges, electrical and mechanical engineering, hydraulic and hydrological works, environment, and water and sanitation.',
      pt: 'Detentora do Alvará de 7ª Classe nº 154/OP1/030Z/2024 (categorias I, III, V e VI), com qualificações em construção civil, estradas e pontes, engenharia eléctrica e mecânica, obras hidráulicas e hidrológicas, meio ambiente, água e saneamento.',
    },
    viewMatching: { en: 'Filter portfolio', pt: 'Filtrar portfólio' },
  },
  gallery: {
    heading: { en: 'Field Documentation Gallery', pt: 'Galeria de Obras Executadas' },
    subtitle: {
      en: 'Authentic construction and handover photographs from SGEC field sites, including inclusive sanitation blocks, medical waste incineration compounds, health units, drainage trenches, and official site boards.',
      pt: 'Fotografias reais de execução e entrega das obras da SGEC, incluindo blocos sanitários inclusivos, parques de incineração hospitalar, unidades sanitárias, valas de drenagem e placas de obra oficiais.',
    },
    all: { en: 'All Photos', pt: 'Todas' },
    sanitation: { en: 'Sanitation & WASH', pt: 'Saneamento e WASH' },
    medicalWaste: { en: 'Medical Waste', pt: 'Resíduos Hospitalares' },
    healthFacility: { en: 'Health Units (SAAJ)', pt: 'Unidades SAAJ' },
    civilDrainage: { en: 'Civil & Drainage', pt: 'Civil e Drenagem' },
    siteBoards: { en: 'Site Boards', pt: 'Placas de Obra' },
    openProject: { en: 'Open project dossier', pt: 'Abrir dossiê da obra' },
    backToHome: { en: 'Back to Portfolio', pt: 'Voltar ao Portfólio' },
    interactionHint: {
      en: 'Click any photograph to open fullscreen view, or use the ↗ button on a card to inspect its project dossier.',
      pt: 'Clique em qualquer fotografia para ampliar em ecrã inteiro, ou use o botão ↗ no cartão para abrir o dossiê da obra.',
    },
    prev: { en: 'Previous image', pt: 'Imagem anterior' },
    next: { en: 'Next image', pt: 'Próxima imagem' },
  },
  environmental: {
    eyebrow: { en: 'Area 06 · Environmental Practice', pt: 'Área 06 · Actuação Ambiental' },
    heading: { en: 'Environmental Research & Studies', pt: 'Pesquisas e Estudos Ambientais' },
    subtitle: {
      en: 'Integrating environmental compliance, pollution-control engineering, bio-waste containment, hydrological assessments, and community education (PEC) into every project delivered across Mozambique.',
      pt: 'Integração do enquadramento ambiental, controlo de poluição, contenção segura de resíduos hospitalares, estudos hidrológicos e educação comunitária (PEC) em cada projecto executado em Moçambique.',
    },
    complianceNote: {
      en: 'Grounded in pre-established environmental pollution-control parameters, Mozambican environmental legislation, World Bank / FNDS safeguards, and occupational risk prevention across all 7th Class works.',
      pt: 'Assente em parâmetros pré-estabelecidos de controlo de poluição ambiental, legislação ambiental moçambicana, salvaguardas do Banco Mundial / FNDS e prevenção de riscos profissionais em todas as obras de 7ª Classe.',
    },
    methodologyLabel: { en: 'Field Methodology & Controls', pt: 'Metodologia e Controlos em Obra' },
    techLabel: { en: 'Applied Environmental Technologies', pt: 'Tecnologias Ambientais Aplicadas' },
    inspectProject: { en: 'Inspect documented case', pt: 'Ver obra documentada' },
    filterPortfolio: { en: 'Filter water & WASH works', pt: 'Filtrar obras de água e saneamento' },
    interactionHint: {
      en: 'Select any photo or case link to inspect the dossier, or click a technology label to filter the portfolio.',
      pt: 'Seleccione qualquer foto ou ligação para abrir o dossiê, ou clique numa tecnologia para filtrar o portfólio.',
    },
  },
  community: {
    heading: { en: 'Community Development & PEC', pt: 'Desenvolvimento Comunitário e PEC' },
    subtitle: {
      en: 'Every project begins with people. SGEC’s community development specialists unite physical infrastructure with local culture, inclusive access, and participatory education (PEC) across Mozambique.',
      pt: 'Cada obra começa nas pessoas. Os especialistas em desenvolvimento comunitário da SGEC aliam infraestruturas inclusivas à cultura local e à Participação e Educação Comunitária (PEC) em Moçambique.',
    },
    pecNote: {
      en: 'Delivered in partnership with district administrations, school boards, WaterAid, CCS / Sweden, and FNDS — embedding accessibility, youth health awareness, and community stewardship into every handover.',
      pt: 'Executado em parceria com administrações distritais, direcções escolares, WaterAid, CCS / Suécia e FNDS — integrando acessibilidade, saúde juvenil e gestão comunitária em cada entrega.',
    },
    inspectProject: { en: 'Inspect documented case', pt: 'Ver obra documentada' },
    filterPortfolio: { en: 'Filter school & community works', pt: 'Filtrar obras escolares e comunitárias' },
    interactionHint: {
      en: 'Select any photo or case link to inspect the dossier, or click a technology label to filter the portfolio.',
      pt: 'Seleccione qualquer foto ou ligação para abrir o dossiê, ou clique numa tecnologia para filtrar o portfólio.',
    },
  },
  contact: {
    heading: { en: 'Request a Proposal', pt: 'Solicitar Proposta' },
    subtitle: {
      en: 'Share your tender scope, civil works requirements, or supervision inquiry. SGEC operates across every province of Mozambique.',
      pt: 'Partilhe o âmbito do concurso, requisitos de obra civil ou pedido de fiscalização. A SGEC opera em todo o território de Moçambique.',
    },
    name: { en: 'Full name', pt: 'Nome completo' },
    organization: { en: 'Organization / institution', pt: 'Organização / instituição' },
    email: { en: 'Email address', pt: 'Endereço de email' },
    phone: { en: 'Phone number', pt: 'Telefone' },
    industry: { en: 'Primary sector', pt: 'Sector principal' },
    province: { en: 'Target province', pt: 'Província' },
    message: { en: 'Project scope & timeline', pt: 'Âmbito do projecto e prazo' },
    formHint: {
      en: 'Fields marked * are required. Submitting generates a tender reference code and a ready-to-send email draft addressed to sgeclda2006@sgec.co.mz.',
      pt: 'Os campos com * são obrigatórios. Ao enviar, é gerada uma referência de concurso e um rascunho de email pronto para sgeclda2006@sgec.co.mz.',
    },
    submit: { en: 'Prepare Proposal Brief', pt: 'Preparar Pedido de Proposta' },
    successTitle: { en: 'Proposal brief ready', pt: 'Pedido de proposta pronto' },
    successBody: {
      en: 'Your tender inquiry brief is prepared under reference',
      pt: 'O seu resumo de pedido está pronto com a referência',
    },
    successNote: {
      en: 'Select "Email brief to SGEC" below to send it directly to sgeclda2006@sgec.co.mz, or copy the reference to attach supporting tender documents.',
      pt: 'Clique em "Enviar por email à SGEC" abaixo para remeter directamente para sgeclda2006@sgec.co.mz, ou copie a referência para juntar os documentos do concurso.',
    },
    newInquiry: { en: 'Prepare another brief', pt: 'Preparar outro pedido' },
    recentHeading: { en: 'Recent inquiry references', pt: 'Referências recentes' },
    errEmail: { en: 'Enter a valid email address.', pt: 'Introduza um endereço de email válido.' },
    errPhone: { en: 'Enter a valid phone number.', pt: 'Introduza um número de telefone válido.' },
    errFields: { en: 'Please fill in all required fields.', pt: 'Preencha todos os campos obrigatórios.' },
  },
  footer: {
    legal: {
      en: 'Sociedade de Gestão de Empreendimentos e Consultoria, Lda',
      pt: 'Sociedade de Gestão de Empreendimentos e Consultoria, Lda',
    },
    meta: {
      en: 'Alvará Nº 154/OP1/030Z/2024 · 7th Class (Cat. I, III, V, VI) · Republic of Mozambique',
      pt: 'Alvará Nº 154/OP1/030Z/2024 · 7ª Classe (Cat. I, III, V, VI) · República de Moçambique',
    },
    rights: { en: '© 2026 SGEC, Lda. All rights reserved.', pt: '© 2026 SGEC, Lda. Todos os direitos reservados.' },
    portfolioPdf: { en: 'Portfolio (PDF)', pt: 'Portfólio (PDF)' },
    language: { en: 'Language', pt: 'Idioma' },
  },
} as const;
