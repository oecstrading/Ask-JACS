export interface TerritoryProfile {
  id: string;
  flag: string;
  name: string;
  status: "independent" | "associate" | "caricom";
  ministry: string;
  systems: string;
  policies: string;
  crops: string;
}

export const OECS_TERRITORIES: TerritoryProfile[] = [
  {
    id: "lc",
    flag: "🇱🇨",
    name: "Saint Lucia",
    status: "independent",
    ministry: "Ministry of Agriculture, Fisheries, Food Security and Rural Development",
    systems: "Extension & Advisory Services Division (EASD — 8 Agricultural Regions), Farmer Field Schools (FFS), Saint Lucia Marketing Board (SLMB)",
    policies: "National Agricultural Policy (2022–2032), OECS FAST Strategy, 7-Crop Import Substitution Initiative",
    crops: "Bananas, Cocoa, Dasheen, Sea Moss, Sweet Pepper, Honey",
  },
  {
    id: "ag",
    flag: "🇦🇬",
    name: "Antigua & Barbuda",
    status: "independent",
    ministry: "Ministry of Agriculture, Lands, Fisheries and the Blue Economy",
    systems: "Agricultural Extension Division, Central Marketing Corporation (CMC), Barbuda Agro-Ecology Unit",
    policies: "National Food and Nutrition Security Policy, Zero Hunger Challenge, Water Harvesting Mandate",
    crops: "Antigua Black Pineapple, Onions, Tomatoes, Small Ruminants, Aquaculture",
  },
  {
    id: "dm",
    flag: "🇩🇲",
    name: "Dominica",
    status: "independent",
    ministry: "Ministry of Agriculture, Fisheries, Blue and Green Economy",
    systems: "Division of Agriculture (7 Agricultural Regions), DEXIA Export Agency, National Packhouses",
    policies: "National Resilience Development Strategy (NRDS 2030), Regenerative Soil Framework",
    crops: "Dasheen, Plantains, Cocoa, Citrus, Coffee, Bay Oil, Avocados",
  },
  {
    id: "gd",
    flag: "🇬🇩",
    name: "Grenada",
    status: "independent",
    ministry: "Ministry of Agriculture and Lands, Forestry, Marine Resources and Cooperatives",
    systems: "Extension Division (4 Districts), Grenada Cooperative Nutmeg Association (GCNA), Grenada Cocoa Association (GCA)",
    policies: "Grenada Food and Nutrition Security Policy, Spice Replanting & Agro-Processing Plan",
    crops: "Nutmeg, Mace, Fine-Flavour Cocoa, Soursop, Breadfruit, Sea Moss",
  },
  {
    id: "kn",
    flag: "🇰🇳",
    name: "St. Kitts & Nevis",
    status: "independent",
    ministry: "Ministry of Agriculture, Fisheries and Marine Resources (St. Kitts & NIA Nevis)",
    systems: "Department of Agriculture Extension Unit, Agro-Processing Unit, Nevis Dept. of Agriculture",
    policies: "25 by 25 Agricultural Transformation Agenda, Shade-House & Drip Irrigation Expansion",
    crops: "Sweet Potatoes, White Potatoes, Onions, Tomatoes, Livestock",
  },
  {
    id: "vc",
    flag: "🇻🇨",
    name: "St. Vincent & the Grenadines",
    status: "independent",
    ministry: "Ministry of Agriculture, Forestry, Fisheries, Rural Transformation, Industry and Labour",
    systems: "Extension & Advisory Services, Lauders Tissue Culture Lab, Regional Ferry Trade Hub",
    policies: "National Economic & Social Development Plan (Agri-Export & Volcanic Soil Recovery)",
    crops: "Arrowroot, Dasheen, Eddoes, Ginger, Turmeric, Bananas, Cattle",
  },
  {
    id: "ms",
    flag: "🇲🇸",
    name: "Montserrat",
    status: "associate",
    ministry: "Ministry of Agriculture, Trade, Lands, Housing and the Environment (MATLHE)",
    systems: "Department of Agriculture Extension & Livestock Station, Controlled-Environment Shade Houses",
    policies: "Montserrat Sustainable Development Plan — Food Sovereignty & Soil Remediation",
    crops: "Protected-Culture Vegetables, Root Crops, Poultry, Apiculture",
  },
  {
    id: "ai",
    flag: "🇦🇮",
    name: "Anguilla",
    status: "associate",
    ministry: "Ministry of Sustainability, Innovation and the Environment (Dept. of Natural Resources)",
    systems: "Agricultural Unit, Hydroponic & Aquaponic Demonstration Center",
    policies: "Anguilla Food Security & Climate-Smart Hydroponics Strategy",
    crops: "Hydroponic Leafy Greens, Tomatoes, Peppers, Small Ruminants",
  },
  {
    id: "vg",
    flag: "🇻🇬",
    name: "British Virgin Islands",
    status: "associate",
    ministry: "Ministry of Environment, Natural Resources and Climate Change (Dept. of Agriculture)",
    systems: "Paraquita Bay Agricultural Station, Farmer Registration & Extension Support",
    policies: "Virgin Islands Food Security and Sustainability Act & Agro-Tourism Linkage Policy",
    crops: "Bananas, Sweet Potatoes, Herbs, Poultry, Coastal Aquaculture",
  },
  {
    id: "gp",
    flag: "🇬🇵",
    name: "Guadeloupe",
    status: "associate",
    ministry: "Direction de l’Alimentation, de l’Agriculture et de la Forêt (DAAF Guadeloupe)",
    systems: "Chambre d’Agriculture de la Guadeloupe, CIRAD & INRAE Tropical Research Centers",
    policies: "EU Common Agricultural Policy (CAP / POSEI), Agro-Ecological Transition Plan",
    crops: "Sugarcane, Export Bananas, Melons, Vanilla, Coffee, Agro-Energy",
  },
  {
    id: "mq",
    flag: "🇲🇶",
    name: "Martinique",
    status: "associate",
    ministry: "Direction de l’Alimentation, de l’Agriculture et de la Forêt (DAAF Martinique)",
    systems: "Chambre d’Agriculture de la Martinique, CIRAD / IT2 Tropical Fruit Institute",
    policies: "EU POSEI Framework, Plan Banane Durable, Soil Remediation Program",
    crops: "Sustainable Bananas, Sugarcane/AOC Rum, Pineapples, Yams, Livestock",
  },
  {
    id: "bb",
    flag: "🇧🇧",
    name: "Barbados",
    status: "caricom",
    ministry: "Ministry of Agriculture, Food and Nutritional Security",
    systems: "Agricultural Extension Services, Barbados Agricultural Development & Marketing Corporation (BADMC)",
    policies: "CARICOM 25 by 25 Initiative, Barbados Food and Nutrition Security Policy",
    crops: "Sugarcane, Yams, Sweet Potatoes, Onions, Blackbelly Sheep, Greenhouse Vegetables",
  },
  {
    id: "tt",
    flag: "🇹🇹",
    name: "Trinidad & Tobago",
    status: "caricom",
    ministry: "Ministry of Agriculture, Land and Fisheries (MALF)",
    systems: "Extension, Training and Information Services (ETIS), NAMDEVCO, CARDI Regional Headquarters",
    policies: "National Agricultural Development Plan, CARICOM 25 by 25 Initiative",
    crops: "Trinitario Cocoa, Hot Peppers, Root Crops, Rice, Leafy Greens, Poultry",
  },
  {
    id: "jm",
    flag: "🇯🇲",
    name: "Jamaica",
    status: "caricom",
    ministry: "Ministry of Agriculture, Fisheries and Mining",
    systems: "Rural Agricultural Development Authority (RADA), Agro-Investment Corporation",
    policies: "National Food & Nutrition Security Policy, Climate-Smart Agriculture Programme",
    crops: "Blue Mountain Coffee, Yams, Scotch Bonnet Pepper, Ginger, Pimento, Bananas",
  },
  {
    id: "gy",
    flag: "🇬🇾",
    name: "Guyana",
    status: "caricom",
    ministry: "Ministry of Agriculture (Guyana)",
    systems: "National Agricultural Research and Extension Institute (NAREI), Guyana Marketing Corporation",
    policies: "CARICOM 25 by 25 Agri-Food Systems Agenda, Shade-House & High-Value Crop Programme",
    crops: "Rice, Sugarcane, Coconuts, Pineapples, Ginger, Cassava, Livestock",
  },
];

export function findTerritory(idOrName?: string): TerritoryProfile {
  if (!idOrName) return OECS_TERRITORIES[0];
  const needle = idOrName.trim().toLowerCase();
  return (
    OECS_TERRITORIES.find(
      (t) => t.id === needle || t.name.toLowerCase() === needle
    ) || OECS_TERRITORIES[0]
  );
}
