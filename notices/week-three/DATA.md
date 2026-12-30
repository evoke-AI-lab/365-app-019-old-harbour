# 這裏曾經是海嗎？ / Was This the Sea?

## 課堂流程

香港體育館今天的位置在 1947 年圖中是甚麼？先將滑尺拉至最左，只看現代示意圖。學生預測後打開左圖。選 1963 年圖，解讀紅磡灣一帶填海工程的標記。逐一對讀四幅圖，在證據冊寫下支持及不支持推斷的細節。再選天文台一帶，比較兩個地點的差異。學生可自行選點，請勿輸入住址或其他個人資料。

The chronology uses a fixed position on all four sheets. A reading of water followed by land can bracket two **map observations**. It cannot establish a completion date. “Works” is kept separate from land. The software leaves interpretation to the class. When water follows land, or either observation is missing, it does not infer a single interval.

## 來源及範圍 / Provenance and extent

- [Historical maps, Lands Department](https://data.gov.hk/en-data/dataset/hk-landsd-openmap-historical-maps) — Kowloon Peninsula [Batch 1](https://www.landsd.gov.hk/landsd_psi_data/SMO/data/Kowloon-Peninsula-%28Batch-1%29.zip) HIST-HD28 (1947), HIST-HD25 (1963) and [Batch 2](https://www.landsd.gov.hk/landsd_psi_data/SMO/data/Kowloon-Peninsula-%28Batch-2%29.zip) HIST-HG11 (1892), HIST-HE08 (1970). Scanned paper sheets georeferenced by Lands Department. Coordinate system Hong Kong 1980 Grid, metres. Data accessed on 24 December 2026.
- The common map window is approximately E834840–838200 and N816880–820240. The original TFW coefficients locate pixel centres. The left and upper extents in geo.js include the half-pixel offset. Each tile preserves its own west, north, width and height in grid units. WebP tiles are resampled from the scans. No part of a historical coastline has been filled in. Borders, lettering, blank areas, physical distortion and incomplete mapping remain. Consult the full scans when checking fine print or a legend.
- [Building, Lands Department](https://data.gov.hk/en-data/dataset/hk-landsd-openmap-landsd-building), CSDI landsd_rcd_1637211194312_35158, 25 bounding windows. The local reference model includes 5,174 deduplicated and simplified outer footprints over 75 m², coloured by height. Nine lesson pins use the rounded centroid of a large footprint bearing the modern name. The pins do not locate old structures. Some features can be missing or overlap.
- [DTM, Lands Department](https://www.landsd.gov.hk/en/spatial-data/open-data/kf_dtm.html). Background for orientation only, based on the DD365 002 sample at 15 m spacing from 2014–15 surveys. Zero and missing samples share a background. The model is unsuitable for hydrographic interpretation. The 30, 60 and 120 m circles are comparison radii chosen for the exercise. Neither those radii nor the grid establishes the accuracy of an old map or pin.
- [配準與判讀方法 · Registration and reading notes](../../SUBJECT.md). The junction centres and the two lettering excerpts are teaching annotations read from the same four local scans. All positions and spans are listed in `lesson/week-three/src/harbour/geo.js`. The 1947 reference controls the crosshair only. The DD365 004 shore exercise supplied the nine second-reading examples. Students may retain their own readings.
- 地圖和地理數據 © 香港特別行政區政府。原始資料的知識產權由政府及地政總署保留。DD365 節錄及處理，僅供課堂探究。© The Government of the Hong Kong Special Administrative Region. The Government and Lands Department retain intellectual property rights in the original data. Supplied through DATA.GOV.HK and CSDI under the [terms of use](https://data.gov.hk/en/terms-and-conditions). Data and scans are separate from the source-code licence. Retain attribution and notices when redistributing.

