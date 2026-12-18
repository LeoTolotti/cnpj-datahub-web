import { describe, expect, it } from 'vitest';
import { companies } from './data';
import { filterCompanies } from './handlers';

describe('demo search filters', () => {
  it('returns every company without filters', () => {
    expect(filterCompanies({})).toHaveLength(companies.length);
  });

  it('filters by state and by several cities', () => {
    const sp = filterCompanies({ uf: 'SP' });
    expect(sp.length).toBeGreaterThan(0);
    expect(sp.every((c) => c.uf === 'SP')).toBe(true);

    const twoCities = filterCompanies({ cities: ['7107', '7535'] });
    expect(
      twoCities.every((c) => ['7107', '7535'].includes(c.municipioCode)),
    ).toBe(true);
  });

  it('matches company names ignoring case and accents', () => {
    const results = filterCompanies({ razaoSocial: 'horizônte' });
    expect(results.length).toBeGreaterThan(0);
    expect(results.every((c) => c.empresa.razaoSocial.includes('HORIZONTE'))).toBe(true);
  });
});
