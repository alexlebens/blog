export type HeaderImage = {
  id: string;
  image: string;
  imageAlt: string;
};


export type Experience = {
  id: string;
  name: string;
  location: string;
  location_type: string;
  url: string;
  startDate: string;
  endDate: string;
  position: string;
  summary: string;
  responsibilities: string[];
  highlights: string[];
  achievements: string[];
  skills: string[];
};

export type Education = {
  id: string;
  institution: string;
  url: string;
  area: string;
  studyType: string;
  graduationDate: string;
  logo: string;
  logoDark: string;
};

export type Certificate = {
  id: string;
  name: string;
  issuer: string;
  issuerDate: string;
  url: string;
  logo: string;
  logoDark: string;
};

export type Project = {
  id: string;
  name: string;
  isActive: boolean;
  description: string;
  highlights: string[];
  url: string;
  source: string;
};

export type Skill = {
  id: string;
  title: string;
  description: string;
  icon: string;
  level: string;
  date_created: string;
};
