# Stage 3.3 — Enriquez House reference audit

This audit records the photographic and documentary evidence used to remodel the Governor Natalio Enriquez House landmark. It separates verified features from features that are visible but incompletely documented, and from details that were intentionally omitted.

The 3D model is a reference-based architectural visualization. It is not a measured survey, a photogrammetric reconstruction, or a substitute for heritage recording.

Reference photographs were inspected for modeling. They are **not** used as facade textures in the scene.

## Building identity

| Item | Value | Source |
| --- | --- | --- |
| Common name | Governor Natalio Enriquez Ancestral House / Enriquez House | `src/data/heritage.ts`; Wikimedia Commons `Category:Natalio Enriquez Mansion` |
| Other names | Natalio Enriquez Mansion; Bahay ni Natalio Enriquez; Natalio Enriquez Heritage House | Commons category; Mapcarta / OSM |
| Address | General Luna Street corner Rizal Street, Poblacion, along the Pan-Philippine Highway | `src/data/heritage.ts`; Commons; Wikidata |
| Heritage datum used by this project | 13.963395° N, 121.524412° E | `src/data/heritage.ts` |
| OSM way | 315175898, `building=house`, named Natalio Enriquez House | Project OSM extract; Mapcarta |
| Built | 1931 in municipal, GMA, and Commons accounts; 1932 in Wikipedia cultural-property and heritage-house lists | See conflicting evidence below |
| Architect | Andres Luna de San Pedro | Municipal site; GMA; Wikidata; NHCP heritage-house guidelines |
| Client | Governor Natalio Enriquez and Susana Gala | Waypoints / Eric Dedace note; GMA; Wikipedia heritage-house list |
| Designation | Heritage House, NHI Resolution No. 02, s. 2008, marker date 14 May 2008 | NHI marker; Wikipedia; NHCP registry |
| Style labels in sources | Beaux-Arts; Victorian Beaux-Arts; Art Deco | Sources disagree. The model follows the photographed fabric, not a single style label. |

The project Enriquez coordinate remains the heritage-map datum. The landmark was not moved onto the OSM centroid.

NHCP Memory lists marker date 14 March 2008, while the marker inscription and other sources give 14 May 2008. The inscription is treated as the declaration date.

## Source list

### Official, government, and heritage documentation

