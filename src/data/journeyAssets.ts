export type AssetKind = "procedural" | "custom-modeled" | "photo" | "placeholder";

export type JourneyAsset = {
  id: string;
  kind: AssetKind;
  name: string;
  status: "in-scene" | "supporting" | "placeholder";
  notes: string;
};

/**
 * Honest asset register for the Town Journey.
 * No third-party GLB town kit is used. Landmark meshes are custom
 * architectural visualizations based on licensed gallery photographs,
 * not survey reconstructions.
 */
export const journeyAssets: JourneyAsset[] = [
  {
    id: "terrain",
    kind: "procedural",
    name: "Banahaw–poblacion–bay terrain",
    status: "in-scene",
    notes:
      "Procedural heightfield shaped by a sampled SRTM elevation reference and the OpenStreetMap coastline. Compressed visualization, not a survey model.",
  },
  {
    id: "vegetation",
    kind: "procedural",
    name: "Coconut palms, canopy trees, and grass",
    status: "in-scene",
    notes: "GPU-instanced vegetation with varied scale and rotation.",
  },
  {
    id: "roads",
    kind: "procedural",
    name: "Poblacion roads and coastal approach",
    status: "in-scene",
    notes: "Ribbons following OpenStreetMap alignments of the Maharlika Highway, Eco-Tourism Road, the Castañas coastal approach, and Poblacion streets.",
  },
  {
    id: "church",
    kind: "custom-modeled",
    name: "Saint Francis of Assisi Parish Church",
    status: "in-scene",
    notes:
      "Reference-based architectural visualization of the 1748 barn-style church: plastered facade, triangular pediment, right-hand four-storey belfry, left convent mass, red metal roof, and crossing dome. Dimensions are estimates. Not a survey model.",
  },
  {
    id: "enriquez",
    kind: "custom-modeled",
    name: "Enriquez House",
    status: "in-scene",
    notes:
      "Reference-based architectural visualization of the 1931 twin-turret house: two-storey body, tiled turret roofs, central arched loggia, curved balcony, and right porte-cochere. Dimensions are estimates. Not a survey model.",
  },
  {
    id: "gala",
    kind: "custom-modeled",
    name: "Gala-Rodriguez House",
    status: "in-scene",
    notes:
      "Custom massing of the cream Art Deco mansion, central arched bay, and deep eaves from licensed photographs.",
  },
  {
    id: "municipio",
    kind: "custom-modeled",
    name: "Old Municipal Hall",
    status: "in-scene",
    notes:
      "Custom massing of Arellano’s two-storey hall and central pediment from licensed photographs.",
  },
  {
    id: "plaza",
    kind: "custom-modeled",
    name: "Town plaza, Rizal monument, and Glorietta",
    status: "in-scene",
    notes:
      "Plaza paving, a simplified monument mass, and a raised Glorietta stair. Figures are not sculpted portraits.",
  },
  {
    id: "market",
    kind: "placeholder",
    name: "Public market sheds",
    status: "placeholder",
    notes:
      "Interpretive market massing at the OpenStreetMap location of Pamilihang Bayan ng Sariaya.",
  },
  {
    id: "jeepney",
    kind: "placeholder",
    name: "Jeepney",
    status: "placeholder",
    notes:
      "Custom interpretive Philippine jeepney used until a locally referenced vehicle asset is available.",
  },
  {
    id: "boat",
    kind: "placeholder",
    name: "Coastal banca",
    status: "placeholder",
    notes:
      "Interpretive outrigger bancas at the Castañas fish landing and a simplified tanker at the depot pier. These are coastal storytelling models, not surveyed vessels.",
  },
  {
    id: "photos",
    kind: "photo",
    name: "Licensed destination photographs",
    status: "supporting",
    notes:
      "Gallery photographs appear on story cards and landmark reveals, with existing credit and license text.",
  },
];
