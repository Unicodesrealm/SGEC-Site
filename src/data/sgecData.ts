import type {
  CommunityPillar,
  EnvironmentalStudy,
  GalleryItem,
  IndustryId,
  LocalizedText,
  Project,
  ServiceArea,
  TechStackId,
} from '../types';

export const ASSET_LOGO = '/assets/sgec/Logo_22f3470b.png';
export const ASSET_LOGO_WHITE = '/assets/sgec/Logo-White_9e7d673e.png';
export const ASSET_PLACA_BONGANE = '/assets/rendered/placa-bongane.jpg';
export const ASSET_BACKDROP_TOWERS = '/assets/sgec/sean-pollock-PhYq704ffdA-unsplash_6ab64c07.jpg';

export const INDUSTRIES: { id: IndustryId; label: LocalizedText; shortLabel: LocalizedText }[] = [
  {
    id: 'water-sanitation',
    label: { en: 'Water & Sanitation', pt: 'Água e Saneamento' },
    shortLabel: { en: 'Water & WASH', pt: 'Água e WASH' },
  },
  {
    id: 'healthcare',
    label: { en: 'Healthcare Infrastructure', pt: 'Infraestruturas de Saúde' },
    shortLabel: { en: 'Healthcare', pt: 'Saúde' },
  },
  {
    id: 'education',
    label: { en: 'Education Infrastructure', pt: 'Infraestruturas Escolares' },
    shortLabel: { en: 'Education', pt: 'Educação' },
  },
  {
    id: 'energy-electrical',
    label: { en: 'Energy & Electrical', pt: 'Energia e Eletricidade' },
    shortLabel: { en: 'Electrical', pt: 'Eletricidade' },
  },
  {
    id: 'civil-drainage',
    label: { en: 'Civil & Drainage Works', pt: 'Construção Civil e Drenagem' },
    shortLabel: { en: 'Civil & Drainage', pt: 'Civil e Drenagem' },
  },
  {
    id: 'agriculture-irrigation',
    label: { en: 'Agriculture & Irrigation', pt: 'Agricultura e Rega' },
    shortLabel: { en: 'Irrigation', pt: 'Rega' },
  },
];

export const TECH_STACKS: { id: TechStackId; label: LocalizedText; group: LocalizedText }[] = [
  {
    id: 'reinforced-concrete',
    label: { en: 'Reinforced Concrete', pt: 'Betão Armado' },
    group: { en: 'Structural', pt: 'Estrutural' },
  },
  {
    id: 'load-bearing-masonry',
    label: { en: 'Masonry & Blockwork', pt: 'Alvenaria Estrutural' },
    group: { en: 'Structural', pt: 'Estrutural' },
  },
  {
    id: 'refractory-incineration',
    label: { en: 'Refractory Brick Incineration', pt: 'Incineração em Tijolo Refractário' },
    group: { en: 'Environmental', pt: 'Ambiental' },
  },
  {
    id: 'bio-waste-containment',
    label: { en: 'Bio-Waste Containment Pits', pt: 'Fossas de Resíduos Hospitalares' },
    group: { en: 'Environmental', pt: 'Ambiental' },
  },
  {
    id: 'multi-use-hydraulics',
    label: { en: 'Multi-Use Hydraulic Systems', pt: 'Sistemas Hidráulicos Multiuso' },
    group: { en: 'Hydraulic', pt: 'Hidráulica' },
  },
  {
    id: 'elevated-water-storage',
    label: { en: 'Elevated Water Storage', pt: 'Depósitos Elevados' },
    group: { en: 'Hydraulic', pt: 'Hidráulica' },
  },
  {
    id: 'precast-culverts',
    label: { en: 'Precast Concrete Culverts', pt: 'Manilhas Pré-Fabricadas' },
    group: { en: 'Hydraulic', pt: 'Hidráulica' },
  },
  {
    id: 'rainwater-harvesting',
    label: { en: 'Rainwater & Drainage', pt: 'Drenagem e Águas Pluviais' },
    group: { en: 'Hydraulic', pt: 'Hidráulica' },
  },
  {
    id: 'drip-irrigation',
    label: { en: 'Drip Irrigation', pt: 'Rega Gota-a-Gota' },
    group: { en: 'Hydraulic', pt: 'Hidráulica' },
  },
  {
    id: 'hv-lv-electrical',
    label: { en: 'HV/LV Electrical Grids', pt: 'Redes de Alta e Baixa Tensão' },
    group: { en: 'Electrical & MEP', pt: 'Eléctrica e AVAC' },
  },
  {
    id: 'hvac-split-ac',
    label: { en: 'HVAC & Split AC', pt: 'Climatização (AVAC / AC)' },
    group: { en: 'Electrical & MEP', pt: 'Eléctrica e AVAC' },
  },
  {
    id: 'interior-mep',
    label: { en: 'Interior MEP & Lighting', pt: 'Instalações Interiores e LED' },
    group: { en: 'Electrical & MEP', pt: 'Eléctrica e AVAC' },
  },
  {
    id: 'universal-accessibility',
    label: { en: 'Universal Accessibility', pt: 'Acessibilidade Inclusiva' },
    group: { en: 'Architectural', pt: 'Arquitectura' },
  },
  {
    id: 'galvanized-steelwork',
    label: { en: 'Galvanized Steelwork', pt: 'Serralharia Galvanizada' },
    group: { en: 'Metalwork', pt: 'Serralharia' },
  },
  {
    id: 'corrugated-roofing',
    label: { en: 'Steel Canopy Roofing', pt: 'Coberturas Metálicas' },
    group: { en: 'Structural', pt: 'Estrutural' },
  },
  {
    id: 'perimeter-fencing',
    label: { en: 'Security Fencing', pt: 'Vedação de Segurança' },
    group: { en: 'Site Works', pt: 'Arranjos Exteriores' },
  },
  {
    id: 'aluminum-joinery',
    label: { en: 'Joinery & Security Grilles', pt: 'Caixilharia e Grades' },
    group: { en: 'Architectural', pt: 'Arquitectura' },
  },
  {
    id: 'signage-murals',
    label: { en: 'Signage & Architectural Finishes', pt: 'Sinalética e Acabamentos' },
    group: { en: 'Architectural', pt: 'Arquitectura' },
  },
];

export const INDUSTRY_MAP: Record<IndustryId, (typeof INDUSTRIES)[number]> = Object.fromEntries(
  INDUSTRIES.map((item) => [item.id, item])
) as Record<IndustryId, (typeof INDUSTRIES)[number]>;

