import { LessonPackage, Location } from '@/types';

const TYPE_ORDER = ['reguler', 'privat'];
const EXCLUDED_TYPES = ['ekskul', 'ekstra', 'prestasi'];

export function getAvailableClassTypes(packages: LessonPackage[]): string[] {
  const seen = new Map<string, string>();
  for (const pkg of packages) {
    const label = (pkg.type ?? '').trim();
    if (!label) continue;
    const key = label.toLowerCase();
    if (EXCLUDED_TYPES.some((ex) => key.includes(ex))) continue;
    if (!seen.has(key)) seen.set(key, label);
  }
  return Array.from(seen.values()).sort((a, b) => {
    const ia = TYPE_ORDER.indexOf(a.toLowerCase());
    const ib = TYPE_ORDER.indexOf(b.toLowerCase());
    if (ia !== -1 || ib !== -1) return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    return a.localeCompare(b);
  });
}

export function filterAreaLocations(
  locations: Location[],
  packages: LessonPackage[],
  areaId: string,
  classType: string,
): Location[] {
  const inArea = locations.filter((loc) => !areaId || loc.areaId === areaId);
  if (!classType) return inArea;
  const target = classType.toLowerCase();
  const locIdsWithType = new Set(
    packages
      .filter((p) => (p.type ?? '').toLowerCase() === target)
      .map((p) => p.locationId ?? p.location?.id ?? ''),
  );
  const matching = inArea.filter((loc) => locIdsWithType.has(loc.id));
  return matching.length > 0 ? matching : inArea;
}

export function filterLocationPackages(
  packages: LessonPackage[],
  areaLocations: Location[],
  locationId: string,
  isCustomLocation: boolean,
  classType: string,
): LessonPackage[] {
  const isPrivat = (type?: string) => (type ?? '').toLowerCase().includes('privat');
  if (isCustomLocation) {
    const areaLocIds = new Set(areaLocations.map((l) => l.id));
    const areaPrivats = packages.filter(
      (p) => areaLocIds.has(p.locationId ?? p.location?.id ?? '') && isPrivat(p.type),
    );
    const source = areaPrivats.length > 0 ? areaPrivats : packages.filter((p) => isPrivat(p.type));
    return source.slice(0, 1);
  }
  const byLocation = packages.filter((p) => (p.locationId ?? p.location?.id) === locationId);
  if (!classType) return byLocation;
  const target = classType.toLowerCase();
  const byType = byLocation.filter((p) => (p.type ?? '').toLowerCase() === target);
  return byType.length > 0 ? byType : byLocation;
}
