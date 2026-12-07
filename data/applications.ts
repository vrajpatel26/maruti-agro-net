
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

export const applications: Application[] = [
  {
    slug: "agriculture-farming",
    title: "Agriculture & Farming",
    shortDescription:
      "Shade-net solutions for crop cultivation and agricultural environments.",
    description:
      "Shade nets can be used in agricultural areas to provide a covered growing environment for crops and plants. They are suitable for farms looking for practical shade solutions for different cultivation requirements.",
    image: "/images/applications/agriculture/agriculture-1.jpeg",
    gallery: [
      "/images/applications/agriculture/agriculture-1.jpeg",
      "/images/applications/agriculture/agriculture-2.jpeg",
      "/images/applications/agriculture/agriculture-3.jpeg",
      "/images/applications/agriculture/agriculture-4.jpeg"],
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
    image: "/images/applications/nursery/nursery-1.jpeg",
    gallery: [
      "/images/applications/nursery/nursery-1.jpeg",
      "/images/applications/nursery/nursery-2.jpeg",
      "/images/applications/nursery/nursery-3.jpeg",
      "/images/applications/nursery/nursery-4.jpeg"],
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
    image: "/images/applications/car-parking/car-parking-1.jpeg",
    gallery: [
      "/images/applications/car-parking/car-parking-1.jpeg",
      "/images/applications/car-parking/car-parking-2.jpeg",
      "/images/applications/car-parking/car-parking-3.jpeg",
      "/images/applications/car-parking/car-parking-4.jpeg"],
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
    image: "/images/applications/construction/construction-1.jpeg",
    gallery: [
      "/images/applications/construction/construction-1.jpeg",
      "/images/applications/construction/construction-2.jpeg",
      "/images/applications/construction/construction-3.jpeg",
      "/images/applications/construction/construction-4.jpeg"],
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
    image: "/images/applications/ornamentals/ornamentals-2.jpeg",
    gallery: [
      "/images/applications/ornamentals/ornamentals-2.jpeg",
      "/images/applications/ornamentals/ornamentals-1.jpeg",
      "/images/applications/ornamentals/ornamentals-3.jpeg",
      "/images/applications/ornamentals/ornamentals-4.jpeg"],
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
    image: "/images/applications/boundry/boundry-3.jpeg",
    gallery: [
      "/images/applications/boundry/boundry-3.jpeg",
      "/images/applications/boundry/boundry-1.jpeg",
      "/images/applications/boundry/boundry-4.jpeg",
      "/images/applications/boundry/boundry-2.jpeg"],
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
    slug: "schools-educational-institutions",
    title: "Schools & Educational Institutions",
    shortDescription:
      "Shade-net solutions for school playgrounds, outdoor learning areas and educational campuses.",
    description:
      "Shade nets can be installed across school campuses and educational institutions to create shaded outdoor spaces. They are suitable for playgrounds, assembly areas, corridors, activity zones and other open spaces where students and staff need protection from direct sunlight.",
    image: "/images/applications/schools/school-1.jpeg",
    gallery: [
      "/images/applications/schools/school-1.jpeg",
      "/images/applications/schools/school-2.jpeg",
      "/images/applications/schools/school-3.jpeg",
      "/images/applications/schools/school-4.jpeg",
    ],
    uses: [
      "School playgrounds",
      "Outdoor assembly areas",
      "Educational campus walkways",
      "Outdoor activity and learning spaces",
    ],
    benefits: [
      "Creates shaded outdoor spaces",
      "Suitable for different campus structures",
      "Can cover large open areas",
      "Available in multiple shade densities and colours",
    ],
  },
  {
    slug: "shelters-outdoor-coverings",
    title: "Shelters & Outdoor Coverings",
    shortDescription:
      "Shade-net coverings for outdoor shelters, waiting areas and open spaces.",
    description:
      "Shade nets can be used to cover outdoor shelters and open structures in residential, commercial and public spaces. They are suitable for waiting areas, seating spaces, temporary shelters and other outdoor locations that require a practical shading solution.",
    image: "/images/applications/shelters/shelters-1.jpeg",
    gallery: [
      "/images/applications/shelters/shelters-1.jpeg",
      "/images/applications/shelters/shelters-2.jpeg",
      "/images/applications/shelters/shelters-3.jpeg",
      "/images/applications/shelters/shelters-4.jpeg",
    ],
    uses: [
      "Outdoor waiting shelters",
      "Public seating areas",
      "Residential outdoor structures",
      "Commercial and temporary shelters",
    ],
    benefits: [
      "Provides shade for outdoor spaces",
      "Suitable for different shelter designs",
      "Flexible installation options",
      "Available in different colours and shade densities",
    ],
  },
  {
    slug: "sports-facilities",
    title: "Sports Facilities",
    shortDescription:
      "Shade-net applications for sports grounds, practice areas and outdoor recreational spaces.",
    description:
      "Shade nets can be installed around selected outdoor sports facilities and recreational areas to create shaded spaces for players, spectators and visitors. They are suitable for sports grounds, practice areas, spectator seating and other outdoor activity zones.",
    image: "/images/applications/sports/sports-1.jpeg",
    gallery: [
      "/images/applications/sports/sports-1.jpeg",
      "/images/applications/sports/sports-2.jpeg",
      "/images/applications/sports/sports-3.jpeg",
      "/images/applications/sports/sports-4.jpeg",
    ],
    uses: [
      "Outdoor sports grounds",
      "Player practice areas",
      "Spectator seating areas",
      "Recreational and activity spaces",
    ],
    benefits: [
      "Creates shaded areas around sports facilities",
      "Suitable for different outdoor structures",
      "Can cover selected practice and seating areas",
      "Available in multiple shade densities and colours",
    ],
  },

];
