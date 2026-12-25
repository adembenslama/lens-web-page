import type { AgendaItem, Film, Headline, Member, Partner, Service, Settings } from "./types";

const CDN = "https://storage.googleapis.com/forfaitmariage.tn/lens";
type Seed<T> = Omit<T, "position" | "published">;

export const settings: Settings = {
  email: "benslamacommercial@gmail.com",
  phone: "+216 55 708 018",
  instagram: "https://www.instagram.com/walid_benslama_photography",
  facebook: "https://www.facebook.com/photobenslama",
  address: { fr: "7080 Menzel Jemil, Bizerte, Tunisie", en: "7080 Menzel Jemil, Bizerte, Tunisia" },
  intro: {
    fr: "Depuis dix ans, notre équipe filme et photographie depuis Menzel Jemil, près de Bizerte. Plus de 500 mariages, des courses du Sahara à la corniche, et les lignes de production de groupes industriels tunisiens.",
    en: "For ten years our team has filmed and photographed from Menzel Jemil, near Bizerte. More than 500 weddings, races from the Sahara to the seafront, and the production lines of Tunisian industrial groups.",
  },
  notice: {
    fr: "Les réservations de mariage pour 2027 sont ouvertes.",
    en: "Wedding bookings for 2027 are open.",
  },
  statsMariages: {
    fr: "500+ | mariages filmés\n10 ans | d’expérience\n160 000+ | abonnés sur les réseaux",
    en: "500+ | weddings filmed\n10 years | of experience\n160,000+ | followers on social media",
  },
  statsSport: {
    fr: "20+ | événements sportifs\n10 000+ | athlètes filmés\n150+ | heures d’images",
    en: "20+ | sports events\n10,000+ | athletes filmed\n150+ | hours of footage",
  },
  statsEntreprise: {
    fr: "50+ | projets d’entreprise\n30+ | marques accompagnées",
    en: "50+ | corporate projects\n30+ | brands served",
  },
  taswirtyPhotos: { fr: "57 000", en: "57,000" },
  showreel: "/video/showreel.mp4",
};

