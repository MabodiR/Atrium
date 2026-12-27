exports.brand = Object.freeze({
  productName: "Atrium",
  tagline: "Where Connections Create Possibilities.",
  provisional: true,
  publicDomain: null,
  contactEmail: null,
  brandAssets: Object.freeze({ logo: null, icon: null }),
});
exports.colors = Object.freeze({
  navy: "#14213D",
  violet: "#7056D8",
  cloud: "#F7F8FC",
  rose: "#E25B82",
  teal: "#289D8B",
  gold: "#D79A41",
  blue: "#5C87C9",
  slate: "#5F6F85",
});
exports.spaces = Object.freeze([
  {
    id: "dating",
    name: "Dating",
    description: "Make room for something meaningful.",
    color: exports.colors.rose,
    enabled: true,
  },
  {
    id: "mentorship",
    name: "Mentorship",
    description: "Grow with someone who has been there.",
    color: exports.colors.teal,
    enabled: false,
  },
  {
    id: "business",
    name: "Business Partnerships",
    description: "Find the people behind your next chapter.",
    color: exports.colors.gold,
    enabled: false,
  },
  {
    id: "networking",
    name: "Professional Networking",
    description: "Build connections that open possibilities.",
    color: exports.colors.blue,
    enabled: false,
  },
]);

exports.spacing = Object.freeze({ xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 });
exports.radii = Object.freeze({ control: 10, card: 14 });
exports.typography = Object.freeze({ body: 16, label: 14, title: 28 });
