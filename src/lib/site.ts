export type NavLink = {
  label: string;
  href: `#${string}`;
};

export const NAV_LINKS: readonly NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Shop", href: "#shop" },
  { label: "Contact", href: "#contact" },
];

export type Flavor = {
  id: string;
  name: string;
  note: string;
  price: string;
  hue: number;
  saturate: number;
  size: "sm" | "md" | "lg";
  featured?: boolean;
};

export const FLAVORS: readonly Flavor[] = [
  { id: "orange", name: "Nitro Orange", note: "High intensity", price: "10.58 $", hue: -32, saturate: 1.9, size: "sm" },
  { id: "red", name: "Nitro Red", note: "High intensity", price: "11.00 $", hue: -72, saturate: 2.4, size: "md" },
  { id: "green", name: "Nitro Green", note: "High intensity", price: "12.00 $", hue: 0, saturate: 1, size: "lg", featured: true },
  { id: "sky", name: "Nitro Sky", note: "High intensity", price: "11.00 $", hue: 118, saturate: 1.25, size: "md" },
  { id: "blue", name: "Nitro Blue", note: "High intensity", price: "10.58 $", hue: 172, saturate: 1.5, size: "sm" },
];

export type SocialLink = {
  id: "facebook" | "instagram" | "x" | "linkedin";
  label: string;
  href: string;
};

export const SOCIAL_LINKS: readonly SocialLink[] = [
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/" },
  { id: "x", label: "X", href: "https://x.com/" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/" },
];
