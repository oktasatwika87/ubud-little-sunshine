import generalData from './content/general.json';
import homeData from './content/home.json';
import aboutData from './content/about.json';
import montessoriData from './content/montessori.json';
import programsData from './content/programs.json';
import teamData from './content/team.json';
import announcementPageData from './content/announcement-page.json';

export const siteData = {
  ...generalData,
  ...homeData,
  ...aboutData,
  ...montessoriData,
  ...programsData,
  ...teamData,
  ...announcementPageData,
};
