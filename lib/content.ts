export const NAV_H = 72;

export const contact = {
  phone: "+62 811 388 067",
  phoneHref: "tel:+62811388067",
  email: "retreats@seed-gardens.com",
  emailHref:
    "mailto:retreats@seed-gardens.com?subject=Retreat%20enquiry%20%E2%80%94%20Seed%20Gardens",
  address: ["Jl. Bucu No.33, Kerobokan", "Kuta Utara, Badung, Bali 80361"],
  mapHref: "https://maps.google.com/?q=Seed+Gardens+Jl.+Bucu+No.33+Kerobokan+Bali",
  facebook: "https://www.facebook.com/seedgardensbali/",
  instagram: "https://www.instagram.com/seedgardensbali/",
  menuHref: "https://www.seed-gardens.com/nutrition/",
};

export const navLinks = [
  { href: "#retreats", label: "Retreats" },
  { href: "#stay", label: "Stay" },
  { href: "#wellness", label: "Wellness" },
  { href: "#food", label: "Food" },
  { href: "#gallery", label: "Gallery" },
];

/* Hero: three prints hanging from one rail */
export const heroPrints = {
  small: { src: "/images/garden-7.jpg", alt: "A garden room behind a curtain of vines" },
  tall: { src: "/images/gallery-1.jpg", alt: "Three guests in tree pose on the garden platform", caption: "Morning practice on the Yoga Dome" },
  wide: { src: "/images/retreat-2.jpg", alt: "The pool and gardens seen from above", caption: "The pool and gardens from above" },
};

/* Intro: pinned statement, photographs pass beside it */
export const intro = {
  statement:
    "Soothe the spirit, rejuvenate the body, enrich the soul.",
  photos: [
    { src: "/images/hero-3.jpg", alt: "Mount Batur rising above the clouds at sunrise", caption: "Mount Batur at first light" },
    { src: "/images/home-3.jpg", alt: "The Yoga Shala under its shingled roof", caption: "The Yoga Shala" },
    { src: "/images/suite-7.jpg", alt: "Balinese stone carvings in a white niche", caption: "Stone carvings by the suites" },
  ],
};

export const stats = [
  { value: 11, line: "Rooms, from private pool suites to studios above the shala." },
  { value: 28, line: "Guests at full house, in private or shared rooms." },
  { value: 2, line: "Pools to cool off between sessions." },
  { value: 15, line: "Staff who cook, clean and look after your group." },
  { value: 4000, line: "Square metres of tropical garden around it all." },
];

export const retreatPanels = [
  { src: "/images/retreat-1.jpg", title: "Yoga and Meditation", line: "A shala, a studio and two domes for daily practice.", grow: 5 },
  { src: "/images/gallery-3.jpg", title: "Teacher Training", line: "Long stays with room for fifty on the shala floor.", grow: 2 },
  { src: "/images/gallery-8.jpg", title: "Wellness and Detox", line: "Raw menus, two pools and long quiet afternoons.", grow: 3 },
  { src: "/images/gallery-10.jpg", title: "Ecstatic Dance and Circles", line: "Music and ceremony in the shala after dark.", grow: 2 },
];

export type RoomRow = { kind?: string; detail: string; value: string };
export type RoomGroup = { name: string; photo: string; alt: string; rows: RoomRow[] };

export const roomGroups: RoomGroup[] = [
  {
    name: "Luxury Suite",
    photo: "/images/suite-1.jpg",
    alt: "A Luxury Suite with its private pool",
    rows: [
      { kind: "Luxury Suite", detail: "A private villa with its own pool", value: "2 suites" },
      { detail: "Lounge, kitchen and garden terrace", value: "Double" },
    ],
  },
  {
    name: "Garden Rooms",
    photo: "/images/garden-2.jpg",
    alt: "A Garden Room opening onto the gardens",
    rows: [
      { kind: "Garden Rooms", detail: "Indoor-outdoor en-suite bathroom", value: "3 rooms" },
      { detail: "Views over the tropical gardens", value: "Single or double" },
    ],
  },
  {
    name: "Studio Apartments",
    photo: "/images/studio-2.jpg",
    alt: "A Studio Apartment with twin beds",
    rows: [
      { kind: "Studio Apartments", detail: "Above the shala, facing Mount Batur", value: "6 studios" },
      { detail: "Kitchenette and a large en-suite", value: "Up to 3 guests" },
    ],
  },
  {
    name: "Every room",
    photo: "/images/suite-4.jpg",
    alt: "An outdoor bathtub among the plants",
    rows: [
      { kind: "Every room", detail: "Air conditioning, Wi-Fi, safe and hot water", value: "Included" },
      { detail: "Exclusive use of the villa for your group", value: "Sleeps 28" },
    ],
  },
];

