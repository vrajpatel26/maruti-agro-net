
export type ShadeDensity = {
  slug: string;
  percentage: string;
  name: string;
  shadeLevel: string;
  subtitle: string;
  description: string;
  image: string;
  features: string[];
  applications: string[];
  specifications: {
    label: string;
    value: string;
  }[];
};

export const shadeDensities: ShadeDensity[] = [
  {
    slug: "35-shade-net",
    percentage: "35%",
    name: "35% Shade Net",
    shadeLevel: "Light Shading",
    subtitle: "Light Shade Coverage for Agricultural and Outdoor Applications",
    description:
      "Our 35% shade net provides light shade coverage for agricultural and outdoor environments where substantial natural sunlight is still desired. It is suitable for applications requiring partial protection from direct sunlight.",
    image: "/images/products/shade-net-35.jpeg",

    features: [
      "Made from 100% virgin HDPE raw material",
      "Tape x Tape manufacturing",
      "Light shade coverage",
      "Available in multiple colour options",
      "Custom colour options available",
    ],

    applications: [
      "Open-field vegetable cultivation",
      "Agricultural growing areas requiring partial shade",
      "Plant nursery hardening areas",
      "Greenhouse side shading",
    ],

    specifications: [
      { label: "Shade Density", value: "35%" },
      { label: "Material", value: "100% Virgin HDPE" },
      { label: "Manufacturing", value: "Tape x Tape" },
      { label: "Colours", value: "Green, Beige, Black and White" },
      { label: "Customization", value: "Custom colour options available" },
    ],
  },

  {
    slug: "50-shade-net",
    percentage: "50%",
    name: "50% Shade Net",
    shadeLevel: "Moderate Shading",
    subtitle: "Balanced Shade Coverage for Nurseries and Agricultural Uses",
    description:
      "Our 50% shade net offers moderate shade coverage for agricultural cultivation, plant nurseries and outdoor growing environments. It provides a balanced shading option for applications that require reduced direct sunlight.",
    image: "/images/products/shade-net-50.jpeg",

    features: [
      "Made from 100% virgin HDPE raw material",
      "Tape x Tape manufacturing",
      "Moderate shade coverage",
      "Available in multiple colour options",
      "Custom colour options available",
    ],

    applications: [
      "Vegetable nurseries and seedling production",
      "Leafy vegetable growing areas",
      "General plant nurseries",
      "Flower cultivation requiring moderate shade",
    ],

    specifications: [
      { label: "Shade Density", value: "50%" },
      { label: "Material", value: "100% Virgin HDPE" },
      { label: "Manufacturing", value: "Tape x Tape" },
      { label: "Colours", value: "Green, Beige, Black and White" },
      { label: "Customization", value: "Custom colour options available" },
    ],
  },

  {
    slug: "75-shade-net",
    percentage: "75%",
    name: "75% Shade Net",
    shadeLevel: "High Shading",
    subtitle: "Higher Shade Coverage for Nurseries and Shade-Loving Plants",
    description:
      "Our 75% shade net is designed for applications requiring higher shade coverage. It is suitable for selected ornamental plant nurseries, protected growing spaces and other environments where reduced sunlight is preferred.",
    image: "/images/products/shade-net-75.jpeg",

    features: [
      "Made from 100% virgin HDPE raw material",
      "Tape x Tape manufacturing",
      "High shade coverage",
      "Available in multiple colour options",
      "Custom colour options available",
    ],

    applications: [
      "Orchid and anthurium nurseries",
      "Fern and ornamental foliage cultivation",
      "Shade-loving plant nurseries",
      "Plant propagation areas",
    ],

    specifications: [
      { label: "Shade Density", value: "75%" },
      { label: "Material", value: "100% Virgin HDPE" },
      { label: "Manufacturing", value: "Tape x Tape" },
      { label: "Colours", value: "Green, Beige, Black and White" },
      { label: "Customization", value: "Custom colour options available" },
    ],
  },

  {
    slug: "90-shade-net",
    percentage: "90%",
    name: "90% Shade Net",
    shadeLevel: "Maximum Shading",
    subtitle: "Dense Shade Coverage for Specialized Applications",
    description:
      "Our 90% shade net provides dense shade coverage for specialized applications where substantial reduction of direct sunlight is required. It is suitable for selected shade-loving plants and other deep-shade environments.",
    image: "/images/products/shade-net-90.jpeg",

    features: [
      "Made from 100% virgin HDPE raw material",
      "Tape x Tape manufacturing",
      "Very high shade coverage",
      "Available in multiple colour options",
      "Custom colour options available",
    ],

    applications: [
      "Deep-shade ornamental plant nurseries",
      "Selected shade-loving foliage plants",
      "Specialized plant propagation areas",
      "Outdoor areas requiring dense shade coverage",
    ],

    specifications: [
      { label: "Shade Density", value: "90%" },
      { label: "Material", value: "100% Virgin HDPE" },
      { label: "Manufacturing", value: "Tape x Tape" },
      { label: "Colours", value: "Green, Beige, Black and White" },
      { label: "Customization", value: "Custom colour options available" },
    ],
  },
];
