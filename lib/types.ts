export type Locale = "fr" | "en";
export type L = { fr: string; en: string };
export type Discipline = "mariages" | "sport" | "entreprise";

type Base = { id: string; position: number; published: boolean };

export type Film = Base & {
  discipline: Discipline;
  title: L;
  client: string;
  facts: L;
  text: L;
  poster: string;
  video: string;
};
/** A banner of the "À la une" section. `page` says where its link leads. */
export type Headline = Base & { image: string; tag: L; title: L; text: L; date: string; endDate: string; page: Discipline | "taswirty" | "contact" };
export type Service = Base & { discipline: Discipline; title: L; text: L; points: L };
export type AgendaItem = Base & {
  date: string;
  endDate: string;
  title: string;
  place: L;
  discipline: Discipline;
  url: string;
};
export type Member = Base & { name: string; role: L; photo: string };
export type Partner = Base & { name: string; logo: string };

export type Settings = {
  email: string;
  phone: string;
  instagram: string;
  facebook: string;
  address: L;
  intro: L;
  notice: L;
  statsMariages: L;
  statsSport: L;
  statsEntreprise: L;
  taswirtyPhotos: L;
  showreel: string;
};

export type Collections = {
  une: Headline;
  films: Film;
  agenda: AgendaItem;
  prestations: Service;
  equipe: Member;
  partenaires: Partner;
};
export type CollectionKey = keyof Collections;

export type Content = { [K in CollectionKey]: Collections[K][] } & { settings: Settings; today: string };

export type Message = {
  id: string;
  createdAt: number;
  status: "new" | "read" | "archived";
  name: string;
  contact: string;
  project: string;
  date: string;
  body: string;
  locale: string;
};
