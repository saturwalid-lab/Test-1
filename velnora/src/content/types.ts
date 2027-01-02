import type { Lang, RouteKey } from "@/lib/routes";

export type L<T> = Record<Lang, T>;
export type Item = { t: string; d: string };

export type ServiceKey = "webdesign" | "branding" | "assistants" | "consulting" | "automation" | "visibility" | "crm" | "care";
export type Service = {
  title: string;
  nav: string;
  metaDescription: string;
  lead: string;
  problem: { title: string; text: string; points: string[] };
  solution: { title: string; text: string; items: Item[] };
  how: Item[];
  benefits: Item[];
  collaboration: string;
  costs: string;
  next: string;
  related: RouteKey[];
};

export type IndustryKey = "gastro" | "beauty" | "creative" | "trades" | "realestate" | "energy" | "b2b" | "startups";
export type Industry = {
  title: string;
  nav: string;
  metaDescription: string;
  lead: string;
  challenges: string[];
  solutions: Item[];
  example: { title: string; steps: string[] };
  services: ServiceKey[];
};

export type ArticleKey = "cost" | "chatbot" | "automation" | "localseo";
export type Article = {
  title: string;
  metaDescription: string;
  lead: string;
  minutes: number;
  sections: { h: string; p: string[]; list?: string[] }[];
  related: RouteKey[];
};
