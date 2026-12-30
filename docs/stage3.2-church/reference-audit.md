# Stage 3.2 — Saint Francis of Assisi Church reference audit

This audit records the photographic and documentary evidence used to remodel the Saint Francis of Assisi Parish Church landmark. It separates verified features from features that are visible but incompletely documented, and from details that were intentionally omitted.

The 3D model is a reference-based architectural visualization. It is not a measured survey, a photogrammetric reconstruction, or a substitute for heritage recording.

Reference photographs were inspected for modeling. They are **not** used as facade textures in the scene.

## Building identity

| Item | Value | Source |
| --- | --- | --- |
| Common name | Saint Francis of Assisi Parish Church / Sariaya Church | Wikipedia; Wikimedia Commons `Category:Sariaya Church` |
| Other names | Diocesan Shrine of Santo Cristo de Burgos | Wikipedia |
| Address | General Luna Street, Poblacion, facing the town plaza | `src/data/heritage.ts`; Commons category |
| Heritage datum used by this project | 13.9636° N, 121.5235° E | `src/data/heritage.ts` `churchCenter` |
| OSM way | 315181529, `building=church`, `amenity=place_of_worship` | Project OSM extract; Commons structured data |
| Completed | 1748 | NHCP 1938 marker; Wikipedia |
| Style | Barn-style Baroque | Wikipedia |
| Designation | Important Cultural Property (Wikipedia) | Wikipedia; not independently re-verified against the current NHCP ICP list in this stage |
| Marker | 1938 Historical Research and Markers Committee marker on the facade | NHCP registry; Commons photographs |

The project church coordinate remains the heritage-map datum. It was not moved to the OSM centroid.

## Source list

### Official, government, and heritage documentation

| Source | URL | What it contributes | Licensing / attribution |
| --- | --- | --- | --- |
| NHCP National Registry of Historic Sites and Structures, Church of Sariaya | https://philhistoricsites.nhcp.gov.ph/registry_database/church-of-sariaya/ | Official registry entry for the church. The live page returned little body text in this audit. | NHCP public registry |
| NHCP marker transcription, National Registry blog | http://nhcphistoricsites.blogspot.com/2011/10/church-of-sariaya.html | 1938 marker text: first church 1599, present church 1748 | NHCP marker text as published by the Commission |
| Tourist Guide marker transcription | https://touristguide.ph/philippine-historical-markers/quezon/church-of-sariaya | Independent transcription of the same 1938 marker; notes the church faces the plaza | Secondary transcription |
| Wikipedia, Saint Francis of Assisi Parish Church (Sariaya) | https://en.wikipedia.org/wiki/Saint_Francis_of_Assisi_Parish_Church_(Sariaya) | Barn-style Baroque; brick and adobe walls with plastered exterior; GI roof since 1947; four-storey belfry with old baptistery on the first floor; 1922 convent on the left of the main structure | Wikipedia text, CC BY-SA; lead image is the Commons 2024 facade photograph |
| Wikipedia, Sariaya | https://en.wikipedia.org/wiki/Sariaya | Four-storey belfry used as lookout; 1748 church; 1938 marker | Wikipedia text, CC BY-SA |
| Cultural Center of the Philippines, *CCP Encyclopedia of Philippine Art*, Vol. III Architecture, “Sariaya Church” (1994), consulted via a publicly posted excerpt | https://www.academia.edu/36316152/Architecture | Triangular pediment; paired columns; four-storey tower on the facade’s right; first two tower levels quadrilateral, higher level octagonal; dome with balusters; cruciform plan; crossing tower | Copyrighted encyclopedia. Used only as documentary description. No CCP photographs or drawings were copied into the project. |
| OpenStreetMap way 315181529 | Project extract `src/data/poblacionOsm.json`; https://mapcarta.com/W315181529 | Footprint used as dimensional evidence | ODbL, © OpenStreetMap contributors |

`https://www.philippineheritagemap.org/` is cited by Wikipedia as the church website. It did not respond during this audit.

Ahlborn, “The Spanish Churches of Central Luzon (I),” *Philippine Studies* 8.4 (1960), discusses Sariaya’s relocations and cites Huerta, but does **not** give nave dimensions for the present 1748 church. Measurements in that article for other churches were not applied here.

The CCP excerpt’s “about 50 m long and 16 m wide” sentence belongs to a different church entry immediately above the Sariaya article. It was **not** used.

### Wikimedia Commons photographs inspected

Local inspection copies are stored under `docs/stage3.2-church/references/` for audit only.

