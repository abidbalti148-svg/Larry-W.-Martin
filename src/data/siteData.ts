export interface BookItem {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  image: string;
  price: number;
  amazonUrl: string;
  fullSynopsis: string;
  pages: number;
  format: string;
  backBg: string;
  comingSoon?: boolean;
}

export interface ReviewItem {
  id: string;
  quote: string;
  author: string;
  rating: string;
  initials: string;
  avatarBg: string;
}

export const HERO_SPINES = [
  {
    id: 'spine-black-white',
    src: '/assets/aistudio/image_24__1__53c03192.png',
    coverSrc: '/assets/aistudio/image_15__1__40ccb634.png',
    alt: 'Black and White book spine',
    coverAlt: 'Black and White 3D front cover',
    bookId: 'black-and-white',
  },
  {
    id: 'spine-fiends',
    src: '/assets/aistudio/image_23__1__11f9a7e1.png',
    coverSrc: '/assets/aistudio/image_16_86bec4c2.png',
    alt: 'The Fiends of Nightmaria book spine',
    coverAlt: 'The Fiends of Nightmaria 3D front cover',
    bookId: 'fiends-of-night-maria',
  },
  {
    id: 'spine-six-crows',
    src: '/assets/aistudio/image_22__1__04b5e4f0.png',
    coverSrc: '/assets/aistudio/image__4__2_f5acbd67.png',
    alt: 'Six of Crows book spine',
    coverAlt: 'Six of Crows 3D front cover',
    bookId: 'six-of-crows',
  },
  {
    id: 'spine-vicissitudes',
    src: '/assets/aistudio/image_25__1__75ac3a56.png',
    coverSrc: '/assets/aistudio/image_12__3__d3168b8a.png',
    alt: 'Vicissitudes The Unexpected Life book spine',
    coverAlt: 'Vicissitudes The Unexpected Life 3D front cover',
    bookId: 'vicissitudes-1',
  },
  {
    id: 'spine-dead-man-driving',
    src: '/assets/aistudio/image_26_45fc8b94.png',
    coverSrc: '/assets/aistudio/image_11__2__2bdd6e2e.png',
    alt: 'Dead Man Driving book spine',
    coverAlt: 'Dead Man Driving 3D front cover',
    bookId: 'dead-man-driving',
  },
  {
    id: 'spine-achilles-seed',
    src: '/assets/aistudio/image_27_7bce550b.png',
    coverSrc: '/assets/aistudio/image__4__1_c89485b8.png',
    alt: 'The Achilles Seed book spine',
    coverAlt: 'The Achilles Seed 3D front cover',
    bookId: 'achilles-seed',
    tilted: true,
  },
];

export const PLATFORM_LOGOS = [
  {
    name: 'Scribd',
    src: '/assets/aistudio/Group_15__1__9bfcd83c.png',
    heightClass: 'h-6 sm:h-7',
  },
  {
    name: 'Audible',
    src: '/assets/aistudio/Group_14_0b510789.png',
    heightClass: 'h-6 sm:h-7',
  },
  {
    name: 'Hoopla',
    src: '/assets/aistudio/Link_-_link_b05b4c0d.png',
    heightClass: 'h-6 sm:h-7',
  },
  {
    name: 'Storytel',
    src: '/assets/aistudio/Group_12__3__9dc68649.png',
    heightClass: 'h-6 sm:h-7',
  },
  {
    name: 'Amazon Kindle',
    src: '/assets/aistudio/amazon_2_0e501d98.png',
    heightClass: 'h-5 sm:h-6',
  },
  {
    name: 'Google Books',
    src: '/assets/aistudio/gbook_1_627e08a3.png',
    heightClass: 'h-6 sm:h-7',
  },
];

