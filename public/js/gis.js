/**
 * OECS Geospatial, Satellite Plot Viewer, Live Agro-Weather, and
 * Free Public GIS / Climate / Soil / Land Data Portals for AskFordy.
 */

export const MAP_MODES = [
  { id: "k", label: "Satellite" },
  { id: "h", label: "Hybrid + Labels" },
  { id: "p", label: "Terrain & Elevation" },
  { id: "m", label: "Road Map" },
];

export const ISLAND_GEO = {
  lc: {
    center: { lat: 13.9094, lng: -60.9789, zoom: 11 },
    soilSummary: "Volcanic clay loams in alluvial valleys; acidic steep hillsides benefit from contour drains and agricultural limestone.",
    zones: [
      { name: "Dennery Valley (Demo Plot)", lat: 13.9142, lng: -60.8965, note: "Alluvial dasheen, bananas & sweet peppers" },
      { name: "Mabouya Valley", lat: 13.9389, lng: -60.9228, note: "Major banana, plantain & root crop basin" },
      { name: "Roseau Valley", lat: 13.9518, lng: -61.0194, note: "Broad valley soils, export crops & cocoa" },
      { name: "Cul-de-Sac Valley", lat: 13.9822, lng: -61.0124, note: "Lowland vegetables & tree crops" },
      { name: "Vieux Fort / Black Bay", lat: 13.7336, lng: -60.9675, note: "Drier south — drip irrigation & greenhouse peppers" },
    ],
    localPortals: [
      {
        title: "Saint Lucia Meteorological Services",
        category: "Weather & Rainfall",
        url: "https://met.gov.lc/",
        desc: "Official 24-hour & 5-day forecasts, Hewanorra/GFL Charles rainfall totals, and marine/wind advisories.",
      },
      {
        title: "CHARIM · Saint Lucia Hazard & Spatial Planning",
        category: "Land & Flood/Landslide",
        url: "https://charim.net/",
        desc: "World Bank / ITC / CDEMA flood and landslide susceptibility maps for parcel-level agricultural siting.",
      },
      {
        title: "HDX · Saint Lucia Open GIS Layers",
        category: "Boundaries & Hydrology",
        url: "https://data.humdata.org/group/lca",
        desc: "Free Shapefile and GeoJSON downloads for quarters, roads, watersheds, and infrastructure.",
      },
    ],
  },
  ag: {
    center: { lat: 17.0747, lng: -61.8175, zoom: 11 },
    soilSummary: "Calcareous limestone plains in the north/east with alkaline pH (7.2–8.0) and volcanic clay foothills in the southwest; water harvesting is vital.",
    zones: [
      { name: "Bethesda / Christian Valley", lat: 17.0496, lng: -61.7512, note: "Key vegetable, onion & tomato farming corridor" },
      { name: "Wallings / Fig Tree Hill", lat: 17.0355, lng: -61.8254, note: "Antigua Black Pineapple & rainfed orchard slopes" },
      { name: "Parham / Diamonds", lat: 17.0942, lng: -61.7711, note: "Flat limestone soils suited to solar drip irrigation" },
      { name: "Barbuda (Codrington)", lat: 17.6333, lng: -61.8245, note: "Agro-ecology, small ruminants & coastal soils" },
    ],
    localPortals: [
      {
        title: "Antigua & Barbuda Meteorological Services",
        category: "Weather & Tropical Advisories",
        url: "https://www.antiguamet.com/",
        desc: "Official forecasts, GOES-East Caribbean satellite loops, rainfall bulletins, and Leeward Islands watches.",
      },
      {
        title: "HDX · Antigua & Barbuda Open GIS",
        category: "Land & Boundaries",
        url: "https://data.humdata.org/group/atg",
        desc: "Free parish boundaries, roads, coastlines, and spatial reference datasets.",
      },
    ],
  },
  dm: {
    center: { lat: 15.415, lng: -61.371, zoom: 11 },
    soilSummary: "Deep fertile volcanic soils with high rainfall; steep terrain demands contour benching, cover crops, and storm drainage.",
    zones: [
      { name: "Layou Valley", lat: 15.4025, lng: -61.4102, note: "Prime riverine dasheen, plantains & citrus" },
      { name: "Marigot / Wesley", lat: 15.5396, lng: -61.2947, note: "Northeast banana, cocoa & avocado belt" },
      { name: "Castle Bruce", lat: 15.4426, lng: -61.2584, note: "East coast root crops & bay oil production" },
      { name: "Portsmouth / Picard", lat: 15.5758, lng: -61.4596, note: "Northern vegetables, cocoa & packhouse access" },
    ],
    localPortals: [
      {
        title: "Dominica Meteorological Service",
        category: "Weather & Hydro-Met",
        url: "https://weather.gov.dm/",
        desc: "National rainfall observations, extended forecasts, hydro-met network alerts, and seasonal outlooks.",
      },
      {
        title: "CHARIM · Dominica Landslide & Flood Atlas",
        category: "Land & Hazard GIS",
        url: "https://charim.net/",
        desc: "Open landslide, watershed, and flood-risk planning maps for Dominica's steep farming valleys.",
      },
      {
        title: "HDX · Dominica Open GIS Datasets",
        category: "Boundaries & Rivers",
        url: "https://data.humdata.org/group/dma",
        desc: "Free parish polygons, rivers, feeder roads, and resilience spatial data.",
      },
    ],
  },
  gd: {
    center: { lat: 12.1165, lng: -61.679, zoom: 11 },
    soilSummary: "Rich volcanic red clay loams ideal for fine-flavour cocoa, nutmeg, soursop, and intercropped root crops.",
    zones: [
      { name: "St. Andrew · Mirabeau / Grenville", lat: 12.1268, lng: -61.6352, note: "Breadbasket for nutmeg, cocoa & vegetables" },
      { name: "St. David · La Sagesse / Perdmontemps", lat: 12.0365, lng: -61.6789, note: "Soursop, root crops & protected-culture plots" },
      { name: "St. Patrick · Hermitage / Sauteurs", lat: 12.2128, lng: -61.6462, note: "Historic cocoa estates & spice replanting" },
      { name: "Carriacou (Hillsborough)", lat: 12.4829, lng: -61.4559, note: "Dry-zone small ruminants, corn & pigeon peas" },
    ],
    localPortals: [
      {
        title: "CHARIM · Grenada Spatial & Hazard Atlas",
        category: "Land & Hazard GIS",
        url: "https://charim.net/",
        desc: "Open flood, landslide, and land-use planning data layers for Grenada and Carriacou.",
      },
      {
        title: "HDX · Grenada Open GIS Data",
        category: "Boundaries & Infrastructure",
        url: "https://data.humdata.org/group/grd",
        desc: "Free Shapefile and GeoJSON downloads for Grenada parishes, watersheds, and transport networks.",
      },
    ],
  },
  kn: {
    center: { lat: 17.3026, lng: -62.7177, zoom: 11 },
    soilSummary: "Volcanic sandy loams on gentle sugar-belt slopes; well-drained, highly responsive to drip fertigation and shade-house farming.",
    zones: [
      { name: "Wingfield / Old Road (St. Kitts)", lat: 17.3264, lng: -62.7966, note: "Root crops, sweet potatoes & irrigated vegetables" },
      { name: "Cayon / Ottley's (St. Kitts)", lat: 17.3502, lng: -62.7336, note: "Northern shade houses, tomatoes & onions" },
      { name: "Cades Bay / Prospect (Nevis)", lat: 17.1763, lng: -62.6164, note: "NIA agricultural station, mangoes & vegetables" },
      { name: "New River / Gingerland (Nevis)", lat: 17.1292, lng: -62.5678, note: "Livestock pasture & mixed smallholder plots" },
    ],
    localPortals: [
      {
        title: "Antigua & Barbuda / Leeward Met Service",
        category: "Weather & Satellite",
        url: "https://www.antiguamet.com/",
        desc: "Regional Leeward Islands weather advisories, tropical watches, and satellite imagery covering St. Kitts & Nevis.",
      },
      {
        title: "HDX · St. Kitts & Nevis Open GIS",
        category: "Land & Boundaries",
        url: "https://data.humdata.org/group/kna",
        desc: "Free parish boundaries and spatial reference layers for St. Kitts and Nevis.",
      },
    ],
  },
  vc: {
    center: { lat: 13.2528, lng: -61.1971, zoom: 11 },
    soilSummary: "Highly fertile recent volcanic ash and alluvial valley soils; monitor ash-soil pH, organic matter, and hillside runoff.",
    zones: [
      { name: "Mesopotamia (Marriaqua Valley)", lat: 13.1726, lng: -61.1745, note: "Premier SVG farming valley — dasheen, eddoes, ginger & bananas" },
      { name: "Lauders / Biabou", lat: 13.1975, lng: -61.1476, note: "Lauders Tissue Culture Lab & clean planting material corridor" },
      { name: "Georgetown / Rabacca", lat: 13.2856, lng: -61.1235, note: "Volcanic soil recovery zone, arrowroot & root crops" },
      { name: "Barrouallie / Cumberland", lat: 13.2356, lng: -61.2692, note: "Leeward hillside mixed farming & tree crops" },
    ],
    localPortals: [
      {
        title: "SVG Meteorological Services (Argyle)",
        category: "Weather & Advisories",
        url: "https://meteo.gov.vc/",
        desc: "Official St. Vincent & the Grenadines weather forecasts, agro-climate bulletins, and NEMO advisories.",
      },
      {
        title: "CHARIM · SVG Hazard & Land-Use Atlas",
        category: "Land & Hazard GIS",
        url: "https://charim.net/",
        desc: "Open lahar, flood, landslide, and land-use spatial layers for SVG watersheds.",
      },
      {
        title: "HDX · SVG Open GIS Datasets",
        category: "Boundaries & Hydrology",
        url: "https://data.humdata.org/group/vct",
        desc: "Free administrative boundaries, roads, and elevation/hazard layers.",
      },
    ],
  },
  ms: {
    center: { lat: 16.7425, lng: -62.1874, zoom: 12 },
    soilSummary: "Northern volcanic soils suited to controlled-environment shade houses, root crops, poultry, and honey production.",
    zones: [
      { name: "Brades / St. Peter's", lat: 16.7928, lng: -62.2106, note: "Northern shade-house & vegetable production zone" },
      { name: "Lookout / Davy Hill", lat: 16.7875, lng: -62.1852, note: "Smallholder mixed plots & apiculture" },
      { name: "Salem / Olveston", lat: 16.7534, lng: -62.2236, note: "Tree crops & home gardens" },
    ],
    localPortals: [
      {
        title: "Antigua & Barbuda / Montserrat Met Advisories",
        category: "Weather & Tropical Watches",
        url: "https://www.antiguamet.com/",
        desc: "Regional Leeward Islands forecasts and tropical weather bulletins covering Montserrat.",
      },
      {
        title: "HDX · Montserrat Open GIS",
        category: "Land & Boundaries",
        url: "https://data.humdata.org/group/msr",
        desc: "Free open geospatial reference datasets for Montserrat.",
      },
    ],
  },
  ai: {
    center: { lat: 18.2206, lng: -63.0686, zoom: 12 },
    soilSummary: "Thin coralline limestone soils with low rainfall — ideal for climate-smart hydroponics, aquaponics, and rainwater-fed shade houses.",
    zones: [
      { name: "The Valley (Agricultural Unit)", lat: 18.2148, lng: -63.0574, note: "Hydroponic & aquaponic demo centre and shade houses" },
      { name: "Stoney Ground / Farrington", lat: 18.2122, lng: -63.0402, note: "Smallholder vegetable plots & small ruminants" },
      { name: "West End / South Hill", lat: 18.1879, lng: -63.1128, note: "Resort-supply herbs & leafy greens" },
    ],
    localPortals: [
      {
        title: "Antigua & Barbuda / Northern Leewards Met",
        category: "Weather & Advisories",
        url: "https://www.antiguamet.com/",
        desc: "Forecasts, rainfall watches, and tropical cyclone updates for Anguilla.",
      },
      {
        title: "HDX · Anguilla Open GIS",
        category: "Land & Boundaries",
        url: "https://data.humdata.org/group/aia",
        desc: "Free administrative and reference GIS files for Anguilla.",
      },
    ],
  },
  vg: {
    center: { lat: 18.4207, lng: -64.64, zoom: 12 },
    soilSummary: "Steep volcanic hillsides on Tortola with alluvial coastal pockets like Paraquita Bay; drip irrigation and agro-tourism herbs thrive.",
    zones: [
      { name: "Paraquita Bay (Tortola)", lat: 18.4196, lng: -64.5772, note: "BVI Agricultural Station, bananas, herbs & vegetable plots" },
      { name: "Mount Healthy / Brewer's Bay", lat: 18.4418, lng: -64.6494, note: "Hillside orchard & root crop plots" },
      { name: "The Valley (Virgin Gorda)", lat: 18.4486, lng: -64.4328, note: "Protected-culture herbs & poultry" },
    ],
    localPortals: [
      {
        title: "Antigua & Barbuda / BVI Met Advisories",
        category: "Weather & Advisories",
        url: "https://www.antiguamet.com/",
        desc: "Regional Leeward Islands forecasts and marine/tropical advisories covering the BVI.",
      },
      {
        title: "HDX · British Virgin Islands Open GIS",
        category: "Land & Boundaries",
        url: "https://data.humdata.org/group/vgb",
        desc: "Free open geospatial boundaries and mapping data for Tortola, Virgin Gorda, and Anegada.",
      },
    ],
  },
  gp: {
    center: { lat: 16.265, lng: -61.551, zoom: 10 },
    soilSummary: "High-rainfall volcanic andosols on Basse-Terre (bananas, vanilla, coffee) and calcareous vertisols on Grande-Terre (sugarcane, melons).",
    zones: [
      { name: "Capesterre-Belle-Eau (Basse-Terre)", lat: 16.0468, lng: -61.5648, note: "Volcanic banana, pineapple & agro-ecological zone" },
      { name: "Petit-Bourg / CIRAD Duclos", lat: 16.1912, lng: -61.6492, note: "Tropical research, yams & agro-forestry" },
      { name: "Le Moule / Grande-Terre", lat: 16.3314, lng: -61.3474, note: "Sugarcane, melons & irrigated vegetables" },
    ],
    localPortals: [
      {
        title: "IGN Géoportail · Guadeloupe Satellite & RPG Parcels",
        category: "Official Cadastre & Farm Parcels",
        url: "https://www.geoportail.gouv.fr/",
        desc: "Free ultra-high-resolution aerial orthoimagery, parcel cadastre, elevation contours, and CAP agricultural parcel registry (RPG).",
      },
      {
        title: "Météo-France Guadeloupe",
        category: "Weather & Agro-Vigilance",
        url: "https://meteofrance.gp/",
        desc: "Official local forecasts, rainfall vigilance alerts, and climatology for Basse-Terre & Grande-Terre.",
      },
      {
        title: "Cadastre Officiel (cadastre.gouv.fr)",
        category: "Land Parcel Lookup",
        url: "https://www.cadastre.gouv.fr/",
        desc: "Free official land parcel boundaries and parcel numbers by commune and section.",
      },
    ],
  },
  mq: {
    center: { lat: 14.6415, lng: -61.0242, zoom: 11 },
    soilSummary: "Northern volcanic pumice & clay loams (bananas, pineapple, yams) and southern drier vertisols (sugarcane, livestock, market gardens).",
    zones: [
      { name: "Le Lamentin (CIRAD / Plains)", lat: 14.6147, lng: -61.0014, note: "Central alluvial plains, sugarcane & mixed crops" },
      { name: "Le Lorrain / Basse-Pointe", lat: 14.8328, lng: -61.0558, note: "Northern volcanic banana & pineapple corridor" },
      { name: "Sainte-Anne / Marin (South)", lat: 14.4384, lng: -60.8856, note: "Drier south — drip irrigation & small ruminants" },
    ],
    localPortals: [
      {
        title: "IGN Géoportail · Martinique Satellite & RPG Parcels",
        category: "Official Cadastre & Farm Parcels",
        url: "https://www.geoportail.gouv.fr/",
        desc: "Free aerial photography, cadastral parcels, soil/slope layers, and CAP agricultural parcel registry (RPG).",
      },
      {
        title: "Météo-France Martinique",
        category: "Weather & Agro-Vigilance",
        url: "https://meteofrance.mq/",
        desc: "Official island forecasts, rainfall vigilance, and hurricane bulletins for Martinique.",
      },
      {
        title: "Cadastre Officiel (cadastre.gouv.fr)",
        category: "Land Parcel Lookup",
        url: "https://www.cadastre.gouv.fr/",
        desc: "Free official land parcel maps and section lookup for every commune.",
      },
    ],
  },
};

