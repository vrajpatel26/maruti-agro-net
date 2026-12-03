
export type Application = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  image: string;
  gallery: string[];
  uses: string[];
  benefits: string[];
};

const placeholderImage = "/images/hero-farm.png";

export const applications: Application[] = [
  {
    slug: "agriculture-farming",
    title: "Agriculture & Farming",
    shortDescription:
      "Shade-net solutions for crop cultivation and agricultural environments.",
    description:
      "Shade nets can be used in agricultural areas to provide a covered growing environment for crops and plants. They are suitable for farms looking for practical shade solutions for different cultivation requirements.",
    image: placeholderImage,
    gallery: [placeholderImage, placeholderImage, placeholderImage, placeholderImage],
    uses: [
      "Vegetable cultivation",
      "Fruit and crop farming",
      "Plant protection areas",
      "Agricultural shade structures",
    ],
    benefits: [
      "Provides shade for cultivated areas",
      "Supports different farming applications",
      "Available in multiple shade densities",
      "Suitable for different farm structures",
    ],
  },
  {
    slug: "greenhouses-nurseries",
    title: "Greenhouses & Nurseries",
    shortDescription:
      "Shade-net applications for nurseries, greenhouses and plant-growing areas.",
    description:
      "Shade nets are widely suitable for greenhouse and nursery environments where plants are grown and maintained. They can be installed over growing areas to provide controlled shade for different types of plants.",
    image: placeholderImage,
    gallery: [placeholderImage, placeholderImage, placeholderImage, placeholderImage],
    uses: [
      "Plant nurseries",
      "Greenhouse structures",
      "Seedling growing areas",
      "Indoor and outdoor plant cultivation",
    ],
    benefits: [
      "Provides shade to nursery plants",
      "Suitable for different plant varieties",
      "Can cover large growing areas",
      "Available in different shade densities",
    ],
  },
  {
    slug: "car-parking-shade",
    title: "Car Parking Shade",
    shortDescription:
      "Shade-net canopies for residential, commercial and open parking spaces.",
    description:
      "Shade nets can be installed over parking structures to provide a shaded space for parked vehicles. They are suitable for residential properties, offices, commercial premises and other parking areas.",
    image: placeholderImage,
    gallery: [placeholderImage, placeholderImage, placeholderImage, placeholderImage],
    uses: [
      "Residential parking",
      "Office parking areas",
      "Commercial parking spaces",
      "Institutional parking areas",
    ],
    benefits: [
      "Creates shaded parking spaces",
      "Suitable for different canopy designs",
      "Can cover multiple parking bays",
      "Available in different colours",
    ],
  },
  {
    slug: "construction-sites",
    title: "Construction Sites",
    shortDescription:
      "Green mesh applications for building exteriors and construction areas.",
    description:
      "Green mesh netting can be used around construction sites and building scaffolding. It is commonly used as an external covering for construction structures and work areas.",
    image: placeholderImage,
    gallery: [placeholderImage, placeholderImage, placeholderImage, placeholderImage],
    uses: [
      "Building scaffolding",
      "Construction site boundaries",
      "Building renovation projects",
      "External construction coverings",
    ],
    benefits: [
      "Suitable for scaffolding applications",
      "Can cover large building surfaces",
      "Flexible installation options",
      "Available in different sizes and colours",
    ],
  },
  {
    slug: "ornamental-plants-floriculture",
    title: "Ornamental Plants & Floriculture",
    shortDescription:
      "Shade-net applications for flower cultivation and ornamental plant nurseries.",
    description:
      "Shade nets can be used in floriculture and ornamental plant-growing areas. They provide a covered environment for flower nurseries, decorative plants and other horticultural applications.",
    image: placeholderImage,
    gallery: [placeholderImage, placeholderImage, placeholderImage, placeholderImage],
    uses: [
      "Flower cultivation",
      "Ornamental plant nurseries",
      "Decorative plant growing areas",
      "Commercial floriculture",
    ],
    benefits: [
      "Provides shade for flowering plants",
      "Suitable for nursery structures",
      "Supports different horticultural setups",
      "Available in multiple shade densities",
    ],
  },
  {
    slug: "boundary-privacy-fencing",
    title: "Boundary & Privacy Fencing",
    shortDescription:
      "Green shade-net fencing for boundaries, gardens and outdoor spaces.",
    description:
      "Shade nets can be attached to boundary fences and outdoor structures to create a covered screening area. They are suitable for gardens, properties, farms and selected commercial spaces.",
    image: placeholderImage,
    gallery: [placeholderImage, placeholderImage, placeholderImage, placeholderImage],
    uses: [
      "Residential boundary fencing",
      "Garden fencing",
      "Farm boundaries",
      "Commercial property screening",
    ],
    benefits: [
      "Provides visual screening",
      "Suitable for outdoor boundaries",
      "Can be fitted to existing fence structures",
      "Available in different colours",
    ],
  },
  {
    slug: "terrace-balcony-gardens",
    title: "Terrace & Balcony Gardens",
    shortDescription:
      "Shade-net coverings for rooftop gardens, balconies and home gardening spaces.",
    description:
      "Shade nets can be installed over terraces and balconies to create shaded spaces for potted plants and home gardens. They are suitable for residential outdoor areas with different installation requirements.",
    image: placeholderImage,
    gallery: [placeholderImage, placeholderImage, placeholderImage, placeholderImage],
    uses: [
      "Rooftop gardens",
      "Residential balconies",
      "Home gardening areas",
      "Terrace plant spaces",
    ],
    benefits: [
      "Creates shaded outdoor spaces",
      "Suitable for potted plants",
      "Can be installed on different structures",
      "Available in multiple colours",
    ],
  },
];