export const films: Seed<Film>[] = [
  {
    id: "film-eoliennes",
    discipline: "mariages",
    title: { fr: "Au pied des éoliennes", en: "Beneath the wind turbines" },
    client: "",
    facts: { fr: "Film de couple", en: "Couple film" },
    text: {
      fr: "Robe blanche, roses rouges et fin de journée dans les collines, avant de rejoindre les invités.",
      en: "White dress, red roses and the last light in the hills, before joining the guests.",
    },
    poster: "/films/mariage-eoliennes.jpg",
    video: `${CDN}/04.mp4`,
  },
  {
    id: "film-mer",
    discipline: "mariages",
    title: { fr: "De la mer à la piste de danse", en: "From the sea to the dance floor" },
    client: "",
    facts: { fr: "Journée complète", en: "Full day" },
    text: {
      fr: "Les vœux face au large, le violon, les discours, puis une salle entière qui danse.",
      en: "Vows by the open sea, a violin, the speeches, then a whole room dancing.",
    },
    poster: "/films/mariage-mer.jpg",
    video: `${CDN}/wedd_ness.mp4`,
  },
  {
    id: "film-ceremonie",
    discipline: "mariages",
    title: { fr: "La cérémonie traditionnelle", en: "The traditional ceremony" },
    client: "",
    facts: { fr: "Cérémonie", en: "Ceremony" },
    text: {
      fr: "La jebba, les bijoux, les deux familles réunies. Nous connaissons ces gestes et nous savons où nous placer.",
      en: "The jebba, the jewellery, both families together. We know these customs and we know where to stand.",
    },
    poster: "/films/mariage-ceremonie.jpg",
    video: `${CDN}/01.mp4`,
  },
  {
    id: "film-or",
    discipline: "mariages",
    title: { fr: "En blanc et or", en: "In white and gold" },
    client: "",
    facts: { fr: "Film de couple", en: "Couple film" },
    text: {
      fr: "Une robe dorée, une jebba blanche et la côte au coucher du soleil.",
      en: "A golden dress, a white jebba and the coast at sunset.",
    },
    poster: "/films/mariage-or.jpg",
    video: `${CDN}/05.mp4`,
  },
  {
    id: "film-rochers",
    discipline: "mariages",
    title: { fr: "Sur les rochers", en: "On the rocks" },
    client: "",
    facts: { fr: "Séance avant-mariage", en: "Pre-wedding session" },
    text: {
      fr: "Une séance au bord de l’eau pour s’habituer à la caméra avant le grand jour.",
      en: "A session by the water, to get used to the camera before the day itself.",
    },
    poster: "/films/mariage-rochers.jpg",
    video: `${CDN}/02.mp4`,
  },
  {
    id: "film-preparatifs",
    discipline: "mariages",
    title: { fr: "Les préparatifs", en: "Getting ready" },
    client: "",
    facts: { fr: "Journée complète", en: "Full day" },
    text: {
      fr: "La coiffure, le maquillage, l’arrivée des proches : le film commence avant la cérémonie.",
      en: "Hair, make-up, loved ones arriving: the film starts before the ceremony.",
    },
    poster: "/films/mariage-preparatifs.jpg",
    video: `${CDN}/03.mp4`,
  },
  {
    id: "film-gazelles",
    discipline: "sport",
    title: { fr: "Ultra Trail Gazelles Sahara", en: "Ultra Trail Gazelles Sahara" },
    client: "Tozeur",
    facts: { fr: "100 km, plus de 300 athlètes internationaux", en: "100 km, 300+ international athletes" },
    text: {
      fr: "Production photo et vidéo complète d’un ultra-trail de 100 km dans le désert : l’ambiance de course, les athlètes et les dunes.",
      en: "Full photo and video production of a 100 km desert ultra-trail: the race atmosphere, the athletes and the dunes.",
    },
    poster: "/films/sport-gazelles.jpg",
    video: `${CDN}/mara/C0095_1_5_1.mp4`,
  },
  {
    id: "film-hippo",
    discipline: "sport",
    title: { fr: "Hippo Diarrhytus Run", en: "Hippo Diarrhytus Run" },
    client: "Bizerte",
    facts: { fr: "21 km, plus de 2 000 coureurs", en: "21 km, 2,000+ runners" },
    text: {
      fr: "Couverture complète du semi-marathon de Bizerte : film publicitaire, captation de la course et contenus pour les réseaux sociaux.",
      en: "Full coverage of the Bizerte half marathon: a promotional film, race footage and social media content.",
    },
    poster: "/films/sport-hippo.jpg",
    video: `${CDN}/mara/C0095_1_5.mp4`,
  },
  {
    id: "film-rimel",
    discipline: "sport",
    title: { fr: "Rimel Challenge", en: "Rimel Challenge" },
    client: "Rimel, Bizerte",
    facts: { fr: "50 km, plus de 3 000 participants", en: "50 km, 3,000+ competitors" },
    text: {
      fr: "Un trail en forêt que nous suivons d’édition en édition, comme partenaire officiel de la couverture audiovisuelle.",
      en: "A forest trail we have followed edition after edition, as official audiovisual partner.",
    },
    poster: "/films/sport-rimel.jpg",
    video: `${CDN}/mara/test.mp4`,
  },
  {
    id: "film-laaroussia",
    discipline: "sport",
    title: { fr: "Laaroussia Trail Festival", en: "Laaroussia Trail Festival" },
    client: "Laaroussia, Manouba",
    facts: { fr: "Défi Everest de 24 heures, plus de 2 000 athlètes", en: "24-hour Everest challenge, 2,000+ athletes" },
    text: {
      fr: "Photos et vidéos pour annoncer l’événement, puis en garder les temps forts.",
      en: "Photo and video to announce the event, then to keep its best moments.",
    },
    poster: "/films/sport-laaroussia.jpg",
    video: `${CDN}/mara/ltf.mp4`,
  },
  {
    id: "film-onetech-sites",
    discipline: "entreprise",
    title: { fr: "Les sites du groupe", en: "The group’s sites" },
    client: "OneTech Group",
    facts: { fr: "Film institutionnel", en: "Corporate film" },
    text: {
      fr: "Les usines et les équipes du groupe, au sol et par drone.",
      en: "The group’s plants and teams, from the ground and by drone.",
    },
    poster: "/films/ent-onetech-sites.jpg",
    video: `${CDN}/tee.mp4`,
  },
  {
    id: "film-onetech-circuits",
    discipline: "entreprise",
    title: { fr: "Au cœur des circuits imprimés", en: "Inside circuit board production" },
    client: "OneTech Group",
    facts: { fr: "Film industriel", en: "Industrial film" },
    text: {
      fr: "La ligne de production filmée machine par machine.",
      en: "The production line filmed machine by machine.",
    },
    poster: "/films/ent-onetech-circuits.jpg",
    video: `${CDN}/onetech.mp4`,
  },
  {
    id: "film-orange",
    discipline: "entreprise",
    title: { fr: "Yalla Jaw Tour", en: "Yalla Jaw Tour" },
    client: "Orange Tunisie",
    facts: { fr: "Gabès, plus de 3 sites", en: "Gabès, 3+ locations" },
    text: {
      fr: "La tournée de la marque suivie sur plusieurs sites, des stands de l’après-midi au concert du soir.",
      en: "The brand’s tour followed across several locations, from afternoon stands to the evening concert.",
    },
    poster: "/films/ent-orange.jpg",
    video: `${CDN}/orangegabes.mp4`,
  },
  {
    id: "film-onetech-plasturgie",
    discipline: "entreprise",
    title: { fr: "La plasturgie", en: "Plastics manufacturing" },
    client: "OneTech Group",
    facts: { fr: "Film industriel", en: "Industrial film" },
    text: {
      fr: "Injection, contrôle et assemblage, avec les ingénieurs qui font tourner l’atelier.",
      en: "Moulding, inspection and assembly, with the engineers who run the shop floor.",
    },
    poster: "/films/ent-onetech-plasturgie.jpg",
    video: `${CDN}/te.mp4`,
  },
  {
    id: "film-medicate",
    discipline: "entreprise",
    title: { fr: "Medicate International", en: "Medicate International" },
    client: "Medicate International",
    facts: { fr: "Film d’événement", en: "Event film" },
    text: {
      fr: "Prises de parole, rencontres et détails d’un événement professionnel.",
      en: "Talks, meetings and details from a professional event.",
    },
    poster: "/films/ent-medicate.jpg",
    video: `${CDN}/medicate.mp4`,
  },
];

