import Joi from 'joi';

export const propertyFilterSchema = Joi.object({
  category: Joi.string().valid('venta', 'larga', 'corta', 'proyecto'),
  minPrice: Joi.number().min(0),
  maxPrice: Joi.number().min(0),
  minArea: Joi.number().min(0),
  maxArea: Joi.number().min(0),
  bedrooms: Joi.number().integer().min(0),
  bathrooms: Joi.number().integer().min(0),
  amenities: Joi.string(),
  sortBy: Joi.string().valid('price', 'area_m2', 'created_at'),
  sortOrder: Joi.string().valid('asc', 'desc'),
  page: Joi.number().integer().min(1).default(1),
  pageSize: Joi.number().integer().min(1).max(100).default(12),
  featured: Joi.boolean()
});
