import generalData from './content/general.json';
import homeData from './content/home.json';
import aboutPhilosophyData from './content/about/about-philosophy.json';
import aboutMissionData from './content/about/about-mission.json';
import aboutVisionData from './content/about/about-vision.json';
import aboutValuesData from './content/about/about-values.json';
import aboutPrinciplesData from './content/about/about-principles.json';
import aboutPoliciesData from './content/about/about-policies.json';
import aboutParentPartnershipData from './content/about/about-parentPartnership.json';
import aboutHistoryData from './content/about/about-history.json';
import montessoriData from './content/montessori.json';
import programsData from './content/programs.json';
import teamData from './content/team.json';
import teamPageData from './content/team-page.json';
import announcementPageData from './content/announcement-page.json';
import announcementBarData from './content/announcement-bar.json';
import announcementModalData from './content/announcement-modal.json';

export interface SiteContact {
  address: string;
  mapLink: string;
  phone: string;
  email: string;
}

export interface GeneralData {
  site: {
    name: string;
    type: string;
    contact: SiteContact;
  };
}

export interface HomeItem {
  label: string;
  description: string;
  href: string;
}

export interface HomeData {
  home: {
    welcome: {
      title: string;
      body: string;
    };
    whatYouFind: {
      title: string;
      items: HomeItem[];
    };
  };
}

export interface TitledText {
  title: string;
  body: string;
}

export interface AboutData {
  about: {
    philosophy: TitledText;
    values: {
      title: string;
      items: TitledText[];
    };
    principles: {
      title: string;
      items: string[];
    };
    mission: TitledText;
    vision: TitledText;
    history: TitledText;
    policies: TitledText[];
    parentPartnership: {
      title: string;
      items: TitledText[];
    };
  };
}

export interface MontessoriItem {
  title: string;
  body: string;
}

export interface MontessoriData {
  montessori: {
    intro: {
      title: string;
      body: string;
    };
    principles: {
      title: string;
      items: MontessoriItem[];
    };
    why: {
      title: string;
      items: string[];
    };
    daily: {
      title: string;
      items: string[];
    };
  };
}

export interface ProgramFeesBreakdown {
  enrollment: string;
  capitalLevy: string;
  monthly: string;
  termly: string;
  semester: string;
  annually: string;
}


export interface ProgramSectionItem {
  title: string;
  body: string[] | string;
}

export interface ProgramOutcome {
  title: string;
  content: string;
}

export interface ProgramDetails {
  toileting?: string;
  bring?: string[];
}

export interface ProgramClass {
  id: string;
  order: number;
  name: string;
  age: string;
  schedule: string;
  fees: ProgramFeesBreakdown;
  purpose: string;
  routine?: string[];
  environment?: string[];
  development?: string[];
  curriculum?: string[];
  outcomes?: ProgramOutcome[];
  details?: ProgramDetails;
  teachers?: string[];
  gallery?: string[];
}

export interface ProgramsContent {
  overview: string;
  adaptation: {
    title: string;
    items: ProgramSectionItem[];
  };
  afterClass: {
    title: string;
    items: ProgramSectionItem[];
  };
  list: ProgramClass[];
}

export interface ProgramsData {
  programs: Omit<ProgramsContent, 'list'>;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  certifications: string[];
  program: string;
}

export interface TeamData {
  team: TeamMember[];
}

export interface TeamPageData {
  teamPage: {
    culture: TitledText[];
  };
}

export interface AnnouncementPage {
  body: string;
  time: string;
  date: string;
  gallery: string[];
  rsvpLink?: string;
  location: string;
  subtitle: string;
  title: string;
  image: string;
}

export interface AnnouncementBar {
  visible: boolean;
  text: string;
  link?: string;
  linkText?: string;
}

export interface AnnouncementModal {
  visible: boolean;
  image: string;
  link?: string;
  alt?: string;
}

export interface AnnouncementData {
  announcementPage: AnnouncementPage;
  announcement: AnnouncementBar;
  announcementModal: AnnouncementModal;
}

export type SiteData = GeneralData &
  HomeData &
  AboutData &
  MontessoriData &
  TeamData &
  TeamPageData &
  AnnouncementData & {
    programs: ProgramsContent;
  };

const programClassModules = import.meta.glob('./content/program-classes/*.json', { eager: true }) as Record<
  string,
  { default: ProgramClass } | ProgramClass
>;
const programClasses = Object.values(programClassModules).map((module) =>
  'default' in module ? module.default : module
);
const programClassesSorted = programClasses
  .slice()
  .sort((a, b) => (a.order ?? 0) - (b.order ?? 0) || String(a.id).localeCompare(String(b.id)));

const programsDataTyped = programsData as ProgramsData;
const programs: ProgramsContent = {
  ...programsDataTyped.programs,
  list: programClassesSorted,
};

const about = {
  ...(aboutPhilosophyData as AboutData).about,
  ...(aboutMissionData as AboutData).about,
  ...(aboutVisionData as AboutData).about,
  ...(aboutValuesData as AboutData).about,
  ...(aboutPrinciplesData as AboutData).about,
  ...(aboutPoliciesData as AboutData).about,
  ...(aboutParentPartnershipData as AboutData).about,
  ...(aboutHistoryData as AboutData).about,
};

export const siteData: SiteData = {
  ...(generalData as GeneralData),
  ...(homeData as HomeData),
  about,
  ...(montessoriData as MontessoriData),
  programs,
  ...(teamData as TeamData),
  ...(teamPageData as TeamPageData),
  ...(announcementPageData as AnnouncementData),
  ...(announcementBarData as AnnouncementData),
  ...(announcementModalData as AnnouncementData),
};