export const prestations: Seed<Service>[] = [
  {
    id: "srv-film",
    discipline: "mariages",
    title: { fr: "Film de mariage", en: "Wedding film" },
    text: {
      fr: "Un film qui raconte votre journée, tourné à plusieurs caméras.",
      en: "A film that tells the story of your day, shot on several cameras.",
    },
    points: { fr: "4K Ultra HD\nPlusieurs angles\nImages par drone\nMontage le jour même", en: "4K Ultra HD\nMultiple angles\nDrone footage\nSame-day edit" },
  },
  {
    id: "srv-photo",
    discipline: "mariages",
    title: { fr: "Photographie", en: "Photography" },
    text: {
      fr: "Des instants pris sur le vif aux portraits, sur toute la journée.",
      en: "From candid moments to portraits, through the whole day.",
    },
    points: { fr: "Galerie retouchée\nGalerie en ligne\nFichiers prêts à imprimer", en: "Edited gallery\nOnline gallery\nPrint-ready files" },
  },
  {
    id: "srv-court",
    discipline: "mariages",
    title: { fr: "Film court", en: "Highlight film" },
    text: {
      fr: "Les plus beaux moments en 3 à 5 minutes, à partager.",
      en: "The best moments in 3 to 5 minutes, ready to share.",
    },
    points: { fr: "Format réseaux sociaux\nMusique sous licence\nLivraison rapide", en: "Social media format\nLicensed music\nQuick turnaround" },
  },
  {
    id: "srv-couple",
    discipline: "mariages",
    title: { fr: "Séance avant-mariage", en: "Pre-wedding session" },
    text: {
      fr: "Fiançailles ou séance de couple, dans un lieu que nous repérons avec vous.",
      en: "An engagement or couple session, in a place we scout with you.",
    },
    points: { fr: "Repérage des lieux\nConseil tenue\nPhotos retouchées", en: "Location scouting\nWardrobe advice\nEdited photos" },
  },
  {
    id: "srv-destination",
    discipline: "mariages",
    title: { fr: "Mariage en Tunisie depuis l’étranger", en: "Destination wedding" },
    text: {
      fr: "Vous vivez à l’étranger et vous vous mariez en Tunisie, ou ailleurs : nous nous déplaçons.",
      en: "You live abroad and are marrying in Tunisia, or further afield: we travel to you.",
    },
    points: { fr: "Déplacement compris\nPlusieurs jours de tournage\nAutorisations locales", en: "Travel included\nMulti-day coverage\nLocal permits handled" },
  },
  {
    id: "srv-course",
    discipline: "sport",
    title: { fr: "Captation d’événement", en: "Event filming" },
    text: { fr: "Votre course ou votre compétition filmée sous plusieurs angles.", en: "Your race or competition filmed from several angles." },
    points: { fr: "", en: "" },
  },
  {
    id: "srv-action",
    discipline: "sport",
    title: { fr: "Photo d’action", en: "Action photography" },
    text: { fr: "Les athlètes en plein effort, à haute vitesse.", en: "Athletes at full stretch, shot at high speed." },
    points: { fr: "", en: "" },
  },
  {
    id: "srv-promo",
    discipline: "sport",
    title: { fr: "Film promotionnel", en: "Promotional film" },
    text: { fr: "Pour annoncer l’édition suivante et valoriser vos sponsors.", en: "To announce the next edition and give your sponsors their due." },
    points: { fr: "", en: "" },
  },
  {
    id: "srv-reseaux",
    discipline: "sport",
    title: { fr: "Contenus réseaux sociaux", en: "Social media content" },
    text: { fr: "Des formats courts, pensés pour chaque plateforme.", en: "Short formats made for each platform." },
    points: { fr: "", en: "" },
  },
  {
    id: "srv-podium",
    discipline: "sport",
    title: { fr: "Remise des prix", en: "Award ceremonies" },
    text: { fr: "Médailles, podiums et célébrations, en entier.", en: "Medals, podiums and celebrations, in full." },
    points: { fr: "", en: "" },
  },
  {
    id: "srv-direct",
    discipline: "sport",
    title: { fr: "Diffusion en direct", en: "Live streaming" },
    text: { fr: "L’événement en temps réel pour ceux qui ne sont pas sur place.", en: "The event in real time for those who can’t be there." },
    points: { fr: "", en: "" },
  },
  {
    id: "srv-institutionnel",
    discipline: "entreprise",
    title: { fr: "Film institutionnel", en: "Corporate film" },
    text: { fr: "Votre entreprise, ses sites et ses équipes.", en: "Your company, its sites and its teams." },
    points: { fr: "", en: "" },
  },
  {
    id: "srv-industriel",
    discipline: "entreprise",
    title: { fr: "Film industriel", en: "Industrial film" },
    text: { fr: "Vos lignes de production et votre savoir-faire, au sol et par drone.", en: "Your production lines and know-how, from the ground and by drone." },
    points: { fr: "", en: "" },
  },
  {
    id: "srv-marque",
    discipline: "entreprise",
    title: { fr: "Publicité et contenu de marque", en: "Commercials and brand content" },
    text: { fr: "Films publicitaires, reels et contenus pour vos produits.", en: "Commercials, reels and content for your products." },
    points: { fr: "", en: "" },
  },
  {
    id: "srv-conference",
    discipline: "entreprise",
    title: { fr: "Conférences et séminaires", en: "Conferences and seminars" },
    text: { fr: "La captation de vos événements professionnels partout en Tunisie.", en: "Coverage of your professional events anywhere in Tunisia." },
    points: { fr: "", en: "" },
  },
  {
    id: "srv-documentaire",
    discipline: "entreprise",
    title: { fr: "Documentaire", en: "Documentary" },
    text: { fr: "Des histoires vraies, racontées par ceux qui les vivent.", en: "True stories, told by the people living them." },
    points: { fr: "", en: "" },
  },
];

