import { Request, Response } from 'express';
import { propertyFilterSchema } from '../validators/propertyValidators';
import { findProperties, findPropertyBySlug, findSimilarProperties } from '../repositories/propertyRepository';

export const getProperties = async (req: Request, res: Response): Promise<void> => {
  const { error, value } = propertyFilterSchema.validate(req.query, { convert: true });
  if (error) {
    res.status(400).json({ message: error.message });
    return;
  }
  const rows = await findProperties(value);
  res.json({ data: rows, pagination: { page: value.page, pageSize: value.pageSize } });
};

export const getPropertyBySlug = async (req: Request, res: Response): Promise<void> => {
  const property = await findPropertyBySlug(req.params.slug);
  if (!property) {
    res.status(404).json({ message: 'Property not found' });
    return;
  }
  const similar = await findSimilarProperties(property.category, property.slug);
  res.json({ ...property, similar_properties: similar });
};

export const getProjects = async (req: Request, res: Response): Promise<void> => {
  const { error, value } = propertyFilterSchema.validate(req.query, { convert: true });
  if (error) {
    res.status(400).json({ message: error.message });
    return;
  }
  const rows = await findProperties(value, 'proyecto');
  res.json({ data: rows, pagination: { page: value.page, pageSize: value.pageSize } });
};

export const getProjectBySlug = getPropertyBySlug;
