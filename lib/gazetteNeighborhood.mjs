// These are area labels, never broad administrative districts.
const aliases = new Map([
  ['성수', 'seongsu'],
  ['서울숲', 'seoul-forest'],
  ['seoul forest', 'seoul-forest'],
]);

function areaKey(label) {
  const area = label.split('·').at(-1).trim().toLowerCase();
  return aliases.get(area) ?? area;
}

export function matchesGazetteNeighborhood(label, selected) {
  return selected === 'all' || areaKey(label) === areaKey(selected);
}
