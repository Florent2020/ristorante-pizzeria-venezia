export const phone = { label: '07066 917504', href: 'tel:+497066917504' };
export const email = 'ristorante-pizzeria-venezia@outlook.de';
export const address = ['Herbststraße 4', '74906 Bad Rappenau-Bonfeld'];
export const officialSite = 'https://ristorante-pizzeria-venezia.de';
export const menuPdf = officialSite + '/wp-content/uploads/go-x/u/d05a35a2-8470-48eb-bdce-6da8e5d2f826/menu-Venezia-Copy.pdf';
export const directions = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(address.join(', '));
export const assets = process.env.PUBLIC_URL || '';

export const navigation = [
  ['/', 'Start'], ['/ueber-uns/', 'Über uns'], ['/speisekarte/', 'Speisekarte'],
  ['/galerie/', 'Galerie'], ['/kontakt/', 'Kontakt'],
];
export const rooms = [
  { caption: 'Restaurant', photo: 'restaurant.jpg', capacity: 'Bis zu 35 Gäste', description: 'Ein gemütlicher Platz für ein Abendessen zu zweit oder in kleiner Runde.' },
  { caption: 'Wintergarten', photo: 'wintergarten.jpg', capacity: 'Etwa 50 Gäste', description: 'Ein heller Raum mit Platz für Geburtstage, Taufen und Familienfeste.' },
  { caption: 'Biergarten', photo: 'biergarten.jpg', capacity: 'Im Freien', description: 'Auf der Terrasse schmecken Pizza und Pasta besonders gut, wenn das Wetter mitspielt.' },
];