export const TECH_MAP: Record<TechStackId, (typeof TECH_STACKS)[number]> = Object.fromEntries(
  TECH_STACKS.map((item) => [item.id, item])
) as Record<TechStackId, (typeof TECH_STACKS)[number]>;

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'bongane-wash-lot-2',
    code: 'SGEC-2026-01',
    featured: true,
    title: {
      en: 'Bongane Health Center — WASH & Medical Waste Infrastructure (Lot 2)',
      pt: 'Centro de Saúde de Bongane — Infraestruturas de Água, Saneamento e Higiene (Lote 2)',
    },
    officialPtTitle:
      'Construção e Reabilitação de Infraestruturas de Água, Saneamento e Higiene em 2 Centros de Saúde no Distrito de Chongoene – Lote 2 (Centro de Saúde de Bongane)',
    industry: 'healthcare',
    secondaryIndustries: ['water-sanitation'],
    workType: {
      en: 'WASH, Sanitation & Bio-Waste Management',
      pt: 'Água, Saneamento, Higiene e Gestão de Resíduos',
    },
    client: {
      en: 'District Government of Chongoene',
      pt: 'Governo do Distrito de Chonguene',
    },
    funder: { en: 'WaterAid', pt: 'WaterAid' },
    supervision: { en: 'SDPI Chongoene & WaterAid', pt: 'SDPI Chonguene e WaterAid' },
    province: 'Gaza',
    location: {
      en: 'Chongoene District, Gaza Province',
      pt: 'Distrito de Chongoene, Província de Gaza',
    },
    contractValueMt: 6496676.91,
    period: { en: '19 Mar 2026 – 19 Jun 2026', pt: '19/03/2026 – 19/06/2026' },
    duration: { en: '3 Months', pt: '3 Meses' },
    year: 2026,
    status: 'completed',
    licenseRef: '154/OP1/030Z/2024',
    sourceRef: {
      en: 'Official Site Board (March 2026) & Handover Photography',
      pt: 'Placa de Obra Oficial (Março 2026) e Registo Fotográfico',
    },
    summary: {
      en: 'Turnkey construction and rehabilitation of water, sanitation, hygiene, and healthcare waste-management facilities for Bongane Health Center. Delivered on a three-month schedule under joint supervision of SDPI Chongoene and WaterAid.',
      pt: 'Construção e reabilitação integral de infraestruturas de água, saneamento, higiene e gestão de resíduos hospitalares no Centro de Saúde de Bongane. Executada num prazo de três meses sob supervisão conjunta do SDPI Chonguene e da WaterAid.',
    },
    deliverables: {
      en: [
        'Inclusive, gender-separated sanitary block with accessible pictograms, concrete access ramp, steps, and galvanized tubular handrails',
        'Exterior pedestal handwashing station, ventilated masonry louvers, and rainwater gutter/downpipe system',
        'Covered refractory-brick medical waste incinerator pavilion with reinforced concrete columns, corrugated steel canopy, stainless ash door, top-loading hatch, and exhaust chimney stack',
        'Twin vented ash and sharps disposal pits fitted with galvanized lockable hatches and PVC ventilation columns',
        'Circular concrete-block lined organic and placenta containment pit with sealed concrete slab and expanded-metal safety grate',
        'Wash-down standpipe tap, perimeter concrete curb, chain-link fencing, galvanized access gate, and concertina razor wire',
      ],
      pt: [
        'Bloco sanitário inclusivo separado por género com sinalética de acessibilidade, rampa de betão, escadas e corrimãos tubulares galvanizados',
        'Lavatório exterior, grelhas de ventilação em alvenaria e sistema de caleiras e tubo de queda para águas pluviais',
        'Incineradora de resíduos hospitalares em tijolo refractário sob cobertura metálica, pilares em betão armado, porta de cinzas, tampa superior de carga e chaminé de exaustão',
        'Fossas gémeas ventiladas para cinzas e cortantes com tampas galvanizadas com cadeado e colunas de ventilação em PVC',
        'Fossa circular revestida a blocos de betão para resíduos orgânicos/placenta com laje selada e grelha de segurança em metal expandido',
        'Ponto de água para lavagem, lancil perimetral, vedação em rede elástica, portão galvanizado e arame farpado concertina',
      ],
    },
    techStack: [
      'reinforced-concrete',
      'load-bearing-masonry',
      'refractory-incineration',
      'bio-waste-containment',
      'universal-accessibility',
      'rainwater-harvesting',
      'galvanized-steelwork',
      'corrugated-roofing',
      'perimeter-fencing',
    ],
    coverImage: '/assets/sgec/WhatsApp_Image_2026-08-25_at_19.55.39_ee2829ee.jpeg',
    coverObjectPosition: 'center 62%',
    gallery: [
      {
        src: '/assets/sgec/WhatsApp_Image_2026-08-25_at_19.55.39_ee2829ee.jpeg',
        category: 'sanitation',
        objectPosition: 'center 60%',
        caption: {
          en: 'Completed inclusive sanitary block with wheelchair access ramp, galvanized steel handrails, exterior washbasin, and rainwater downpipe.',
          pt: 'Bloco sanitário inclusivo concluído com rampa de acessibilidade, corrimãos galvanizados, lavatório exterior e tubo de queda pluvial.',
        },
      },
      {
        src: '/assets/sgec/WhatsApp_Image_2026-08-25_at_19.58.10__1__95e3b248.jpeg',
        category: 'medical-waste',
        objectPosition: 'center 50%',
        caption: {
          en: 'Covered medical waste incinerator built in exposed brick masonry beneath a steel canopy with concrete columns and exhaust chimney.',
          pt: 'Incineradora de resíduos hospitalares em tijolo à vista sob cobertura metálica com pilares de betão e chaminé de exaustão.',
        },
      },
      {
        src: '/assets/sgec/WhatsApp_Image_2026-08-25_at_20.05.50_4c8f780c.jpeg',
        category: 'medical-waste',
        objectPosition: 'center 48%',
        caption: {
          en: 'Full perimeter-fenced bio-waste treatment compound showing the incinerator pavilion, disposal pits, galvanized gate, and razor wire.',
          pt: 'Vista geral do parque vedado de tratamento de resíduos com incineradora, fossas, portão galvanizado e concertina.',
        },
      },
      {
        src: '/assets/sgec/WhatsApp_Image_2026-08-25_at_19.56.40_46310ea6.jpeg',
        category: 'medical-waste',
        objectPosition: 'center 50%',
        caption: {
          en: 'Compound overview linking the incinerator pavilion, twin ash/sharps pits, PVC vent stacks, and open circular lined waste pit.',
          pt: 'Enquadramento entre o pavilhão da incineradora, fossas gémeas, tubos de ventilação em PVC e fossa circular.',
        },
      },
      {
        src: '/assets/sgec/WhatsApp_Image_2026-08-25_at_19.58.10_e23521e5.jpeg',
        category: 'medical-waste',
        objectPosition: 'center 50%',
        caption: {
          en: 'Side elevation of the brick incinerator combustion chamber, chimney stack, and adjacent dual waste hatches.',
          pt: 'Alçado lateral da câmara de combustão em tijolo, chaminé e tampas gémeas adjacentes.',
        },
      },
      {
        src: '/assets/sgec/WhatsApp_Image_2026-08-25_at_19.57.21_01cd3b09.jpeg',
        category: 'medical-waste',
        objectPosition: 'center 50%',
        caption: {
          en: 'Detail of the top-loading galvanized steel hatch, angled draft pipe, and steel-trimmed protective crown.',
          pt: 'Detalhe da tampa superior galvanizada de carregamento, conduta inclinada e remate metálico perimetral.',
        },
      },
      {
        src: '/assets/sgec/WhatsApp_Image_2026-08-25_at_19.57.22_6d93dab1.jpeg',
        category: 'medical-waste',
        objectPosition: 'center 50%',
        caption: {
          en: 'Twin finished ash and sharps pits with galvanized lockable hatches and ventilation columns.',
          pt: 'Fossas gémeas concluídas para cinzas e cortantes com tampas galvanizadas e colunas de ventilação.',
        },
      },
      {
        src: '/assets/sgec/WhatsApp_Image_2026-08-25_at_19.57.23_1794ff9b.jpeg',
        category: 'medical-waste',
        objectPosition: 'center 50%',
        caption: {
          en: 'Sealed circular containment pit slab with raised concrete collar and lockable galvanized hatch.',
          pt: 'Laje circular selada da fossa de contenção com gola em betão e tampa galvanizada com cadeado.',
        },
      },
      {
        src: '/assets/sgec/WhatsApp_Image_2026-08-25_at_19.57.22__1__4fa7c334.jpeg',
        category: 'medical-waste',
        objectPosition: 'center 50%',
        caption: {
          en: 'Interior blockwork lining of the circular organic waste pit prior to cap sealing.',
          pt: 'Revestimento interior em blocos de betão da fossa circular de resíduos orgânicos antes do fecho.',
        },
      },
      {
        src: '/assets/sgec/WhatsApp_Image_2026-08-25_at_19.58.11_8ba208b4.jpeg',
        category: 'medical-waste',
        objectPosition: 'center 50%',
        caption: {
          en: 'Galvanized expanded-metal internal safety grate inside a hinged concrete chamber hatch.',
          pt: 'Grelha interna de segurança em metal expandido galvanizado sob tampa articulada.',
        },
      },
      {
        src: '/assets/sgec/WhatsApp_Image_2026-08-25_at_19.58.11__1__f01df54e.jpeg',
        category: 'sanitation',
        objectPosition: 'center 50%',
        caption: {
          en: 'Sloped galvanized chute hatch positioned beside a concrete wash-down standpipe tap prior to final coating.',
          pt: 'Tampa inclinada galvanizada junto ao ponto de água em betão para higienização antes da pintura final.',
        },
      },
      {
        src: ASSET_PLACA_BONGANE,
        category: 'site-boards',
        fit: 'contain',
        caption: {
          en: 'Official project site board (Placa de Obra) confirming WaterAid funding, contract value of 6,496,676.91 MT, and schedule.',
          pt: 'Placa de obra oficial confirmando financiamento da WaterAid, valor de 6.496.676,91 MT e prazo de execução.',
        },
      },
    ],
  },
  {
    id: 'manhica-namaacha-water',
    code: 'SGEC-01',
    title: {
      en: 'Resilient Multi-Use Water Supply Systems — Taninga (Manhiça) & Mandevo (Namaacha)',
      pt: 'Sistemas Resilientes de Abastecimento de Água Multiuso — Taninga (Manhiça) e Mandevo (Namaacha)',
    },
    officialPtTitle:
      'Contratação de Empreitada de Obras para Construção de Sistemas Resilientes de Abastecimento de Água Multiuso de Taninga, no Distrito da Manhiça e Mandevo no Distrito da Namaacha, na Província de Maputo',
    industry: 'water-sanitation',
    workType: {
      en: 'Hydraulic Works / Multi-Use Water Supply',
      pt: 'Obras Hidráulicas / Abastecimento de Água Multiuso',
    },
    client: { en: 'FNDS – World Bank', pt: 'FNDS – Banco Mundial' },
    funder: { en: 'World Bank (via FNDS)', pt: 'Banco Mundial (via FNDS)' },
    province: 'Maputo',
    location: {
      en: 'Taninga (Manhiça) & Mandevo (Namaacha), Maputo Province',
      pt: 'Taninga (Manhiça) e Mandevo (Namaacha), Província de Maputo',
    },
    contractValueMt: 60000000,
    period: { en: 'In Progress', pt: 'Em Curso' },
    year: 2026,
    status: 'in-progress',
    licenseRef: '154/OP1/030Z/2024',
    sourceRef: {
      en: 'SGEC Official Works Register',
      pt: 'Registo Oficial de Obras da SGEC',
    },
    summary: {
      en: 'SGEC’s largest active contract: construction of climate-resilient, multi-use water supply systems serving Taninga in Manhiça District and Mandevo in Namaacha District, commissioned by FNDS with World Bank financing.',
      pt: 'O maior contrato activo da SGEC: construção de sistemas resilientes de abastecimento de água multiuso em Taninga (Distrito da Manhiça) e Mandevo (Distrito da Namaacha), adjudicado pelo FNDS com financiamento do Banco Mundial.',
    },
    deliverables: {
      en: [
        'Construction of resilient multi-use water supply system in Taninga, Manhiça District',
        'Construction of resilient multi-use water supply system in Mandevo, Namaacha District',
        'Hydraulic civil works executed under FNDS and World Bank quality and environmental safeguards',
      ],
      pt: [
        'Construção do sistema resiliente de abastecimento de água multiuso em Taninga, Distrito da Manhiça',
        'Construção do sistema resiliente de abastecimento de água multiuso em Mandevo, Distrito da Namaacha',
        'Obras hidráulicas executadas segundo os padrões de qualidade e salvaguardas ambientais do FNDS e Banco Mundial',
      ],
    },
    techStack: ['multi-use-hydraulics', 'reinforced-concrete', 'elevated-water-storage', 'precast-culverts'],
    plateVariant: 'hydraulics',
    gallery: [],
  },
  {
    id: 'palma-electrical-rehab',
    code: 'SGEC-02',
    title: {
      en: 'High & Low Voltage Electrical Infrastructure Rehabilitation — Palma',
      pt: 'Reabilitação de Infra-Estruturas Eléctricas de Alta e Baixa Tensão — Palma',
    },
    officialPtTitle:
      'Reabilitação de Infra-Estruturas Eléctricas de Alta e Baixa Tensão no Distrito de Palma, Província de Cabo Delgado',
    industry: 'energy-electrical',
    workType: {
      en: 'Electricity / HV & LV Rehabilitation',
      pt: 'Eletricidade / Reabilitação AT e BT',
    },
    client: {
      en: 'Serviço Provincial de Infra-Estruturas',
      pt: 'Serviço Provincial de Infra-Estruturas',
    },
    province: 'Cabo Delgado',
    location: {
      en: 'Palma District, Cabo Delgado Province',
      pt: 'Distrito de Palma, Província de Cabo Delgado',
    },
    contractValueMt: 23800000,
    period: { en: 'Mar 2025 – Jul 2025', pt: 'Março 2025 – Julho 2025' },
    duration: { en: '5 Months', pt: '5 Meses' },
    year: 2025,
    status: 'completed',
    licenseRef: '154/OP1/030Z/2024',
    sourceRef: {
      en: 'SGEC Official Works Register',
      pt: 'Registo Oficial de Obras da SGEC',
    },
    summary: {
      en: 'Rehabilitation of high-voltage and low-voltage electrical distribution infrastructure in Palma District, Cabo Delgado Province, completed in five months for the Provincial Infrastructure Service.',
      pt: 'Reabilitação de infraestruturas eléctricas de alta e baixa tensão no Distrito de Palma, Província de Cabo Delgado, concluída em cinco meses para o Serviço Provincial de Infra-Estruturas.',
    },
    deliverables: {
      en: [
        'Rehabilitation of high-voltage (HV) electrical infrastructure across the contract area in Palma',
        'Rehabilitation of low-voltage (LV) distribution networks and related civil supports',
        'Delivered and commissioned between March and July 2025 under national electrical standards',
      ],
      pt: [
        'Reabilitação de infraestruturas eléctricas de alta tensão na área de intervenção em Palma',
        'Reabilitação de redes de distribuição de baixa tensão e respectivos suportes civis',
        'Obra concluída e entregue entre Março e Julho de 2025 segundo as normas nacionais',
      ],
    },
    techStack: ['hv-lv-electrical', 'interior-mep', 'reinforced-concrete'],
    plateVariant: 'electrical',
    gallery: [],
  },
  {
    id: 'nwachicoluane-school-wash',
    code: 'SGEC-2026-03',
    title: {
      en: 'Inclusive Sanitary Block & Elevated Tank — Nwachicoluane Basic School',
      pt: 'Bloco Sanitário Inclusivo e Depósito Elevado — Escola Básica de Nwachicoluane',
    },
    officialPtTitle:
      'Construção do Bloco Sanitário Inclusivo, Incluindo Depósito Elevado e um Ponto de Lavagem das Mãos, na Escola Básica de Nwachicoluane',
    industry: 'education',
    secondaryIndustries: ['water-sanitation'],
    workType: {
      en: 'School Sanitation & Water Storage',
      pt: 'Saneamento Escolar e Armazenamento de Água',
    },
    client: {
      en: 'District Government of Chókwè',
      pt: 'Governo do Distrito de Chókwè',
    },
    funder: { en: 'WaterAid', pt: 'WaterAid' },
    supervision: {
      en: 'SDPI-Chókwè, SDEJT-Chókwè & WaterAid',
      pt: 'SDPI-Chókwè, SDEJT-Chókwè e WaterAid',
    },
    leadEngineer: 'Abubacar Mussa Ibraimo',
    province: 'Gaza',
    location: {
      en: 'Nwachicoluane, Chókwè District, Gaza Province',
      pt: 'Nwachicoluane, Distrito de Chókwè, Província de Gaza',
    },
    contractValueMt: 4734401.71,
    period: { en: '26 Jun 2026 – 29 Aug 2026', pt: '26/06/2026 – 29/08/2026' },
    duration: { en: '2 Months', pt: '2 Meses' },
    year: 2026,
    status: 'completed',
    licenseRef: '154/OP1/030Z/2024',
    sourceRef: {
      en: 'On-Site Official Construction Board Photograph (2026)',
      pt: 'Fotografia da Placa de Obra Oficial em Chókwè (2026)',
    },
    summary: {
      en: 'Construction of an inclusive, accessible sanitary block at Escola Básica de Nwachicoluane, integrating an elevated water storage tank and a dedicated handwashing station. Funded by WaterAid and led on site by technician Abubacar Mussa Ibraimo.',
      pt: 'Construção de um bloco sanitário inclusivo na Escola Básica de Nwachicoluane, incluindo depósito elevado de água e um ponto de lavagem das mãos. Financiado pela WaterAid com direcção técnica de Abubacar Mussa Ibraimo.',
    },
    deliverables: {
      en: [
        'Inclusive concrete-block sanitary block designed for accessible student use',
        'Elevated water storage tank and supporting structural frame',
        'Dedicated student handwashing point linked to site water storage',
        'Executed under joint supervision of SDPI-Chókwè, SDEJT-Chókwè, and WaterAid',
      ],
      pt: [
        'Bloco sanitário inclusivo em alvenaria de blocos para uso escolar acessível',
        'Depósito elevado de armazenamento de água e estrutura de suporte',
        'Ponto de lavagem das mãos ligado ao sistema de armazenamento',
        'Execução sob supervisão conjunta do SDPI-Chókwè, SDEJT-Chókwè e WaterAid',
      ],
    },
    techStack: [
      'reinforced-concrete',
      'load-bearing-masonry',
      'elevated-water-storage',
      'universal-accessibility',
      'galvanized-steelwork',
      'corrugated-roofing',
    ],
    coverImage: '/assets/sgec/WhatsApp_Image_2026-08-25_at_17.49.57_228fe5f0.jpeg',
    coverFit: 'contain',
    coverObjectPosition: 'center center',
    gallery: [
      {
        src: '/assets/sgec/WhatsApp_Image_2026-08-25_at_17.49.57_228fe5f0.jpeg',
        category: 'site-boards',
        fit: 'contain',
        caption: {
          en: 'On-site official construction board in Chókwè displaying contract value (4,734,401.71 MT), Alvará 154/OP1/030Z/2024, lead technician, and execution dates.',
          pt: 'Placa de obra oficial instalada em Chókwè com valor de 4.734.401,71 MT, Alvará 154/OP1/030Z/2024, técnico responsável e datas de execução.',
        },
      },
    ],
  },
  {
    id: 'saaj-youth-health-unit',
    code: 'SGEC-2026-04',
    title: {
      en: 'SAAJ Youth-Friendly Health Unit — Rehabilitation & Fit-Out',
      pt: 'Unidade SAAJ (Serviços Amigos dos Adolescentes e Jovens) — Reabilitação',
    },
    officialPtTitle: 'Reabilitação e Acabamentos da Unidade SAAJ',
    industry: 'healthcare',
    workType: {
      en: 'Building Rehabilitation & MEP Fit-Out',
      pt: 'Reabilitação de Edifício e Acabamentos',
    },
    client: {
      en: 'Public Health Unit (SAAJ)',
      pt: 'Unidade Sanitária Pública (SAAJ)',
    },
    funder: {
      en: 'Supported by Sweden / Sverige & CCS (Centro de Colaboração em Saúde)',
      pt: 'Apoio: Suécia / Sverige e CCS (Centro de Colaboração em Saúde)',
    },
    province: 'Gaza',
    location: {
      en: 'Gaza Province (24.5°S, 33.0°E)',
      pt: 'Província de Gaza (24,5°S, 33,0°E)',
    },
    contractValueMt: null,
    period: { en: 'Completed May 2026', pt: 'Concluído em Maio 2026' },
    year: 2026,
    status: 'completed',
    sourceRef: {
      en: 'Handover Field Photography (May 2026)',
      pt: 'Registo Fotográfico de Entrega em Obra (Maio 2026)',
    },
    summary: {
      en: 'Exterior and interior rehabilitation, MEP installation, climate control, and custom architectural finishing for an Adolescent and Youth-Friendly Health Services (SAAJ) pavilion, documented across ten handover photographs.',
      pt: 'Reabilitação exterior e interior, instalações eléctricas, climatização e acabamentos arquitectónicos de um pavilhão de Serviços Amigos dos Adolescentes e Jovens (SAAJ), documentada em dez fotografias de entrega.',
    },
    deliverables: {
      en: [
        'Exterior stucco restoration, ochre/burgundy protective plinth finish, and painted youth-health awareness murals across the front and side facades',
        'Supply and installation of wall-mounted split AC indoor units and exterior condensers with concealed condensate routing',
        'Interior white paint finishes, suspended ceilings, LED batten lighting, ceramic wall tiling in restrooms, and timber doors',
        'Aluminum-louvered windows fitted with welded steel security grilles and white-painted steel entry gates',
        'Custom acrylic room signage (Triagem, Sala de Espera, Gabinete de Saúde Sexual Reprodutiva, WC) and blackout/sheer window drapery',
      ],
      pt: [
        'Reboco exterior, pintura com rodapé protector em ocre/bordô e murais educativos de saúde juvenil nas fachadas frontal e lateral',
        'Fornecimento e instalação de aparelhos de ar condicionado split (unidades interiores e condensadores exteriores com drenagem)',
        'Pintura interior, tectos falsos, iluminação LED, revestimento cerâmico nos sanitários e portas de madeira',
        'Janelas de lâminas de alumínio com grades de protecção metálicas e portões de segurança pintados',
        'Sinalética acrílica nas salas (Triagem, Sala de Espera, Gabinete de Saúde Sexual Reprodutiva, WC) e cortinados interiores',
      ],
    },
    techStack: [
      'load-bearing-masonry',
      'hvac-split-ac',
      'interior-mep',
      'aluminum-joinery',
      'signage-murals',
    ],
    coverImage: '/assets/sgec/WhatsApp_Image_2026-08-25_at_20.14.04__1__d2120973.jpeg',
    coverObjectPosition: 'center 52%',
    gallery: [
      {
        src: '/assets/sgec/WhatsApp_Image_2026-08-25_at_20.14.04__1__d2120973.jpeg',
        category: 'health-facility',
        caption: {
          en: 'Completed SAAJ pavilion facade featuring custom youth-health awareness murals and main covered entrance.',
          pt: 'Fachada concluída do pavilhão SAAJ com murais educativos de saúde juvenil e entrada principal coberta.',
        },
      },
      {
        src: '/assets/sgec/WhatsApp_Image_2026-08-25_at_20.14.01__2__bcb0cb9f.jpeg',
        category: 'health-facility',
        caption: {
          en: 'Side elevation showing newly painted stucco, burgundy plinth trim, grilled louvered windows, and split AC condenser.',
          pt: 'Alçado lateral com pintura renovada, rodapé bordô, janelas gradeadas e condensador de ar condicionado.',
        },
      },
      {
        src: '/assets/sgec/WhatsApp_Image_2026-08-25_at_20.14.01__1__da744700.jpeg',
        category: 'health-facility',
        caption: {
          en: 'Rear corner facade with mounted split AC condenser, condensate drain line, security grilles, and exterior tap.',
          pt: 'Canto posterior com condensador split, tubagem de condensados, grades de protecção e torneira exterior.',
        },
      },
      {
        src: '/assets/sgec/WhatsApp_Image_2026-08-25_at_20.14.04_4ccdd6be.jpeg',
        category: 'health-facility',
        caption: {
          en: 'Triage room entrance (Triagem) fitted with painted steel security gate, insect-screened transom, and acrylic plaque.',
          pt: 'Entrada da sala de Triagem com grade metálica de segurança, bandeira ventilada e placa acrílica.',
        },
      },
      {
        src: '/assets/sgec/WhatsApp_Image_2026-08-25_at_20.14.03_0f79c805.jpeg',
        category: 'health-facility',
        caption: {
          en: 'Waiting room (Sala de Espera) doorway plaque opening into the newly air-conditioned interior.',
          pt: 'Sinalética da Sala de Espera com acesso ao espaço interior climatizado.',
        },
      },
      {
        src: '/assets/sgec/WhatsApp_Image_2026-08-25_at_20.14.02__2__9a01fd18.jpeg',
        category: 'health-facility',
        caption: {
          en: 'Sexual & Reproductive Health Office signage above a refinished paneled timber door.',
          pt: 'Placa do Gabinete de Saúde Sexual Reprodutiva sobre porta de madeira almofadada.',
        },
      },
      {
        src: '/assets/sgec/WhatsApp_Image_2026-08-25_at_20.14.02__1__85693219.jpeg',
        category: 'health-facility',
        caption: {
          en: 'Restroom (WC) entrance with acrylic signage and ceramic-tiled interior wall.',
          pt: 'Entrada do sanitário (WC) com sinalética acrílica e revestimento cerâmico interior.',
        },
      },
      {
        src: '/assets/sgec/WhatsApp_Image_2026-08-25_at_20.14.00_0bb14c3f.jpeg',
        category: 'health-facility',
        caption: {
          en: 'Finished consultation and waiting space with double blackout/sheer curtains and wall-mounted split AC.',
          pt: 'Espaço interior concluído com cortinados duplos e unidade interior de ar condicionado.',
        },
      },
      {
        src: '/assets/sgec/WhatsApp_Image_2026-08-25_at_20.14.00__1__2d2f3588.jpeg',
        category: 'health-facility',
        caption: {
          en: 'Interior room detailing tiled floor, painted walls, suspended ceiling, LED luminaire, and AC unit.',
          pt: 'Detalhe interior com pavimento cerâmico, tecto falso, luminária LED e climatização.',
        },
      },
      {
        src: '/assets/sgec/WhatsApp_Image_2026-08-25_at_20.13.59_9d78da61.jpeg',
        category: 'health-facility',
        caption: {
          en: 'Completed window drapery and split-unit climate control installation.',
          pt: 'Acabamento de cortinados e instalação de climatização split.',
        },
      },
      {
        src: '/assets/sgec/WhatsApp_Image_2026-08-25_at_20.14.00__2__c56c393a.jpeg',
        category: 'health-facility',
        caption: {
          en: 'Side-wall awareness mural recorded on site on 3 May 2026.',
          pt: 'Mural educativo lateral registado em obra a 3 de Maio de 2026.',
        },
      },
    ],
  },
  {
    id: 'stormwater-drainage-culverts',
    code: 'SGEC-REF-01',
    title: {
      en: 'Stormwater Drainage & Precast Culvert Inspection Network',
      pt: 'Drenagem Pluvial — Manilhas de Betão e Caixas de Visita',
    },
    industry: 'civil-drainage',
    secondaryIndustries: ['water-sanitation'],
    workType: {
      en: 'Stormwater Drainage & Sanitation Civil Works',
      pt: 'Drenagem Pluvial e Saneamento',
    },
    client: {
      en: 'Public Infrastructure Program',
      pt: 'Programa de Infraestruturas Públicas',
    },
    province: 'Nationwide',
    location: { en: 'Mozambique', pt: 'Moçambique' },
    contractValueMt: null,
    period: { en: 'Documented Asset', pt: 'Registo Técnico' },
    year: 2025,
    status: 'completed',
    sourceRef: {
      en: 'SGEC Water & Sanitation Media Archive (Aguas_e_Saneamento)',
      pt: 'Arquivo Fotográfico de Águas e Saneamento da SGEC',
    },
    summary: {
      en: 'Representative water and sanitation civil works documenting open-trench excavation, crushed-aggregate pipe bedding, interlocking precast reinforced concrete culvert pipes, and a concrete-block inspection chamber.',
      pt: 'Obra representativa de águas e saneamento demonstrando abertura de vala, leito de brita, assentamento de manilhas pré-fabricadas de betão armado e execução de caixa de visita em blocos de betão.',
    },
    deliverables: {
      en: [
        'Trench excavation and crushed-aggregate bedding for stormwater conveyance',
        'Alignment and jointing of precast reinforced concrete culvert pipe runs',
        'Concrete-block masonry inspection/junction chamber with pipe collar tie-ins',
      ],
      pt: [
        'Escavação de valas e assentamento sobre almofada de brita para drenagem pluvial',
        'Alinhamento e rejuntamento de colector em manilhas pré-fabricadas de betão',
        'Execução de caixa de visita/inspecção em alvenaria de blocos de betão',
      ],
    },
    techStack: ['precast-culverts', 'reinforced-concrete', 'load-bearing-masonry', 'rainwater-harvesting'],
    coverImage: '/assets/sgec/Aguas_e_Saneamento_8d9a9b0a.jpeg',
    coverObjectPosition: 'center center',
    gallery: [
      {
        src: '/assets/sgec/Aguas_e_Saneamento_8d9a9b0a.jpeg',
        category: 'civil-drainage',
        caption: {
          en: 'Precast concrete drainage culvert line feeding into a concrete-block masonry inspection chamber during installation.',
          pt: 'Colector em manilhas pré-fabricadas de betão ligado a caixa de visita em blocos durante a execução.',
        },
      },
    ],
  },
  {
    id: 'general-civil-masonry-works',
    code: 'SGEC-REF-02',
    title: {
      en: 'Structural Masonry & General Civil Building Works',
      pt: 'Obras de Construção Civil e Alvenaria Estrutural',
    },
    industry: 'civil-drainage',
    workType: {
      en: 'Civil Construction (Category I)',
      pt: 'Construção Civil (Categoria I)',
    },
    client: {
      en: 'Public & Private Sector Clients',
      pt: 'Clientes dos Sectores Público e Privado',
    },
    province: 'Nationwide',
    location: { en: 'Mozambique', pt: 'Moçambique' },
    contractValueMt: null,
    period: { en: 'Documented Asset', pt: 'Registo Técnico' },
    year: 2025,
    status: 'completed',
    licenseRef: '154/OP1/030Z/2024',
    sourceRef: {
      en: 'SGEC Civil Construction Media Archive (Construcao_civil)',
      pt: 'Arquivo Fotográfico de Construção Civil da SGEC',
    },
    summary: {
      en: 'Representative building construction portfolio record illustrating ceramic hollow-brick masonry walls, reinforced concrete tie-columns, tubular steel scaffolding, and on-site mechanical concrete batching.',
      pt: 'Registo representativo de construção civil ilustrando paredes em alvenaria de tijolo cerâmico, pilares de travamento em betão armado, andaimes metálicos e betoneira em obra.',
    },
    deliverables: {
      en: [
        'Ceramic hollow-brick structural and partition masonry walls',
        'Cast-in-place reinforced concrete tie-columns and beams',
        'On-site concrete mixing and tubular scaffolding access systems',
      ],
      pt: [
        'Alvenaria de tijolo cerâmico furado para paredes exteriores e divisórias',
        'Pilares e vigas de travamento em betão armado betonados in situ',
        'Preparação mecânica de betão em obra e montagem de andaimes tubulares',
      ],
    },
    techStack: ['load-bearing-masonry', 'reinforced-concrete'],
    coverImage: '/assets/sgec/Contrucao_civil_6a84e1ac.jpg',
    coverObjectPosition: 'center 35%',
    gallery: [
      {
        src: '/assets/sgec/Contrucao_civil_6a84e1ac.jpg',
        category: 'civil-drainage',
        caption: {
          en: 'Active civil construction site showing ceramic brick masonry, tubular scaffolding, and on-site concrete mixer.',
          pt: 'Obra de construção civil activa com alvenaria de tijolo cerâmico, andaimes metálicos e betoneira.',
        },
      },
    ],
  },
  // Official Executed & Ongoing Contracts Register (#03 – #29)
  {
    id: 'chongoene-health-wash-2024',
    code: 'SGEC-03',
    title: {
      en: 'WASH Infrastructure — Siaia, Cocuine & Banhine Health Centers',
      pt: 'Infraestruturas de WASH — Centros de Saúde de Siaia, Cocuine e Banhine',
    },
    officialPtTitle:
      'Empreitada de Obras de Construção e Reabilitação de Infra-estruturas de Água, Saneamento e Higiene nos Centros de Saúde de Siaia, Cocuine e Banhine no Distrito de Chongoene, Província de Gaza',
    industry: 'healthcare',
    secondaryIndustries: ['water-sanitation'],
    workType: { en: 'Health WASH & Rehabilitation', pt: 'Água, Saneamento e Higiene em Saúde' },
    client: { en: 'WaterAid Mozambique', pt: 'WaterAid Moçambique' },
    funder: { en: 'WaterAid', pt: 'WaterAid' },
    province: 'Gaza',
    location: {
      en: 'Siaia, Cocuine & Banhine, Chongoene District, Gaza',
      pt: 'Siaia, Cocuine e Banhine, Distrito de Chongoene, Gaza',
    },
    contractValueMt: 11400000,
    period: { en: 'Completed 2024', pt: 'Concluído em 2024' },
    year: 2024,
    status: 'completed',
    sourceRef: { en: 'SGEC Official Works Register', pt: 'Registo Oficial de Obras da SGEC' },
    summary: {
      en: 'Construction and rehabilitation of water supply, sanitation, and hygiene infrastructure across three rural health centers (Siaia, Cocuine, and Banhine) in Chongoene District, Gaza Province.',
      pt: 'Construção e reabilitação de infraestruturas de água, saneamento e higiene nos Centros de Saúde de Siaia, Cocuine e Banhine, Distrito de Chongoene, Província de Gaza.',
    },
    deliverables: {
      en: [
        'Water supply infrastructure rehabilitation at Siaia, Cocuine, and Banhine health centers',
        'Sanitation and handwashing facilities upgraded for clinical hygiene compliance',
        'Executed across three rural clinics in Chongoene District under WaterAid standards',
      ],
      pt: [
        'Sistemas de abastecimento de água nos Centros de Saúde de Siaia, Cocuine e Banhine',
        'Infraestruturas de saneamento e higiene reforçadas para unidades sanitárias',
        'Executado em três centros de saúde rurais em Chongoene segundo normas da WaterAid',
      ],
    },
    techStack: ['multi-use-hydraulics', 'universal-accessibility', 'load-bearing-masonry', 'rainwater-harvesting'],
    plateVariant: 'health-multiuse',
    gallery: [],
  },
  {
    id: 'marracuene-health-wash-2023',
    code: 'SGEC-04',
    title: {
      en: 'WASH Infrastructure — Mali Health Center & Agostinho Neto Maternity (Lot 2)',
      pt: 'Infraestruturas de WASH — CS Mali e Maternidade Agostinho Neto (Lote 2)',
    },
    officialPtTitle:
      'Empreitada de Obras de Construção de Infraestruturas de Água, Saneamento e Higiene nos Centros de Saúde Mali e Maternidade Agostinho Neto no Distrito de Marracuene, Província de Maputo – Lote 2',
    industry: 'healthcare',
    secondaryIndustries: ['water-sanitation'],
    workType: { en: 'Health Facility WASH Works', pt: 'Água, Saneamento e Higiene em Saúde' },
    client: { en: 'WaterAid Mozambique', pt: 'WaterAid Moçambique' },
    funder: { en: 'WaterAid', pt: 'WaterAid' },
    province: 'Maputo',
    location: {
      en: 'Marracuene District, Maputo Province',
      pt: 'Distrito de Marracuene, Província de Maputo',
    },
    contractValueMt: 4800000,
    period: { en: 'Completed 2023', pt: 'Concluído em 2023' },
    year: 2023,
    status: 'completed',
    sourceRef: { en: 'SGEC Official Works Register', pt: 'Registo Oficial de Obras da SGEC' },
    summary: {
      en: 'Construction of water, sanitation, and hygiene infrastructure serving the Mali Health Center and Agostinho Neto Maternity in Marracuene District, Maputo Province (Lot 2).',
      pt: 'Construção de infraestruturas de água, saneamento e higiene no Centro de Saúde de Mali e Maternidade Agostinho Neto, Distrito de Marracuene, Província de Maputo (Lote 2).',
    },
    deliverables: {
      en: [
        'Clinical WASH upgrades delivered at Mali Health Center (Lot 2)',
        'Water, sanitation, and hygiene facilities built at Agostinho Neto Maternity',
        'Executed in Marracuene District for WaterAid Mozambique',
      ],
      pt: [
        'Infraestruturas de água, saneamento e higiene no Centro de Saúde de Mali (Lote 2)',
        'Instalações sanitárias e de higiene na Maternidade Agostinho Neto',
        'Executado no Distrito de Marracuene para a WaterAid Moçambique',
      ],
    },
    techStack: ['multi-use-hydraulics', 'universal-accessibility', 'load-bearing-masonry'],
    plateVariant: 'health-multiuse',
    gallery: [],
  },
  {
    id: 'dnass-desalination-multiuse-2023',
    code: 'SGEC-05',
    title: {
      en: '4 Desalination Units, 4 Multi-Use Systems & 5 School Sanitary Blocks',
      pt: '4 Unidades Dessalinizadoras, 4 Sistemas Multiuso e 5 Sanitários Escolares',
    },
    officialPtTitle:
      'Dimensionamento, fornecimento e Instalação de 4 Unidades Dessalinizadoras, Construção de 4 Sistemas Multi Uso e 5 Sanitários Escolares, nos Distritos de Matutuíne, Moamba e Magude',
    industry: 'water-sanitation',
    secondaryIndustries: ['education'],
    workType: { en: 'Desalination, Water & School WASH', pt: 'Dessalinização, Água e Saneamento Escolar' },
    client: { en: 'DNASS', pt: 'DNASS' },
    province: 'Maputo',
    location: {
      en: 'Matutuíne, Moamba & Magude Districts, Maputo Province',
      pt: 'Distritos de Matutuíne, Moamba e Magude, Província de Maputo',
    },
    contractValueMt: 12000000,
    period: { en: 'Completed 2023', pt: 'Concluído em 2023' },
    year: 2023,
    status: 'completed',
    sourceRef: { en: 'SGEC Official Works Register', pt: 'Registo Oficial de Obras da SGEC' },
    summary: {
      en: 'Design, supply, and installation of four desalination units alongside four multi-use water systems and five school sanitary blocks across Matutuíne, Moamba, and Magude districts in Maputo Province.',
      pt: 'Dimensionamento, fornecimento e instalação de quatro unidades dessalinizadoras, construção de quatro sistemas multiuso e cinco sanitários escolares nos distritos de Matutuíne, Moamba e Magude.',
    },
    deliverables: {
      en: [
        'Engineering design, supply, and commissioning of 4 desalination units',
        'Construction of 4 multi-use water supply systems with concrete towers',
        'Construction of 5 school sanitary blocks across Matutuíne, Moamba, and Magude',
      ],
      pt: [
        'Dimensionamento, fornecimento e instalação de 4 unidades dessalinizadoras',
        'Construção de 4 sistemas multiuso de abastecimento de água com torres de apoio',
        'Construção de 5 sanitários escolares em Matutuíne, Moamba e Magude',
      ],
    },
    techStack: ['multi-use-hydraulics', 'elevated-water-storage', 'reinforced-concrete', 'universal-accessibility'],
    plateVariant: 'water-network',
    gallery: [],
  },
  {
    id: 'sofala-primary-schools-covid-2021',
    code: 'SGEC-06',
    title: {
      en: '10 Primary School Sanitary Blocks & Water Systems — Sofala (COVID-19)',
      pt: '10 Sanitários e Sistemas de Água em Escolas Primárias — Sofala (COVID-19)',
    },
    officialPtTitle:
      'Empreitada de Obras de Construção de 10 Sanitários e Sistemas de Abastecimento de Água em 10 Escolas Primárias da Província de Sofala (Muanza, Galinha, Nhasato, Nhangau, Cerâmica, Cheringoma, 25 de Setembro, 7 de Abril, Munhava) no âmbito COVID-19',
    industry: 'education',
    secondaryIndustries: ['water-sanitation'],
    workType: { en: 'School WASH (COVID-19 Response)', pt: 'Saneamento Escolar (Resposta COVID-19)' },
    client: { en: 'DNASS', pt: 'DNASS' },
    province: 'Sofala',
    location: {
      en: 'Muanza, Cheringoma, Dondo & Beira, Sofala Province',
      pt: 'Muanza, Cheringoma, Dondo e Beira, Província de Sofala',
    },
    contractValueMt: 10000000,
    period: { en: 'Completed Dec 2021', pt: 'Concluído em Dez 2021' },
    year: 2021,
    status: 'completed',
    sourceRef: { en: 'SGEC Official Works Register', pt: 'Registo Oficial de Obras da SGEC' },
    summary: {
      en: 'Construction of 10 sanitary blocks and water supply systems across 10 primary schools in Sofala Province (Muanza, Galinha, Nhasato, Nhangau, Cerâmica, Cheringoma, 25 de Setembro, 7 de Abril, and Munhava) under the national COVID-19 response.',
      pt: 'Construção de 10 sanitários e sistemas de abastecimento de água em 10 escolas primárias da Província de Sofala (Muanza, Galinha, Nhasato, Nhangau, Cerâmica, Cheringoma, 25 de Setembro, 7 de Abril e Munhava) no âmbito da COVID-19.',
    },
    deliverables: {
      en: [
        '10 school sanitary blocks delivered across rural and peri-urban primary schools',
        'Dedicated water supply systems supporting student hygiene and COVID-19 prevention',
        'Executed across Muanza, Galinha, Nhasato, Nhangau, Cerâmica, Cheringoma, 25 de Setembro, 7 de Abril, and Munhava',
      ],
      pt: [
        '10 blocos sanitários construídos em escolas primárias rurais e periurbanas',
        'Sistemas de abastecimento de água dedicados à higiene escolar e prevenção da COVID-19',
        'Executado em Muanza, Galinha, Nhasato, Nhangau, Cerâmica, Cheringoma, 25 de Setembro, 7 de Abril e Munhava',
      ],
    },
    techStack: ['load-bearing-masonry', 'multi-use-hydraulics', 'universal-accessibility', 'rainwater-harvesting'],
    plateVariant: 'school-wash',
    gallery: [],
  },
  {
    id: 'maputo-secondary-ifp-covid-2021',
    code: 'SGEC-07',
    title: {
      en: 'Sanitary Blocks in 21 Secondary Schools & 4 IFPs — Maputo (Lot 21, COVID-19)',
      pt: 'Sanitários em 21 Escolas Secundárias e 4 IFPs — Maputo (Lote 21, COVID-19)',
    },
    officialPtTitle:
      'Empreitada de Obras de Construção e reabilitação de Sanitários em 21 Escolas Secundárias e 4 IFPs na Província de Maputo, lote 21 no âmbito da COVID-19',
    industry: 'education',
    secondaryIndustries: ['water-sanitation'],
    workType: { en: 'School WASH Rehabilitation (Lot 21)', pt: 'Construção e Reabilitação Sanitária Escolar' },
    client: { en: 'AIAS, IP', pt: 'AIAS, IP' },
    province: 'Maputo',
    location: {
      en: 'Maputo Province (25 Institutions, Lot 21)',
      pt: 'Província de Maputo (25 Instituições, Lote 21)',
    },
    contractValueMt: 22000000,
    period: { en: 'Completed Jun 2021', pt: 'Concluído em Jun 2021' },
    year: 2021,
    status: 'completed',
    sourceRef: { en: 'SGEC Official Works Register', pt: 'Registo Oficial de Obras da SGEC' },
    summary: {
      en: 'Multi-site construction and rehabilitation of sanitary facilities across 21 secondary schools and 4 teacher-training institutes (IFPs) in Maputo Province under Lot 21 of the COVID-19 response program.',
      pt: 'Construção e reabilitação de sanitários em 21 escolas secundárias e 4 institutos de formação de professores (IFPs) na Província de Maputo, Lote 21, no âmbito da resposta à COVID-19.',
    },
    deliverables: {
      en: [
        'Construction and rehabilitation of sanitary blocks in 21 secondary schools',
        'Sanitation upgrades delivered at 4 teacher-training institutes (IFPs)',
        'Coordinated multi-district delivery for AIAS, IP across Maputo Province',
      ],
      pt: [
        'Construção e reabilitação de sanitários em 21 escolas secundárias',
        'Reabilitação sanitária em 4 Institutos de Formação de Professores (IFPs)',
        'Execução coordenada em múltiplos distritos para a AIAS, IP na Província de Maputo',
      ],
    },
    techStack: ['load-bearing-masonry', 'reinforced-concrete', 'universal-accessibility', 'rainwater-harvesting'],
    plateVariant: 'school-wash',
    gallery: [],
  },
  {
    id: 'beira-secondary-ifp-covid-2021',
    code: 'SGEC-08',
    title: {
      en: '10 Sanitary Blocks & Water Systems — Beira Secondary Schools & IFPs (Lot 15)',
      pt: '10 Sanitários e Sistemas de Água — Escolas Secundárias e IFPs da Beira (Lote 15)',
    },
    officialPtTitle:
      'Construção e Reabilitação de 10 Sanitários, Sistemas de Abastecimento de Água, nas Escolas Secundárias e IFPs da Cidade da Beira lote 15, no âmbito do COVID 19',
    industry: 'education',
    secondaryIndustries: ['water-sanitation'],
    workType: { en: 'School WASH & Water Supply (Lot 15)', pt: 'Saneamento e Água Escolar (Lote 15)' },
    client: { en: 'DNASS', pt: 'DNASS' },
    province: 'Sofala',
    location: {
      en: 'Beira City, Sofala Province',
      pt: 'Cidade da Beira, Província de Sofala',
    },
    contractValueMt: 23000000,
    period: { en: 'Completed May 2021', pt: 'Concluído em Maio 2021' },
    year: 2021,
    status: 'completed',
    sourceRef: { en: 'SGEC Official Works Register', pt: 'Registo Oficial de Obras da SGEC' },
    summary: {
      en: 'Construction and rehabilitation of 10 sanitary blocks and associated water supply systems at secondary schools and teacher-training institutes (IFPs) in Beira City (Lot 15, COVID-19 response).',
      pt: 'Construção e reabilitação de 10 sanitários e sistemas de abastecimento de água nas escolas secundárias e IFPs da Cidade da Beira (Lote 15, no âmbito da COVID-19).',
    },
    deliverables: {
      en: [
        'Construction and rehabilitation of 10 institutional sanitary blocks in Beira',
        'Water supply systems connecting secondary schools and IFP campuses',
        'Delivered under DNASS Lot 15 COVID-19 emergency education infrastructure works',
      ],
      pt: [
        'Construção e reabilitação de 10 sanitários institucionais na Cidade da Beira',
        'Sistemas de abastecimento de água para escolas secundárias e IFPs',
        'Executado ao abrigo do Lote 15 da DNASS no programa de resposta à COVID-19',
      ],
    },
    techStack: ['load-bearing-masonry', 'multi-use-hydraulics', 'reinforced-concrete', 'universal-accessibility'],
    plateVariant: 'school-wash',
    gallery: [],
  },
  {
    id: 'ressano-garcia-25-junho-water-2020',
    code: 'SGEC-09',
    title: {
      en: 'Bairro 25 de Junho Water Supply System — Ressano Garcia (PRAVIDA Lot VI)',
      pt: 'Sistema de Abastecimento de Água — Bairro 25 de Junho, Ressano Garcia',
    },
    officialPtTitle:
      'Construção do Sistema de Abastecimento de Água do Bairro 25 de Junho em Ressano Garcia Distrito de Moamba (Província de Maputo) – PRAVIDA LOTE VI',
    industry: 'water-sanitation',
    workType: { en: 'Water Supply System (PRAVIDA Lot VI)', pt: 'Abastecimento de Água (PRAVIDA Lote VI)' },
    client: { en: 'DNASS', pt: 'DNASS' },
    province: 'Maputo',
    location: {
      en: 'Ressano Garcia, Moamba District, Maputo Province',
      pt: 'Ressano Garcia, Distrito de Moamba, Província de Maputo',
    },
    contractValueMt: 16000000,
    period: { en: 'Completed Sep 2020', pt: 'Concluído em Set 2020' },
    year: 2020,
    status: 'completed',
    sourceRef: { en: 'SGEC Official Works Register', pt: 'Registo Oficial de Obras da SGEC' },
    summary: {
      en: 'Construction of a complete community water supply system serving Bairro 25 de Junho in Ressano Garcia, Moamba District, including raw-water transmission from the Incomati River and local distribution network (PRAVIDA Lot VI).',
      pt: 'Construção do sistema de abastecimento de água do Bairro 25 de Junho em Ressano Garcia, Distrito de Moamba, incluindo adutora a partir do rio Incomati e rede de distribuição (PRAVIDA Lote VI).',
    },
    deliverables: {
      en: [
        'Water transmission pipeline from the Incomati River intake to the distribution center',
        'Distribution network serving Bairro 25 de Junho households in Ressano Garcia',
        'Delivered under the national PRAVIDA Lot VI program for DNASS',
      ],
      pt: [
        'Instalação da adutora da captação do rio Incomati para o Centro Distribuidor',
        'Rede de distribuição de água no Bairro 25 de Junho, Ressano Garcia',
        'Executado ao abrigo do programa PRAVIDA Lote VI para a DNASS',
      ],
    },
    techStack: ['multi-use-hydraulics', 'elevated-water-storage', 'reinforced-concrete'],
    plateVariant: 'water-network',
    gallery: [],
  },
  {
    id: 'nampula-liupo-mogovolas-wash-2020',
    code: 'SGEC-10',
    title: {
      en: '8 Inclusive MHM Sanitary Blocks & Water Systems — Liupo & Mogovolas',
      pt: '8 Blocos Sanitários Inclusivos (GHM) e Água — Liupo e Mogovolas',
    },
    officialPtTitle:
      'Empreitada de Obras de Construção de 8 Blocos Sanitários Inclusivos e Adaptados à Gestão da Higiene Menstrual e sistemas de abastecimento de água, em 4 Escolas em Liupo (1) e Mogovolas (3)',
    industry: 'education',
    secondaryIndustries: ['water-sanitation'],
    workType: { en: 'Inclusive School WASH & MHM', pt: 'Saneamento Escolar Inclusivo e GHM' },
    client: { en: 'DPOPHRH – Nampula', pt: 'DPOPHRH – Nampula' },
    province: 'Nampula',
    location: {
      en: 'Liupo & Mogovolas Districts, Nampula Province',
      pt: 'Liupo (1 escola) e Mogovolas (3 escolas), Província de Nampula',
    },
    contractValueMt: 9000000,
    period: { en: 'Completed Jul 2020', pt: 'Concluído em Jul 2020' },
    year: 2020,
    status: 'completed',
    sourceRef: { en: 'SGEC Official Works Register', pt: 'Registo Oficial de Obras da SGEC' },
    summary: {
      en: 'Construction of eight inclusive sanitary blocks adapted for Menstrual Hygiene Management (MHM) together with water supply systems across four schools in Nampula Province: one in Liupo and three in Mogovolas.',
      pt: 'Construção de oito blocos sanitários inclusivos e adaptados à Gestão da Higiene Menstrual (GHM) e sistemas de abastecimento de água em quatro escolas da Província de Nampula: Liupo (1) e Mogovolas (3).',
    },
    deliverables: {
      en: [
        '8 inclusive, MHM-adapted sanitary blocks across 4 public schools',
        'Water supply systems supporting reliable school hygiene in Liupo and Mogovolas',
        'Delivered for DPOPHRH – Nampula in northern Mozambique',
      ],
      pt: [
        '8 blocos sanitários inclusivos adaptados à Gestão da Higiene Menstrual em 4 escolas',
        'Sistemas de abastecimento de água em Liupo (1 escola) e Mogovolas (3 escolas)',
        'Executado para a DPOPHRH – Nampula',
      ],
    },
    techStack: ['universal-accessibility', 'load-bearing-masonry', 'multi-use-hydraulics', 'rainwater-harvesting'],
    plateVariant: 'school-wash',
    gallery: [],
  },
  {
    id: 'fda-drip-irrigation-2019',
    code: 'SGEC-11',
    title: {
      en: '10 Drip Irrigation Kits (4 ha Each) — Maputo, Gaza & Inhambane',
      pt: 'Fornecimento e Instalação de 10 Kits de Rega Gota-a-Gota (4 ha cada)',
    },
    officialPtTitle:
      'Contratos para o Fornecimento e Instalação de 10 kits de rega gota a gota de 4 hectares cada, nas províncias de Maputo, Gaza e Inhambane',
    industry: 'agriculture-irrigation',
    secondaryIndustries: ['water-sanitation'],
    workType: { en: 'Drip Irrigation Supply & Installation', pt: 'Rega Gota-a-Gota' },
    client: { en: 'FDA', pt: 'FDA' },
    province: 'Inhambane',
    location: {
      en: 'Maputo, Gaza & Inhambane Provinces',
      pt: 'Províncias de Maputo, Gaza e Inhambane',
    },
    contractValueMt: 16000000,
    period: { en: 'Completed Dec 2019', pt: 'Concluído em Dez 2019' },
    year: 2019,
    status: 'completed',
    sourceRef: { en: 'SGEC Official Works Register', pt: 'Registo Oficial de Obras da SGEC' },
    summary: {
      en: 'Supply and installation of ten agricultural drip irrigation kits covering four hectares each (40 hectares total) across smallholder sites in Maputo, Gaza, and Inhambane provinces for FDA.',
      pt: 'Fornecimento e instalação de dez kits de rega gota-a-gota de quatro hectares cada (40 hectares no total) nas províncias de Maputo, Gaza e Inhambane para o FDA.',
    },
    deliverables: {
      en: [
        'Supply and hydraulic assembly of 10 drip irrigation kits (4 ha per site, 40 ha total)',
        'Mainline manifolds, control valves, and lateral drip-line deployment',
        'Multi-province execution across Maputo, Gaza, and Inhambane',
      ],
      pt: [
        'Fornecimento e montagem de 10 kits de rega gota-a-gota (4 ha por parcela, 40 ha total)',
        'Condutas principais, válvulas de controlo e linhas laterais de rega',
        'Execução multi-provincial em Maputo, Gaza e Inhambane',
      ],
    },
    techStack: ['drip-irrigation', 'multi-use-hydraulics'],
    plateVariant: 'irrigation',
    gallery: [],
  },
  {
    id: 'guija-sifo-water-2020',
    code: 'SGEC-12',
    title: {
      en: 'Sifo (Chivonguene) Water Supply System — Guijá (PRAVIDA Lot VI)',
      pt: 'Sistema de Abastecimento de Água de Sifo (Chivonguene) — Guijá',
    },
    officialPtTitle:
      'Construção do Sistema de Abastecimento de Sifo (Chivonguene) em Guijá (Província de Gaza) – PRAVIDA LOTE VI',
    industry: 'water-sanitation',
    workType: { en: 'Water Supply System (PRAVIDA Lot VI)', pt: 'Abastecimento de Água (PRAVIDA Lote VI)' },
    client: { en: 'DNASS', pt: 'DNASS' },
    province: 'Gaza',
    location: {
      en: 'Sifo (Chivonguene), Guijá District, Gaza Province',
      pt: 'Sifo (Chivonguene), Distrito de Guijá, Província de Gaza',
    },
    contractValueMt: 22000000,
    period: { en: 'Completed Dec 2020', pt: 'Concluído em Dez 2020' },
    year: 2020,
    status: 'completed',
    sourceRef: { en: 'SGEC Official Works Register', pt: 'Registo Oficial de Obras da SGEC' },
    summary: {
      en: 'Construction of the rural water supply system serving Sifo (Chivonguene) in Guijá District, Gaza Province, executed under the PRAVIDA Lot VI program for DNASS.',
      pt: 'Construção do sistema de abastecimento de água de Sifo (Chivonguene), Distrito de Guijá, Província de Gaza, ao abrigo do programa PRAVIDA Lote VI para a DNASS.',
    },
    deliverables: {
      en: [
        'Rural water supply system construction in Sifo (Chivonguene), Guijá',
        'Storage, pumping, and community distribution infrastructure',
        'Delivered under PRAVIDA Lot VI for DNASS',
      ],
      pt: [
        'Construção do sistema de abastecimento de água em Sifo (Chivonguene), Guijá',
        'Estruturas de armazenamento, bombagem e rede de distribuição comunitária',
        'Executado ao abrigo do programa PRAVIDA Lote VI para a DNASS',
      ],
    },
    techStack: ['multi-use-hydraulics', 'elevated-water-storage', 'reinforced-concrete'],
    plateVariant: 'water-network',
    gallery: [],
  },
  {
    id: 'bilene-nwamaquevele-water-2020',
    code: 'SGEC-13',
    title: {
      en: 'Nwamaquevele Water Supply System — Bilene (PRAVIDA Lot VI)',
      pt: 'Sistema de Abastecimento de Água de Nwamaquevele — Bilene',
    },
    officialPtTitle:
      'Construção do Sistema de Abastecimento de Água do Posto Administrativo de Nwamaquevele, Distrito de Bilene (Província de Gaza) – PRAVIDA LOTE VI',
    industry: 'water-sanitation',
    workType: { en: 'Water Supply System (PRAVIDA Lot VI)', pt: 'Abastecimento de Água (PRAVIDA Lote VI)' },
    client: { en: 'DNASS', pt: 'DNASS' },
    province: 'Gaza',
    location: {
      en: 'Nwamaquevele, Bilene District, Gaza Province',
      pt: 'Posto Administrativo de Nwamaquevele, Distrito de Bilene, Gaza',
    },
    contractValueMt: 13000000,
    period: { en: 'Completed Dec 2020', pt: 'Concluído em Dez 2020' },
    year: 2020,
    status: 'completed',
    sourceRef: { en: 'SGEC Official Works Register', pt: 'Registo Oficial de Obras da SGEC' },
    summary: {
      en: 'Construction of the water supply system serving the Administrative Post of Nwamaquevele in Bilene District, Gaza Province, under PRAVIDA Lot VI.',
      pt: 'Construção do sistema de abastecimento de água do Posto Administrativo de Nwamaquevele, Distrito de Bilene, Província de Gaza, ao abrigo do PRAVIDA Lote VI.',
    },
    deliverables: {
      en: [
        'Complete water supply system for the Nwamaquevele Administrative Post',
        'Transmission, elevated storage, and rural distribution works',
        'Executed for DNASS under PRAVIDA Lot VI',
      ],
      pt: [
        'Sistema completo de abastecimento de água para o Posto Administrativo de Nwamaquevele',
        'Obras de adução, reservatório elevado e rede de distribuição rural',
        'Executado para a DNASS ao abrigo do PRAVIDA Lote VI',
      ],
    },
    techStack: ['multi-use-hydraulics', 'elevated-water-storage', 'reinforced-concrete'],
    plateVariant: 'water-network',
    gallery: [],
  },
  {
    id: 'boane-water-towers-2018',
    code: 'SGEC-14',
    title: {
      en: '4 Steel Water Towers, 4 Standpipes & 4 Drinking Troughs — Boane',
      pt: '4 Torres Metálicas, 4 Fontanários e 4 Bebedouros — Boane',
    },
    officialPtTitle:
      'Empreitada de Obras de Construção de 4 torres metálicas, 4 Fontanários e 4 Bebedouros para Escolas e Centros de Saúde no Distrito e Município de Boane (Eduardo Mondlane, Saldanha e Maanhane), Província de Maputo – Lote Único',
    industry: 'water-sanitation',
    secondaryIndustries: ['education', 'healthcare'],
    workType: { en: 'Water Towers & Community Standpipes', pt: 'Torres Metálicas e Fontanários' },
    client: { en: 'WaterAid Mozambique', pt: 'WaterAid Moçambique' },
    funder: { en: 'WaterAid', pt: 'WaterAid' },
    province: 'Maputo',
    location: {
      en: 'Eduardo Mondlane, Saldanha & Maanhane, Boane, Maputo',
      pt: 'Eduardo Mondlane, Saldanha e Maanhane, Boane, Maputo',
    },
    contractValueMt: 8500000,
    period: { en: 'Completed Oct 2018', pt: 'Concluído em Out 2018' },
    year: 2018,
    status: 'completed',
    sourceRef: { en: 'SGEC Official Works Register', pt: 'Registo Oficial de Obras da SGEC' },
    summary: {
      en: 'Turnkey construction of four elevated steel water towers, four public standpipes, and four drinking troughs serving schools and health centers in Eduardo Mondlane, Saldanha, and Maanhane (Boane District).',
      pt: 'Construção de quatro torres metálicas, quatro fontanários e quatro bebedouros para escolas e centros de saúde em Eduardo Mondlane, Saldanha e Maanhane, Distrito e Município de Boane.',
    },
    deliverables: {
      en: [
        '4 elevated galvanized steel water tower structures',
        '4 community standpipes and 4 institutional drinking troughs',
        'Installed for schools and health centers across Boane (Single Lot)',
      ],
      pt: [
        '4 torres metálicas elevadas de suporte para reservatórios de água',
        '4 fontanários comunitários e 4 bebedouros institucionais',
        'Instalados em escolas e centros de saúde no Distrito de Boane (Lote Único)',
      ],
    },
    techStack: ['elevated-water-storage', 'galvanized-steelwork', 'reinforced-concrete', 'multi-use-hydraulics'],
    plateVariant: 'water-network',
    gallery: [],
  },
  {
    id: 'boane-tchonissa-water-2017',
    code: 'SGEC-15',
    title: {
      en: 'Bairro Tchonissa Water Supply System — Boane (Panleen & SGEC Consortium)',
      pt: 'Sistema de Abastecimento de Água — Bairro Tchonissa, Boane',
    },
    officialPtTitle:
      'Empreitada de Obras de Construção do Sistema de Abastecimento de Água no Bairro Tchonissa no Distrito e Município de Boane (Consórcio Panleen & SGEC)',
    industry: 'water-sanitation',
    workType: { en: 'Water Supply System (Consortium)', pt: 'Abastecimento de Água (Consórcio)' },
    client: { en: 'WaterAid Mozambique', pt: 'WaterAid Moçambique' },
    funder: { en: 'WaterAid', pt: 'WaterAid' },
    province: 'Maputo',
    location: {
      en: 'Bairro Tchonissa, Boane District, Maputo Province',
      pt: 'Bairro Tchonissa, Distrito e Município de Boane, Maputo',
    },
    contractValueMt: 16000000,
    period: { en: 'Completed Aug 2017', pt: 'Concluído em Ago 2017' },
    year: 2017,
    status: 'completed',
    sourceRef: { en: 'SGEC Official Works Register', pt: 'Registo Oficial de Obras da SGEC' },
    summary: {
      en: 'Construction of the municipal water supply system serving Bairro Tchonissa in Boane District, executed through the Panleen & SGEC Consortium for WaterAid Mozambique.',
      pt: 'Construção do sistema de abastecimento de água no Bairro Tchonissa, Distrito e Município de Boane, executado pelo Consórcio Panleen & SGEC para a WaterAid Moçambique.',
    },
    deliverables: {
      en: [
        'Water supply network construction for Bairro Tchonissa',
        'Executed in joint venture (Consórcio Panleen & SGEC)',
        'Handed over to WaterAid Mozambique and Boane municipal authorities',
      ],
      pt: [
        'Construção do sistema de abastecimento de água no Bairro Tchonissa',
        'Execução em consórcio (Consórcio Panleen & SGEC)',
        'Entregue à WaterAid Moçambique e Município de Boane',
      ],
    },
    techStack: ['multi-use-hydraulics', 'elevated-water-storage', 'reinforced-concrete'],
    plateVariant: 'water-network',
    gallery: [],
  },
  {
    id: 'boane-standpipes-2017',
    code: 'SGEC-16',
    title: {
      en: '3 Community Standpipes — Rádio Marconi & Impala',
      pt: 'Construção de 3 Fontanários — Rádio Marconi e Impala',
    },
    officialPtTitle:
      'Construção de 3 fontanários (2 no bairro Rádio Marconi, 1 no bairro Impala)',
    industry: 'water-sanitation',
    workType: { en: 'Community Water Points', pt: 'Fontanários Comunitários' },
    client: { en: 'WaterAid Mozambique', pt: 'WaterAid Moçambique' },
    funder: { en: 'WaterAid', pt: 'WaterAid' },
    province: 'Maputo',
    location: {
      en: 'Bairro Rádio Marconi (2) & Bairro Impala (1), Maputo Province',
      pt: 'Bairro Rádio Marconi (2) e Bairro Impala (1), Maputo',
    },
    contractValueMt: 214000,
    period: { en: 'Completed Aug 2017', pt: 'Concluído em Ago 2017' },
    year: 2017,
    status: 'completed',
    sourceRef: { en: 'SGEC Official Works Register', pt: 'Registo Oficial de Obras da SGEC' },
    summary: {
      en: 'Construction of three public water standpipes delivering local access points in Bairro Rádio Marconi (two units) and Bairro Impala (one unit) for WaterAid Mozambique.',
      pt: 'Construção de três fontanários públicos: dois no Bairro Rádio Marconi e um no Bairro Impala, para a WaterAid Moçambique.',
    },
    deliverables: {
      en: [
        '2 public standpipes constructed in Bairro Rádio Marconi',
        '1 public standpipe constructed in Bairro Impala',
        'Masonry apron, drainage channel, and tap-stand civil works',
      ],
      pt: [
        '2 fontanários comunitários construídos no Bairro Rádio Marconi',
        '1 fontanário comunitário construído no Bairro Impala',
        'Bases em alvenaria, drenagem e torneiras de serviço',
      ],
    },
    techStack: ['load-bearing-masonry', 'multi-use-hydraulics'],
    plateVariant: 'water-network',
    gallery: [],
  },
  {
    id: 'boane-25-junho-saar-2016',
    code: 'SGEC-17',
    title: {
      en: '50 m³ Steel Tower, 100 m³ Concrete Reservoir & 5 Standpipes — Boane',
      pt: 'Depósito Elevado 50 m³, Reservatório 100 m³ e 5 Fontanários — Boane',
    },
    officialPtTitle:
      'Construção de um Depósito elevado metálico de 50 m³, Depósito Apoiado em betão com Capacidade de 100 m³ para reserva de Água, Casa de Comando, rede de distribuição e 5 fontanários, no SAAR do Bairro 25 de Junho, Localidade Eduardo Mondlane, Município de Boane',
    industry: 'water-sanitation',
    workType: { en: 'Reservoirs, Pump House & Network', pt: 'Reservatórios, Casa de Comando e Rede' },
    client: { en: 'WaterAid Mozambique', pt: 'WaterAid Moçambique' },
    funder: { en: 'WaterAid', pt: 'WaterAid' },
    province: 'Maputo',
    location: {
      en: 'Bairro 25 de Junho, Eduardo Mondlane, Boane, Maputo',
      pt: 'Bairro 25 de Junho, Eduardo Mondlane, Município de Boane',
    },
    contractValueMt: 10000000,
    period: { en: 'Completed Dec 2016', pt: 'Concluído em Dez 2016' },
    year: 2016,
    status: 'completed',
    sourceRef: { en: 'SGEC Official Works Register', pt: 'Registo Oficial de Obras da SGEC' },
    summary: {
      en: 'Turnkey construction of a 50 m³ elevated steel tank, a 100 m³ reinforced concrete ground reservoir, pump/control house, distribution network, and five standpipes for the Bairro 25 de Junho water system (SAAR) in Boane.',
      pt: 'Construção de um depósito elevado metálico de 50 m³, depósito apoiado em betão armado de 100 m³, casa de comando, rede de distribuição e cinco fontanários no SAAR do Bairro 25 de Junho, Município de Boane.',
    },
    deliverables: {
      en: [
        '50 m³ elevated steel storage tank',
        '100 m³ reinforced concrete ground water reserve reservoir',
        'Control/pump house, piped distribution network, and 5 public standpipes',
      ],
      pt: [
        'Depósito elevado metálico com capacidade de 50 m³',
        'Depósito apoiado em betão armado com capacidade de 100 m³',
        'Casa de comando, rede de distribuição e 5 fontanários comunitários',
      ],
    },
    techStack: ['elevated-water-storage', 'reinforced-concrete', 'galvanized-steelwork', 'multi-use-hydraulics'],
    plateVariant: 'water-network',
    gallery: [],
  },
  {
    id: 'boane-mahubo-biodigester-2017',
    code: 'SGEC-18',
    title: {
      en: 'Sewage & Biodigester System Rehabilitation — E.P. Eduardo Mondlane, Mahubo',
      pt: 'Reabilitação de Esgoto e Fossa Biodigestora — E.P. Eduardo Mondlane, Mahubo',
    },
    officialPtTitle:
      'Reabilitação do sistema de esgoto, fossa biodigestora da escola primária Eduardo Mondlane, em Mahubo, distrito de Boane',
    industry: 'education',
    secondaryIndustries: ['water-sanitation'],
    workType: { en: 'School Sanitation & Biodigester', pt: 'Saneamento Escolar e Biodigestão' },
    client: { en: 'WaterAid Mozambique', pt: 'WaterAid Moçambique' },
    funder: { en: 'WaterAid', pt: 'WaterAid' },
    province: 'Maputo',
    location: {
      en: 'Mahubo, Boane District, Maputo Province',
      pt: 'Mahubo, Distrito de Boane, Província de Maputo',
    },
    contractValueMt: 5000000,
    period: { en: 'Completed Jun 2017', pt: 'Concluído em Jun 2017' },
    year: 2017,
    status: 'completed',
    sourceRef: { en: 'SGEC Official Works Register', pt: 'Registo Oficial de Obras da SGEC' },
    summary: {
      en: 'Rehabilitation of the school sewage line and biodigester septic tank at Eduardo Mondlane Primary School in Mahubo, Boane District, funded by WaterAid Mozambique.',
      pt: 'Reabilitação do sistema de esgoto e fossa biodigestora da Escola Primária Eduardo Mondlane, em Mahubo, Distrito de Boane, para a WaterAid Moçambique.',
    },
    deliverables: {
      en: [
        'Rehabilitation of school sewage collection and drainage lines',
        'Biodigester septic treatment chamber reconstruction',
        'Completed for Eduardo Mondlane Primary School in Mahubo, Boane',
      ],
      pt: [
        'Reabilitação da rede de esgoto e colectores escolares',
        'Reconstrução e vedação da fossa biodigestora',
        'Executado na Escola Primária Eduardo Mondlane, Mahubo, Boane',
      ],
    },
    techStack: ['bio-waste-containment', 'reinforced-concrete', 'load-bearing-masonry'],
    plateVariant: 'school-wash',
    gallery: [],
  },
  {
    id: 'boane-tongogara-water-2019',
    code: 'SGEC-19',
    title: {
      en: 'Jossias Tongogara Water Supply Extension — Boane',
      pt: 'Extensão do Sistema de Abastecimento de Água — Jossias Tongogara, Boane',
    },
    officialPtTitle:
      'Extensão do sistema de Abastecimento de Água de Jossias Tongogara no distrito de Boane',
    industry: 'water-sanitation',
    workType: { en: 'Water Network Extension', pt: 'Extensão de Rede de Água' },
    client: { en: 'WaterAid Mozambique', pt: 'WaterAid Moçambique' },
    funder: { en: 'WaterAid', pt: 'WaterAid' },
    province: 'Maputo',
    location: {
      en: 'Jossias Tongogara, Boane District, Maputo Province',
      pt: 'Jossias Tongogara, Distrito de Boane, Província de Maputo',
    },
    contractValueMt: 2300000,
    period: { en: 'Completed Dec 2019', pt: 'Concluído em Dez 2019' },
    year: 2019,
    status: 'completed',
    sourceRef: { en: 'SGEC Official Works Register', pt: 'Registo Oficial de Obras da SGEC' },
    summary: {
      en: 'Extension of the rural water supply distribution network serving Jossias Tongogara in Boane District, expanding safe water coverage for WaterAid Mozambique.',
      pt: 'Extensão do sistema de abastecimento de água de Jossias Tongogara no Distrito de Boane, alargando o acesso comunitário à água potável para a WaterAid Moçambique.',
    },
    deliverables: {
      en: [
        'Extension of piped water distribution network (PSAA Tongogara)',
        'Trenching, pressure testing, and household/community tie-ins',
        'Commissioned in December 2019 for WaterAid Mozambique',
      ],
      pt: [
        'Extensão da rede de distribuição de água (PSAA Tongogara)',
        'Abertura de valas, ensaios de pressão e ligações à rede',
        'Concluído em Dezembro de 2019 para a WaterAid Moçambique',
      ],
    },
    techStack: ['multi-use-hydraulics'],
    plateVariant: 'water-network',
    gallery: [],
  },
  {
    id: 'jangamo-water-rehab-active',
    code: 'SGEC-20',
    title: {
      en: 'Jangamo Water Supply Rehabilitation & Expansion (Panleen & SGEC Consortium)',
      pt: 'Reabilitação e Expansão do Sistema de Água de Jangamo — Inhambane',
    },
    officialPtTitle:
      'Reabilitação e Expansão do Sistema de Abastecimento de Água de Jangamo, Distrito de Jangamo, Província de Inhambane (Consórcio Panleen & SGEC)',
    industry: 'water-sanitation',
    workType: { en: 'Water System Rehabilitation & Expansion', pt: 'Reabilitação e Expansão Hidráulica' },
    client: { en: 'DPOPHRH Inhambane', pt: 'DPOPHRH Inhambane' },
    province: 'Inhambane',
    location: {
      en: 'Jangamo District, Inhambane Province',
      pt: 'Distrito de Jangamo, Província de Inhambane',
    },
    contractValueMt: 46000000,
    period: { en: 'In Progress', pt: 'Em Curso' },
    year: 2026,
    status: 'in-progress',
    sourceRef: { en: 'SGEC Official Works Register', pt: 'Registo Oficial de Obras da SGEC' },
    summary: {
      en: 'SGEC’s second-largest active contract: rehabilitation and expansion of the Jangamo District water supply system in Inhambane Province, delivered through the Panleen & SGEC Consortium for DPOPHRH Inhambane.',
      pt: 'Segundo maior contrato activo da SGEC: reabilitação e expansão do sistema de abastecimento de água do Distrito de Jangamo, Província de Inhambane, pelo Consórcio Panleen & SGEC para a DPOPHRH Inhambane.',
    },
    deliverables: {
      en: [
        'Rehabilitation of existing Jangamo municipal/district water infrastructure',
        'Network expansion increasing storage and distribution reach across Jangamo',
        'Delivered in joint venture (Consórcio Panleen & SGEC) for DPOPHRH Inhambane',
      ],
      pt: [
        'Reabilitação da infraestrutura existente de abastecimento de água em Jangamo',
        'Expansão da rede para reforço de reserva e cobertura distrital',
        'Executado em consórcio (Consórcio Panleen & SGEC) para a DPOPHRH Inhambane',
      ],
    },
    techStack: ['multi-use-hydraulics', 'elevated-water-storage', 'reinforced-concrete', 'precast-culverts'],
    plateVariant: 'hydraulics',
    gallery: [],
  },
  {
    id: 'magude-motaze-water-2015',
    code: 'SGEC-21',
    title: {
      en: 'Motaze Water Supply Rehabilitation & Expansion — Phase IV, Magude',
      pt: 'Reabilitação e Expansão do Sistema de Água de Motaze — Fase IV',
    },
    officialPtTitle:
      'Reabilitação e Expansão do Sistema de Abastecimento de Água da Sede do Posto Administrativo de Motaze, Distrito de Magude – Fase IV',
    industry: 'water-sanitation',
    workType: { en: 'Water System Rehab (Phase IV)', pt: 'Reabilitação e Expansão de Água (Fase IV)' },
    client: { en: 'DPOPH – Maputo', pt: 'DPOPH – Maputo' },
    province: 'Maputo',
    location: {
      en: 'Motaze Administrative Post, Magude District, Maputo',
      pt: 'Posto Administrativo de Motaze, Distrito de Magude, Maputo',
    },
    contractValueMt: 3600000,
    period: { en: 'Completed Dec 2015', pt: 'Concluído em Dez 2015' },
    year: 2015,
    status: 'completed',
    sourceRef: { en: 'SGEC Official Works Register', pt: 'Registo Oficial de Obras da SGEC' },
    summary: {
      en: 'Phase IV rehabilitation and expansion of the water supply system serving the headquarters of Motaze Administrative Post in Magude District for DPOPH – Maputo.',
      pt: 'Fase IV de reabilitação e expansão do sistema de abastecimento de água da sede do Posto Administrativo de Motaze, Distrito de Magude, para a DPOPH – Maputo.',
    },
    deliverables: {
      en: [
        'Phase IV rehabilitation of existing Motaze water supply facilities',
        'Network expansion improving service pressure across the administrative post seat',
        'Completed in December 2015 for DPOPH – Maputo',
      ],
      pt: [
        'Reabilitação (Fase IV) das instalações existentes de água em Motaze',
        'Expansão da rede melhorando a cobertura na sede do posto administrativo',
        'Concluído em Dezembro de 2015 para a DPOPH – Maputo',
      ],
    },
    techStack: ['multi-use-hydraulics', 'reinforced-concrete'],
    plateVariant: 'water-network',
    gallery: [],
  },
  {
    id: 'magude-marule-water-2014',
    code: 'SGEC-22',
    title: {
      en: 'Marule Water Supply System — Magude District',
      pt: 'Sistema de Abastecimento de Água de Marule — Magude',
    },
    officialPtTitle:
      'Construção do Sistema de Abastecimento de Água da Sede do Posto Administrativo de Marule, Distrito de Magude (pela Julen Construções)',
    industry: 'water-sanitation',
    workType: { en: 'Rural Water Supply System', pt: 'Sistema de Abastecimento de Água' },
    client: { en: 'DPOPH – Maputo', pt: 'DPOPH – Maputo' },
    province: 'Maputo',
    location: {
      en: 'Marule Administrative Post, Magude District, Maputo',
      pt: 'Posto Administrativo de Marule, Distrito de Magude, Maputo',
    },
    contractValueMt: 14000000,
    period: { en: 'Completed Dec 2014', pt: 'Concluído em Dez 2014' },
    year: 2014,
    status: 'completed',
    sourceRef: { en: 'SGEC Official Works Register', pt: 'Registo Oficial de Obras da SGEC' },
    summary: {
      en: 'Construction of the water supply system serving the headquarters of Marule Administrative Post in Magude District, Maputo Province, executed for DPOPH – Maputo (with Julen Construções).',
      pt: 'Construção do sistema de abastecimento de água da sede do Posto Administrativo de Marule, Distrito de Magude, Província de Maputo, para a DPOPH – Maputo (pela Julen Construções).',
    },
    deliverables: {
      en: [
        'Rural water supply system construction for Marule Administrative Post',
        'Storage, civil supports, and community distribution pipeline works',
        'Delivered in December 2014 for DPOPH – Maputo',
      ],
      pt: [
        'Construção do sistema de abastecimento de água da sede de Marule',
        'Reservatório, estruturas civis e rede de distribuição comunitária',
        'Entregue em Dezembro de 2014 para a DPOPH – Maputo',
      ],
    },
    techStack: ['multi-use-hydraulics', 'elevated-water-storage', 'reinforced-concrete'],
    plateVariant: 'water-network',
    gallery: [],
  },
  {
    id: 'nhamatanda-water-2010',
    code: 'SGEC-23',
    title: {
      en: 'Nhamatanda Town Water Supply System — Sofala',
      pt: 'Sistema de Abastecimento de Água da Vila de Nhamatanda — Sofala',
    },
    officialPtTitle:
      'Construção do Sistema de Abastecimento de água da vila de Nhamatanda, Distrito de Nhamatanda',
    industry: 'water-sanitation',
    workType: { en: 'Municipal Water Supply System', pt: 'Abastecimento de Água Urbano' },
    client: { en: 'DNA', pt: 'DNA' },
    province: 'Sofala',
    location: {
      en: 'Nhamatanda Town, Sofala Province',
      pt: 'Vila de Nhamatanda, Província de Sofala',
    },
    contractValueMt: 26000000,
    period: { en: 'Completed Jul 2010', pt: 'Concluído em Jul 2010' },
    year: 2010,
    status: 'completed',
    sourceRef: { en: 'SGEC Official Works Register', pt: 'Registo Oficial de Obras da SGEC' },
    summary: {
      en: 'Construction of the town-scale water supply system serving Nhamatanda in Sofala Province, commissioned by the National Directorate of Water (DNA) — a landmark early reference in SGEC’s 20-year track record.',
      pt: 'Construção do sistema de abastecimento de água da vila de Nhamatanda, Província de Sofala, para a Direcção Nacional de Águas (DNA) — obra de referência no percurso de 20 anos da SGEC.',
    },
    deliverables: {
      en: [
        'Town-scale water supply network serving Nhamatanda District center',
        'Reinforced concrete hydraulic structures and transmission mains',
        'Completed in July 2010 for DNA',
      ],
      pt: [
        'Sistema urbano de abastecimento de água da vila de Nhamatanda',
        'Estruturas hidráulicas em betão armado e condutas principais',
        'Concluído em Julho de 2010 para a DNA',
      ],
    },
    techStack: ['multi-use-hydraulics', 'elevated-water-storage', 'reinforced-concrete'],
    plateVariant: 'water-network',
    gallery: [],
  },
  {
    id: 'dppfm-building-maintenance-2016',
    code: 'SGEC-24',
    title: {
      en: 'DPPFM New Building & Residences — Maintenance & Repair',
      pt: 'Manutenção e Reparação do Novo Edifício da DPPFM e Residências',
    },
    officialPtTitle: 'Manutenção e Reparação do Novo Edifício da DPPFM e suas Residências',
    industry: 'civil-drainage',
    workType: { en: 'Building Maintenance & Repair', pt: 'Manutenção e Reparação de Edifícios' },
    client: { en: 'DPPFM', pt: 'DPPFM' },
    province: 'Maputo',
    location: {
      en: 'Maputo, Mozambique',
      pt: 'Maputo, Moçambique',
    },
    contractValueMt: 12000000,
    period: { en: 'Completed Dec 2016', pt: 'Concluído em Dez 2016' },
    year: 2016,
    status: 'completed',
    sourceRef: { en: 'SGEC Official Works Register', pt: 'Registo Oficial de Obras da SGEC' },
    summary: {
      en: 'Comprehensive maintenance and repair works covering the new DPPFM institutional headquarters building and associated staff residences in Maputo.',
      pt: 'Obras abrangentes de manutenção e reparação no novo edifício sede da DPPFM e respectivas residências em Maputo.',
    },
    deliverables: {
      en: [
        'Structural, architectural, and MEP maintenance for the DPPFM building',
        'Refurbishment and corrective repairs across associated residences',
        'Completed in December 2016',
      ],
      pt: [
        'Manutenção civil, arquitectónica e de instalações no edifício da DPPFM',
        'Reparação e beneficiação das residências associadas',
        'Concluído em Dezembro de 2016',
      ],
    },
    techStack: ['load-bearing-masonry', 'interior-mep', 'aluminum-joinery'],
    plateVariant: 'health-multiuse',
    gallery: [],
  },
  {
    id: 'emose-hq-restrooms-2016',
    code: 'SGEC-25',
    title: {
      en: 'EMOSE Headquarters Restrooms — Rehabilitation & Remodeling',
      pt: 'Reabilitação e Remodelação das Casas de Banho da Sede — EMOSE',
    },
    officialPtTitle: 'Reabilitação e Remodelação das Casas de Banho da Sede',
    industry: 'civil-drainage',
    workType: { en: 'Corporate Building Rehabilitation', pt: 'Reabilitação de Edifício Sede' },
    client: { en: 'EMOSE', pt: 'EMOSE' },
    province: 'Maputo',
    location: {
      en: 'Maputo, Mozambique',
      pt: 'Maputo, Moçambique',
    },
    contractValueMt: 6000000,
    period: { en: 'Completed Nov 2016', pt: 'Concluído em Nov 2016' },
    year: 2016,
    status: 'completed',
    sourceRef: { en: 'SGEC Official Works Register', pt: 'Registo Oficial de Obras da SGEC' },
    summary: {
      en: 'Full rehabilitation and architectural remodeling of corporate restroom suites at EMOSE headquarters in Maputo, including plumbing, tiling, and interior fixtures.',
      pt: 'Reabilitação e remodelação integral das casas de banho da sede da EMOSE em Maputo, incluindo canalização, revestimentos e louças sanitárias.',
    },
    deliverables: {
      en: [
        'Complete demolition, plumbing upgrade, and sanitary fixture replacement',
        'Ceramic wall/floor finishes and modern corporate remodeling',
        'Completed in November 2016 for EMOSE',
      ],
      pt: [
        'Substituição integral de canalizações e equipamentos sanitários',
        'Revestimentos cerâmicos e remodelação arquitectónica moderna',
        'Concluído em Novembro de 2016 para a EMOSE',
      ],
    },
    techStack: ['interior-mep', 'load-bearing-masonry', 'aluminum-joinery'],
    plateVariant: 'health-multiuse',
    gallery: [],
  },
  {
    id: 'emose-dsi-offices-2016',
    code: 'SGEC-26',
    title: {
      en: 'EMOSE DSI Offices Rehabilitation — 3rd Floor',
      pt: 'Reabilitação dos Escritórios da DSI — 3º Andar, EMOSE',
    },
    officialPtTitle: 'Reabilitação dos Escritórios da DSI – 3º Andar',
    industry: 'civil-drainage',
    workType: { en: 'Office Fit-Out & Rehabilitation', pt: 'Reabilitação de Escritórios' },
    client: { en: 'EMOSE', pt: 'EMOSE' },
    province: 'Maputo',
    location: {
      en: 'Maputo, Mozambique',
      pt: 'Maputo, Moçambique',
    },
    contractValueMt: 2500000,
    period: { en: 'Completed Jan 2016', pt: 'Concluído em Jan 2016' },
    year: 2016,
    status: 'completed',
    sourceRef: { en: 'SGEC Official Works Register', pt: 'Registo Oficial de Obras da SGEC' },
    summary: {
      en: 'Interior rehabilitation, partitioning, lighting, and office finishing for the DSI department on the 3rd floor of EMOSE headquarters in Maputo.',
      pt: 'Reabilitação interior, divisórias, iluminação e acabamentos para os escritórios da DSI no 3º andar da EMOSE em Maputo.',
    },
    deliverables: {
      en: [
        'Full interior remodeling of the 3rd-floor DSI office suite',
        'Electrical, lighting, joinery, and ceiling finishes',
        'Completed in January 2016 for EMOSE',
      ],
      pt: [
        'Remodelação interior completa dos escritórios da DSI (3º andar)',
        'Instalações eléctricas, iluminação, caixilharia e tectos falsos',
        'Concluído em Janeiro de 2016 para a EMOSE',
      ],
    },
    techStack: ['interior-mep', 'aluminum-joinery', 'hvac-split-ac'],
    plateVariant: 'health-multiuse',
    gallery: [],
  },
  {
    id: 'emose-imovel-013-2015',
    code: 'SGEC-27',
    title: {
      en: 'EMOSE Property 013 — Rehabilitation of 8 Apartments',
      pt: 'Reabilitação e Restruturação de 8 Apartamentos — Imóvel 013 (EMOSE)',
    },
    officialPtTitle: 'Reabilitação e Restruturação de 8 Apartamentos do Imóvel 013',
    industry: 'civil-drainage',
    workType: { en: 'Residential Building Restructuring', pt: 'Reabilitação Residencial' },
    client: { en: 'EMOSE', pt: 'EMOSE' },
    province: 'Maputo',
    location: {
      en: 'Maputo, Mozambique',
      pt: 'Maputo, Moçambique',
    },
    contractValueMt: 9000000,
    period: { en: 'Completed Nov 2015', pt: 'Concluído em Nov 2015' },
    year: 2015,
    status: 'completed',
    sourceRef: { en: 'SGEC Official Works Register', pt: 'Registo Oficial de Obras da SGEC' },
    summary: {
      en: 'Structural rehabilitation and architectural restructuring of eight residential apartments in EMOSE Property 013, Maputo.',
      pt: 'Reabilitação e restruturação de oito apartamentos no Imóvel 013 da EMOSE, em Maputo.',
    },
    deliverables: {
      en: [
        'Structural and architectural restructuring across 8 apartment units',
        'Interior MEP, joinery, plumbing, and finishing upgrades',
        'Delivered in November 2015 for EMOSE',
      ],
      pt: [
        'Restruturação civil e arquitectónica de 8 unidades habitacionais',
        'Actualização de instalações interiores, canalização e caixilharia',
        'Entregue em Novembro de 2015 para a EMOSE',
      ],
    },
    techStack: ['load-bearing-masonry', 'interior-mep', 'aluminum-joinery', 'reinforced-concrete'],
    plateVariant: 'health-multiuse',
    gallery: [],
  },
  {
    id: 'emose-imovel-002-2015',
    code: 'SGEC-28',
    title: {
      en: 'EMOSE Property 002 — Rehabilitation of 6 Apartments',
      pt: 'Reabilitação e Restruturação de 6 Apartamentos — Imóvel 002 (EMOSE)',
    },
    officialPtTitle: 'Reabilitação e Restruturação de 6 Apartamentos do Imóvel 002',
    industry: 'civil-drainage',
    workType: { en: 'Residential Building Restructuring', pt: 'Reabilitação Residencial' },
    client: { en: 'EMOSE', pt: 'EMOSE' },
    province: 'Maputo',
    location: {
      en: 'Maputo, Mozambique',
      pt: 'Maputo, Moçambique',
    },
    contractValueMt: 6000000,
    period: { en: 'Completed Mar 2015', pt: 'Concluído em Mar 2015' },
    year: 2015,
    status: 'completed',
    sourceRef: { en: 'SGEC Official Works Register', pt: 'Registo Oficial de Obras da SGEC' },
    summary: {
      en: 'Rehabilitation and architectural restructuring of six apartments inside EMOSE Property 002 in Maputo.',
      pt: 'Reabilitação e restruturação de seis apartamentos no Imóvel 002 da EMOSE, em Maputo.',
    },
    deliverables: {
      en: [
        'Full restructuring and rehabilitation of 6 residential apartments',
        'Updated interior finishes, joinery, electrical, and sanitary systems',
        'Delivered in March 2015 for EMOSE',
      ],
      pt: [
        'Reabilitação e restruturação completa de 6 apartamentos',
        'Acabamentos interiores, caixilharia e redes eléctricas e sanitárias',
        'Entregue em Março de 2015 para a EMOSE',
      ],
    },
    techStack: ['load-bearing-masonry', 'interior-mep', 'aluminum-joinery'],
    plateVariant: 'health-multiuse',
    gallery: [],
  },
  {
    id: 'ndlavela-womens-facility-2014',
    code: 'SGEC-29',
    title: {
      en: 'Lot II — Canopies, Villa Paving & Civil Works, Ndlavela (Matola)',
      pt: 'Lote II — Alpendres, Pavimentação e Obras Diversas, Ndlavela (Matola)',
    },
    officialPtTitle:
      'Lote II – Construção de Alpendres, Pavimentação nas Vivendas e Trabalhos Diversos – Estabelecimento Penitenciário Especial para a Mulher',
    industry: 'civil-drainage',
    workType: { en: 'Canopies, Paving & Institutional Civil Works', pt: 'Alpendres, Pavimentação e Construção Civil' },
    client: {
      en: 'Estabelecimento Penitenciário Especial para a Mulher',
      pt: 'Estabelecimento Penitenciário Especial para a Mulher',
    },
    province: 'Maputo',
    location: {
      en: 'Ndlavela, Matola, Maputo Province',
      pt: 'Ndlavela, Matola, Província de Maputo',
    },
    contractValueMt: 11000000,
    period: { en: 'Completed Nov 2014', pt: 'Concluído em Nov 2014' },
    year: 2014,
    status: 'completed',
    sourceRef: { en: 'SGEC Official Works Register', pt: 'Registo Oficial de Obras da SGEC' },
    summary: {
      en: 'Lot II civil construction contract including covered parking/canteen canopies, residential villa paving, and miscellaneous institutional works at the Women’s Special Correctional Facility in Ndlavela, Matola.',
      pt: 'Empreitada Lote II compreendendo construção de alpendres de estacionamento e lanchonete, pavimentação nas vivendas e trabalhos diversos no Estabelecimento Penitenciário Especial para a Mulher, em Ndlavela, Matola.',
    },
    deliverables: {
      en: [
        'Steel-and-masonry parking and canteen canopies',
        'Exterior paving across residential villas and access walkways',
        'Miscellaneous institutional civil rehabilitation works (Lot II)',
      ],
      pt: [
        'Construção de alpendres de estacionamento e lanchonete',
        'Pavimentação exterior nas vivendas e acessos internos',
        'Trabalhos diversos de construção civil institucional (Lote II)',
      ],
    },
    techStack: ['reinforced-concrete', 'load-bearing-masonry', 'corrugated-roofing', 'galvanized-steelwork'],
    plateVariant: 'health-multiuse',
    gallery: [],
  },
];

