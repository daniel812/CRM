import Link from 'next/link';
import { Property } from '../lib/api';

const PropertyCard = ({ property }: { property: Property }) => (
  <article className="bg-white rounded-lg overflow-hidden shadow">
    <img src={property.images?.[0] || 'https://placehold.co/600x400'} alt={property.title} className="w-full h-52 object-cover" />
    <div className="p-4">
      <h3 className="font-semibold">{property.title}</h3>
      <p className="text-sm text-slate-600">{property.location}</p>
      <p className="font-bold mt-2">${property.price.toLocaleString()}</p>
      <p className="text-sm line-clamp-2">{property.description}</p>
      <Link className="text-blue-600 text-sm mt-3 inline-block" href={`/property/${property.slug}`}>Ver detalle</Link>
    </div>
  </article>
);

export default PropertyCard;
