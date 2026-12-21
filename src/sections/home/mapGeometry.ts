export const MAP_WIDTH = 560;
export const MAP_HEIGHT = 728;

const SCALE = 28;
const LON_MIN = -20;
const LAT_MAX = 37;

type LonLat = readonly [number, number];

export function project([lon, lat]: LonLat): [number, number] {
  return [Number(((lon - LON_MIN) * SCALE).toFixed(1)), Number(((LAT_MAX - lat) * SCALE).toFixed(1))];
}

function toPath(points: readonly LonLat[], close: boolean): string {
  const d = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${project(p).join(' ')}`).join(' ');
  return close ? `${d} Z` : d;
}

const africaCoast: LonLat[] = [
  [0, 35.85], [-0.6, 35.75], [-1.3, 35.3], [-1.75, 35.1], [-2.9, 35.25], [-2.95, 35.45], [-3.9, 35.25],
  [-4.7, 35.2], [-5.3, 35.6], [-5.3, 35.9], [-5.8, 35.8], [-5.93, 35.78], [-6.05, 35.4], [-6.15, 35.2],
  [-6.6, 34.3], [-6.84, 34.03], [-7.6, 33.6], [-8.5, 33.25], [-9.0, 32.6], [-9.25, 32.3], [-9.77, 31.5],
  [-9.85, 30.65], [-9.6, 30.42], [-9.85, 29.8], [-10.17, 29.38], [-11.1, 28.5], [-12.0, 28.1], [-12.92, 27.94],
  [-13.4, 27.0], [-14.5, 26.13], [-15.0, 25.2], [-15.95, 23.7], [-16.5, 22.4], [-16.95, 21.3], [-17.05, 20.77],
  [-16.6, 20.6], [-16.45, 19.85], [-16.25, 19.3], [-16.1, 18.5], [-16.03, 18.08], [-16.2, 17.2], [-16.5, 16.05],
  [-16.9, 15.4], [-17.15, 14.9], [-17.5, 14.72], [-17.2, 14.62], [-16.96, 14.4], [-16.8, 14.05], [-16.75, 13.6],
  [-16.75, 13.0], [-16.75, 12.35], [-16.4, 12.0], [-15.9, 11.6], [-15.5, 11.0], [0, 11.0],
];

const iberia: LonLat[] = [
  [-9.6, 38.2], [-8.9, 37.95], [-9.0, 37.0], [-8.6, 37.1], [-7.4, 37.17], [-6.9, 37.15], [-6.35, 36.75],
  [-6.2, 36.4], [-5.6, 36.0], [-5.35, 36.15], [-4.4, 36.7], [-3.0, 36.75], [-2.0, 36.75], [-1.3, 37.5], [0, 38.5],
];

const gambia: LonLat[] = [
  [-16.82, 13.59], [-15.4, 13.6], [-13.8, 13.4], [-13.8, 13.2], [-15.4, 13.3], [-16.8, 13.15],
];

const borders: LonLat[][] = [
  [[-1.75, 35.1], [-1.8, 34.4], [-1.2, 32.1], [-3.6, 31.0], [-5.6, 29.9], [-8.67, 28.7], [-8.67, 27.67]],
  [[-8.67, 27.67], [-8.67, 26.0], [-12.0, 26.0], [-12.0, 23.45], [-13.1, 22.8], [-13.0, 21.33], [-16.95, 21.33]],
  [[-8.67, 27.3], [-4.83, 25.0], [-5.5, 16.5], [-5.35, 15.5], [-11.4, 15.4], [-12.2, 14.7]],
  [[-16.5, 16.05], [-15.6, 16.5], [-14.4, 16.6], [-13.4, 16.0], [-12.2, 14.7]],
  [[-12.2, 14.7], [-11.4, 12.4]],
  [[-16.75, 12.35], [-13.7, 12.6], [-12.0, 12.4], [-11.4, 12.4]],
];

export const landPath = toPath(africaCoast, true);
export const iberiaPath = `${toPath(iberia, false)} L${MAP_WIDTH} -40 L${project([-9.6, 38.2])[0]} -40 Z`;
export const gambiaPath = toPath(gambia, true);
export const borderPaths = borders.map((line) => toPath(line, false));

export const countryLabels: { label: string; at: LonLat; tone: 'main' | 'muted' }[] = [
  { label: 'MAROC', at: [-7.4, 31.2], tone: 'main' },
  { label: 'MAURITANIE', at: [-10.6, 20.2], tone: 'main' },
  { label: 'SÉNÉGAL', at: [-14.8, 14.9], tone: 'main' },
  { label: 'ALGÉRIE', at: [-3.2, 28.0], tone: 'muted' },
  { label: 'MALI', at: [-7.6, 18.0], tone: 'muted' },
];

export function routeBetween(from: LonLat, to: LonLat, bend: number): string {
  const [x1, y1] = project(from);
  const [x2, y2] = project(to);
  const cx = (x1 + x2) / 2 - bend;
  const cy = (y1 + y2) / 2;
  return `M${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
}