export const HERO_SLIDES = [
  {
    src: '/assets/sgec/WhatsApp_Image_2026-08-25_at_19.55.39_ee2829ee.jpeg',
    objectPosition: 'center 62%',
    projectId: 'bongane-wash-lot-2',
    kicker: { en: 'Healthcare · Chongoene, Gaza', pt: 'Saúde · Chongoene, Gaza' },
    title: {
      en: 'Bongane Health Center — Inclusive Sanitary Block',
      pt: 'Centro de Saúde de Bongane — Bloco Sanitário Inclusivo',
    },
    meta: { en: '6,496,676.91 MT · WaterAid', pt: '6.496.676,91 MT · WaterAid' },
  },
  {
    src: '/assets/sgec/WhatsApp_Image_2026-08-25_at_19.58.10__1__95e3b248.jpeg',
    objectPosition: 'center 50%',
    projectId: 'bongane-wash-lot-2',
    kicker: { en: 'Bio-Waste & Sanitation · Gaza', pt: 'Resíduos Hospitalares · Gaza' },
    title: {
      en: 'Refractory-Brick Medical Waste Incinerator Pavilion',
      pt: 'Pavilhão de Incineradora em Tijolo Refractário',
    },
    meta: { en: 'Completed June 2026 · Lot 2', pt: 'Concluído em Junho 2026 · Lote 2' },
  },
  {
    src: '/assets/sgec/WhatsApp_Image_2026-08-25_at_20.14.04__1__d2120973.jpeg',
    objectPosition: 'center 52%',
    projectId: 'saaj-youth-health-unit',
    kicker: { en: 'Healthcare Rehabilitation · Gaza', pt: 'Reabilitação de Saúde · Gaza' },
    title: {
      en: 'SAAJ Youth-Friendly Health Unit',
      pt: 'Unidade de Saúde SAAJ',
    },
    meta: { en: 'Completed May 2026 · CCS & Sweden', pt: 'Concluído em Maio 2026 · CCS e Suécia' },
  },
];