export const agenda: Seed<AgendaItem>[] = [
  { id: "ag-casablanca", date: "2026-10-25", endDate: "", title: "Marathon de Casablanca", place: { fr: "Casablanca, Maroc", en: "Casablanca, Morocco" }, discipline: "sport", url: "" },
  { id: "ag-rimel", date: "2026-11-08", endDate: "", title: "Rimel Challenge", place: { fr: "Rimel, Bizerte", en: "Rimel, Bizerte" }, discipline: "sport", url: "" },
  { id: "ag-souk", date: "2026-11-14", endDate: "2026-11-15", title: "Souk Lahbeb", place: { fr: "Dock Eiffel, Paris", en: "Dock Eiffel, Paris" }, discipline: "mariages", url: "" },
  { id: "ag-boreas", date: "2026-12-26", endDate: "", title: "Ultra Boreas", place: { fr: "Cap Angela, Bizerte", en: "Cap Angela, Bizerte" }, discipline: "sport", url: "https://www.taswirty.tn/fr/events/capangela" },
  { id: "ag-tabarka", date: "2027-01-03", endDate: "", title: "Trail Tabarka El Machina", place: { fr: "Tabarka", en: "Tabarka" }, discipline: "sport", url: "https://www.taswirty.tn/fr/events/tabarka" },
  { id: "ag-hippo", date: "2027-01-18", endDate: "", title: "Hippo Diarrhytus Run", place: { fr: "Bizerte", en: "Bizerte" }, discipline: "sport", url: "https://www.taswirty.tn/fr/events/bizerte" },
  { id: "ag-cairo", date: "2027-04-02", endDate: "", title: "Cairo Marathon", place: { fr: "Le Caire, Égypte", en: "Cairo, Egypt" }, discipline: "sport", url: "" },
  { id: "ag-vaga", date: "2027-04-25", endDate: "", title: "Vaga Run", place: { fr: "Béja", en: "Béja" }, discipline: "sport", url: "https://www.taswirty.tn/fr/events/beja" },
];

