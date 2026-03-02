import Joi from 'joi';

export const leadVisitSchema = Joi.object({
  property_id: Joi.number().required(),
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  whatsapp: Joi.string().required(),
  visit_date: Joi.date().required(),
  message: Joi.string().allow('').default('')
});

export const leadAvailabilitySchema = Joi.object({
  property_id: Joi.number().required(),
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  whatsapp: Joi.string().required(),
  check_in_date: Joi.date().required(),
  months_to_stay: Joi.number().integer().required(),
  guests: Joi.number().integer().required(),
  message: Joi.string().allow('').default('')
});

export const ownerRequestSchema = Joi.object({
  first_name: Joi.string().required(),
  last_name: Joi.string().required(),
  email: Joi.string().email().required(),
  whatsapp: Joi.string().required(),
  operation: Joi.string().valid('vender', 'rentar').required(),
  location: Joi.string().required(),
  expected_price: Joi.number().required(),
  description: Joi.string().allow('').default(''),
  image_url: Joi.string().uri().allow('').default('')
});
