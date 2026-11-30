/* ============================================================
   ★★★  resources.js — THIS IS THE MAIN FILE YOU EDIT ★★★

   STRUCTURE:
   Each entry in CATEGORIES has:
     id        : short slug (used internally, don't repeat)
     label     : what shows on the tab
     icon      : emoji for the tab
     subcats   : list of subcategory chips shown under the tab
     resources : array of items. Each item:
         name     : display name
          desc     : one-line description
          url      : landing page opened by "Open" button
          type     : "wms" | "wfs" | "link"
          endpoint : (wms/wfs only) service base URL
          layers   : (wms only) comma-separated layer name(s)

   HOW TO EDIT:
   1. To add an item → copy one block in the right category's
      "resources" array, change the fields, keep the commas right.
   2. To add a subcategory → add its label to "subcats" AND tag
      your resources with that same label in "subcat".
   3. To add a whole new top-level category → copy one CATEGORIES
      block, give it a new id, and it automatically appears as a tab.
   ============================================================ */

const CATEGORIES = [
  {
    id: "general",
    label: "General",
    icon: "🌐",
    subcats: ["Basemaps", "Portals & Catalogs"],
    resources: [
      { name: "OpenStreetMap", subcat: "Basemaps", type: "link",
        desc: "The free, editable map of the world — data download via Geofabrik / Overpass.",
        url: "https://www.openstreetmap.org" },
      { name: "OpenTopoMap", subcat: "Basemaps", type: "link",
        desc: "Topographic map rendered from OSM data.",
        url: "https://opentopomap.org" },
      { name: "GeoNode Demo", subcat: "Portals & Catalogs", type: "link",
        desc: "Example of a GeoNode spatial data catalog.",
        url: "https://demo.geonode.org" },
      { name: "Awesome Geospatial", subcat: "Portals & Catalogs", type: "link",
        desc: "Curated list of geospatial tools, datasets and libraries on GitHub.",
        url: "https://github.com/sacridini/Awesome-Geospatial" },
    ],
  },
  {
    id: "elevation",
    label: "Elevation",
    icon: "⛰️",
    subcats: ["DEMs", "Hillshade & Terrain"],
    resources: [
      { name: "Copernicus DEM (AWS Terrain Tiles)", subcat: "DEMs", type: "link",
        desc: "Global 30 m DEM, tiled and free on AWS — great for web terrain.",
        url: "https://registry.opendata.aws/terrain-tiles/" },
      { name: "USGS 3D Elevation Program (3DEP)", subcat: "DEMs", type: "wms",
        desc: "US national elevation program; WMS preview of elevation products.",
        url: "https://www.usgs.gov/3d-elevation-program",
        endpoint: "https://elevation.nationalmap.gov/arcgis/services/3DEPElevation/ImageServer/WMSServer",
        layers: "3DEPElevation:Hillshade Elevation Tinted" },
      { name: "Open-Elevation API", subcat: "DEMs", type: "link",
        desc: "Free elevation API — query heights for coordinates.",
        url: "https://open-elevation.com" },
      { name: "Mapzen Terrain Tiles", subcat: "Hillshade & Terrain", type: "link",
        desc: "Skadi & Terrarium-encoded terrain tiles for hillshading/hypsometry.",
        url: "https://registry.opendata.aws/terrain-tiles/" },
    ],
  },
  {
    id: "hydrology",
    label: "Hydrology",
    icon: "💧",
    subcats: ["Rivers & Basins", "Water Quality"],
    resources: [
      { name: "HydroSHEDS / HydroATLAS", subcat: "Rivers & Basins", type: "link",
        desc: "Global hydrographic data: river networks, watersheds, discharge.",
        url: "https://www.hydrosheds.org" },
      { name: "Global Runoff Data Centre (GRDC)", subcat: "Rivers & Basins", type: "link",
        desc: "River discharge station data worldwide.",
        url: "https://www.bafg.de/GRDC" },
      { name: "USGS Water Services (NWIS)", subcat: "Water Quality", type: "link",
        desc: "Realtime & historic streamflow, groundwater and water-quality APIs.",
        url: "https://waterservices.usgs.gov" },
    ],
  },
  {
    id: "weather",
    label: "Weather & Climate",
    icon: "🌦️",
    subcats: ["Realtime", "Climate Records"],
    resources: [
      { name: "NASA GIBS (Global Imagery Browse)", subcat: "Climate Records", type: "wms",
        desc: "Satellite imagery layers for atmosphere, land, oceans — free WMS.",
        url: "https://gibs.earthdata.nasa.gov",
        endpoint: "https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi",
        layers: "MODIS_Terra_CorrectedReflectance_TrueColor" },
      { name: "NOAA Climate Data Online", subcat: "Climate Records", type: "link",
        desc: "Weather station records, normals and extremes.",
        url: "https://www.ncei.noaa.gov/cdo-web/" },
      { name: "Open-Meteo", subcat: "Realtime", type: "link",
        desc: "Free weather forecast & historical reanalysis API, no key needed.",
        url: "https://open-meteo.com" },
    ],
  },
  {
    id: "disasters",
    label: "Natural Disasters",
    icon: "🌋",
    subcats: ["Active Events", "Hazard Maps"],
    resources: [
      { name: "USGS Earthquake Hazards (GeoJSON feed)", subcat: "Active Events", type: "link",
        desc: "Real-time global earthquake feeds (also usable as GeoJSON layers).",
        url: "https://earthquake.usgs.gov/earthquakes/feed/" },
      { name: "GDACS", subcat: "Active Events", type: "link",
        desc: "Global Disaster Alert & Coordination System — floods, quakes, storms, volcanoes.",
        url: "https://www.gdacs.org" },
      { name: "NASA EONET", subcat: "Active Events", type: "link",
        desc: "Natural event tracker API (wildfires, storms, ice) with per-event layers.",
        url: "https://eonet.gsfc.nasa.gov" },
    ],
  },
  {
    id: "landcover",
    label: "Land Cover",
    icon: "🌾",
    subcats: ["Global Products", "National"],
    resources: [
      { name: "ESA WorldCover", subcat: "Global Products", type: "link",
        desc: "10 m global land cover map (2020/2021), free download.",
        url: "https://esa-worldcover.org" },
      { name: "Dynamic World (Google / WRI)", subcat: "Global Products", type: "link",
        desc: "Near-real-time 10 m land cover from Sentinel-2, via Google Earth Engine.",
        url: "https://dynamicworld.app" },
      { name: "MODIS Land Cover (MCD12Q1)", subcat: "Global Products", type: "link",
        desc: "500 m annual global land cover since 2001.",
        url: "https://lpdaac.usgs.gov/products/mcd12q1v006/" },
    ],
  },
  {
    id: "ecology",
    label: "Ecology",
    icon: "🦜",
    subcats: ["Biodiversity", "Protected Areas"],
    resources: [
      { name: "GBIF", subcat: "Biodiversity", type: "link",
        desc: "Global biodiversity occurrence records — huge free API.",
        url: "https://www.gbif.org" },
      { name: "IUCN Red List", subcat: "Biodiversity", type: "link",
        desc: "Threatened species assessments and ranges.",
        url: "https://www.iucnredlist.org" },
      { name: "Protected Planet (WDPA)", subcat: "Protected Areas", type: "link",
        desc: "World Database on Protected Areas — download & OGC services.",
        url: "https://www.protectedplanet.net" },
    ],
  },
  {
    id: "boundaries",
    label: "Boundaries",
    icon: "🗾",
    subcats: ["Admin Units", "Maritime"],
    resources: [
      { name: "Natural Earth", subcat: "Admin Units", type: "link",
        desc: "Free vector & raster map data: countries, states, provinces at 1:10m–1:110m.",
        url: "https://www.naturalearthdata.com" },
      { name: "GADM", subcat: "Admin Units", type: "link",
        desc: "Global administrative boundaries, levels 0–5, per country.",
        url: "https://gadm.org" },
      { name: "Marine Regions (VLIZ)", subcat: "Maritime", type: "link",
        desc: "Marine boundaries: EEZs, maritime limits, gazetteer.",
        url: "https://www.marineregions.org" },
    ],
  },
  {
    id: "demographics",
    label: "Demographics",
    icon: "👥",
    subcats: ["Population", "Socioeconomic"],
    resources: [
      { name: "WorldPop", subcat: "Population", type: "link",
        desc: "100 m resolution population count & density rasters, open access.",
        url: "https://www.worldpop.org" },
      { name: "GHSL (JRC)", subcat: "Population", type: "link",
        desc: "Global Human Settlement Layer — population, built-up, settlements.",
        url: "https://ghsl.jrc.ec.europa.eu" },
      { name: "World Bank Open Data", subcat: "Socioeconomic", type: "link",
        desc: "Development indicators via web API and bulk download.",
        url: "https://data.worldbank.org" },
    ],
  },
  {
    id: "countries",
    label: "Countries",
    icon: "🏳️",
    subcats: ["Data Portals"],
    resources: [
      { name: "Africa GeoPortal (example)", subcat: "Data Portals", type: "link",
        desc: "→ Replace this block with country/region portals you care about.",
        url: "https://www.un-gsp.org" },
      { name: "INSPIRE Geoportal (EU)", subcat: "Data Portals", type: "link",
        desc: "European spatial data infrastructure catalog.",
        url: "https://inspire-geoportal.ec.europa.eu" },
      { name: "Geodata.gov (US Data.gov geo)", subcat: "Data Portals", type: "link",
        desc: "US federal geospatial data catalog.",
        url: "https://catalog.data.gov/dataset?q=geospatial" },
    ],
  },
];
