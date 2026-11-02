export type Service = { name: string; desc: string; price: string; duration: string; image: string };
export type Groomer = { name: string; blurb: string; image: string };
export type Branch = { name: string; address: string; image: string };

const G = "https://encrypted-tbn0.gstatic.com/images?q=tbn:";

export const SERVICES: Service[] = [
  { name: "Basic Bath and Blow-Dry", desc: "Bath, shampoo, and a fluffy blow-dry.", price: "₱450", duration: "45 min", image: G + "ANd9GcSpi4N4bZPc9Lqpz_cp1d9Et24kBn71ipJQuFl0LVGzXjHo8QikcT6kdSE&s=10" },
  { name: "Full Grooming", desc: "A complete grooming session, nose to tail.", price: "₱950", duration: "2 hrs", image: G + "ANd9GcTaIBuEDR9-sOVpFseL69JK39db1SHwyDxHPavZ2rEUluhLJAKXpLvqBQFV&s=10" },
  { name: "Hair Trimming", desc: "Neat coat trimming for comfort.", price: "₱600", duration: "1 hr", image: G + "ANd9GcTC6np2H20t5kV-zcf0AF6uUj8ZOPXxgIYSpys1CL_JC0b0rhXD5Hp2N7_h&s=10" },
  { name: "Nail Clipping", desc: "A quick, careful nail trim.", price: "₱200", duration: "15 min", image: G + "ANd9GcSs0KUfRmDrztsUcLuIAVCTah1vv6nr77tEmpfGPgcZH2Qt4_R_NiFj-txT&s=10" },
  { name: "Ear Cleaning", desc: "Gentle ear cleaning.", price: "₱250", duration: "20 min", image: G + "ANd9GcQmk1Au8qm1jS724Iccu5IgdYsY1K8iu5aSe3IeZ8e1x241kNTECF9DgV0&s=10" },
  { name: "De-shedding Treatment", desc: "Helps cut down loose fur.", price: "₱700", duration: "1 hr", image: G + "ANd9GcRaVM7Ts6MzNoqs-1NAERZW88lWj_Q0DZUvpcp9XkXi8WuWFT2LRxQ5k2BC&s=10" },
];

export const PACKAGES = [
  { name: "Fresh & Tidy", tag: "Quick refresh", desc: "Basic bath and blow-dry with nail clipping.", price: "₱599", duration: "1 hr", tone: "b", image: "https://res.cloudinary.com/sagacity/image/upload/c_crop,h_2832,w_4256,x_0,y_0/c_limit,dpr_auto,f_auto,fl_lossy,q_80,w_1080/shutterstock_1561873579_pk2j1n.jpg" },
  { name: "Full Pampering", tag: "Best value", desc: "Full grooming with ear cleaning and a de-shedding treatment.", price: "₱1,499", duration: "2 hrs 30 min", tone: "c", image: "https://cdn.mos.cms.futurecdn.net/VwBfyghsTivC3JE3pBkCr6.jpg" },
];

export const GROOMERS: Groomer[] = [
  { name: "Mika Santos", blurb: "Loves nervous pups", image: G + "ANd9GcQ93TfGWcCU7zLuAJrYtkQAKU3TNN4r0eSYUToxOvfhHEg3YuAcPEXK3QE&s=10" },
  { name: "Lee Reyes", blurb: "Trim and style fan", image: G + "ANd9GcQrVZd0SYQXOvT0J9WOTULNDWu4amYhPCVnUimOx4lnDYFep6aTwAz3OLed&s=10" },
  { name: "Andre Cruz", blurb: "Calm with big dogs", image: G + "ANd9GcRGmKv-LIU1jtY9ysqVuX2q5zznPwNV9ANicOzXLV_qeaO6T2-f7f_2WIM&s=10" },
];

export const BRANCHES: Branch[] = [
  { name: "Paisen Mutt Quezon City", address: "12 Sample Ave., Quezon City", image: G + "ANd9GcQlhQ1PIvajsDFxthjfe71AvXBpewxev48SdONPDqdoS9HhU3nySmJtI4xl&s=10" },
  { name: "Paisen Mutt Makati", address: "88 Demo St., Makati", image: G + "ANd9GcRMrSHe1MYZHP6u4ycnAz2fmGP4ZsQbJvJS2NyYoEeF-pXmyH4hH28YE6I&s=10" },
  { name: "Paisen Mutt Pasig", address: "5 Example Rd., Pasig", image: G + "ANd9GcQ--Iq3lshnNrNOKUFEKBtYja6Fhku_1Qiewfd7SY9YHV7xsklv2UR1Lf6q&s=10" },
];

export const TONES = ["", "b", "c"] as const;

export const MEDALS = [
  { title: "Gentle Handling For Dogs", level: "GOLD" },
  { title: "Daily Hygiene For Pets", level: "SILVER" },
  { title: "Best Neighborhood Groomer", level: "GOLD", big: true },
  { title: "Low-Stress Care For Cats", level: "GOLD" },
  { title: "Pet-Safe Salon Seal", level: "SILVER" },
] as const;

export const GALLERY_VIDEOS = [
  { label: "Bath time", tone: "", src: "/media/gallery-1.mp4", poster: "/media/gallery-1-poster.jpg" },
  { label: "Suds and scrub", tone: "b", src: "/media/gallery-2.mp4", poster: "/media/gallery-2-poster.jpg" },
  { label: "Fresh trim", tone: "c", src: "/media/gallery-3.mp4", poster: "/media/gallery-3-poster.jpg" },
] as const;

export const TIME_SLOTS = ["9:00 AM", "11:00 AM", "1:30 PM", "3:30 PM"];

export const NAV = [
  { href: "#services", label: "Services" },
  { href: "#packages", label: "Packages" },
  { href: "#groomers", label: "Groomers" },
  { href: "#branches", label: "Branches" },
  { href: "#contact", label: "Contact" },
  { href: "#book", label: "Book Appointment", mobileOnly: true },
] as const;
