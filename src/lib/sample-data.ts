/**
 * Static sample content for the storefront (homepage, navigation, footer).
 * Products and their categories live in the database (see ./products.ts).
 * Images: Unsplash (https://unsplash.com/license).
 */

export type Image = {
  src: string;
  alt: string;
};

export type Collection = {
  slug: string;
  title: string;
  image: Image;
};

/** Width is capped so next/image never has to download multi-megabyte originals */
export const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?w=2400&q=85`;

export const hero = {
  eyebrow: "Spring – Summer 2027",
  title: "The Quiet Season",
  description: "Fluid silhouettes and hand-finished leather, made to be lived in.",
  primaryCta: { label: "Shop the collection", href: "/collections/new-in" },
  secondaryCta: { label: "Discover the campaign", href: "/stories/the-quiet-season" },
  images: [
    {
      src: unsplash("1595777457583-95e059d581b8"),
      alt: "Woman in a flowing red gown turning in a sunlit courtyard",
    },
    {
      src: unsplash("1539109136881-3be0616acf4b"),
      alt: "Woman in a pale blue coat on a cathedral square",
    },
  ] satisfies Image[],
};

export const collections: Collection[] = [
  {
    slug: "women",
    title: "Women",
    image: {
      src: unsplash("1496747611176-843222e1e57c"),
      alt: "Floral wrap dress by the sea",
    },
  },
  {
    slug: "men",
    title: "Men",
    image: {
      src: unsplash("1617137968427-85924c800a22"),
      alt: "Man in a navy suit walking past a glass facade",
    },
  },
  {
    slug: "bags",
    title: "Bags",
    image: {
      src: unsplash("1605733513597-a8f8341084e6"),
      alt: "Grey pebbled-leather satchel with gold buckles",
    },
  },
  {
    slug: "shoes",
    title: "Shoes",
    image: {
      src: unsplash("1543163521-1bf539c55dd2"),
      alt: "Printed pointed-toe pumps on a pale blue set",
    },
  },
];

export const editorial = {
  eyebrow: "The Atelier",
  title: "Made slowly, by hand",
  body: "Every piece begins at the cutting table. Our makers work in small runs with natural fibres and vegetable-tanned leather, finishing each seam by hand so it wears in rather than out.",
  cta: { label: "Read the story", href: "/stories/the-atelier" },
  image: {
    src: unsplash("1558769132-cb1aea458c5e"),
    alt: "Neutral knitwear and blouses hanging on a wooden rail",
  },
};

export const banner = {
  eyebrow: "Menswear",
  title: "The Tailoring Edit",
  cta: { label: "Shop tailoring", href: "/collections/men-tailoring" },
  image: {
    src: unsplash("1507679799987-c73779587ccf"),
    alt: "Man fastening the button of a navy suit jacket",
  },
};

export const services = [
  { title: "Complimentary shipping", body: "On all orders, delivered in signature packaging." },
  { title: "Returns within 30 days", body: "Free collection from your door." },
  { title: "Client services", body: "Personal advice by phone, chat or appointment." },
];

export const navigation = [
  { label: "New In", href: "/collections/new-in" },
  { label: "Women", href: "/collections/women" },
  { label: "Men", href: "/collections/men" },
  { label: "Bags", href: "/collections/bags" },
  { label: "Shoes", href: "/collections/shoes" },
  { label: "Jewelry", href: "/collections/jewelry" },
];

export const footerLinks = [
  {
    title: "Client Services",
    links: [
      { label: "Contact us", href: "/contact" },
      { label: "Shipping", href: "/help/shipping" },
      { label: "Returns", href: "/help/returns" },
      { label: "FAQ", href: "/help" },
    ],
  },
  {
    title: "The House",
    links: [
      { label: "Our story", href: "/stories/the-atelier" },
      { label: "Sustainability", href: "/sustainability" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/legal/privacy" },
      { label: "Terms", href: "/legal/terms" },
      { label: "Cookies", href: "/legal/cookies" },
    ],
  },
];