| File | Date / author | License | What the photograph shows |
| --- | --- | --- | --- |
| [Sariaya Church, Quezon, Feb 2024.jpg](https://commons.wikimedia.org/wiki/File:Sariaya_Church,_Quezon,_Feb_2024.jpg) | Feb 2024, Ralff Nestor Nacor | CC BY-SA 4.0 | Full frontal facade, tower, left convent, terrace and stairs. Already in the project gallery as `church.jpg`. |
| [Saint Francis of Assisi Parish Church Sariaya front (National Road, Sariaya, Quezon; 10-08-2022).jpg](https://commons.wikimedia.org/wiki/File:Saint_Francis_of_Assisi_Parish_Church_Sariaya_front_(National_Road,_Sariaya,_Quezon;_10-08-2022).jpg) | 10 Aug 2022, Patrickroque01 | CC BY-SA 4.0 | Frontal facade from the plaza/road. Project gallery `church-front.jpg`. |
| [Sariaya Church, Quezon, Feb 2024 (2).jpg](https://commons.wikimedia.org/wiki/File:Sariaya_Church,_Quezon,_Feb_2024_(2).jpg) | Feb 2024, Ralff Nestor Nacor | CC BY-SA 4.0 | Three-quarter facade from the left, convent, tower dome and cross. Project gallery `church-2024-2.jpg`. |
| [Sariaya Church main door and historical marker.jpg](https://commons.wikimedia.org/wiki/File:Sariaya_Church_main_door_and_historical_marker.jpg) | Ralff Nestor Nacor | CC BY-SA 4.0 | Main arched door, paired columns, marker, tower base window. Project gallery `church-door.jpg`. |
| [Saint Francis of Assisi Parish Church Sariaya (National Road, Sariaya, Quezon; 10-08-2022).jpg](https://commons.wikimedia.org/wiki/File:Saint_Francis_of_Assisi_Parish_Church_Sariaya_(National_Road,_Sariaya,_Quezon;_10-08-2022).jpg) | 10 Aug 2022, Patrickroque01 | CC BY-SA 4.0 | Wider street view of facade, convent, tower, and reddish nave roof behind the pediment. |
| [St Francis of Assisi Church (Sariaya).jpg](https://commons.wikimedia.org/wiki/File:St_Francis_of_Assisi_Church_(Sariaya).jpg) | 23 May 2014, Zernan2014 | CC BY-SA 3.0 | Facade and plaza; cream-yellow trim; tower openings; dome and cross. |
| [St Francis of Asissi Church, Sariaya, Quezon Province.jpg](https://commons.wikimedia.org/wiki/File:St_Francis_of_Asissi_Church,_Sariaya,_Quezon_Province.jpg) | Zernan2014 | CC BY-SA 3.0 | Frontal facade; corner pinnacles; oculi; tower dome. |
| [St. Francis of Assisi Parish Sariaya, Quezon.JPG](https://commons.wikimedia.org/wiki/File:St._Francis_of_Assisi_Parish_Sariaya,_Quezon.JPG) | Nickrds09 | CC BY-SA 3.0 | Closer frontal facade; octagonal upper tower; arched openings on several tower faces. |
| [Sariaya Church Exterior, side view.jpg](https://commons.wikimedia.org/wiki/File:Sariaya_Church_Exterior,_side_view.jpg) | 3 May 2014, Zernan2014 | CC BY-SA 3.0 | Right-side nave wall in exposed dark brick/adobe; tall arched side windows; red metal roof; white crossing drum and red dome. |
| [Sariaya Church roof.jpg](https://commons.wikimedia.org/wiki/File:Sariaya_Church_roof.jpg) | 3 May 2014, Zernan2014 | CC BY-SA 3.0 | Red corrugated metal roof and thick masonry wall at the roof edge. |
| [SariayaChurchjf0021 12.JPG](https://commons.wikimedia.org/wiki/File:SariayaChurchjf0021_12.JPG) | Ramon FVelasquez | CC BY-SA 3.0 | Upper belfry: octagonal stage, arched openings, balustrade, weathered dome, cross. |
| [SariayaChurchjf0021 01.JPG](https://commons.wikimedia.org/wiki/File:SariayaChurchjf0021_01.JPG) | Ramon FVelasquez | CC BY-SA 3.0 | Older view of facade, convent, and tower; dome appears weathered gray. |
| [Church of Sariaya historical marker vicinity.jpg](https://commons.wikimedia.org/wiki/File:Church_of_Sariaya_historical_marker_vicinity.jpg) | Ramon FVelasquez | CC BY-SA 3.0 | Facade-to-tower junction, marker, arched openings, dark plinth. |
| [Sariaya Church Parish Office & Rectory, Quezon, Feb 2024.jpg](https://commons.wikimedia.org/wiki/File:Sariaya_Church_Parish_Office_%26_Rectory,_Quezon,_Feb_2024.jpg) | Feb 2024, Ralff Nestor Nacor | CC BY-SA 4.0 | Parish office / rectory wing with balconies. Used only to confirm that attached parish buildings exist; not used as a template for unverified ornament. |
| [Sariaya Church gate along the Pan Philippine Highway.jpg](https://commons.wikimedia.org/wiki/File:Sariaya_Church_gate_along_the_Pan_Philippine_Highway.jpg) | Ramon FVelasquez | CC BY-SA 3.0 | Highway gate; tower and a side arched opening visible beyond the gate. Gate architecture is outside this stage. |
| [SariayaChurchPlazajf0001 03.JPG](https://commons.wikimedia.org/wiki/File:SariayaChurchPlazajf0001_03.JPG) | Ramon FVelasquez | CC BY-SA 3.0 | Rear/courtyard glimpse of a tiled roof and small white structure. Rear volumes remain incompletely documented. |
| [Pan PhilHighwayjf7113 19.JPG](https://commons.wikimedia.org/wiki/File:Pan_PhilHighwayjf7113_19.JPG) | Ramon FVelasquez | CC BY-SA 3.0 | Highway context; church partly hidden by trees. Limited architectural value. |
| [Sariaya,QuezonChurchjf0201 12.JPG](https://commons.wikimedia.org/wiki/File:Sariaya,QuezonChurchjf0201_12.JPG) | Ramon FVelasquez | CC BY-SA 3.0 | Courtyard statues and gate. Not used as architectural evidence for the church body. |

Project gallery copies of the 2022 and 2024 facade photographs were inspected first, then checked against the Commons file pages.

## OSM footprint evidence

The OSM way is a 17-node closed ring. Measured in the project’s local meter frame:

| Measure | Value | Status |
| --- | --- | --- |
| Oriented length | 76.4 m | Estimate from OSM nodes, not a survey |
| Oriented width | 29.9 m | Estimate from OSM nodes; includes stepped side volumes |
| South / plaza facade edge | 15.9 m | Estimate from OSM nodes 7–9 |
| Long-axis heading | 167.6° from north | Matches the project’s earlier 167.4° note |
| OSM facade midpoint to plaza coordinate | 9.7 m | Geographic relationship of the mapped building, not the current landmark mesh |
| Heritage datum inside OSM ring | No | The recorded church coordinate sits outside the OSM polygon |
| OSM facade midpoint to heritage datum | 50.1 m | The mapped church and the heritage point are offset |

These OSM figures are **footprint estimates**. They are not a cadastral survey. The Stage 3.2 model keeps the existing landmark origin and plaza-facing orientation. It does **not** relocate the church onto the OSM centroid, because that would move the landmark, change the plaza relationship already established in the scene, and violate the stage constraint against changing church coordinates.

Because the landmark stays at the heritage datum, the modeled nave length is shortened relative to the 76 m OSM compound so the facade, stairs, and churchyard still clear the plaza disk.

## Verified architectural features

These features are visible in multiple independent photographs and/or stated in the documentary sources above.

### Overall massing

- Long barn-like nave with a triangular pediment facade.
- Four-storey bell tower on the **right** of the facade when viewed from the plaza.
- Convent / parish building attached on the **left** of the facade.
- Cruciform plan, with a crossing volume and dome visible from the right side and courtyard.
- Church raised on a terrace with a central stair from the plaza side.
- Dark masonry plinth at the base of the facade and tower.

### Facade

- White or cream plastered wall with beige / ochre trim.
- Central arched main entrance with dark wood doors.
- Second-storey arched windows: one central window over the entrance and one window in each side bay.
- Two circular oculi in the pediment, left and right of a central niche.
- Central niche on the pediment and a smaller niche above the entrance.
- Paired vertical columns or pilasters dividing the facade into bays.
- Horizontal cornices separating the storeys and the pediment.
- Small pinnacles or obelisks at the outer pediment corners.
- 1938 historical marker on the facade, to the right of the entrance.

### Bell tower

- Tower stands against the right side of the facade, slightly recessed from the front plane in some views and nearly flush in others.
- Four storeys, with arched openings.
- Lower stages read as square or nearly square; upper stages read as octagonal or chamfered.
- Open belfry arches with visible bells in several photographs.
- Dome or cupola, balustrade at the dome base, and a cross at the top.
- Additional arched openings on the tower’s side faces.

### Side walls, roof, and crossing

- Right nave wall is exposed dark brick or adobe, not the white facade plaster.
- Tall arched side windows with lighter surrounds.
- Nave roof is red corrugated metal, consistent with the documented 1947 change to galvanized iron and with later painting.
- Crossing has a white octagonal drum and a red dome.
- Rear / transept wall is plastered light gray or white, with at least one round window and an arched opening visible from the right courtyard.

### Materials

- Facade and tower: plastered masonry, white to cream.
- Trim, cornices, and column shafts: warmer beige.
- Right side wall: dark brick / adobe.
- Roof: red-painted or red-weathered metal.
- Openings: dark voids, metal grilles, wood doors.
- Tower dome: light or weathered gray depending on date; 2024 photographs show a pale dome.

## Features visible but not fully documented

- Exact column order. CCP describes paired Corinthian columns; photographs show classical capitals, but the carved detail is not modeled.
- Exact number of side-nave windows. The right-side photograph shows at least two tall arched openings; the full count along the unseen left wall is not verified.
- Left nave wall finish. The convent covers much of the left side in facade views; a full left elevation photograph was not found.
- Convent window rhythm and balcony detail. Facade photographs show a two-storey cream building with rectangular windows; the parish-office photograph shows a more elaborate balcony wing. The model uses a restrained two-storey mass.
- Crossing-drum window count. Side and courtyard views show small rectangular openings; not every face is visible.
- Tower opening count on every face. Front and side arches are verified; rear tower faces are not fully photographed in this audit.
- Stair count and terrace depth. Photographs show a broad central stair; the exact riser count is not measured.
- Current dome paint. Older photographs show a weathered gray tower dome; 2024 photographs show a lighter dome. The model uses a pale weathered finish.

## Conflicting visual evidence

| Topic | Evidence | Decision |
| --- | --- | --- |
| Facade color | Some photographs read as bright white; others as warm cream or pale yellow, especially older views with yellow trim. | Use warm off-white plaster and muted beige trim. |
| Tower dome color | 2014 photographs show a weathered gray dome; 2024 photographs show a pale dome. | Pale weathered dome, matching the more recent facade photographs. |
| Roof color | Wikipedia records galvanized iron from 1947. Current photographs show a red corrugated roof. | Red metal roof. The original tile roof is not modeled. |
| Side-wall finish | Wikipedia says exterior walls are plastered. The right-side photograph shows exposed dark brick. | Facade and tower plastered; right nave wall left as dark masonry, following the photograph. |
| Heritage point vs OSM | Project datum 13.9636, 121.5235; OSM / Mapcarta centroid about 13.96379, 121.52384. | Keep the project datum and existing landmark transform. Document the offset. |
| Tower plan | CCP: first two levels quadrilateral, higher level octagonal. Photographs: upper stages clearly polygonal; lower stages nearly square with corner piers. | Square lower stages, octagonal upper stages. |

## Features intentionally omitted

These are visible or documented, but they are sculptures, inscriptions, courtyard objects, or details that cannot be verified well enough for this stage:

- Statues of saints, the Virgin, or St. Francis, including courtyard figures and niche images.
- Cherub heads, sunburst faces, escutcheons, and other facade bas-reliefs.
- The text of the 1938 marker and any other inscription.
- Patio lamps, iron railings, banners, and temporary feast decorations.
- Last Supper tableau, Lourdes grotto, and other devotional-park structures.
- Highway gate, perimeter walls, and the acacia-tree canopy.
- Interior retablo, altars, pulpit, and nave arcade.
- Unverified rear sacristy, museum, and multi-purpose hall architecture.
- The separate OSM “St. Francis of Assisi Parish Multi-Purpose Building,” which is south of the heritage datum and is not the church landmark.

Where photographs show a niche, the model uses a recessed opening without a figure. Where photographs show a marker, the model uses a plain dark plaque without invented lettering.

## Modeling implications

1. Replace the existing simplified church mesh at the current landmark origin. Do not add a second church on the OSM centroid.
2. Keep the facade facing the plaza, matching the existing landmark orientation.
3. Build the recognizable silhouette: long nave, pediment, right-hand four-storey tower, left convent mass, red roof, crossing dome.
4. Use OSM only as proportional evidence, especially the 15.9 m facade width and the long barn plan.
5. Prefer geometry over photographic textures.
6. Omit unverified sculpture and ornament.

All dimensions derived for the model are estimates and are recorded in the Stage 3.2 implementation report.
