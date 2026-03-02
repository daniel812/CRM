import { buildPropertyFilters } from '../src/repositories/propertyRepository';

describe('buildPropertyFilters', () => {
  it('builds SQL where clause with params', () => {
    const result = buildPropertyFilters({ minPrice: 100, maxArea: 200, featured: true }, 'venta');
    expect(result.clause).toContain('category = $1');
    expect(result.clause).toContain('price >= $3');
    expect(result.params.length).toBe(4);
  });
});
