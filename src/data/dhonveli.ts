export interface RoomOption {
  id: string;
  name: string;
  size: string;
  beds: string;
  lowRate: number;
  peakRate: number;
  highlight: string;
  image: string;
  alt: string;
}

export const PROPERTY = {
  name: 'Dhigurah Dhonveli Boutique',
  shortName: 'Dhonveli Boutique',
  address: 'Roashanee Goalhi, Dhigurah 00070, South Ari Atoll, Maldives',
  distance: '50 m to Bikini Beach · 500 m to Dhigurah Harbor',
  phoneDisplay: '+960 780-0644',
  whatsappDigits: '9607800644',
  email: 'dhigurahdhonveli@gmail.com',
  instagram: 'https://www.instagram.com/dhigurahdhonveliboutique/',
  excursionsIg: 'https://www.instagram.com/dhigurahtours/',
  facebook: 'https://www.facebook.com/',
  hosts: 'Mueed, Muaz & Rauna',
  roomsTotal: 5,
  agodaScore: '9.1 / 10',
  bookingScore: '8.9 / 10',
  googleScore: '4.8 / 5',
};

export const ROOMS: RoomOption[] = [
  {
    id: 'deluxe-king',
    name: 'Deluxe King Garden Room',
    size: '17 m² · Max 2 guests',
    beds: '1 extra-large double bed',
    lowRate: 77,
    peakRate: 162,
    highlight: 'Private shaded garden patio, timber vanity, silent A/C plus ceiling fan, and open-air shower under the stars in select rooms.',
    image: '/images/deluxe-double-room-interior-b3ac56.jpg',
    alt: 'Deluxe King room at Dhigurah Dhonveli Boutique with timber headboard, crisp white linens, and hanging lantern',
  },
  {
    id: 'deluxe-twin',
    name: 'Deluxe Double or Twin Room',
    size: '17 m² · Max 2 guests',
    beds: '1 large double or 2 single beds',
    lowRate: 75,
    peakRate: 144,
    highlight: 'Flexible twin or double setup ideal for dive buddies and solo travelers, with minibar, kettle, Wi-Fi, and courtyard seating.',
    image: '/images/deluxe-twin-room-2d62c9.jpg',
    alt: 'Deluxe Twin bedroom dressed in white linens at Dhigurah Dhonveli Boutique',
  },
];

export const EXCURSIONS = [
  {
    id: 'whale-shark',
    name: 'South Ari Whale Shark Safari',
    price: 75,
    duration: 'Half-day boat · Mask, fins & GoPro photos',
    note: 'Year-round encounter in the South Ari Marine Protected Area led by local spotter Muaz.',
    image: '/images/whale-shark-safari-e9b7ca.jpg',
    alt: 'Guest snorkeling peacefully beside a whale shark off Dhigurah Island',
  },
  {
    id: 'manta-turtle',
    name: 'Manta Ray & Sea Turtle Reef Snorkel',
    price: 55,
    duration: 'Half-day boat · Guided reef drift',
    note: 'Swim over coral walls with green turtles, reef sharks, and seasonal manta rays.',
    image: '/images/sea-turtle-snorkel-group-c55aab.jpg',
    alt: 'Snorkelers floating above a green sea turtle on a Dhigurah coral reef',
  },
  {
    id: 'sandbank-dinner',
    name: 'Dhigurah Sandbank & Beach Dinner',
    price: 45,
    duration: 'Sunset or Evening · Private setup',
    note: 'Walk Dhigurah’s endless white sandbank or dine by candlelight under bioluminescent skies.',
    image: '/images/bioluminescent-shoreline-04ff87.jpg',
    alt: 'Blue bioluminescent plankton glowing along Dhigurah shoreline at night',
  },
];

export const CAFE_HIGHLIGHTS = [
  ['Traditional Maldivian Breakfast', 'Included', 'Freshly made mas huni (tuna and coconut), warm roshi flatbread, eggs, tropical fruit, and coffee served by Rauna.'],
  ['Grilled Catch of the Day', 'From $12', 'Reef fish caught off South Ari and grilled to order with Maldivian spices, rice, and garden salad.'],
  ['#dhonvelicafe All-Day Kitchen', '07:30 – 22:00', 'Maldivian, Thai, Asian, seafood, and international dishes prepared fresh to order (Halal and gluten-free friendly).'],
  ['Complimentary Island Essentials', 'Direct Perk', 'Free snorkeling masks and fins, harbor pier welcome pickup, fast Wi-Fi, and luggage storage between ferries.'],
];

export const FAQS = [
  {
    q: 'How do we reach Dhigurah from Velana International Airport (MLE)?',
    a: 'Choose either a 20-minute domestic flight from MLE to Maamigili (VAM) plus a 30-minute speedboat, or the direct scheduled speedboat ferry from Malé. Message Mueed your flight number and we arrange seats and greet you directly at Dhigurah pier.',
  },
  {
    q: 'Why book directly with Dhigurah Dhonveli Boutique instead of Booking.com?',
    a: 'Booking directly via WhatsApp or email avoids 15 to 20 percent third-party commissions, locks in our best direct seasonal nightly rate with daily breakfast included, and lets our team reserve your airport transfer and whale shark boat together.',
  },
  {
    q: 'How close is the guesthouse to Dhigurah Bikini Beach?',
    a: 'We sit on quiet Roashanee Goalhi just 50 meters (a two-minute walk) from Dhigurah’s long white-sand bikini beach and 500 meters from the harbor.',
  },
  {
    q: 'Can families of four stay together?',
    a: 'With only five intimate rooms in total, each room sleeps up to two guests. Families of three or four simply book two adjoining Deluxe Double/Twin rooms facing our private garden courtyard.',
  },
  {
    q: 'What makes the bathrooms and dining stand out?',
    a: 'Guests love our spotless modern rooms with both air conditioning and strong ceiling fans, select open-air showers under the starry Maldivian sky, and made-to-order Maldivian breakfasts and fresh fish dinners at #dhonvelicafe.',
  },
];