export function buildGalleryItems(projects: Project[]): GalleryItem[] {
  const items: GalleryItem[] = [];
  for (const project of projects) {
    project.gallery.forEach((media, idx) => {
      items.push({
        id: `${project.id}-${idx}`,
        src: media.src,
        caption: media.caption,
        category: media.category,
        projectId: project.id,
        projectTitle: project.title,
        location: project.location,
      });
    });
  }
  return items;
}

export const SERVICE_AREAS: ServiceArea[] = [
  {
    number: '01',
    id: 'buildings-monuments',
    title: { en: 'Buildings & Monuments', pt: 'Edifícios e Monumentos' },
    categoryRef: { en: 'Category I', pt: 'Categoria I' },
    description: {
      en: 'New construction, structural masonry, architectural rehabilitation, interior fit-outs, health units, school blocks, and maintenance works.',
      pt: 'Construção nova, alvenaria estrutural, reabilitação arquitectónica, acabamentos interiores, unidades sanitárias, escolas e manutenção de edifícios.',
    },
    relatedIndustry: 'healthcare',
    relatedTech: ['reinforced-concrete', 'load-bearing-masonry', 'aluminum-joinery', 'signage-murals'],
  },
  {
    number: '02',
    id: 'roads-communication',
    title: { en: 'Roads & Communication Routes', pt: 'Vias de Comunicação' },
    categoryRef: { en: 'Roads & Bridges', pt: 'Estradas e Pontes' },
    description: {
      en: 'Civil engineering, design, management, and supervision of roads, bridges, stormwater drainage crossings, and precast culvert structures.',
      pt: 'Elaboração, gestão, execução e fiscalização de estradas, pontes, travessias hidráulicas de drenagem pluvial e manilhas pré-fabricadas.',
    },
    relatedIndustry: 'civil-drainage',
    relatedTech: ['precast-culverts', 'reinforced-concrete', 'rainwater-harvesting'],
  },
  {
    number: '03',
    id: 'hydraulic-works',
    title: { en: 'Hydraulic Works', pt: 'Obras Hidráulicas' },
    categoryRef: { en: 'Category III', pt: 'Categoria III' },
    description: {
      en: 'Resilient multi-use water supply networks, rural and urban distribution systems, elevated storage tanks, drip irrigation, and hydrological works.',
      pt: 'Sistemas resilientes de abastecimento de água multiuso, redes rurais e urbanas, depósitos elevados, rega gota-a-gota e obras hidrológicas.',
    },
    relatedIndustry: 'water-sanitation',
    relatedTech: ['multi-use-hydraulics', 'elevated-water-storage', 'drip-irrigation'],
  },
  {
    number: '04',
    id: 'wash-consultancy',
    title: { en: 'Water & Sanitation Consultancy', pt: 'Consultoria de Água e Saneamento' },
    description: {
      en: 'Technical feasibility, tender preparation, project management, independent supervision (fiscalização), and inclusive WASH infrastructure delivery.',
      pt: 'Estudos de viabilidade técnica, gestão de projectos, fiscalização independente de obras e infraestruturas inclusivas de água, saneamento e higiene.',
    },
    relatedIndustry: 'education',
    relatedTech: ['universal-accessibility', 'rainwater-harvesting', 'elevated-water-storage'],
  },
  {
    number: '05',
    id: 'electricity',
    title: { en: 'Electricity', pt: 'Eletricidade' },
    categoryRef: { en: 'HV / LV & MEP', pt: 'AT / BT e AVAC' },
    description: {
      en: 'Rehabilitation and installation of high- and low-voltage electrical distribution grids, interior building wiring, LED lighting, and HVAC climate systems.',
      pt: 'Reabilitação e instalação de redes eléctricas de alta e baixa tensão, instalações eléctricas interiores, iluminação LED e sistemas de climatização.',
    },
    relatedIndustry: 'energy-electrical',
    relatedTech: ['hv-lv-electrical', 'interior-mep', 'hvac-split-ac'],
  },
  {
    number: '06',
    id: 'environmental-studies',
    title: { en: 'Environmental Research & Studies', pt: 'Pesquisas e Estudos Ambientais' },
    description: {
      en: 'Environmental compliance, pollution-control parameters, and specialized bio-waste containment facilities including medical waste incinerators and pits.',
      pt: 'Enquadramento ambiental, controlo de poluição e execução de infraestruturas de gestão de resíduos hospitalares, incluindo incineradoras e fossas.',
    },
    relatedIndustry: 'healthcare',
    relatedTech: ['refractory-incineration', 'bio-waste-containment', 'perimeter-fencing'],
  },
  {
    number: '07',
    id: 'community-pec',
    title: { en: 'Community Participation & Education (PEC)', pt: 'PEC (Participação e Educação Comunitária)' },
    description: {
      en: 'Culturally grounded stakeholder engagement integrating local traditions, rules, and hygiene awareness alongside physical infrastructure works.',
      pt: 'Envolvimento comunitário respeitando a cultura, tradições e regras locais, aliando educação e participação às obras de infraestruturas.',
    },
    relatedIndustry: 'water-sanitation',
    relatedTech: ['universal-accessibility', 'signage-murals'],
  },
];

