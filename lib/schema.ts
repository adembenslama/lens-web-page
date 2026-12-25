import { z } from "zod";
import type { CollectionKey } from "./types";

/** Describes the dashboard forms. The same definitions build the server-side validation. */
export type Field = {
  name: string;
  label: string;
  type: "text" | "area" | "ltext" | "larea" | "select" | "image" | "link" | "date";
  required?: boolean;
  hint?: string;
  options?: { value: string; label: string }[];
};

const discipline: Field = {
  name: "discipline",
  label: "Univers",
  type: "select",
  required: true,
  options: [
    { value: "mariages", label: "Mariages" },
    { value: "sport", label: "Sport" },
    { value: "entreprise", label: "Entreprise" },
  ],
};

export const collections: Record<CollectionKey, { label: string; singular: string; add: string; help: string; sorted?: "date"; title: string; fields: Field[] }> = {
  une: {
    label: "À la une",
    singular: "Annonce",
    add: "Ajouter une annonce",
    help: "Les grandes images en haut de la page d’accueil, dans cet ordre. Quand sa date est passée, une annonce va en fin de liste avec la mention « Terminé ». Masquez-la pour la retirer.",
    title: "title",
    fields: [
      { name: "title", label: "Titre", type: "ltext", required: true },
      { name: "tag", label: "Catégorie", type: "ltext", hint: "Par exemple Événement sportif." },
      { name: "text", label: "Texte", type: "ltext", hint: "Une ou deux phrases. Reprenez ici ce qui est écrit dans l’image : sur un téléphone, on ne peut pas le lire." },
      { name: "image", label: "Image", type: "image", required: true, hint: "En largeur, 1920 × 900 pixels." },
      { name: "date", label: "Date", type: "date" },
      { name: "endDate", label: "Dernier jour", type: "date", hint: "Seulement si l’événement dure plusieurs jours." },
      {
        name: "page",
        label: "Le lien mène vers",
        type: "select",
        required: true,
        options: [
          { value: "contact", label: "Contact" },
          { value: "mariages", label: "Mariages" },
          { value: "sport", label: "Sport" },
          { value: "entreprise", label: "Entreprise" },
          { value: "taswirty", label: "Taswirty" },
        ],
      },
    ],
  },
  films: {
    label: "Films",
    singular: "Film",
    add: "Ajouter un film",
    help: "Le premier film de chaque univers s’affiche en grand.",
    title: "title",
    fields: [
      discipline,
      { name: "title", label: "Titre", type: "ltext", required: true },
      { name: "client", label: "Client ou lieu", type: "text", hint: "Par exemple Orange Tunisie, ou Tozeur." },
      { name: "facts", label: "En bref", type: "ltext", hint: "Par exemple 21 km, plus de 2 000 coureurs." },
      { name: "text", label: "Description", type: "larea" },
      { name: "poster", label: "Image", type: "image", required: true },
      { name: "video", label: "Adresse de la vidéo", type: "link", hint: "Lien direct vers un fichier .mp4, si possible de moins de 100 Mo pour les visiteurs sur mobile. Sans vidéo, seule l’image s’affiche." },
    ],
  },
  agenda: {
    label: "Agenda",
    singular: "Date",
    add: "Ajouter une date",
    help: "Les dates passées quittent la liste « À venir » toutes seules.",
    sorted: "date",
    title: "title",
    fields: [
      { name: "title", label: "Événement", type: "text", required: true },
      { name: "date", label: "Date", type: "date", required: true },
      { name: "endDate", label: "Dernier jour", type: "date", hint: "Seulement si l’événement dure plusieurs jours." },
      { name: "place", label: "Lieu", type: "ltext", required: true },
      discipline,
      { name: "url", label: "Lien", type: "link", hint: "Page de l’événement, sur Taswirty par exemple." },
    ],
  },
  prestations: {
    label: "Prestations",
    singular: "Prestation",
    add: "Ajouter une prestation",
    help: "Affichées sur la page de chaque univers.",
    title: "title",
    fields: [
      discipline,
      { name: "title", label: "Titre", type: "ltext", required: true },
      { name: "text", label: "Description", type: "larea", required: true },
      { name: "points", label: "Détails", type: "larea", hint: "Un détail par ligne." },
    ],
  },
  equipe: {
    label: "Équipe",
    singular: "Membre",
    add: "Ajouter un membre",
    help: "Affichée sur la page d’accueil.",
    title: "name",
    fields: [
      { name: "name", label: "Nom", type: "text", required: true },
      { name: "role", label: "Rôle", type: "ltext", required: true },
      { name: "photo", label: "Photo", type: "image", required: true, hint: "De préférence carrée." },
    ],
  },
  partenaires: {
    label: "Partenaires",
    singular: "Partenaire",
    add: "Ajouter un partenaire",
    help: "Les logos s’affichent sur fond sombre : préférez une version blanche, sans fond.",
    title: "name",
    fields: [
      { name: "name", label: "Nom", type: "text", required: true },
      { name: "logo", label: "Logo", type: "image", required: true },
    ],
  },
};

