// Derived from Lands Department TFW files in the HK1980 grid. See DATA.md.
export const geo = [
  {
    year: 1892,
    key: 'HG11',
    west: 834839.621851489,
    north: 820240.5239411376,
    spanX: 3360.415521341954,
    spanY: 3360.549136257321,
  },
  {
    year: 1947,
    key: 'HD28',
    west: 834838.8250119316,
    north: 820240.8955870945,
    spanX: 3360.603120481434,
    spanY: 3360.5878085021773,
  },
  {
    year: 1963,
    key: 'HD25',
    west: 834839.0884831533,
    north: 820240.509625427,
    spanX: 3360.9004835341075,
    spanY: 3360.9004835341075,
  },
  {
    year: 1970,
    key: 'HE08',
    west: 834838.8340151141,
    north: 820242.4050235136,
    spanX: 3361.140168078319,
    spanY: 3361.5710892755556,
  },
]

// Visual cross-checks, NOT survey monuments or extra adjustments to the TFW.
// Approximate junction centres picked independently on each registered sheet.
// The order matches geo, with 1947 as a comparison reference only. See SUBJECT.md.
export const controls = [
  { key: 'A', picks: [[835746,818257], [835744,818266], [835742,818268], [835760,818253]] },
  { key: 'B', picks: [[835920,817880], [835907,817885], [835909,817886], [835922,817885]] },
  { key: 'C', picks: [[836196,817949], [836185,817960], [836184,817962], [836207,817960]] },
]
export function unmap(i, [u, v]) {
  const m = geo[i]
  return [m.west + m.spanX * u, m.north - m.spanY * v]
}
export function separation({ picks }, i, reference = 1) {
  return Math.round(Math.hypot(picks[i][0] - picks[reference][0], picks[i][1] - picks[reference][1]))
}

// Centres of the lettering on the scanned sheets. A magnified excerpt shows
// the actual ink. These coordinates never move the pupil's pin or the scan.
export const lettering = {
  1: [836980,818085], // HIST-HD28 · HUNG HOM BAY
  2: [836647,818061], // HIST-HD25 · RECLAMATION IN PROGRESS
}