export const PUBLISHED_BOOKS: BookItem[] = [
  {
    id: 'vicissitudes-1',
    title: 'Vicissitudes:',
    subtitle: 'An Unexpected Life',
    description:
      'Vicissitude: a favorable or unfavorable event or situation that occurs by chance. Originally, I thought about calling this book vignettes; it seemed a little too vague.',
    image: '/assets/aistudio/image_12__3__d3168b8a.png',
    price: 24.99,
    amazonUrl: 'https://www.amazon.com',
    fullSynopsis:
      'Vicissitude: a favorable or unfavorable event or situation that occurs by chance. Originally, I thought about calling this book vignettes; it seemed a little too vague. I was stuck on "V" that day, so this seemed to be a better choice.',
    pages: 312,
    format: 'Hardcover & Digital',
    backBg: 'linear-gradient(145deg, #1A1A1A 0%, #0D0D0D 100%)',
  },
  {
    id: 'dead-man-driving',
    title: 'Dead Man Driving',
    subtitle: 'LARRY W. MARTIN',
    description:
      'To the police, it was a tired young Navy man who fell asleep at the wheel. To the people who closed the file, it was a tidy ending. To Claire Wellstone, it was murder. Pittsburgh, 1964:',
    image: '/assets/aistudio/image_11__2__2bdd6e2e.png',
    price: 26.99,
    amazonUrl: 'https://www.amazon.com',
    fullSynopsis:
      'To the police, it was a tired young Navy man who fell asleep at the wheel. To the people who closed the file, it was a tidy ending. To Claire Wellstone, it was murder. Pittsburgh, 1964: Leading Larry W. Martin’s upcoming collection, Dead Man Driving weaves suspense, political intrigue, and atmospheric memory into a gripping narrative.',
    pages: 348,
    format: 'Hardcover & Digital',
    backBg: 'linear-gradient(145deg, #241010 0%, #0E0B0B 100%)',
  },
  {
    id: 'achilles-seed',
    title: 'The Achilles Seed',
    subtitle: 'LARRY W. MARTIN',
    description:
      'The winds of March race frantically between the buildings, streets, and alleys forcing arctic air into every crevice of the darkening city.',
    image: '/assets/aistudio/image__4__1_c89485b8.png',
    price: 24.99,
    amazonUrl: 'https://www.amazon.com',
    fullSynopsis:
      'The winds of March race frantically between the buildings, streets, and alleys forcing arctic air into every crevice of the darkening city. The Achilles Seed by Larry W. Martin explores legacy, consequence, and unexpected turns of fate.',
    pages: 296,
    format: 'Collector Hardcover',
    backBg: 'linear-gradient(145deg, #4A240E 0%, #241106 100%)',
  },
  {
    id: 'black-and-white',
    title: 'Black and White',
    subtitle: 'LARRY W. MARTIN',
    description:
      'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum',
    image: '/assets/aistudio/image_15__1__40ccb634.png',
    price: 21.99,
    amazonUrl: 'https://www.amazon.com',
    fullSynopsis:
      'A stark psychological portrait exploring moral contrast, memory, and the quiet spaces between truth and perception.',
    pages: 274,
    format: 'Paperback & Digital',
    backBg: 'linear-gradient(145deg, #222224 0%, #101012 100%)',
    comingSoon: true,
  },
  {
    id: 'fiends-of-night-maria',
    title: 'The Fiends of Nightmaria',
    description:
      'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum',
    image: '/assets/aistudio/image_16_86bec4c2.png',
    price: 23.5,
    amazonUrl: 'https://www.amazon.com',
    fullSynopsis:
      'Dark gothic atmosphere meets sharp character study in this eerie, unforgettable volume from the literary house archive.',
    pages: 320,
    format: 'Hardcover & Digital',
    backBg: 'linear-gradient(145deg, #0E2B2A 0%, #071616 100%)',
    comingSoon: true,
  },
  {
    id: 'six-of-crows',
    title: 'Six of Crows',
    description:
      'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum',
    image: '/assets/aistudio/image__4__2_f5acbd67.png',
    price: 22.99,
    amazonUrl: 'https://www.amazon.com',
    fullSynopsis:
      'A gripping ensemble tale of risk, loyalty, and unexpected consequences set against an atmospheric nocturnal backdrop.',
    pages: 368,
    format: 'Hardcover & Digital',
    backBg: 'linear-gradient(145deg, #1D2A36 0%, #0E151C 100%)',
    comingSoon: true,
  },
];

export const READER_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    quote:
      '"An extraordinary read that stays with you long after the final page. The atmospheric prose and intricate character dynamics make it impossible to put down."',
    author: 'Elena Rostova',
    rating: '4.5',
    initials: 'ER',
    avatarBg: '#4A5568',
  },
  {
    id: 'rev-2',
    quote:
      '"With its striking cover and intriguing premise, Dead Man Driving invites readers into a world where secrets, tension, and unexpected revelations may lie around every corner."',
    author: 'Jemmy Watson',
    rating: '4.0',
    initials: 'JW',
    avatarBg: '#7C5A3C',
  },
  {
    id: 'rev-3',
    quote:
      '"Dead Man Driving promises an intriguing blend of suspense, mystery, and political intrigue. A compelling title that immediately captures the imagination."',
    author: 'Jonsan Donner',
    rating: '4.5',
    initials: 'JD',
    avatarBg: '#3B4D61',
  },
  {
    id: 'rev-4',
    quote:
      '"Dead Man Driving presents itself as a captivating addition to the world of suspense fiction, offering a title that leaves readers eager to discover the story behind the cover."',
    author: 'Alex Sanchez',
    rating: '5.0',
    initials: 'AS',
    avatarBg: '#5B4636',
  },
  {
    id: 'rev-5',
    quote:
      '"An atmospheric masterclass in storytelling. Larry W. Martin crafts every scene with quiet tension and unforgettable human depth."',
    author: 'Jacob Killian',
    rating: '4.5',
    initials: 'JK',
    avatarBg: '#3D4849',
  },
];
