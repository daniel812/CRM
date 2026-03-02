import { pool } from '../config/db';

export const buildPropertyFilters = (query: Record<string, any>, categoryOverride?: string): { clause: string; params: any[] } => {
  const where: string[] = [];
  const params: any[] = [];
  const add = (condition: string, value: any): void => {
    params.push(value);
    where.push(condition.replace('?', `$${params.length}`));
  };

  if (categoryOverride) add('category = ?', categoryOverride);
  if (query.category) add('category = ?', query.category);
  if (query.featured !== undefined) add('is_featured = ?', query.featured === 'true' || query.featured === true);
  if (query.minPrice) add('price >= ?', Number(query.minPrice));
  if (query.maxPrice) add('price <= ?', Number(query.maxPrice));
  if (query.minArea) add('area_m2 >= ?', Number(query.minArea));
  if (query.maxArea) add('area_m2 <= ?', Number(query.maxArea));
  if (query.bedrooms) add('bedrooms >= ?', Number(query.bedrooms));

  const clause = where.length ? `WHERE ${where.join(' AND ')}` : '';
  return { clause, params };
};

export const findProperties = async (query: Record<string, any>, categoryOverride?: string): Promise<any[]> => {
  const { clause, params } = buildPropertyFilters(query, categoryOverride);
  const page = Number(query.page || 1);
  const pageSize = Number(query.pageSize || 12);
  const offset = (page - 1) * pageSize;
  const allowedSort = ['price', 'area_m2', 'created_at'];
  const sortBy = allowedSort.includes(query.sortBy) ? query.sortBy : 'created_at';
  const sortOrder = query.sortOrder === 'asc' ? 'ASC' : 'DESC';

  const sql = `SELECT * FROM properties ${clause} ORDER BY ${sortBy} ${sortOrder} LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
  const result = await pool.query(sql, [...params, pageSize, offset]);
  return result.rows;
};

export const findPropertyBySlug = async (slug: string): Promise<any | null> => {
  const result = await pool.query('SELECT * FROM properties WHERE slug = $1 LIMIT 1', [slug]);
  return result.rows[0] || null;
};

export const findSimilarProperties = async (category: string, slug: string): Promise<any[]> => {
  const result = await pool.query(
    'SELECT * FROM properties WHERE category = $1 AND slug <> $2 ORDER BY created_at DESC LIMIT 4',
    [category, slug]
  );
  return result.rows;
};

export const listAmenities = async (): Promise<any[]> => {
  const result = await pool.query('SELECT * FROM amenities ORDER BY name ASC');
  return result.rows;
};
