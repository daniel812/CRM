export type PropertyCategory = 'venta' | 'larga' | 'corta' | 'proyecto';
export type PropertyStatus = 'disponible' | 'terminado' | 'vendida';
export type ProjectPhase = 'lanzamiento' | 'en construcción' | 'terminado';

export interface Amenity {
  id: number;
  name: string;
  icon: string;
}

export interface Property {
  id: number;
  slug: string;
  category: PropertyCategory;
  status: PropertyStatus;
  title: string;
  location: string;
  latitude?: number;
  longitude?: number;
  price: number;
  price_period?: string;
  area_m2: number;
  bedrooms: number;
  bathrooms: number;
  year_built: number;
  description: string;
  amenities: Amenity[];
  images: string[];
  is_featured: boolean;
  vendor: string;
  created_at: string;
  updated_at: string;
}

export interface Project extends Property {
  phase: ProjectPhase;
  developer_logo: string;
}
