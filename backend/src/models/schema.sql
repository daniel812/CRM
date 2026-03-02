CREATE TABLE IF NOT EXISTS amenities (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  icon VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS properties (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(255) UNIQUE NOT NULL,
  category VARCHAR(20) NOT NULL CHECK (category IN ('venta','larga','corta','proyecto')),
  status VARCHAR(20) NOT NULL CHECK (status IN ('disponible','terminado','vendida')),
  title VARCHAR(255) NOT NULL,
  location VARCHAR(255) NOT NULL,
  latitude NUMERIC(10,6),
  longitude NUMERIC(10,6),
  price NUMERIC(14,2) NOT NULL,
  price_period VARCHAR(50),
  area_m2 NUMERIC(10,2) NOT NULL,
  bedrooms INT NOT NULL,
  bathrooms INT NOT NULL,
  year_built INT NOT NULL,
  description TEXT NOT NULL,
  images JSONB NOT NULL DEFAULT '[]',
  is_featured BOOLEAN NOT NULL DEFAULT false,
  vendor VARCHAR(255) NOT NULL,
  phase VARCHAR(30),
  developer_logo VARCHAR(255),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS property_amenities (
  property_id INT REFERENCES properties(id) ON DELETE CASCADE,
  amenity_id INT REFERENCES amenities(id) ON DELETE CASCADE,
  PRIMARY KEY (property_id, amenity_id)
);

CREATE TABLE IF NOT EXISTS lead_visits (
  id SERIAL PRIMARY KEY,
  property_id INT REFERENCES properties(id),
  name VARCHAR(150) NOT NULL,
  email VARCHAR(150) NOT NULL,
  whatsapp VARCHAR(60) NOT NULL,
  visit_date DATE NOT NULL,
  message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS lead_availability (
  id SERIAL PRIMARY KEY,
  property_id INT REFERENCES properties(id),
  name VARCHAR(150) NOT NULL,
  email VARCHAR(150) NOT NULL,
  whatsapp VARCHAR(60) NOT NULL,
  check_in_date DATE NOT NULL,
  months_to_stay INT NOT NULL,
  guests INT NOT NULL,
  message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS owner_requests (
  id SERIAL PRIMARY KEY,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  whatsapp VARCHAR(60) NOT NULL,
  operation VARCHAR(20) NOT NULL CHECK (operation IN ('vender','rentar')),
  location VARCHAR(255) NOT NULL,
  expected_price NUMERIC(14,2) NOT NULL,
  description TEXT,
  image_url VARCHAR(500),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
