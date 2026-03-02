import { Request, Response } from 'express';
import { pool } from '../config/db';
import { sendTeamEmail } from '../services/mailService';
import { sanitizeText } from '../utils/sanitize';
import { leadAvailabilitySchema, leadVisitSchema, ownerRequestSchema } from '../validators/leadValidators';

export const createVisitLead = async (req: Request, res: Response): Promise<void> => {
  const { error, value } = leadVisitSchema.validate(req.body, { convert: true });
  if (error) {
    res.status(400).json({ message: error.message });
    return;
  }
  const payload = { ...value, message: sanitizeText(value.message ?? '') };
  await pool.query(
    'INSERT INTO lead_visits (property_id,name,email,whatsapp,visit_date,message) VALUES ($1,$2,$3,$4,$5,$6)',
    [payload.property_id, payload.name, payload.email, payload.whatsapp, payload.visit_date, payload.message]
  );
  await sendTeamEmail('Nueva solicitud de visita', JSON.stringify(payload, null, 2));
  res.status(201).json({ message: 'Visit lead created' });
};

export const createAvailabilityLead = async (req: Request, res: Response): Promise<void> => {
  const { error, value } = leadAvailabilitySchema.validate(req.body, { convert: true });
  if (error) {
    res.status(400).json({ message: error.message });
    return;
  }
  const payload = { ...value, message: sanitizeText(value.message ?? '') };
  await pool.query(
    'INSERT INTO lead_availability (property_id,name,email,whatsapp,check_in_date,months_to_stay,guests,message) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)',
    [payload.property_id, payload.name, payload.email, payload.whatsapp, payload.check_in_date, payload.months_to_stay, payload.guests, payload.message]
  );
  res.status(201).json({ message: 'Availability lead created' });
};

export const createOwnerRequest = async (req: Request, res: Response): Promise<void> => {
  const { error, value } = ownerRequestSchema.validate(req.body, { convert: true });
  if (error) {
    res.status(400).json({ message: error.message });
    return;
  }
  const payload = { ...value, description: sanitizeText(value.description ?? '') };
  await pool.query(
    'INSERT INTO owner_requests (first_name,last_name,email,whatsapp,operation,location,expected_price,description,image_url) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)',
    [
      payload.first_name,
      payload.last_name,
      payload.email,
      payload.whatsapp,
      payload.operation,
      payload.location,
      payload.expected_price,
      payload.description,
      payload.image_url
    ]
  );
  res.status(201).json({ message: 'Owner request created' });
};
