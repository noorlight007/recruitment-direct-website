import { describe, expect, it } from 'vitest';
import { getAllLocations } from './locations';
import { localEmployerContent } from './local-employer-content';
import { locationServiceSchema } from './schema';
import { LOCAL_BRIEFS } from '@/data/locations/local-briefs';

describe('local employer pages', () => {
  const locations = getAllLocations();
  const content = locations.map(localEmployerContent);

  it('has location-specific employer guidance and distinct snippets for every page', () => {
    expect(locations.length).toBeGreaterThan(350);
    expect(locations.filter((_, i) => !content[i].hasLocalDetail).map(({ slug }) => slug)).toEqual([]);
    expect(new Set(content.map((entry) => entry.intro)).size).toBe(locations.length);
    expect(new Set(content.map((entry) => entry.description)).size).toBe(locations.length);
  });

  it('uses an individually written brief and named local areas on every town page', () => {
    for (const location of locations) {
      const key = `${location.country}/${location.slug}`;
      expect(LOCAL_BRIEFS[key], key).toBeTruthy();

      const districts = location.districts ?? [];
      const namedDistricts = districts.filter((district) => (
        district.toLowerCase() !== location.name.toLowerCase() &&
        !/surrounding commercial|^nearby |^local areas|^wider area|^town centre$|^city centre$/i.test(district)
      ));
      expect(new Set(namedDistricts.map((district) => district.toLowerCase())).size, key).toBeGreaterThanOrEqual(2);
    }
  });

  it('models local service without a separate branch and excludes Scottish logistics sales', () => {
    for (const location of locations.filter(({ country }) => country === 'scotland')) {
      expect(localEmployerContent(location).sectors.map(({ slug }) => slug)).not.toContain('logistics');
    }
    for (const location of locations) {
      const schema = locationServiceSchema(location);
      expect(schema['@type']).toBe('Service');
      expect(schema.areaServed.name).toBe(location.name);
      expect(schema.provider.address.addressLocality).toBe('Linlithgow');
    }
  });
});
