// Facts below come from the school's current website, lkms.in (read Dec 2026).
export const site = {
  name: "Little Kingdom Montessori School",
  shortName: "Little Kingdom",
  fullName: "Little Kingdom Montessori Nursery and Primary School",
  place: "Nagercoil",
  trust: "St. John Foundation",
  address: "West of Medical College, Asaripallam – 629 201, Nagercoil, Kanyakumari District",
  addressShort: "West of Medical College, Asaripallam, Nagercoil",
  phone: "04652-225699",
  phoneHref: "tel:04652225699",
  mobile: "+91 99655 34894",
  mobileHref: "tel:+919965534894",
  email: "principallkms@gmail.com",
  hours: [
    { days: "Monday to Friday", short: "Mon – Fri", time: "9:30 am – 4:30 pm" },
    { days: "Saturday", short: "Sat", time: "9:30 am – 1:00 pm" },
  ],
  mapsLink: "https://www.google.com/maps/search/?api=1&query=Little+Kingdom+Montessori+School+Nagercoil",
  mapsEmbed: "https://maps.google.com/maps?q=Little%20Kingdom%20Montessori%20School%20Nagercoil&output=embed",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/montessori/", label: "Montessori" },
  { href: "/time-table/", label: "Time Table" },
  { href: "/events/", label: "Events" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/contact/", label: "Contact" },
];

export const classes = ["Nursery", "Standard I", "Standard II", "Standard III", "Standard IV", "Standard V"];

export function isActive(path: string, href: string) {
  if (href === "/") return path === "/" || path === "";
  return path.startsWith(href.replace(/\/$/, ""));
}
