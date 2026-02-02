export interface Film {
  id: string;
  title: string;
  year: number;
  poster: string;
  trailer?: string;
  synopsis: string;
  role: string;
  director: string;
  runtime: string;
  aspectRatio: string;
  color: string;
  country: string;
  language: string;
  imdbLink?: string;
  stills?: string[];
  awards: Award[];
  festivals: Festival[];
}

export interface Award {
  festival: string;
  award: string;
  year: number;
}

export interface Festival {
  name: string;
  status: 'Official Selection' | 'Finalist' | 'Nominee' | 'Winner' | 'Semi-Finalist';
  year: number;
}

export const films: Film[] = [
  {
    id: "echoes-of-silence",
    title: "#45",
    year: 2025,
    poster: "/45.webp",
    trailer: "https://www.youtube.com/embed/_I9h35H3OSo",
    synopsis: "When the expendable falls, his name fades in the echoes of mother's screams, written on the stone of heroes yet lost in the masses.",
    role: "Editor",
    director: "Maria Santos",
    runtime: "4 min",
    aspectRatio: "2.39:1",
    color: "",
    country: "",
    language: "No Dialogue",
    imdbLink: "https://www.imdb.com/title/tt37995746/",
    awards: [
      { festival: "Films That Move, Kingston", award: "Honorable Mention Award", year: 2025 },
      
    ],
    festivals: [
        {name: "Academy of Art Banja Luka", status: "Official Selection", year: 2025},
      
    ],
  },
  {
    id: "the-last-frame",
    title: "Blind Mind",
    year: 2023,
    poster: "/blind.webp",
    synopsis: "A young man tries to visualize his thoughts...",
    role: "Director & Editor",
    director: "Self",
    runtime: "4 min",
    aspectRatio: "1.85:1",
    color: "Color & B/W",
    country: "Bosnia and Herzegovina",
    language: "Serbian",
    imdbLink: "https://filmfreeway.com/BlindMind006",
    awards: [
      
    ],
    festivals: [
      {name: "SKC Banja Luka", status: "Official Selection", year: 2025},
      {name: "Cultural Center House of Milanović", status: "Official Selection", year: 2024},
      {name: "Kinovertikal Film Festival", status: "Saratov", year: 2023},

    ],
  },
  {
    id: "beneath-the-surface",
    title: "FLy High Mono",
    year: 2024,
    poster: "/mono.webp",
    trailer: "https://www.youtube.com/embed/RALao0IcAPU",
    synopsis: "The little mannequin, once content to be sketched, now longs to escape the confines of the canvas.",
    role: "Director/Writer/Editor/Animator",
    director: "Self",
    runtime: "6 min",
    aspectRatio: "2.39:1",
    color: "Color",
    country: "Bosnia and Herzegovina",
    language: "No Dialogue",
    imdbLink: "https://www.imdb.com/title/tt38671178/",
    awards: [
      { festival: "Future of Film Awards, Ohrid", award: "Best Student Film Award", year: 2024 },
      { festival: "ICEBERG Film Festival, Oslo", award: "Best Original Score Nominee", year: 2025 },
      { festival: "ICEBERG Film Festival, Oslo", award: "Best Student Film Nominee", year: 2025 },
      { festival: "ICEBERG Film Festival, Oslo", award: "Best Animated Film Nominee", year: 2025 },
      { festival: "Balkan Cinefest,Tiranë", award: "Best Film Finalist", year: 2025 },
      { festival: "Urbanite Film Festival, New York", award: "Best Film Finalist", year: 2024 },

      
    ],
    festivals: [
      { name: "SEFF Festival, Croatia", status: "Official Selection", year: 2025 },
      { name: "SKC Banja Luka", status: "Official Selection", year: 2025 },
      { name: "Lastavica, Prauge", status: "Official Selection", year: 2024 },
      { name: "Kinovertikal Film Festival, Saratov", status: "Official Selection", year: 2024 },
      { name: "Cultural Center House of Milanović, Banja Luka", status: "Official Selection", year: 2024 },
      { name: "KAMEO Film Festival, Čačak", status: "Official Selection", year: 2024 },
      { name: "Academy of Arts, Banja Luka", status: "Official Selection", year: 2024 },
      { name: "IMPULS Film Festival , Novi Sad", status: "Official Selection", year: 2024 },
      { name: "Lift-off Sessions ", status: "Official Selection", year: 2024 },
    ],
  },
  {
    id: "fragments",
    title: "The Hammer",
    year: 2023,
    trailer:"https://www.youtube.com/embed/E-td5qeKTlI",
    poster: "/placeholder.svg",
    synopsis: "A man trying to lift up a hammer.",
    role: "Director/Writer/Editor",
    director: "Self",
    runtime: "2 min",
    aspectRatio: "4:3",
    color: "B/W",
    country: "Bosnia And Herzegovina",
    language: "No Dialogue",
    imdbLink: "https://imdb.com",
    awards: [
      { festival: "Lift-Off First Time Filmmaker Festival, London", award: "Public Choice Award Winner", year: 2023 },
      { festival: "Lift-Off First Time Filmmaker Festival, London", award: "Best Film Finalist", year: 2023 },
      { festival: "SWIFF, New York", award: "Best Super Short Film Finalist", year: 2023 },
    ],
    festivals: [
      { name: "SKC, Banja Luka", status: "Official Selection", year: 2022 },
      { name: "Cultural Center House of Milanović, Banja Luka", status: "Official Selection", year: 2022 },
    ],
  },
  
];

export const allFestivals = films.flatMap(film => 
  film.festivals.map(f => ({ ...f, filmTitle: film.title, filmId: film.id }))
).sort((a, b) => b.year - a.year);

export const allAwards = films.flatMap(film => 
  film.awards.map(a => ({ ...a, filmTitle: film.title, filmId: film.id }))
).sort((a, b) => b.year - a.year);
