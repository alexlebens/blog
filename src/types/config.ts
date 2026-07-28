export type GlobalConfig = {
  name: string;
  initials: string;
  email: string;
  siteUrl: string;
  rybbitSiteID: string;
};

export type WeatherConfig = {
  location: string;
  timezone: string;
  latitude: number;
  longitude: number;
};

export interface NavigationLink {
  name: string;
  url: string;
}

export interface PostcardConfig {
  image: string;
  tag: string;
  location: string;
  number: string;
}