export const equipe: Seed<Member>[] = [
  { id: "eq-walid", name: "Walid Benslama", role: { fr: "Réalisateur et photographe", en: "Director and photographer" }, photo: "/team/walid.jpg" },
  { id: "eq-montassar", name: "Montassar Sehli", role: { fr: "Photographe", en: "Photographer" }, photo: "/team/montassar.jpg" },
  { id: "eq-louay", name: "Louay Nouri", role: { fr: "Photographe", en: "Photographer" }, photo: "/team/louay.jpg" },
  { id: "eq-ala", name: "Ala Turki", role: { fr: "Vidéaste", en: "Videographer" }, photo: "/team/ala.jpg" },
  { id: "eq-adem", name: "Adem Benslama", role: { fr: "Vidéaste et cadreur", en: "Videographer and camera operator" }, photo: "/team/adem.jpg" },
];

export const partenaires: Seed<Partner>[] = (
  [
    ["orange", "Orange"],
    ["onetech", "One Tech Group"],
    ["natilait", "Natilait"],
    ["mosaique-fm", "Mosaïque FM"],
    ["keune", "Keune"],
    ["medicate", "Medicate International"],
    ["we-run-rimel", "We Run Rimel"],
    ["tunisie-evenements-sportifs", "Tunisie Événements Sportifs"],
    ["asmd", "ASMD, Menzel Jemil"],
    ["soib", "SOIB"],
    ["ooun", "Office des œuvres universitaires pour le Nord"],
    ["bizerta-top-travel", "Bizerta Top Travel"],
    ["dar-lella-zaineb", "Dar Lella Zaineb"],
    ["pouffy", "Pouffy.tn"],
  ] as const
).map(([slug, name]) => ({ id: `pa-${slug}`, name, logo: `/partners/${slug}.webp` }));