| Source | URL | What it contributes | Licensing / attribution |
| --- | --- | --- | --- |
| NHI marker inscription, Commons | https://commons.wikimedia.org/wiki/File:Natalio_Enriquez_House_NHI_historical_marker.jpg | “Natalio Enriquez House. Declared a heritage house by the National Historical Institute 14 May 2008.” | Photograph CC BY-SA 4.0; plaque text is a government work |
| NHCP National Registry, Natalio Enriquez House | https://philhistoricsites.nhcp.gov.ph/registry_database/natalio-enriquez-house/ | Registry listing. The live page returned little body text in this audit. | NHCP public registry |
| NHCP Memory, Natalio Enriquez House | https://memory.nhcp.gov.ph/historical-sites/natalio-enriquez-house/ | Heritage House; Resolution No. 2, s. 2008; Level II registry number 1478. Marker date on this page reads 14 March 2008. | NHCP |
| NHCP Guidelines on Heritage Houses | https://philhistoricsites.nhcp.gov.ph/wp-content/uploads/2023/07/NHCP-GUIDELINES-ON-THE-IDENTIFICATION-AND-RECOGNITION-OF-CULTURAL-PROPERTIES-AS-HERITAGE-HOUSES.pdf | Cites the Natalio Enriquez Heritage House as an American-period house by Andres Luna de San Pedro. Places that period under Art Nouveau, Art Deco, Beaux-Arts, and Neo-Classic influences, including bahay-na-kongkreto. | NHCP |
| Municipality of Sariaya, Ancestral Houses | https://www.sariaya.gov.ph/2020/09/28/agawan-festival/ | Built in 1931 by Andres Luna de San Pedro. One of the three heritage houses. | LGU public page |
| Wikidata Q124476392 | https://www.wikidata.org/wiki/Q124476392 | Beaux-Arts; architect; Heritage House from 14 May 2008; General Luna corner Rizal | Wikidata |
| Wikipedia, Heritage houses of the Philippines | https://en.wikipedia.org/wiki/Heritage_houses_of_the_Philippines | “Art deco mansion built in 1932”; Resolution No. 02, s. 2008 | CC BY-SA |
| Wikipedia, List of Cultural Properties in Sariaya, Quezon | https://en.wikipedia.org/wiki/List_of_Cultural_Properties_of_the_Philippines_in_Sariaya,_Quezon | “1932 Art Deco by Andres Luna de San Pedro”; coordinates match the project datum | CC BY-SA |
| Wikipedia, List of Cultural Properties in Calabarzon | https://en.wikipedia.org/wiki/List_of_Cultural_Properties_of_the_Philippines_in_Calabarzon | PH-40-0099, “Beaux-Arts mansion of former provincial governor Natalio Enriquez” | CC BY-SA |
| Wikipedia, Sariaya | https://en.wikipedia.org/wiki/Sariaya | 14 May 2008 unveiling of Heritage House markers for the Enriquez-Gala mansion, Gala-Rodriguez house, and Villa Sariaya | CC BY-SA |
| Wikivoyage, Sariaya | https://en.wikivoyage.org/wiki/Sariaya | Beaux-Arts mansion; vacated; corner of General Luna and Rizal. Wikivoyage currently calls it 19th-century, which conflicts with the 1931/1932 construction dates. | CC BY-SA |
| GMA News, Ferdi Bolislis, 25 April 2015 | https://www.gmanetwork.com/news/lifestyle/content/476190/the-stunning-endangered-heritage-buildings-of-sariaya/story/ | Twin turrets flanking an ornate balcony; roadside landmark from 1931; concrete fence is part of the original Luna de San Pedro structure | News article, used as documentary description |
| Waypoints footnote attributed to Eric Dedace, 2009 | https://waypoints.ph/photo_detail_passptr_1_wpt_sariah.html | Brick-roofed landmark; Art Deco label; 1931; hosted the 1938 wedding reception of Alicia Enriquez | Secondary local heritage note |
| OpenStreetMap way 315175898 | Project extract `src/data/poblacionOsm.json`; https://mapcarta.com/W315175898 | Footprint used as dimensional evidence | ODbL, © OpenStreetMap contributors |
| Tourist Guide marker page | https://touristguide.ph/philippine-historical-markers/quezon/natalio-enriquez-house | Marker transcription; notes the 1931 vs 1932 and Beaux-Arts vs Art Deco conflict | Secondary compilation |

No published measured survey, floor plan, or elevation drawing was found. CCP encyclopedia text for this house was not located in this audit.

### Local project photographs

| File | What it shows |
| --- | --- |
| `public/images/gallery/enriquez.jpg` and `enriquez-800.jpg` | February 2024 three-quarter garden view of the right turret, central loggia, curved balcony, red shutters, and weathered plaster. Project gallery copy of the Commons 2024 photograph. |

### Wikimedia Commons photographs inspected

Local inspection copies are stored under `docs/stage3.3-enriquez/references/` for audit only.

