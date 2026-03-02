import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api'
});

export interface Property {
  id: number;
  slug: string;
  category: string;
  title: string;
  location: string;
  price: number;
  area_m2: number;
  bedrooms: number;
  bathrooms: number;
  images: string[];
  description: string;
  phase?: string;
  developer_logo?: string;
}

export const fetchProperties = async (params: Record<string, any> = {}) => {
  const { data } = await api.get('/properties', { params });
  return data;
};

export const fetchProjects = async (params: Record<string, any> = {}) => {
  const { data } = await api.get('/projects', { params });
  return data;
};

export const fetchPropertyBySlug = async (slug: string) => {
  const { data } = await api.get(`/properties/${slug}`);
  return data;
};

export const fetchProjectBySlug = async (slug: string) => {
  const { data } = await api.get(`/projects/${slug}`);
  return data;
};

export const fetchAmenities = async () => {
  const { data } = await api.get('/amenities');
  return data;
};

export const submitVisitLead = async (payload: Record<string, any>) => api.post('/leads/visit', payload);
export const submitAvailabilityLead = async (payload: Record<string, any>) => api.post('/leads/availability', payload);
export const submitOwnerRequest = async (payload: Record<string, any>) => api.post('/owner-requests', payload);

export default api;
