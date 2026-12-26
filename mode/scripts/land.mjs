// Builds the dotted-globe data: land points on an even grid, flagged when inside the United States.
import { readFileSync, writeFileSync } from 'node:fs';
import { feature } from 'topojson-client';
import { geoContains } from 'd3-geo';
const w = JSON.parse(readFileSync('node_modules/world-atlas/countries-110m.json', 'utf8'));
const land = feature(w, w.objects.land);
const us = feature(w, w.objects.countries).features.find((f) => f.id === '840');
const pts = [];
for (let lat = -56; lat <= 80; lat += 1.7) {
  const step = 1.7 / Math.max(0.12, Math.cos((lat * Math.PI) / 180));
  for (let lon = -180; lon < 180; lon += step) {
    if (geoContains(land, [lon, lat])) pts.push([+lon.toFixed(1), +lat.toFixed(1), geoContains(us, [lon, lat]) ? 1 : 0]);
  }
}
writeFileSync('src/data/land.json', JSON.stringify(pts));
console.log(pts.length, 'points', pts.filter((p) => p[2]).length, 'in the US');