export const MOZAMBIQUE_PROVINCES = [
  'Maputo City',
  'Maputo',
  'Gaza',
  'Inhambane',
  'Sofala',
  'Manica',
  'Tete',
  'Zambézia',
  'Nampula',
  'Niassa',
  'Cabo Delgado',
];

export const ENVIRONMENTAL_STUDIES: EnvironmentalStudy[] = [
  {
    id: 'pollution-control',
    number: '01',
    title: {
      en: 'Environmental Compliance & Pollution Control',
      pt: 'Enquadramento Ambiental e Controlo de Poluição',
    },
    focus: {
      en: 'Regulatory Compliance · Site Supervision',
      pt: 'Legislação Ambiental · Fiscalização de Obra',
    },
    summary: {
      en: 'SGEC bases every civil, hydraulic, and sanitation project on pre-established technical parameters with strict attention to environmental pollution control, national environmental legislation, and tender specifications.',
      pt: 'A SGEC baseia toda a execução de obras civis, hidráulicas e de saneamento em parâmetros técnicos pré-estabelecidos, com rigoroso controlo de poluição ambiental e cumprimento integral da legislação vigente.',
    },
    methodology: {
      en: [
        'Pre-construction site screening aligned with Mozambican environmental norms and donor safeguards (World Bank / WaterAid).',
        'Dedicated pollution-control protocols governing soil disturbance, effluent discharge, and construction waste handling.',
        'Independent supervision (fiscalização) verifying environmental and quality-policy compliance from mobilization to handover.',
      ],
      pt: [
        'Enquadramento prévio do local em conformidade com as normas ambientais moçambicanas e salvaguardas de financiadores (Banco Mundial / WaterAid).',
        'Protocolos de controlo de poluição para movimentação de terras, efluentes e gestão de resíduos de estaleiro.',
        'Fiscalização independente garantindo o cumprimento dos parâmetros ambientais e cadernos de encargos até à entrega da obra.',
      ],
    },
    image: '/assets/sgec/WhatsApp_Image_2026-08-25_at_20.05.50_4c8f780c.jpeg',
    imageCaption: {
      en: 'Perimeter-fenced bio-waste treatment compound engineered to isolate hazardous streams and protect surrounding clinic grounds (Bongane, Chongoene).',
      pt: 'Parque vedado de tratamento de resíduos projectado para isolar fluxos hospitalares e proteger a área clínica envolvente (Bongane, Chongoene).',
    },
    relatedTech: ['bio-waste-containment', 'perimeter-fencing'],
    relatedProjectId: 'bongane-wash-lot-2',
  },
  {
    id: 'bio-waste-studies',
    number: '02',
    title: {
      en: 'Healthcare Bio-Waste & Containment Engineering',
      pt: 'Gestão de Resíduos Hospitalares e Contenção Segura',
    },
    focus: {
      en: 'Incineration · Sealed Containment Pits',
      pt: 'Incineração · Fossas Seladas de Contenção',
    },
    summary: {
      en: 'Specialized environmental design and construction for health facilities requiring safe segregation, thermal treatment, and groundwater-protected disposal of infectious, sharps, and organic medical waste.',
      pt: 'Estudo e construção de infraestruturas especializadas para unidades sanitárias, assegurando separação, tratamento térmico e deposição segura de resíduos infecciosos, cortantes e orgânicos.',
    },
    methodology: {
      en: [
        'Refractory-brick combustion chambers paired with elevated exhaust chimney stacks and protective steel canopies.',
        'Twin vented ash and sharps disposal chambers fitted with lockable galvanized hatches and PVC ventilation columns.',
        'Circular concrete-block lined organic and placenta pits topped with sealed reinforced slabs to prevent groundwater contamination.',
      ],
      pt: [
        'Câmaras de combustão em tijolo refractário com chaminés de exaustão elevadas e coberturas metálicas de protecção.',
        'Fossas gémeas ventiladas para cinzas e objectos cortantes com tampas galvanizadas com cadeado e colunas de ventilação em PVC.',
        'Fossas circulares revestidas a blocos com laje selada para resíduos orgânicos e placenta, protegendo os lençóis freáticos.',
      ],
    },
    image: '/assets/sgec/WhatsApp_Image_2026-08-25_at_19.58.10__1__95e3b248.jpeg',
    imageCaption: {
      en: 'Refractory-brick medical waste incinerator pavilion with concrete columns, exhaust stack, and adjacent twin disposal chambers.',
      pt: 'Pavilhão de incineradora em tijolo refractário com pilares em betão armado, chaminé de exaustão e fossas gémeas adjacentes.',
    },
    relatedTech: ['refractory-incineration', 'bio-waste-containment', 'reinforced-concrete'],
    relatedProjectId: 'bongane-wash-lot-2',
  },
  {
    id: 'hydrology-wash',
    number: '03',
    title: {
      en: 'Hydrological, Stormwater & WASH Feasibility',
      pt: 'Estudos Hidrológicos, Drenagem Pluvial e WASH',
    },
    focus: {
      en: 'Water Supply · Urban Drainage',
      pt: 'Abastecimento de Água · Drenagem Pluvial',
    },
    summary: {
      en: 'Technical feasibility and hydrological assessments supporting climate-resilient multi-use water networks, stormwater culvert crossings, and institutional rainwater harvesting across Mozambique.',
      pt: 'Estudos de viabilidade técnica e análises hidrológicas para redes multiuso resilientes de abastecimento de água, colectores de drenagem pluvial e aproveitamento de águas pluviais.',
    },
    methodology: {
      en: [
        'Hydraulic capacity and hydrological studies for multi-use rural water supply, elevated tanks, and drip irrigation systems.',
        'Stormwater drainage engineering using crushed-aggregate bedding, precast reinforced concrete culverts, and masonry inspection chambers.',
        'Rooftop rainwater harvesting and downpipe routing reducing site erosion while supplementing facility water storage.',
      ],
      pt: [
        'Estudos hidráulicos e hidrológicos para sistemas multiuso rurais, depósitos elevados e redes de rega gota-a-gota.',
        'Engenharia de drenagem pluvial com leito de brita, manilhas pré-fabricadas de betão armado e caixas de inspecção.',
        'Sistemas de captação de águas pluviais reduzindo a erosão local e reforçando a reserva hídrica das unidades.',
      ],
    },
    image: '/assets/sgec/Aguas_e_Saneamento_8d9a9b0a.jpeg',
    imageCaption: {
      en: 'Precast reinforced concrete stormwater culvert line aligned on crushed-aggregate bedding into a masonry inspection chamber.',
      pt: 'Colector pluvial em manilhas de betão armado assente sobre brita e ligado a caixa de visita em blocos de betão.',
    },
    relatedTech: ['multi-use-hydraulics', 'precast-culverts', 'rainwater-harvesting'],
    relatedProjectId: 'stormwater-drainage-culverts',
  },
  {
    id: 'community-pec',
    number: '04',
    title: {
      en: 'Community Environmental Education (PEC) & Risk Prevention',
      pt: 'Educação Ambiental Comunitária (PEC) e Prevenção de Riscos',
    },
    focus: {
      en: 'Community Stewardship · Occupational Health',
      pt: 'Participação Comunitária · Saúde Ocupacional',
    },
    summary: {
      en: 'Integrating Community Participation & Education (PEC) with occupational risk prevention so local communities, health staff, and site teams sustain safe water, hygiene, and environmental practices.',
      pt: 'Integração da Participação e Educação Comunitária (PEC) com prevenção de riscos profissionais para garantir a sustentabilidade ambiental, higiene e segurança em cada comunidade.',
    },
    methodology: {
      en: [
        'Culturally grounded community engagement respecting local customs, governance rules, and hygiene education.',
        'Inclusive WASH architecture combining gender-separated sanitation, accessible concrete ramps, handrails, and exterior handwashing.',
        'Workplace risk prevention, worker health protection, and clear visual signage on all active and completed sites.',
      ],
      pt: [
        'Envolvimento comunitário respeitando a cultura, tradições e regras locais aliado à sensibilização em higiene.',
        'Infraestruturas WASH inclusivas com blocos separados por género, rampas de acessibilidade, corrimãos e lavatórios exteriores.',
        'Prevenção de riscos profissionais, saúde no trabalho e sinalética educativa clara em todas as obras entregues.',
      ],
    },
    image: '/assets/sgec/WhatsApp_Image_2026-08-25_at_19.55.39_ee2829ee.jpeg',
    imageCaption: {
      en: 'Accessible community sanitary block featuring wheelchair ramp, galvanized handrails, exterior washbasin, and hygiene signage.',
      pt: 'Bloco sanitário comunitário inclusivo com rampa de acessibilidade, corrimãos galvanizados, lavatório exterior e sinalética.',
    },
    relatedTech: ['universal-accessibility', 'signage-murals', 'rainwater-harvesting'],
    relatedProjectId: 'bongane-wash-lot-2',
  },
];