/**
 * Free Regional (OECS/CARICOM) & Global Earth Observation, Climate, Soil & Land Portals.
 * Every platform listed is free to access and covers all 11 OECS islands.
 */
export const REGIONAL_AND_GLOBAL_GIS_PORTALS = [
  {
    name: "CIMH · Caribbean Drought & Climate Monitor",
    tag: "Caribbean Weather & Drought",
    url: "https://www.cimh.edu.bb/",
    desc: "Caribbean Institute for Meteorology & Hydrology — regional rainfall forecasts (WRF), CDPMN drought monitor, and monthly OECS climate summaries.",
  },
  {
    name: "CIMH Regional Climate Centre (RCC)",
    tag: "Seasonal Agro-Outlooks",
    url: "https://rcc.cimh.edu.bb/",
    desc: "3-month Caribbean rainfall & temperature outlooks and Agro-Climatic Bulletins for planting and harvest scheduling.",
  },
  {
    name: "CariSAM · Caribbean Agro-Meteorology",
    tag: "Farm Climate Advisories",
    url: "http://carisam.cimh.edu.bb/",
    desc: "Caribbean Society for Agricultural Meteorology — climate-crop advisories, drought early warnings, and pest-weather guidance.",
  },
  {
    name: "FAO Hand-in-Hand Geospatial Platform",
    tag: "Global Crops, Water & Land",
    url: "https://www.fao.org/hih-geospatial-platform/en",
    desc: "Over 1 million free UN FAO geospatial layers: crop suitability, water productivity, soil health, and national agricultural statistics.",
  },
  {
    name: "ISRIC SoilGrids (250m Soil Properties)",
    tag: "Soil pH, Texture & Carbon",
    url: "https://soilgrids.org/",
    desc: "Free digital soil maps predicting pH, organic carbon, clay/sand/silt, nitrogen, and water capacity at 6 depths for any plot coordinates.",
  },
  {
    name: "NASA POWER Agroclimatology Viewer",
    tag: "Solar Radiation & Climate",
    url: "https://power.larc.nasa.gov/data-access-viewer/",
    desc: "Free NASA satellite solar irradiance (ideal for sizing solar drip pumps), historical rainfall, wind, and temperature CSVs for any lat/lng.",
  },
  {
    name: "Copernicus Browser (Sentinel-2 NDVI)",
    tag: "10m Satellite Crop Health",
    url: "https://browser.dataspace.copernicus.eu/",
    desc: "Free European Space Agency 10-metre Sentinel-2 satellite imagery and NDVI crop vigour monitoring refreshed every 5 days.",
  },
  {
    name: "NOAA National Hurricane Center",
    tag: "Storm & Rain Preparedness",
    url: "https://www.nhc.noaa.gov/",
    desc: "Real-time Atlantic & Caribbean tropical cyclone tracks, heavy rainfall potential, and hurricane readiness advisories.",
  },
  {
    name: "USGS EarthExplorer (DEM & Landsat)",
    tag: "Elevation & Watersheds",
    url: "https://earthexplorer.usgs.gov/",
    desc: "Free SRTM digital elevation models (DEM) and multi-decade Landsat archives for hillside drainage and land-use change analysis.",
  },
  {
    name: "OpenTopoMap · Topographic Contours",
    tag: "Contours & Feeder Roads",
    url: "https://opentopomap.org/",
    desc: "Free topographic contour lines, streams, ridges, and rural agricultural feeder roads built on OpenStreetMap + SRTM elevation.",
  },
];

