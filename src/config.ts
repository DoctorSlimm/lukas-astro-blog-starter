import settings from "../site.json";
import type { Site, SocialObjects } from "./types";

export const SITE: Site = {
  title: settings.title,
  website: new URL(settings.website).origin,
  author: settings.author,
  profile: settings.website,
  desc: settings.description || settings.headline || settings.title,
  ogImage: "/og.png",
  lightAndDarkMode: false,
  postPerIndex: 4,
  postPerPage: 3,
  scheduledPostMargin: 0,
  showArchives: true,
};

export const HOME = settings;
export const LOCALE = { lang: "en", langTag: ["en-US"] } as const;
export const LOGO_IMAGE = { enable: false, svg: false, width: 216, height: 46 };

export const SOCIALS: SocialObjects = [];
function addLink(name: SocialObjects[number]["name"], href: string) {
  if (href) SOCIALS.push({ name, href, active: true, linkTitle: SITE.title + " / " + name });
}
addLink("Github", settings.github);
addLink("LinkedIn", settings.linkedin);
addLink("Mail", settings.email ? "mailto:" + settings.email : "");
addLink("X", settings.x);
addLink("Telegram", settings.telegram);