export const COMMUNITY_PILLARS: CommunityPillar[] = [
  {
    id: 'pec-local-engagement',
    number: '01',
    title: {
      en: 'Community Participation & Education (PEC)',
      pt: 'Participação e Educação Comunitária (PEC)',
    },
    focus: {
      en: 'Local Culture · Governance · Partnerships',
      pt: 'Cultura Local · Lideranças · Parcerias',
    },
    summary: {
      en: 'SGEC’s multidisciplinary team pairs civil engineers and architects with community development specialists, building trust with district governments and local leaders while respecting traditional customs and community rules.',
      pt: 'A equipa multidisciplinar da SGEC alia engenheiros civis e arquitectos a especialistas em desenvolvimento comunitário, trabalhando em sintonia com governos distritais, lideranças e tradições locais.',
    },
    initiatives: {
      en: [
        'Pre-mobilization consultations with district administrators, school boards, health directors, and local community representatives.',
        'Respect for cultural traditions, local site protocols, and transparent community communication across Maputo, Gaza, Inhambane, Sofala, Nampula, and Cabo Delgado.',
        'Local labor engagement and skills transfer alongside SGEC’s 30 permanent technical specialists.',
      ],
      pt: [
        'Consultas prévias com administrações distritais, direcções escolares, unidades de saúde e representantes comunitários.',
        'Respeito pelas tradições, normas locais e comunicação transparente em Maputo, Gaza, Inhambane, Sofala, Nampula e Cabo Delgado.',
        'Integração de mão-de-obra local e transferência de competências acompanhada pelos 30 técnicos permanentes da SGEC.',
      ],
    },
    image: '/assets/sgec/Contrucao_civil_6a84e1ac.jpg',
    imageCaption: {
      en: 'Active community building works executed with skilled local teams, structural masonry, and on-site supervision.',
      pt: 'Obras de construção civil em curso com equipas locais especializadas, alvenaria estrutural e supervisão técnica.',
    },
    relatedTech: ['load-bearing-masonry', 'reinforced-concrete'],
    relatedProjectId: 'general-civil-masonry-works',
  },
  {
    id: 'inclusive-wash-schools',
    number: '02',
    title: {
      en: 'Inclusive School & Clinic WASH Infrastructure',
      pt: 'Saneamento Inclusivo Escolar e Comunitário',
    },
    focus: {
      en: 'Disability Access · Gender Equity · Child Hygiene',
      pt: 'Acessibilidade · Equidade de Género · Higiene Escolar',
    },
    summary: {
      en: 'Dedicated construction of inclusive, gender-separated sanitary blocks, elevated storage tanks, and handwashing stations at rural basic schools and clinics so every student, mother, and person with reduced mobility has safe access.',
      pt: 'Construção de blocos sanitários inclusivos separados por género, depósitos elevados e pontos de lavagem das mãos em escolas básicas e centros de saúde para garantir acesso digno a alunos, utentes e pessoas com mobilidade reduzida.',
    },
    initiatives: {
      en: [
        'Wheelchair-accessible concrete ramps, non-slip approaches, galvanized tubular handrails, and widened cubicles with accessible pictograms.',
        'Dedicated student handwashing stations and elevated storage tanks delivered in partnership with WaterAid and district SDEJT/SDPI offices.',
        'Hygienic school and clinic sanitation delivered across Chókwè, Chongoene, Maputo, and Sofala.',
      ],
      pt: [
        'Rampas em betão para cadeiras de rodas, corrimãos tubulares galvanizados e compartimentos acessíveis devidamente sinalizados.',
        'Pontos dedicados de lavagem das mãos e depósitos elevados entregues em parceria com a WaterAid e serviços distritais.',
        'Blocos higiénicos para escolas e centros de saúde executados em Chókwè, Chongoene, Maputo e Sofala.',
      ],
    },
    image: '/assets/sgec/WhatsApp_Image_2026-08-25_at_19.55.39_ee2829ee.jpeg',
    imageCaption: {
      en: 'Inclusive sanitary block delivered at Bongane featuring universal wheelchair access ramp, handrails, and exterior handwashing.',
      pt: 'Bloco sanitário inclusivo em Bongane com rampa de acessibilidade universal, corrimãos e lavatório exterior.',
    },
    relatedTech: ['universal-accessibility', 'elevated-water-storage', 'rainwater-harvesting'],
    relatedProjectId: 'bongane-wash-lot-2',
  },
  {
    id: 'youth-health-spaces',
    number: '03',
    title: {
      en: 'Youth Health Pavilions & Public Awareness (SAAJ)',
      pt: 'Espaços de Saúde Juvenil e Sensibilização (SAAJ)',
    },
    focus: {
      en: 'Adolescent Health · Community Murals · Dignity',
      pt: 'Saúde do Adolescente · Murais Educativos · Acolhimento',
    },
    summary: {
      en: 'Architectural rehabilitation of Adolescent and Youth-Friendly Health Services (SAAJ), creating welcoming, climate-controlled clinical environments enhanced by exterior health-education murals.',
      pt: 'Reabilitação arquitectónica de pavilhões de Serviços Amigos dos Adolescentes e Jovens (SAAJ), criando espaços clínicos acolhedores e climatizados complementados por murais educativos comunitários.',
    },
    initiatives: {
      en: [
        'Custom painted youth-health murals communicating care, privacy, and prevention directly on community-facing clinic facades.',
        'Upgraded triage, waiting areas, reproductive-health counseling rooms, and clean ceramic-tiled restrooms.',
        'Delivered in Gaza Province with institutional support from CCS (Centro de Colaboração em Saúde) and Sweden / Sverige.',
      ],
      pt: [
        'Murais educativos pintados nas fachadas das unidades comunicando saúde juvenil, prevenção e acesso ao cuidado.',
        'Salas de triagem, espera e gabinetes de saúde sexual reprodutiva climatizados e com sinalética acessível.',
        'Executado na Província de Gaza com apoio do CCS (Centro de Colaboração em Saúde) e Suécia / Sverige.',
      ],
    },
    image: '/assets/sgec/WhatsApp_Image_2026-08-25_at_20.14.04__1__d2120973.jpeg',
    imageCaption: {
      en: 'Completed SAAJ Youth-Friendly Health Unit facade with health-awareness murals and protected community entrance.',
      pt: 'Fachada concluída da unidade SAAJ com murais educativos de saúde juvenil e entrada coberta.',
    },
    relatedTech: ['signage-murals', 'hvac-split-ac', 'interior-mep'],
    relatedProjectId: 'saaj-youth-health-unit',
  },
  {
    id: 'rural-water-resilience',
    number: '04',
    title: {
      en: 'Multi-Use Rural Water & School Stewardships',
      pt: 'Água Rural Multiuso e Gestão Comunitária',
    },
    focus: {
      en: 'Water Security · Handover Training · Sustainability',
      pt: 'Segurança Hídrica · Formação na Entrega · Sustentabilidade',
    },
    summary: {
      en: 'Expanding dependable rural and peri-urban water access through World Bank / FNDS multi-use systems and elevated school reservoirs, backed by transparent handover documentation and community upkeep guidance.',
      pt: 'Ampliação do acesso fiável à água rural e periurbana através de sistemas multiuso (FNDS / Banco Mundial) e reservatórios escolares elevados, apoiados por entrega documentada e gestão comunitária.',
    },
    initiatives: {
      en: [
        'Multi-use hydraulic networks serving households, community centers, and agricultural drip-irrigation plots in Manhiça, Namaacha, Boane, and Guijá.',
        'School water towers and piped handwashing networks engineered for rapid maintenance by local committees.',
        'Publicly displayed project boards promoting transparency on public funding, contractors, and technical leads.',
      ],
      pt: [
        'Sistemas hidráulicos multiuso servindo famílias, unidades comunitárias e rega agrícola na Manhiça, Namaacha, Boane e Guijá.',
        'Depósitos elevados e pontos de água escolares projectados para operação simples por comités locais.',
        'Placas de obra públicas promovendo transparência sobre financiamento, empreiteiro e direcção técnica.',
      ],
    },
    image: '/assets/sgec/WhatsApp_Image_2026-08-25_at_17.49.57_228fe5f0.jpeg',
    imageCaption: {
      en: 'Chókwè District official site record for Nwachicoluane Basic School inclusive sanitary block and elevated water tank.',
      pt: 'Registo oficial em Chókwè da obra de bloco sanitário inclusivo e depósito elevado na Escola Básica de Nwachicoluane.',
    },
    relatedTech: ['multi-use-hydraulics', 'elevated-water-storage', 'drip-irrigation'],
    relatedProjectId: 'nwachicoluane-school-wash',
  },
];