export function getIslandGeo(territoryId) {
  return ISLAND_GEO[territoryId] || ISLAND_GEO.lc;
}

export function formatCoord(val) {
  return Number(val).toFixed(5);
}

export function buildGoogleMapsEmbedUrl(lat, lng, mapType = "k", zoom = 16) {
  const safeType = ["k", "h", "p", "m"].includes(mapType) ? mapType : "k";
  const safeZoom = Math.min(20, Math.max(8, Math.round(Number(zoom) || 16)));
  return `https://maps.google.com/maps?q=${Number(lat).toFixed(6)},${Number(lng).toFixed(6)}&t=${safeType}&z=${safeZoom}&ie=UTF8&iwloc=&output=embed`;
}

export function buildGoogleEarthUrl(lat, lng) {
  return `https://earth.google.com/web/@${Number(lat).toFixed(6)},${Number(lng).toFixed(6)},260a,1400d,35y,0h,45t,0r`;
}

export function buildGoogleStreetViewUrl(lat, lng) {
  return `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${Number(lat).toFixed(6)},${Number(lng).toFixed(6)}`;
}

export function buildGoogleMapsPinUrl(lat, lng) {
  return `https://www.google.com/maps/search/?api=1&query=${Number(lat).toFixed(6)},${Number(lng).toFixed(6)}`;
}

