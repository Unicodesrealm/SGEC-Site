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
    code: 'SGEC-2026-02',
    title: {
      en: 'Resilient Multi-Use Water Supply Systems — Manhiça & Namaacha',
      pt: 'Construção de Sistemas Resilientes de Abastecimento de Água Multiuso',
    },
    officialPtTitle: 'Construção de Sistemas Resilientes de Abastecimento de Água Multiuso',
    industry: 'water-sanitation',
    workType: {
      en: 'Hydraulic Works / Water Supply',
      pt: 'Obras Hidráulicas / Abastecimento de Água',
    },
    client: { en: 'FNDS – World Bank', pt: 'FNDS – Banco Mundial' },
    funder: { en: 'World Bank (via FNDS)', pt: 'Banco Mundial (via FNDS)' },
    province: 'Maputo',
    location: {
      en: 'Manhiça & Namaacha Districts, Maputo Province',
      pt: 'Distrito da Manhiça e Distrito da Namaacha (Província de Maputo)',
    },
    contractValueMt: 60000000,
    period: { en: 'Active · 2026', pt: 'Em Curso · 2026' },
    year: 2026,
    status: 'in-progress',
    licenseRef: '154/OP1/030Z/2024',
    sourceRef: {
      en: 'SGEC Executive Portfolio 2026 (Section 2, p. 7)',
      pt: 'Portfólio Executivo SGEC 2026 (Secção 2, p. 7)',
    },
    summary: {
      en: 'SGEC’s largest documented active contract: construction of climate-resilient, multi-use water supply systems across both Manhiça and Namaacha districts in Maputo Province, commissioned by FNDS with World Bank financing.',
      pt: 'O maior contrato activo documentado da SGEC: construção de sistemas resilientes de abastecimento de água multiuso nos distritos da Manhiça e da Namaacha, Província de Maputo, adjudicado pelo FNDS com financiamento do Banco Mundial.',
    },
    deliverables: {
      en: [
        'Construction of resilient multi-use water supply infrastructure serving Manhiça District',
        'Construction of resilient multi-use water supply infrastructure serving Namaacha District',
        'Hydraulic civil works executed under FNDS and World Bank quality and environmental compliance standards',
      ],
      pt: [
        'Construção de sistemas resilientes de abastecimento de água multiuso no Distrito da Manhiça',
        'Construção de sistemas resilientes de abastecimento de água multiuso no Distrito da Namaacha',
        'Obras hidráulicas executadas em conformidade com os padrões de qualidade e ambientais do FNDS e Banco Mundial',
      ],
    },
    techStack: ['multi-use-hydraulics', 'reinforced-concrete', 'elevated-water-storage', 'precast-culverts'],
    plateVariant: 'hydraulics',
    gallery: [],
  },
  {
    id: 'palma-electrical-rehab',
    code: 'SGEC-2025-01',
    title: {
      en: 'High & Low Voltage Electrical Infrastructure Rehabilitation — Palma',
      pt: 'Reabilitação de Infra-Estruturas Eléctricas de Alta e Baixa Tensão',
    },
    officialPtTitle: 'Reabilitação de Infra-Estruturas Eléctricas de Alta e Baixa Tensão',
    industry: 'energy-electrical',
    workType: {
      en: 'Electricity / Rehabilitation',
      pt: 'Eletricidade / Reabilitação',
    },
    client: {
      en: 'Provincial Infrastructure Service',
      pt: 'Serviço Provincial de Infraestruturas',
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
      en: 'SGEC Executive Portfolio 2026 (Section 2, p. 7)',
      pt: 'Portfólio Executivo SGEC 2026 (Secção 2, p. 7)',
    },
    summary: {
      en: 'Rehabilitation of high-voltage and low-voltage electrical distribution infrastructure in Palma District, Cabo Delgado Province, completed in five months for the Provincial Infrastructure Service.',
      pt: 'Reabilitação de infraestruturas eléctricas de alta e baixa tensão no Distrito de Palma, Província de Cabo Delgado, concluída em cinco meses para o Serviço Provincial de Infraestruturas.',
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
  // 2026 Executive Profile Index Series (explicitly documented in PDF p. 2 Table of Contents)
  {
    id: 'index-drip-irrigation',
    code: 'IDX-3.1',
    isIndexSeries: true,
    profilePages: 'pp. 13–16',
    title: {
      en: 'Drip Irrigation & Water Supply Systems (Series 3.1)',
      pt: 'Sistemas de Rega Gota-a-Gota e Abastecimento de Água (Série 3.1)',
    },
    industry: 'agriculture-irrigation',
    secondaryIndustries: ['water-sanitation'],
    workType: { en: 'Irrigation & Hydraulic Works', pt: 'Rega e Obras Hidráulicas' },
    client: { en: 'Public, Private & NGO Partners', pt: 'Sector Público, Privado e ONGs' },
    province: 'Inhambane',
    location: {
      en: 'Maputo, Gaza & Inhambane Provinces',
      pt: 'Províncias de Maputo, Gaza e Inhambane',
    },
    contractValueMt: null,
    contractValueLabel: { en: 'See full dossier', pt: 'Ver dossiê completo' },
    period: { en: 'Profile pp. 13–16', pt: 'Perfil págs. 13–16' },
    year: 2024,
    status: 'indexed',
    sourceRef: {
      en: '2026 Executive Portfolio Table of Contents (Section 3.1)',
      pt: 'Índice do Portfólio Executivo 2026 (Secção 3.1)',
    },
    summary: {
      en: 'Indexed regional series covering executed drip irrigation and water supply systems across Maputo, Gaza, and Inhambane provinces, listed in Section 3.1 of SGEC’s 2026 Executive Portfolio.',
      pt: 'Série regional indexada abrangendo sistemas executados de rega gota-a-gota e abastecimento de água em Maputo, Gaza e Inhambane, listada na Secção 3.1 do Portfólio Executivo 2026.',
    },
    deliverables: {
      en: [
        'Drip irrigation schemes across Maputo, Gaza, and Inhambane',
        'Integrated water supply and distribution components',
        'Detailed contract sheets archived in the complete 29-project portfolio volume (pp. 4–10, 13–16)',
      ],
      pt: [
        'Sistemas de rega gota-a-gota em Maputo, Gaza e Inhambane',
        'Componentes integrados de captação e abastecimento de água',
        'Fichas contratuais detalhadas no volume completo de 29 projectos (págs. 4–10, 13–16)',
      ],
    },
    techStack: ['drip-irrigation', 'multi-use-hydraulics'],
    plateVariant: 'irrigation',
    gallery: [],
  },
  {
    id: 'index-rural-urban-water',
    code: 'IDX-3.3',
    isIndexSeries: true,
    profilePages: 'pp. 18–21',
    title: {
      en: 'Rural & Urban Water Supply Systems (Series 3.3)',
      pt: 'Sistemas de Abastecimento de Água Rurais e Urbanos (Série 3.3)',
    },
    industry: 'water-sanitation',
    workType: { en: 'Water Supply Infrastructure', pt: 'Abastecimento de Água' },
    client: { en: 'Public, Private & NGO Partners', pt: 'Sector Público, Privado e ONGs' },
    province: 'Maputo',
    location: {
      en: 'Boane, Guijá & 25 de Junho',
      pt: 'Boane, Guijá e 25 de Junho',
    },
    contractValueMt: null,
    contractValueLabel: { en: 'See full dossier', pt: 'Ver dossiê completo' },
    period: { en: 'Profile pp. 18–21', pt: 'Perfil págs. 18–21' },
    year: 2024,
    status: 'indexed',
    sourceRef: {
      en: '2026 Executive Portfolio Table of Contents (Section 3.3)',
      pt: 'Índice do Portfólio Executivo 2026 (Secção 3.3)',
    },
    summary: {
      en: 'Indexed portfolio series documenting rural and urban water supply systems executed in Boane (Maputo), Guijá (Gaza), and 25 de Junho, cataloged in Section 3.3 of the 2026 Executive Portfolio.',
      pt: 'Série indexada documentando sistemas de abastecimento de água rurais e urbanos executados em Boane, Guijá e 25 de Junho, catalogada na Secção 3.3 do Portfólio Executivo 2026.',
    },
    deliverables: {
      en: [
        'Rural and urban water supply execution in Boane, Guijá, and 25 de Junho',
        'Part of the 23 water, sanitation, and infrastructure projects listed in Section 2.1',
        'Photographic documentation indexed on pages 18–21 of the full profile',
      ],
      pt: [
        'Abastecimento de água rural e urbano em Boane, Guijá e 25 de Junho',
        'Integrado nos 23 projectos de água, saneamento e infraestruturas da Secção 2.1',
        'Documentação fotográfica indexada nas páginas 18–21 do perfil completo',
      ],
    },
    techStack: ['multi-use-hydraulics', 'elevated-water-storage', 'reinforced-concrete'],
    plateVariant: 'water-network',
    gallery: [],
  },
  {
    id: 'index-covid-school-wash',
    code: 'IDX-3.4',
    isIndexSeries: true,
    profilePages: 'pp. 22–28',
    title: {
      en: 'School & Sanitary Infrastructure — COVID-19 Response (Series 3.4)',
      pt: 'Infraestruturas Escolares e Sanitários no Âmbito da COVID-19 (Série 3.4)',
    },
    industry: 'education',
    secondaryIndustries: ['water-sanitation'],
    workType: { en: 'Educational & Sanitary Works', pt: 'Obras Escolares e Sanitárias' },
    client: { en: 'Public Sector & NGO Partners', pt: 'Sector Público e ONGs' },
    province: 'Sofala',
    location: {
      en: 'Maputo & Sofala Provinces',
      pt: 'Províncias de Maputo e Sofala',
    },
    contractValueMt: null,
    contractValueLabel: { en: 'See full dossier', pt: 'Ver dossiê completo' },
    period: { en: 'Profile pp. 22–28', pt: 'Perfil págs. 22–28' },
    year: 2022,
    status: 'indexed',
    sourceRef: {
      en: '2026 Executive Portfolio Table of Contents (Section 3.4)',
      pt: 'Índice do Portfólio Executivo 2026 (Secção 3.4)',
    },
    summary: {
      en: 'Indexed series of school infrastructure and sanitary blocks delivered across Maputo and Sofala provinces under COVID-19 response programs, listed in Section 3.4 of the 2026 Executive Portfolio.',
      pt: 'Série indexada de infraestruturas escolares e blocos sanitários executados em Maputo e Sofala no âmbito da resposta à COVID-19, listada na Secção 3.4 do Portfólio Executivo 2026.',
    },
    deliverables: {
      en: [
        'School buildings and hygienic sanitary block construction/rehabilitation in Maputo and Sofala',
        'Supporting water and hygiene points for COVID-19 prevention',
        'Photographic documentation indexed on pages 22–28 of the full profile',
      ],
      pt: [
        'Construção e reabilitação de infraestruturas escolares e sanitários em Maputo e Sofala',
        'Pontos de água e higiene de apoio à prevenção da COVID-19',
        'Documentação fotográfica indexada nas páginas 22–28 do perfil completo',
      ],
    },
    techStack: ['load-bearing-masonry', 'rainwater-harvesting', 'universal-accessibility'],
    plateVariant: 'school-wash',
    gallery: [],
  },
  {
    id: 'index-incinerators-health-multiuse',
    code: 'IDX-3.5',
    isIndexSeries: true,
    profilePages: 'pp. 29–34',
    title: {
      en: 'Incinerators, Health Centers & Multi-Use Systems (Series 3.5)',
      pt: 'Incineradoras, Centros de Saúde e Sistemas Multiuso (Série 3.5)',
    },
    industry: 'healthcare',
    secondaryIndustries: ['water-sanitation'],
    workType: { en: 'Healthcare & Environmental Works', pt: 'Saúde e Obras Ambientais' },
    client: { en: 'Public Sector & NGO Partners', pt: 'Sector Público e ONGs' },
    province: 'Sofala',
    location: {
      en: 'Beira, Dondo, Matutuíne, Magude, Catembe & Chongoene',
      pt: 'Beira, Dondo, Matutuíne, Magude, Catembe e Chongoene',
    },
    contractValueMt: null,
    contractValueLabel: { en: 'See full dossier', pt: 'Ver dossiê completo' },
    period: { en: 'Profile pp. 29–34', pt: 'Perfil págs. 29–34' },
    year: 2024,
    status: 'indexed',
    sourceRef: {
      en: '2026 Executive Portfolio Table of Contents (Section 3.5)',
      pt: 'Índice do Portfólio Executivo 2026 (Secção 3.5)',
    },
    summary: {
      en: 'Indexed series spanning medical waste incinerators, health center works, and multi-use systems across six districts: Beira, Dondo, Matutuíne, Magude, Catembe, and Chongoene.',
      pt: 'Série indexada abrangendo incineradoras, centros de saúde e sistemas multiuso em seis locais: Beira, Dondo, Matutuíne, Magude, Catembe e Chongoene.',
    },
    deliverables: {
      en: [
        'Healthcare waste incinerators and containment structures',
        'Health center construction, rehabilitation, and multi-use systems',
        'Executed across Beira, Dondo, Matutuíne, Magude, Catembe, and Chongoene (pp. 29–34)',
      ],
      pt: [
        'Incineradoras hospitalares e estruturas de contenção de resíduos',
        'Obras em centros de saúde e sistemas multiuso',
        'Executadas na Beira, Dondo, Matutuíne, Magude, Catembe e Chongoene (págs. 29–34)',
      ],
    },
    techStack: ['refractory-incineration', 'bio-waste-containment', 'multi-use-hydraulics'],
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
        'Respect for cultural traditions, local site protocols, and transparent community communication across Maputo, Gaza, Inhambane, Sofala, and Cabo Delgado.',
        'Local labor engagement and skills transfer alongside SGEC’s 30 permanent technical specialists.',
      ],
      pt: [
        'Consultas prévias com administrações distritais, direcções escolares, unidades de saúde e representantes comunitários.',
        'Respeito pelas tradições, normas locais e comunicação transparente em Maputo, Gaza, Inhambane, Sofala e Cabo Delgado.',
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
