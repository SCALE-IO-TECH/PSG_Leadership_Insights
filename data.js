// data.js
// Notes:
// - "locations" are the dots shown on the map.
// - Each location lists which competitors are associated and which role families are common there.
// - "competitors" drives the “Top competitors” cards and filter dropdown.

window.INSIGHTS_DATA = {
  roleFamilies: [
    "Engineering",
    "Data & AI",
    "Product",
    "Maritime Analysts",
    "Compliance & Risk",
    "Customer / Commercial",
    "Operations / Support"
  ],

  // Top 8 competitors (leadership-friendly)
  competitors: [
    {
      id: "windward",
      name: "Windward",
      tag: "Maritime AI & Risk",
      locations: [
        { loc: "Tel Aviv, Israel", roles: ["Data & AI","Engineering","Product"] },
        { loc: "London, UK", roles: ["Customer / Commercial","Product","Compliance & Risk"] },
        { loc: "US (DC area)", roles: ["Customer / Commercial","Compliance & Risk"] }
      ]
    },
    {
      id: "kpler",
      name: "Kpler",
      tag: "Trade & Maritime Intelligence",
      locations: [
        { loc: "London, UK", roles: ["Product","Data & AI","Customer / Commercial"] },
        { loc: "Paris, France", roles: ["Product","Data & AI","Customer / Commercial"] },
        { loc: "Singapore", roles: ["Customer / Commercial","Maritime Analysts"] },
        { loc: "US (Houston/NY)", roles: ["Customer / Commercial","Maritime Analysts"] }
      ]
    },
    {
      id: "marinetraffic",
      name: "MarineTraffic (Kpler)",
      tag: "AIS Platform & Analytics",
      locations: [
        { loc: "Athens, Greece", roles: ["Engineering","Data & AI","Product","Maritime Analysts"] }
      ]
    },
    {
      id: "fleetmon",
      name: "FleetMon (Kpler)",
      tag: "AIS Data Platform",
      locations: [
        { loc: "Rostock, Germany", roles: ["Engineering","Data & AI","Operations / Support"] }
      ]
    },
    {
      id: "oneocean",
      name: "LR OneOcean",
      tag: "Maritime Compliance Tech",
      locations: [
        { loc: "UK (London/Southampton)", roles: ["Product","Engineering","Compliance & Risk"] },
        { loc: "Greece (Piraeus/Athens)", roles: ["Maritime Analysts","Customer / Commercial","Operations / Support"] },
        { loc: "Norway", roles: ["Product","Engineering","Maritime Analysts"] },
        { loc: "Singapore", roles: ["Customer / Commercial","Compliance & Risk","Implementation"] }
      ].map(x => ({...x, roles: x.roles.map(r => r === "Implementation" ? "Customer / Commercial" : r)}))
    },
    {
      id: "lli",
      name: "Lloyd’s List Intelligence",
      tag: "Maritime Risk & Intelligence",
      locations: [
        { loc: "London, UK", roles: ["Maritime Analysts","Compliance & Risk","Product"] },
        { loc: "Singapore", roles: ["Maritime Analysts","Customer / Commercial"] },
        { loc: "Shanghai, China", roles: ["Maritime Analysts","Operations / Support"] }
      ]
    },
    {
      id: "vesselsvalue",
      name: "VesselsValue / Veson Nautical",
      tag: "Valuation & Market Data",
      locations: [
        { loc: "London, UK", roles: ["Maritime Analysts","Product","Customer / Commercial"] },
        { loc: "Singapore", roles: ["Customer / Commercial","Maritime Analysts"] },
        { loc: "Seoul, South Korea", roles: ["Customer / Commercial","Maritime Analysts"] },
        { loc: "Manila, Philippines", roles: ["Operations / Support"] }
      ]
    },
    {
      id: "spglobal",
      name: "S&P Global Maritime (ex-IHS Markit)",
      tag: "Maritime Data Products",
      locations: [
        { loc: "London, UK", roles: ["Maritime Analysts","Product","Data & AI"] },
        { loc: "US (Houston/NY)", roles: ["Maritime Analysts","Customer / Commercial"] },
        { loc: "Global / Multi-site", roles: ["Operations / Support","Data & AI"] }
      ]
    }
  ],

  // Dots on the map (lat/lon in degrees)
  // You can add more nodes over time.
  locations: [
    {
      id: "london",
      label: "London, UK",
      lat: 51.5074,
      lon: -0.1278,
      competitors: ["Windward","Kpler","LR OneOcean","Lloyd’s List Intelligence","VesselsValue / Veson","S&P Global Maritime"],
      rolesTop: ["Customer / Commercial","Maritime Analysts","Product","Compliance & Risk"]
    },
    {
      id: "athens",
      label: "Athens / Piraeus, Greece",
      lat: 37.9838,
      lon: 23.7275,
      competitors: ["MarineTraffic (Kpler)","LR OneOcean"],
      rolesTop: ["Engineering","Data & AI","Maritime Analysts"]
    },
    {
      id: "rostock",
      label: "Rostock, Germany",
      lat: 54.0924,
      lon: 12.0991,
      competitors: ["FleetMon (Kpler)"],
      rolesTop: ["Engineering","Data & AI","Operations / Support"]
    },
    {
      id: "paris",
      label: "Paris, France",
      lat: 48.8566,
      lon: 2.3522,
      competitors: ["Kpler"],
      rolesTop: ["Product","Data & AI","Customer / Commercial"]
    },
    {
      id: "oslo",
      label: "Oslo, Norway",
      lat: 59.9139,
      lon: 10.7522,
      competitors: ["LR OneOcean"],
      rolesTop: ["Product","Engineering","Maritime Analysts"]
    },
    {
      id: "telaviv",
      label: "Tel Aviv, Israel",
      lat: 32.0853,
      lon: 34.7818,
      competitors: ["Windward"],
      rolesTop: ["Data & AI","Engineering","Product"]
    },
    {
      id: "singapore",
      label: "Singapore",
      lat: 1.3521,
      lon: 103.8198,
      competitors: ["Kpler","LR OneOcean","Lloyd’s List Intelligence","VesselsValue / Veson"],
      rolesTop: ["Customer / Commercial","Maritime Analysts","Compliance & Risk"]
    },
    {
      id: "shanghai",
      label: "Shanghai, China",
      lat: 31.2304,
      lon: 121.4737,
      competitors: ["Lloyd’s List Intelligence","VesselsValue / Veson"],
      rolesTop: ["Maritime Analysts","Operations / Support"]
    },
    {
      id: "seoul",
      label: "Seoul, South Korea",
      lat: 37.5665,
      lon: 126.9780,
      competitors: ["VesselsValue / Veson"],
      rolesTop: ["Customer / Commercial","Maritime Analysts"]
    },
    {
      id: "manila",
      label: "Manila, Philippines",
      lat: 14.5995,
      lon: 120.9842,
      competitors: ["VesselsValue / Veson"],
      rolesTop: ["Operations / Support"]
    },
    {
      id: "houston",
      label: "Houston, US",
      lat: 29.7604,
      lon: -95.3698,
      competitors: ["Kpler","S&P Global Maritime"],
      rolesTop: ["Customer / Commercial","Maritime Analysts"]
    },
    // Optional Bulgaria node for “AIS platform build hubs” (keep if useful)
    {
      id: "sofia",
      label: "Sofia, Bulgaria",
      lat: 42.6977,
      lon: 23.3219,
      competitors: ["AXSMarine (adjacent)","VesselFinder (adjacent)"],
      rolesTop: ["Engineering","Data & AI","Operations / Support"]
    }
  ]
};
