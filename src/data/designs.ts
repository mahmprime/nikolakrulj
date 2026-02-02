export interface DesignWork {
  id: string;
  title: string;
  category: string;
  image: string;
  year: number;
}

export const designWorks: DesignWork[] = [
  {
    id: "echoes-poster",
    title: "Echoes of Silence - Key Art",
    category: "Film Poster",
    image: "/placeholder.svg",
    year: 2024,
  },
  {
    id: "last-frame-poster",
    title: "The Last Frame - Official Poster",
    category: "Documentary Poster",
    image: "/placeholder.svg",
    year: 2023,
  },
  {
    id: "beneath-keyart",
    title: "Beneath the Surface - Teaser Art",
    category: "Key Art",
    image: "/placeholder.svg",
    year: 2023,
  },
  {
    id: "fragments-visual",
    title: "Fragments - Festival Visual",
    category: "Visual Identity",
    image: "/placeholder.svg",
    year: 2022,
  },
  {
    id: "city-lights-poster",
    title: "City Lights Dim - Character Poster",
    category: "Film Poster",
    image: "/placeholder.svg",
    year: 2022,
  },
  {
    id: "festival-branding",
    title: "Indie Film Festival - Branding",
    category: "Brand Identity",
    image: "/placeholder.svg",
    year: 2021,
  },
];