export function buildOpenTopoUrl(lat, lng, zoom = 14) {
  return `https://opentopomap.org/#map=${zoom}/${Number(lat).toFixed(5)}/${Number(lng).toFixed(5)}`;
}

export function buildCopernicusUrl(lat, lng) {
  return `https://browser.dataspace.copernicus.eu/?zoom=14&lat=${Number(lat).toFixed(5)}&lng=${Number(lng).toFixed(5)}`;
}

/**
 * Classifies live agro-meteorological conditions into an actionable field advisory.
 */
export function buildAgroWeatherAdvisory({ rain7dMm, et07dMm, windKmh, humidityPct }) {
  if (rain7dMm >= 60) {
    return {
      level: "warn",
      title: "Heavy Rain & Drainage Watch",
      text: `${rain7dMm.toFixed(1)} mm forecast over 7 days. Clear hillside contour drains, inspect banana/dasheen root zones for waterlogging, and defer foliar spraying.`,
    };
  }
  if (et07dMm - rain7dMm >= 18) {
    return {
      level: "info",
      title: "High Irrigation Demand",
      text: `7-day crop evapotranspiration (${et07dMm.toFixed(1)} mm) exceeds forecast rain (${rain7dMm.toFixed(1)} mm). Check drip emitter uniformity and mulch around young seedlings.`,
    };
  }
  if (windKmh >= 28) {
    return {
      level: "warn",
      title: "High Wind — Defer Spraying",
      text: `Current wind (${windKmh.toFixed(0)} km/h) raises spray drift risk. Schedule IPM applications for calm early morning hours.`,
    };
  }
  return {
    level: "ok",
    title: "Favourable Field & Scouting Window",
    text: `Balanced moisture (${rain7dMm.toFixed(1)} mm rain vs ${et07dMm.toFixed(1)} mm ET0) and ${humidityPct}% humidity. Good conditions for crop scouting, weeding, and soil sampling.`,
  };
}