export const spaces = [
  { line: "Yoga and Wellness", pair: ["/images/hero-2.jpg", "/images/gallery-6.jpg"] },
  { line: "An open-air shala for fifty", pair: ["/images/gallery-4.jpg", "/images/gallery-2.jpg"] },
  { line: "A quiet studio for thirty", pair: ["/images/gallery-7.jpg", "/images/gallery-10.jpg"] },
  { line: "A dome above the garden", pair: ["/images/gallery-5.jpg", "/images/wellness-1.jpg"] },
  { line: "Sound healing under the stars", pair: ["/images/gallery-9.jpg", "/images/gallery-8.jpg"] },
  { line: "Two pools to rest in", pair: ["/images/home-1.jpg", "/images/suite-1.jpg"] },
];

export const food = {
  line: "Organic produce from Bali's farms, cooked for every diet: raw, vegan, vegetarian, or local seafood on request.",
  moments: [
    { id: "breakfast", label: "Breakfast", line: "Shakshuka, granola, pancakes and pressed coffee.", src: "/images/food-5.jpg", alt: "Breakfast of shakshuka, granola and tea from above" },
    { id: "lunch", label: "Lunch", line: "Curries, salads and noodles, served to share.", src: "/images/food-6.jpg", alt: "Curry, salad and noodles served family style" },
    { id: "raw", label: "Raw", line: "Bowls of purple cabbage, herbs and flowers.", src: "/images/food-1.jpg", alt: "A bowl of salad with purple cabbage and flowers" },
    { id: "together", label: "Together", line: "Long tables in the garden, buffet or à la carte.", src: "/images/food-3.jpg", alt: "Guests sharing lunch at a long table among flowers" },
  ],
  pair: [
    { src: "/images/food-2.jpg", alt: "Pumpkin soup and salad with flowers on the table" },
    { src: "/images/food-7.jpg", alt: "Friends laughing over lunch in the garden" },
  ],
};

export type GalleryModule =
  | { type: "tall"; img: GalleryImg }
  | { type: "wide"; img: GalleryImg }
  | { type: "pair"; imgs: [GalleryImg, GalleryImg] };
export type GalleryImg = { src: string; alt: string };

export const galleryModules: GalleryModule[] = [
  { type: "tall", img: { src: "/images/gallery-6.jpg", alt: "Two guests seated on cushions in the studio" } },
  {
    type: "pair",
    imgs: [
      { src: "/images/suite-4.jpg", alt: "Outdoor bathtub among palms" },
      { src: "/images/garden-4.jpg", alt: "Terrace chairs under the palms" },
    ],
  },
  { type: "wide", img: { src: "/images/home-2.jpg", alt: "Lunch together on the terrace" } },
  {
    type: "pair",
    imgs: [
      { src: "/images/studio-1.jpg", alt: "The round skylight courtyard by the studios" },
      { src: "/images/garden-8.jpg", alt: "A garden bathroom with tropical plants" },
    ],
  },
  { type: "tall", img: { src: "/images/studio-8.jpg", alt: "Spiral staircase up to the studios" } },
  { type: "wide", img: { src: "/images/hero-2.jpg", alt: "A full class in the Yoga Shala" } },
  {
    type: "pair",
    imgs: [
      { src: "/images/food-6.jpg", alt: "Curry, salad and noodles served family style" },
      { src: "/images/home-4.jpg", alt: "Cacao nibs and coconut in a white bowl" },
    ],
  },
];

export const galleryImages: GalleryImg[] = galleryModules.flatMap((m) =>
  m.type === "pair" ? m.imgs : [m.img],
);

/* Room inventory for the planner: the villa's real capacity. */
export const roomInventory = [
  { name: "Luxury Suites", count: 2, beds: 2 },
  { name: "Garden Rooms", count: 3, beds: 2 },
  { name: "Studio Apartments", count: 6, beds: 3 },
];

export const focuses = [
  { id: "yoga", label: "Yoga", space: "the open-air Yoga Shala", src: "/images/wellness-1.jpg", alt: "The Yoga Shala in the gardens" },
  { id: "meditation", label: "Meditation", space: "the Sound Healing Dome", src: "/images/gallery-9.jpg", alt: "Candles in the Sound Healing Dome" },
  { id: "training", label: "Teacher training", space: "the Shala and the enclosed Studio", src: "/images/hero-2.jpg", alt: "A full class in the Yoga Shala" },
  { id: "detox", label: "Detox", space: "the Studio, the pools and the kitchen", src: "/images/home-1.jpg", alt: "The pool beside the villa" },
  { id: "dance", label: "Ecstatic dance", space: "the Yoga Shala after dark", src: "/images/gallery-10.jpg", alt: "A circle seated in the open-air shala" },
];

/* Where the villa sits on the area map, as a fraction of the image. */
export const mapPin = { x: 0.663, y: 0.241 };

