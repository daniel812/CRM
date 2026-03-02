import { Request, Response } from 'express';
import { listAmenities } from '../repositories/propertyRepository';

export const getAmenities = async (_req: Request, res: Response): Promise<void> => {
  const amenities = await listAmenities();
  res.json({ data: amenities });
};