/**
 * Fetches free real-time agro-weather & FAO reference evapotranspiration (ET0)
 * from Open-Meteo (no API key required).
 */
export async function fetchPlotAgroWeather(lat, lng) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${Number(lat).toFixed(5)}&longitude=${Number(lng).toFixed(5)}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m&daily=precipitation_sum,et0_fao_evapotranspiration,temperature_2m_max,uv_index_max&timezone=auto&forecast_days=7`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Agro-weather service unavailable (${res.status}).`);
  }
  const data = await res.json();
  const rainArr = data?.daily?.precipitation_sum || [];
  const et0Arr = data?.daily?.et0_fao_evapotranspiration || [];
  const rain7dMm = rainArr.reduce((s, v) => s + Number(v || 0), 0);
  const et07dMm = et0Arr.reduce((s, v) => s + Number(v || 0), 0);
  const summary = {
    lat: Number(lat),
    lng: Number(lng),
    elevationM: typeof data?.elevation === "number" ? Math.round(data.elevation) : null,
    tempC: Number(data?.current?.temperature_2m ?? 0),
    humidityPct: Number(data?.current?.relative_humidity_2m ?? 0),
    windKmh: Number(data?.current?.wind_speed_10m ?? 0),
    precipNowMm: Number(data?.current?.precipitation ?? 0),
    rain7dMm: Number(rain7dMm.toFixed(1)),
    et07dMm: Number(et07dMm.toFixed(1)),
    maxTempC: Math.max(...(data?.daily?.temperature_2m_max || [0])),
    maxUv: Math.max(...(data?.daily?.uv_index_max || [0])),
    fetchedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  };
  summary.advisory = buildAgroWeatherAdvisory(summary);
  return summary;
}