export const settingsFields: { title: string; fields: Field[] }[] = [
  {
    title: "Coordonnées",
    fields: [
      { name: "email", label: "E-mail", type: "text", required: true },
      { name: "phone", label: "Téléphone", type: "text", required: true },
      { name: "address", label: "Adresse", type: "ltext", required: true },
      { name: "instagram", label: "Instagram", type: "link" },
      { name: "facebook", label: "Facebook", type: "link" },
    ],
  },
  {
    title: "Page d’accueil",
    fields: [
      { name: "intro", label: "Présentation", type: "larea", required: true },
      { name: "notice", label: "Annonce", type: "ltext", hint: "Affichée au-dessus de l’agenda. Laissez vide pour la masquer." },
      { name: "showreel", label: "Vidéo du showreel", type: "link", required: true },
      { name: "taswirtyPhotos", label: "Photos en ligne sur Taswirty", type: "ltext", required: true },
    ],
  },
  {
    title: "Chiffres",
    fields: [
      { name: "statsMariages", label: "Mariages", type: "larea", hint: "Un chiffre par ligne : 500+ | mariages filmés" },
      { name: "statsSport", label: "Sport", type: "larea" },
      { name: "statsEntreprise", label: "Entreprise", type: "larea" },
    ],
  },
];

function rule(field: Field): z.ZodType {
  const missing = "À remplir.";
  const text = (max: number) => {
    const base = z.string().trim().max(max, `${max} caractères au maximum.`);
    return field.required ? base.min(1, missing) : base;
  };
  switch (field.type) {
    case "text":
      return text(200);
    case "area":
      return text(4000);
    case "ltext":
    case "larea": {
      const max = field.type === "ltext" ? 240 : 4000;
      return z.object({ fr: text(max), en: z.string().trim().max(max, `${max} caractères au maximum.`) });
    }
    case "select":
      return z.enum(field.options!.map((o) => o.value) as [string, ...string[]], { error: "Choisissez une option." });
    case "image":
      return z.string().refine((v) => (v === "" ? !field.required : /^\/(?!\/)[\w\-./]+$/.test(v)), field.required ? "Ajoutez une image." : "Image non valable.");
    case "link":
      return z.string().trim().max(600).refine((v) => (v === "" ? !field.required : /^(https:\/\/[^\s"'<>]+|\/(?!\/)[\w\-./]+)$/.test(v)), "L’adresse doit commencer par https://");
    case "date":
      return z.string().refine((v) => (v === "" ? !field.required : z.iso.date().safeParse(v).success), "Date non valable.")
        // Typing "27" as the year gives the year 27
        .refine((v) => v === "" || (v >= "2000" && v < "2100"), "Écrivez l’année en quatre chiffres.");
  }
}

export const buildSchema = (fields: Field[]) => z.object(Object.fromEntries(fields.map((f) => [f.name, rule(f)])));
export const isCollection = (key: string): key is CollectionKey => Object.hasOwn(collections, key);