/** The announcements of the previous site, current ones first. */
export const une: Seed<Headline>[] = [
  {
    id: "une-cairo", image: "/une/cairo.webp", page: "sport", date: "2027-04-02", endDate: "",
    tag: { fr: "Marathon international", en: "International marathon" },
    title: { fr: "Cairo Marathon 2027", en: "Cairo Marathon 2027" },
    text: { fr: "Rendez-vous au Caire le 2 avril.", en: "See you in Cairo on 2 April." },
  },
  {
    id: "une-dates-2027", image: "/une/dates-2027.webp", page: "mariages", date: "", endDate: "",
    tag: { fr: "Saison des mariages", en: "Wedding season" },
    title: { fr: "Réservez vos dates 2027", en: "Book your 2027 dates" },
    text: { fr: "Les réservations sont ouvertes pour les mariages de 2027.", en: "Bookings are open for 2027 weddings." },
  },
  {
    id: "une-mariage-tunisie", image: "/une/mariage-tunisie.webp", page: "mariages", date: "", endDate: "",
    tag: { fr: "Production mariage", en: "Wedding production" },
    title: { fr: "Votre mariage en Tunisie", en: "Your wedding in Tunisia" },
    text: { fr: "Vous fêtez votre mariage en Tunisie ? Nous le filmons, en collaboration avec Souk Lahbeb.", en: "Celebrating your wedding in Tunisia? We film it, in partnership with Souk Lahbeb." },
  },
  {
    id: "une-souk", image: "/une/souk-lahbeb.webp", page: "contact", date: "2026-11-14", endDate: "2026-11-15",
    tag: { fr: "Événement international", en: "International event" },
    title: { fr: "Souk Lahbeb au Dock de Paris", en: "Souk Lahbeb at the Dock in Paris" },
    text: { fr: "Deux jours d’animation et plus de 100 exposants au Dock Eiffel, à Aubervilliers, avec Asma Baklouti Event.", en: "Two days of events and more than 100 exhibitors at the Dock Eiffel in Aubervilliers, with Asma Baklouti Event." },
  },
  {
    id: "une-rimel", image: "/une/rimel.webp", page: "sport", date: "2026-11-08", endDate: "",
    tag: { fr: "Partenaire officiel", en: "Official partner" },
    title: { fr: "Rimel Challenge, 5e édition", en: "Rimel Challenge, 5th edition" },
    text: { fr: "Lens Production, partenaire officiel de la couverture audiovisuelle de la course.", en: "Lens Production, official partner for the race’s film and photo coverage." },
  },
  {
    id: "une-casablanca", image: "/une/casablanca.webp", page: "sport", date: "2026-10-25", endDate: "",
    tag: { fr: "Événement sportif", en: "Sports event" },
    title: { fr: "Marathon de Casablanca", en: "Casablanca Marathon" },
    text: { fr: "Notre équipe au Grand Marathon international de Casablanca.", en: "Our team at the Casablanca International Marathon." },
  },
];
export const seedCollections = { une, films, agenda, prestations, equipe, partenaires };
