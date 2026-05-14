export interface Brand {
  id: string;
  name: string;
  logo: string; // path to /public/ image or SVG key
  rating: number; // auto-calculated or fixed
  bonus: string;
  url: string; // must end with empty trailing param like clickid=
  isMobile: boolean;
  votes: number;
  displayUrl?: string;
}

export const brands: Brand[] = [
  {
    id: "bwin",
    name: "Bwin",
    logo: "/bwin_dark.png",
    rating: 9.8,
    bonus: "Votre mise remboursée jusqu'à 100€",
    url: "https://mediaserver.entainpartners.com/renderBanner.do?zoneId=2159573&clickid=",
    isMobile: true,
    votes: 12450,
    displayUrl: "bwin.com"
  }
];
