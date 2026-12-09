export function gazetteArea(neighborhood: string): { id: string; label: string };
export function groupGazettePlaces<T extends { neighborhood: string }>(cafes: T[]): { id: string; label: string; cafes: T[] }[];