| File | Date / author | License | What the photograph shows |
| --- | --- | --- | --- |
| [Facade of Gov. Natalio Enriquez House.JPG](https://commons.wikimedia.org/wiki/File:Facade_of_Gov._Natalio_Enriquez_House.JPG) | 29 Nov 2014, Ramiltibayan | CC BY-SA 4.0 | Full frontal facade: twin turrets, five-arch loggia, curved balcony, ground-floor colonnade, right porte-cochere, fence. |
| [Gov. Natalio Enriquez House.JPG](https://commons.wikimedia.org/wiki/File:Gov._Natalio_Enriquez_House.JPG) | 29 Nov 2014, Ramil Tibayan | CC BY-SA 4.0 | Frontal facade. Commons description repeats the Wikipedia “1932 Art Deco” line. |
| [Angle view Natalio Enriquez house.JPG](https://commons.wikimedia.org/wiki/File:Angle_view_Natalio_Enriquez_house.JPG) | 29 Nov 2014, Ramiltibayan | CC BY-SA 4.0 | Right-front corner: turret depth, oriel, porte-cochere with Y-brackets, marker on the porch pier. |
| [Close up of Gov. Natalio Enriquez House.JPG](https://commons.wikimedia.org/wiki/File:Close_up_of_Gov._Natalio_Enriquez_House.JPG) | 29 Nov 2014, Ramiltibayan | CC BY-SA 4.0 | Loggia arches, paired columns, carved arch ornament, roof urns, turret balcony and fanlight. |
| [Natalio Enriquez House (National Road-Rizal Street, Sariaya, Quezon; 10-08-2022).jpg](https://commons.wikimedia.org/wiki/File:Natalio_Enriquez_House_(National_Road-Rizal_Street,_Sariaya,_Quezon;_10-08-2022).jpg) | 10 Aug 2022, Patrickroque01 | CC BY-SA 4.0 | Street facade from General Luna / Rizal, power lines, garden. |
| [Natalio Enriquez House, Sariaya, Quezon, Feb 2024.jpg](https://commons.wikimedia.org/wiki/File:Natalio_Enriquez_House,_Sariaya,_Quezon,_Feb_2024.jpg) | 9 Feb 2024, Ralff Nestor Nacor | CC BY-SA 4.0 | Garden three-quarter of the right turret and loggia. Project gallery `enriquez`. |
| [Natalio Enriquez House, Sariaya, Quezon, Feb 2024 (2).jpg](https://commons.wikimedia.org/wiki/File:Natalio_Enriquez_House,_Sariaya,_Quezon,_Feb_2024_(2).jpg) | 9 Feb 2024, Ralff Nestor Nacor | CC BY-SA 4.0 | Closer three-quarter of the right half of the facade. |
| [Natalio Enriquez House.jpg](https://commons.wikimedia.org/wiki/File:Natalio_Enriquez_House.jpg) | 23 May 2014, Zernan2014 | CC BY-SA 3.0 | Close facade of the curved balcony, paired loggia columns, and soffit. |
| [Natalio Enriquez House Sariaya, Quezon.JPG](https://commons.wikimedia.org/wiki/File:Natalio_Enriquez_House_Sariaya,_Quezon.JPG) | 25 Jul 2010, Nickrds09 | CC BY-SA 3.0 | Frontal facade under overcast light; confirms the same composition as later photographs. |
| [Gov. Natalio Enriquez house gate.JPG](https://commons.wikimedia.org/wiki/File:Gov._Natalio_Enriquez_house_gate.JPG) | 29 Nov 2014, Ramiltibayan | CC BY-SA 4.0 | Wrought-iron gate, concrete posts, and a side glimpse of a shuttered window. Compound, not the house body. |
| [Natalio Enriquez House porch and historical marker.jpg](https://commons.wikimedia.org/wiki/File:Natalio_Enriquez_House_porch_and_historical_marker.jpg) | 11 Oct 2013, Ramon FVelasquez | CC BY-SA 3.0 | Right porte-cochere, paired columns, marker, paneled interior wall. |
| [Sariaya,Mansion,TownCenterjf0265 02.JPG](https://commons.wikimedia.org/wiki/File:Sariaya,Mansion,TownCenterjf0265_02.JPG) | 11 Oct 2013, Ramon FVelasquez | CC BY-SA 3.0 | Right-front garden view: oriel underside, porte-cochere, lawn. |
| [Sariaya,Mansion,TownCenterjf0265 03.JPG](https://commons.wikimedia.org/wiki/File:Sariaya,Mansion,TownCenterjf0265_03.JPG) | 11 Oct 2013, Ramon FVelasquez | CC BY-SA 3.0 | Garden looking along the right side toward the facade. |
| [Sariaya,Mansion,TownCenterjf0265 05.JPG](https://commons.wikimedia.org/wiki/File:Sariaya,Mansion,TownCenterjf0265_05.JPG) | 11 Oct 2013, Ramon FVelasquez | CC BY-SA 3.0 | Porte-cochere interior, oriel brackets, ground-floor door. |
| [Sariaya,Mansion,TownCenterjf0265 08.JPG](https://commons.wikimedia.org/wiki/File:Sariaya,Mansion,TownCenterjf0265_08.JPG) | 11 Oct 2013, Ramon FVelasquez | CC BY-SA 3.0 | Left turret from the garden: chamfered oriel, ground-floor openings, loggia junction. |
| [Sariaya,Mansion,TownCenterjf0265 11.JPG](https://commons.wikimedia.org/wiki/File:Sariaya,Mansion,TownCenterjf0265_11.JPG) | 11 Oct 2013, Ramon FVelasquez | CC BY-SA 3.0 | Left side: ground-floor colonnade and balustrade, later side balcony, rear wall with exposed services. |
| [Sariaya,Quezonjf0286 03.JPG](https://commons.wikimedia.org/wiki/File:Sariaya,Quezonjf0286_03.JPG) | 11 Oct 2013, Ramon FVelasquez | CC BY-SA 3.0 | Right side from Rizal Street: turret, side canopy, fence. |
| [Sariaya,Quezonjf0286 04.JPG](https://commons.wikimedia.org/wiki/File:Sariaya,Quezonjf0286_04.JPG) | 11 Oct 2013, Ramon FVelasquez | CC BY-SA 3.0 | Right side and front corner from the street. |
| [Sariaya,Quezonjf0286 05.JPG](https://commons.wikimedia.org/wiki/File:Sariaya,Quezonjf0286_05.JPG) | 11 Oct 2013, Ramon FVelasquez | CC BY-SA 3.0 | Right / rear side: long tiled roof, deep eaves, circular roof opening, shuttered windows. Rear is partly hidden by planting. |
| [SariayaMansionjf0249 09.JPG](https://commons.wikimedia.org/wiki/File:SariayaMansionjf0249_09.JPG) | 11 Oct 2013, Ramon FVelasquez | CC BY-SA 3.0 | Street facade. |
| [SariayaMansionjf0249 10.JPG](https://commons.wikimedia.org/wiki/File:SariayaMansionjf0249_10.JPG) | 11 Oct 2013, Ramon FVelasquez | CC BY-SA 3.0 | Street facade from a slightly different station. |
| [Pan PhilHighwayjf7113 26.JPG](https://commons.wikimedia.org/wiki/File:Pan_PhilHighwayjf7113_26.JPG) | 23 Dec 2013, Ramon FVelasquez | CC BY-SA 3.0 | Highway view of the upper facade and turrets. |
| [Quezonjf7108 02.JPG](https://commons.wikimedia.org/wiki/File:Quezonjf7108_02.JPG) | 23 Dec 2013, Ramon FVelasquez | CC BY-SA 3.0 | Highway view of the facade. |

The Commons category contains 39 files. The photographs above were inspected as the architecturally useful set. Remaining category files are additional street, marker, or repeated views of the same elevations.

## OSM footprint evidence

The OSM way is a 4-node closed rectangle. Measured in the project’s local meter frame:

| Measure | Value | Status |
| --- | --- | --- |
| Oriented length | 23.77 m | Estimate from OSM nodes, not a survey |
| Oriented width | 17.00 m | Estimate from OSM nodes |
| Long-axis heading | 75.65° from north | Matches the project’s earlier 75.6° note |
| OSM centroid | about 102.0 m east, 19.4 m south of the church origin | Local meters |
| Heritage datum to OSM centroid | 4.8 m | The recorded house coordinate is near, not on, the OSM centroid |
| Landmark `WORLD.enriquez` to OSM centroid | 5.3 m | Existing street setback of `(-1.5, -5)` from the heritage point |

These OSM figures are **footprint estimates**. They describe a simplified rectangle, not the projecting turrets, balcony, or porte-cochere. The Stage 3.3 model keeps the existing landmark origin and Maharlika-facing orientation. It does **not** relocate the house onto the OSM centroid.

Because the landmark stays at `WORLD.enriquez`, the modeled plan uses the OSM length and width as the main envelope, then adds only the projecting parts that photographs show.

## Verified architectural features

These features are visible in multiple independent photographs and/or stated in the documentary sources above.

### Overall massing

- Two principal storeys, with a third level in each front turret.
- Twin front turrets flanking a central loggia. This is the feature that makes the house recognizable from the highway.
- Rectangular main body behind the turrets.
- Raised ground floor on a low plinth, with garden steps.
- Right-hand porte-cochere / covered porch when viewed from the street.
- Projecting second-storey oriel or bay on each turret.
- Curved central balcony over the entrance bay.
- House sits in a garden behind a concrete-and-iron fence. The fence is documented as original fabric, but it is compound work rather than the house body.

This is an American-period concrete mansion. It is not a bahay-na-bato, and it should not be modeled as one. Villa Sariaya is the bahay-na-bato among the three 2008 Heritage Houses.

### Facade composition

From the street, left to right:

1. Left turret, with ground-floor openings, a second-storey shuttered oriel, and a third-storey arched opening.
2. Central loggia of five arches: a wider middle group and narrower side arches, carried on columns.
3. Curved balcony with a balustrade, sitting in front of the loggia.
4. Right turret matching the left turret.
5. Right porte-cochere projecting beside the right turret.

The ground floor under the loggia is an open colonnade. The entrance sits behind that colonnade, not as a single door punched in a flat wall.

### Turrets

- Turrets are polygonal or chamfered, not plain circular cylinders.
- Each turret has a red tiled roof with a wide curved eave and a tall finial.
- Third-storey openings are arched, with a fanlight or radial glazing above reddish-brown shutters.
- A small balcony with a metal railing sits in front of each third-storey opening.
- Second-storey turret windows are large shuttered openings, reddish-brown, with transom lights above.
- Turret roofs rise above the central roof.

The current landmark’s hemispherical dark domes are not supported by the photographs.

### Loggia, balcony, and porch

- Second-storey loggia is open, with round arches and classical columns or paired colonnettes.
- Central balcony is curved, not rectangular.
- Balcony and loggia use balustrades. Close photographs show turned balusters; the model may simplify the baluster profile.
- Ground-floor central supports include stout square or rectangular piers under the curved balcony, with rounder columns in the flanking bays.
- Right porte-cochere has a flat or low canopy, paired columns, and Y-shaped brackets.
- The NHI marker is mounted on a porte-cochere pier.

### Roof

- Roof covering is red clay tile, matching the “brick-roofed” description.
- Central roof is lower than the turret roofs and carries a row of urns or finials on a parapet or ridge.
- A deep projecting canopy or eave covers the loggia, with a boarded or paneled soffit.
- Side and rear views show deep eaves, exposed rafters or brackets, and a long tiled roof running back from the turrets.
- One side photograph shows a small circular opening in a roof structure. That opening is visible, but its exact role is not documented.

### Openings, materials, and color

- Exterior walls are weathered off-white plaster or painted concrete, with gray staining and plant growth in recent photographs.
- Windows and doors that can be seen from the garden and street use reddish-brown wooden shutters or louvered leaves.
- Openings read as dark recesses behind those shutters.
- Ground-floor side walls include rectangular openings and, on the left, a colonnade with a balustrade.
- Trim, cornices, and column capitals are the same pale masonry as the walls, sometimes slightly warmer where less weathered.
- The building is masonry / concrete, not exposed wood construction. Wood appears in shutters, soffits, brackets, and some railings.

### Distinguishing features

The Enriquez House is distinguished from the other Sariaya heritage houses by:

- twin turreted front, not a single central bay;
- Beaux-Arts / American-period classical loggia rather than Nakpil or Arellano Art Deco geometry;
- red tile roofs rather than the church’s red metal roof;
- curved balcony between the turrets;
- right-hand porte-cochere.

Gala-Rodriguez House, the Old Municipal Hall, and Villa Sariaya were not used as templates.

## Features visible but not fully documented

- Exact turret plan. Photographs show chamfered or polygonal turrets; the precise number of faces is not surveyed.
- Exact column count on every ground-floor bay. Facade photographs show a colonnade, but porch planting and the fence hide some shafts.
- Rear elevation. Side photographs show a continuing tiled roof, shuttered windows, and service conduits. No clear straight-on rear photograph was found.
- Left elevation window rhythm behind planting. The left ground-floor colonnade is visible; upper left windows are only partly visible.
- Whether every shutter is original fabric. Photographs consistently show reddish-brown shutters; later repairs cannot be separated from original work in this audit.
- Interior plan, stair, and room layout.
- Exact roof pitch. The turret roofs are steep enough to carry tile and a finial; the central roof is lower. No measured pitch was found.
- Circular roof opening on the side photograph. Modeled only if it can be placed without inventing a dormer.
- Current occupancy. Wikivoyage says the house is vacated; that is not an architectural fact.

## Conflicting documentary evidence

| Topic | Evidence | Decision |
| --- | --- | --- |
| Construction year | Municipal site, GMA, Commons category, and Waypoints say 1931. Wikipedia cultural-property and heritage-house lists say 1932. | Record both. The model does not depend on the one-year difference. |
| Style label | Wikidata, Commons, Calabarzon cultural-property list, and Wikivoyage say Beaux-Arts. Wikipedia Sariaya lists and some Commons descriptions say Art Deco. NHCP guidelines place American-period houses by Luna de San Pedro in a period that includes both labels. | Follow the photographs: classical loggia, turrets, urns, and tile roofs. Do not add Art Deco zigzags or streamline ornament. |
| Wikivoyage date | Wikivoyage currently calls the house 19th-century. | Rejected. Multiple other sources and the architect’s dates place it in the early 1930s. |
| Marker date | Marker inscription: 14 May 2008. NHCP Memory page: 14 March 2008. | Use the inscription date. |
| Heritage point vs OSM | Project datum 13.963395, 121.524412; OSM centroid about 5 m away. | Keep the project datum and existing landmark transform. Document the offset. |
| Fence | GMA reports that the concrete fence is part of the original structure. Photographs show the fence clearly. | Record as verified compound fabric. Not modeled in this house-body stage, matching the church-stage decision to leave gates and perimeter walls out. |

## Features intentionally omitted

These are visible or documented, but they are sculptures, inscriptions, garden objects, or details that cannot be verified well enough for this stage:

- Carved names or relief lettering on the loggia arches.
- Individual turned balusters, Corinthian leaf carving, and other fine ornament.
- Wrought-iron balcony rails as thin metalwork. A simple rail is enough where a railing is visible.
- Fence, gate, gateposts, garden urns, and planting.
- Historical-marker text.
- Temporary bunting, wires, and later electrical conduits.
- Interior paneling, furniture, and the porte-cochere bench.
- Neighboring Sariaya Bread House and street furniture.
- Unverified rear service structures.

Where photographs show a marker, the model may use a plain dark plaque without invented lettering. Where photographs show urns on the central roof, simplified urn masses may be used because they are part of the roof silhouette.

## Modeling implications

1. Replace the existing simplified Enriquez mesh at the current landmark origin. Do not add a second house on the OSM centroid.
2. Keep the facade facing Maharlika / General Luna, matching the existing landmark orientation.
3. Build the recognizable silhouette first: two-storey body, twin tiled turrets, central loggia, curved balcony, right porte-cochere, red tile roofs.
4. Use OSM only as proportional evidence, especially the 23.8 m by 17.0 m envelope.
5. Prefer geometry over photographic textures.
6. Do not copy bahay-na-bato features from Villa Sariaya, or Art Deco features from Gala-Rodriguez House or the municipal hall.
7. Keep the rear simple. Photographs do not support a fully detailed rear elevation.
8. Author the new mesh in meters at landmark scale 1, as the church was authored, while leaving `WORLD.enriquez`, `localToWorld`, and the hotspot unchanged.

All dimensions derived for the model are estimates and will be recorded in the Stage 3.3 implementation report.

## Verified versus approximated

| Feature | Status | Basis |
| --- | --- | --- |
| Twin front turrets | Verified | Facade and street photographs; GMA “twin turrets” |
| Two main storeys plus turret upper level | Verified | Facade photographs |
| Central arched loggia | Verified | Facade and close-up photographs |
| Curved balcony | Verified | Facade and close-up photographs |
| Right porte-cochere | Verified | Angle, porch, and garden photographs |
| Red tile roofs and turret finials | Verified | Facade and side photographs; “brick-roofed” note |
| Central roof urns | Verified | Facade photographs |
| Reddish-brown shutters | Verified | Multiple photographs |
| Weathered off-white walls | Verified | Multiple photographs |
| Ground-floor colonnade | Verified | Facade photographs |
| Left ground-floor side colonnade | Verified | Left-side photograph |
| OSM 23.8 × 17.0 m envelope | Approximated | OSM rectangle, not a survey |
| Storey heights, roof pitch, turret size | Approximated | Photo proportion against the OSM envelope |
| Rear openings and rear wall | Approximated | Side photographs only; kept simple |
| Baluster and capital carving | Omitted / simplified | Visible, but too fine and not needed for recognition |
| Fence and garden | Omitted | Verified compound fabric, outside the house-body model |
| Art Deco ornament | Not supported | Photographs do not show municipal-hall or Gala-Rodriguez Art Deco motifs |
