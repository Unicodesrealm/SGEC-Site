export type Language = 'en' | 'pt';

export interface LocalizedText {
  en: string;
  pt: string;
}

export type IndustryId =
  | 'water-sanitation'
  | 'healthcare'
  | 'education'
  | 'energy-electrical'
  | 'civil-drainage'
  | 'agriculture-irrigation';

export type TechStackId =
  | 'reinforced-concrete'
  | 'load-bearing-masonry'
  | 'refractory-incineration'
  | 'galvanized-steelwork'
  | 'corrugated-roofing'
  | 'precast-culverts'
  | 'bio-waste-containment'
  | 'universal-accessibility'
  | 'rainwater-harvesting'
  | 'elevated-water-storage'
  | 'multi-use-hydraulics'
  | 'hv-lv-electrical'
  | 'hvac-split-ac'
  | 'interior-mep'
  | 'perimeter-fencing'
  | 'signage-murals'
  | 'aluminum-joinery'
  | 'drip-irrigation';

export type ProjectStatus = 'completed' | 'in-progress' | 'indexed';

export type PlateVariant =
  | 'hydraulics'
  | 'electrical'
  | 'irrigation'
  | 'water-network'
  | 'school-wash'
  | 'health-multiuse';

export type GalleryCategory =
  | 'sanitation'
  | 'medical-waste'
  | 'health-facility'
  | 'civil-drainage'
  | 'site-boards';

export interface ProjectMedia {
  src: string;
  caption: LocalizedText;
  category: GalleryCategory;
  objectPosition?: string;
  fit?: 'cover' | 'contain';
}

export interface Project {
  id: string;
  code: string;
  title: LocalizedText;
  officialPtTitle?: string;
  industry: IndustryId;
  secondaryIndustries?: IndustryId[];
  workType: LocalizedText;
  client: LocalizedText;
  funder?: LocalizedText;
  supervision?: LocalizedText;
  leadEngineer?: string;
  province: string;
  location: LocalizedText;
  contractValueMt: number | null;
  contractValueLabel?: LocalizedText;
  period: LocalizedText;
  duration?: LocalizedText;
  year: number;
  status: ProjectStatus;
  licenseRef?: string;
  sourceRef: LocalizedText;
  summary: LocalizedText;
  deliverables: {
    en: string[];
    pt: string[];
  };
  techStack: TechStackId[];
  coverImage?: string;
  coverObjectPosition?: string;
  coverFit?: 'cover' | 'contain';
  plateVariant?: PlateVariant;
  gallery: ProjectMedia[];
  featured?: boolean;
  isIndexSeries?: boolean;
  isUserCreated?: boolean;
  profilePages?: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  caption: LocalizedText;
  category: GalleryCategory;
  projectId: string;
  projectTitle: LocalizedText;
  location: LocalizedText;
}

export interface ServiceArea {
  number: string;
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  categoryRef?: LocalizedText;
  relatedIndustry?: IndustryId;
  relatedTech: TechStackId[];
}

export interface EnvironmentalStudy {
  id: string;
  number: string;
  title: LocalizedText;
  focus: LocalizedText;
  summary: LocalizedText;
  methodology: {
    en: string[];
    pt: string[];
  };
  image: string;
  imageCaption: LocalizedText;
  relatedTech: TechStackId[];
  relatedProjectId: string;
}

export interface CommunityPillar {
  id: string;
  number: string;
  title: LocalizedText;
  focus: LocalizedText;
  summary: LocalizedText;
  initiatives: {
    en: string[];
    pt: string[];
  };
  image: string;
  imageCaption: LocalizedText;
  relatedTech: TechStackId[];
  relatedProjectId: string;
}

export interface InquiryRecord {
  id: string;
  reference: string;
  name: string;
  organization: string;
  email: string;
  phone: string;
  industry: IndustryId;
  province: string;
  message: string;
  submittedAt: string;
}

export type PortfolioViewMode = 'grid' | 'matrix' | 'table';
export type PortfolioSort = 'featured' | 'value-desc' | 'newest' | 'industry';
