const areas = {
  '성수': ['seongsu', 'Seongsu · 성수'], 'seongsu': ['seongsu', 'Seongsu · 성수'],
  '서울숲': ['seoul-forest', 'Seoul Forest · 서울숲'], 'seoul forest': ['seoul-forest', 'Seoul Forest · 서울숲'],
  '압구정': ['apgujeong', 'Apgujeong · 압구정'],
  '강남구': ['gangnam', 'Gangnam-gu · 강남구'],
  '군자': ['gunja', 'Gunja · 군자'],
  '망원': ['mangwon', 'Mangwon · 망원'],
  '상수': ['sangsu', 'Sangsu · 상수'],
  '연남': ['yeonnam', 'Yeonnam · 연남'],
  '녹사평': ['noksapyeong', 'Noksapyeong · 녹사평'],
  '한남': ['hannam', 'Hannam · 한남'],
  '해방촌': ['haebangchon', 'Haebangchon · 해방촌'],
  '부암동': ['buam', 'Buam-dong · 부암동'],
  '서촌': ['seochon', 'Seochon · 서촌'],
  '안국': ['anguk', 'Anguk · 안국'],
  '홍지문': ['hongjimun', 'Hongjimun · 홍지문'],
  '신당': ['sindang', 'Sindang · 신당'],
};

export function gazetteArea(neighborhood) {
  const leaf = neighborhood.split('·').at(-1).trim();
  const key = leaf.toLowerCase();
  const [id, label] = Object.hasOwn(areas, key) ? areas[key] : ['area:' + key, leaf];
  return { id, label };
}

export function groupGazettePlaces(cafes) {
  const groups = new Map();
  for (const cafe of cafes) {
    const area = gazetteArea(cafe.neighborhood);
    if (!groups.has(area.id)) groups.set(area.id, { ...area, cafes: [] });
    groups.get(area.id).cafes.push(cafe);
  }
  return [...groups.values()];
}

const searchAliases = new Map([
  ['discovery-fuglen-seoul', 'Fuglen Seoul'],
  ['discovery-edition-denmark-noksapyeong', 'Edition Denmark'],
  ['discovery-standard-system', 'Standard System'],
]);

export function matchesGazetteSearch(cafe, query) {
  const fields = [cafe.name, cafe.name_local, cafe.address, cafe.neighborhood, cafe.notes,
    gazetteArea(cafe.neighborhood).label, searchAliases.get(cafe.id)];
  return fields.some(value => value?.toLowerCase().includes(query));
}
