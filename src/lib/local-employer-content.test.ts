import { describe, expect, it } from 'vitest';
import { getAllLocations } from './locations';
import { localEmployerContent } from './local-employer-content';
import { locationServiceSchema } from './schema';

describe('local employer pages', () => {
  const locations = getAllLocations();
  const content = locations.map(localEmployerContent);

  it('has location-specific employer guidance and distinct snippets for every page', () => {
    expect(locations.length).toBeGreaterThan(350);
    expect(locations.filter((_, i) => !content[i].hasLocalDetail).map(({ slug }) => slug)).toEqual([]);
    expect(new Set(content.map((entry) => entry.intro)).size).toBe(locations.length);
    expect(new Set(content.map((entry) => entry.description)).size).toBe(locations.length);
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