export interface TrustCredential {
  id: string;
  label: LocalizedText;
  detail: LocalizedText;
  href: string;
}

export const TRUST_CREDENTIALS: TrustCredential[] = [
  {
    id: 'alvara',
    label: { en: 'Alvará 154/OP1/030Z/2024', pt: 'Alvará 154/OP1/030Z/2024' },
    detail: { en: '7th Class · Cat. I, III, V & VI', pt: '7ª Classe · Cat. I, III, V e VI' },
    href: '#capabilities',
  },
  {
    id: 'erp',
    label: { en: 'Primavera ERP Controls', pt: 'Gestão Primavera ERP' },
    detail: { en: 'Daily & monthly contract reporting', pt: 'Controlo financeiro diário e mensal' },
    href: '#capabilities',
  },
  {
    id: 'specialists',
    label: { en: '30 Permanent Specialists', pt: '30 Técnicos Permanentes' },
    detail: { en: 'Engineers, architects & PEC staff', pt: 'Engenheiros, arquitectos e equipa PEC' },
    href: '#community',
  },
  {
    id: 'catalog',
    label: { en: '29+ Official Contracts', pt: '29+ Contratos Oficiais' },
    detail: { en: 'Delivered across 6 provinces since 2010', pt: 'Executados em 6 províncias desde 2010' },
    href: '#projects',
  },
];

export interface DocumentedPartner {
  id: string;
  name: LocalizedText;
  role: LocalizedText;
  searchTerm: string;
}

export const DOCUMENTED_PARTNERS: DocumentedPartner[] = [
  {
    id: 'fnds-wb',
    name: { en: 'FNDS · World Bank', pt: 'FNDS · Banco Mundial' },
    role: { en: 'Hydraulic Works · 60,000,000 MT', pt: 'Obras Hidráulicas · 60 000 000 MT' },
    searchTerm: 'FNDS',
  },
  {
    id: 'wateraid',
    name: { en: 'WaterAid Mozambique', pt: 'WaterAid Moçambique' },
    role: { en: 'Health & School WASH', pt: 'WASH Saúde e Escolas' },
    searchTerm: 'WaterAid',
  },
  {
    id: 'dnass',
    name: { en: 'DNASS', pt: 'DNASS' },
    role: { en: 'Water Supply & COVID-19 WASH', pt: 'Água e Saneamento Escolar' },
    searchTerm: 'DNASS',
  },
  {
    id: 'aias',
    name: { en: 'AIAS, IP', pt: 'AIAS, IP' },
    role: { en: '21 Schools & 4 IFPs · 22,000,000 MT', pt: '21 Escolas e 4 IFPs · 22 000 000 MT' },
    searchTerm: 'AIAS',
  },
  {
    id: 'dpophrh',
    name: { en: 'DPOPHRH · Inhambane & Nampula', pt: 'DPOPHRH · Inhambane e Nampula' },
    role: { en: 'Water & MHM Schools · 55,000,000 MT', pt: 'Água e Escolas · 55 000 000 MT' },
    searchTerm: 'DPOPHRH',
  },
  {
    id: 'emose',
    name: { en: 'EMOSE', pt: 'EMOSE' },
    role: { en: 'Building Rehab · 23,500,000 MT', pt: 'Reabilitação Civil · 23 500 000 MT' },
    searchTerm: 'EMOSE',
  },
];

export interface ProvincePin {
  province: string;
  hub: LocalizedText;
  lat: number;
  lon: number;
  highlightDistricts: LocalizedText;
}

export const OPERATIONAL_PROVINCE_PINS: ProvincePin[] = [
  {
    province: 'Cabo Delgado',
    hub: { en: 'Palma District', pt: 'Distrito de Palma' },
    lat: -10.78,
    lon: 40.48,
    highlightDistricts: { en: 'Palma (HV/LV Grid)', pt: 'Palma (Rede AT/BT)' },
  },
  {
    province: 'Nampula',
    hub: { en: 'Liupo & Mogovolas', pt: 'Liupo e Mogovolas' },
    lat: -15.12,
    lon: 39.27,
    highlightDistricts: { en: '4 Inclusive School WASH Sites', pt: '4 Escolas Inclusivas WASH' },
  },
  {
    province: 'Sofala',
    hub: { en: 'Beira, Nhamatanda & Muanza', pt: 'Beira, Nhamatanda e Muanza' },
    lat: -19.84,
    lon: 34.84,
    highlightDistricts: { en: 'Beira, Dondo, Muanza, Cheringoma, Nhamatanda', pt: 'Beira, Dondo, Muanza, Cheringoma, Nhamatanda' },
  },
  {
    province: 'Inhambane',
    hub: { en: 'Jangamo & Corridor', pt: 'Jangamo e Corredor Sul' },
    lat: -23.86,
    lon: 35.38,
    highlightDistricts: { en: 'Jangamo Water & Drip Irrigation', pt: 'Água em Jangamo e Rega Gota-a-Gota' },
  },
  {
    province: 'Gaza',
    hub: { en: 'Chongoene, Chókwè & Guijá', pt: 'Chongoene, Chókwè e Guijá' },
    lat: -24.75,
    lon: 33.42,
    highlightDistricts: { en: 'Chongoene, Chókwè, Guijá, Bilene', pt: 'Chongoene, Chókwè, Guijá, Bilene' },
  },
  {
    province: 'Maputo',
    hub: { en: 'Maputo, Boane & Manhiça', pt: 'Maputo, Boane e Manhiça' },
    lat: -25.88,
    lon: 32.58,
    highlightDistricts: {
      en: 'Manhiça, Namaacha, Boane, Magude, Moamba, Marracuene, Matutuíne',
      pt: 'Manhiça, Namaacha, Boane, Magude, Moamba, Marracuene, Matutuíne',
    },
  },
];

export const OFFICE_PROFILE = {
  city: { en: 'Maputo, Mozambique', pt: 'Maputo, Moçambique' },
  regionLabel: {
    en: 'Headquarters & Nationwide Dispatch',
    pt: 'Sede e Operações em Todo o País',
  },
  streetAddress: 'Av. 24 de Julho nº 2761, 1º Andar, porta nº 03, Direita',
  email: 'sgeclda2006@sgec.co.mz',
  phones: [
    { label: '+258 21019416', href: 'tel:+25821019416' },
    { label: '+258 84 303 0714', href: 'tel:+258843030714' },
  ],
  hours: {
    en: 'Mon – Fri · 08:00 – 17:00 CAT (UTC+2)',
    pt: 'Seg – Sex · 08:00 – 17:00 CAT (UTC+2)',
  },
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Av.%2024%20de%20Julho%202761%2C%20Maputo%2C%20Mozambique',
  lat: -25.9692,
  lon: 32.5732,
};

